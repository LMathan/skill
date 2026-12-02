"use client";

import React, { useEffect, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { visitorCurve, WORKSTATION_SERVICES } from "@/three/character/visitorPath";
import type { DeviceTier } from "@/hooks/useDeviceTier";

interface OfficeCameraRigProps {
  scrollProgressRef: React.MutableRefObject<number>;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  deviceTier: DeviceTier;
  reducedMotion: boolean;
  exploreMode: boolean;
  onExitExplore?: () => void;
}

export function OfficeCameraRig({
  scrollProgressRef,
  pointerRef,
  reducedMotion,
  exploreMode,
  onExitExplore,
}: OfficeCameraRigProps) {
  const { camera, gl } = useThree();

  const targetPos = useRef(new THREE.Vector3(0, 1.85, 19.6));
  const currentPos = useRef(new THREE.Vector3(0, 1.85, 19.6));
  const targetLook = useRef(new THREE.Vector3(0, 1.45, 15.0));
  const currentLook = useRef(new THREE.Vector3(0, 1.45, 15.0));

  // Free Explore Mode Keyboard & Game Mouse-Look Controls
  const keysRef = useRef<{ [key: string]: boolean }>({});
  const explorePos = useRef(new THREE.Vector3(0, 1.7, 4));
  const yawRef = useRef(0);
  const pitchRef = useRef(0);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      keysRef.current[e.key.toLowerCase()] = true;
    };
    const handleKeyUp = (e: KeyboardEvent) => {
      keysRef.current[e.key.toLowerCase()] = false;
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (!exploreMode) return;
      if (document.pointerLockElement === gl.domElement || e.buttons === 1) {
        yawRef.current -= e.movementX * 0.0024;
        pitchRef.current = THREE.MathUtils.clamp(
          pitchRef.current - e.movementY * 0.0024,
          -0.75,
          0.75
        );
      }
    };

    const handleCanvasClick = () => {
      if (exploreMode && document.pointerLockElement !== gl.domElement) {
        gl.domElement.requestPointerLock?.();
      }
    };

    if (!exploreMode && document.pointerLockElement === gl.domElement) {
      document.exitPointerLock?.();
    }

    let wasLocked = false;
    const handlePointerLockChange = () => {
      const isLocked = document.pointerLockElement === gl.domElement;
      if (wasLocked && !isLocked && exploreMode) {
        onExitExplore?.();
      }
      wasLocked = isLocked;
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);
    window.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("pointerlockchange", handlePointerLockChange);
    gl.domElement.addEventListener("click", handleCanvasClick);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("pointerlockchange", handlePointerLockChange);
      gl.domElement.removeEventListener("click", handleCanvasClick);
    };
  }, [exploreMode, gl, onExitExplore]);

  useFrame((_, delta) => {
    // -------------------------------------------------------------
    // 1. FREE EXPLORE MODE (Game-Style 360° Mouse Look + WASD + Shift Sprint)
    // -------------------------------------------------------------
    if (exploreMode) {
      const dt = Math.min(delta, 0.1);
      const speed = dt * (keysRef.current["shift"] ? 8.5 : 5.0);
      const forward = new THREE.Vector3(
        -Math.sin(yawRef.current),
        0,
        -Math.cos(yawRef.current)
      );
      const right = new THREE.Vector3(
        Math.cos(yawRef.current),
        0,
        -Math.sin(yawRef.current)
      );

      if (keysRef.current["w"] || keysRef.current["arrowup"]) {
        explorePos.current.addScaledVector(forward, speed);
      }
      if (keysRef.current["s"] || keysRef.current["arrowdown"]) {
        explorePos.current.addScaledVector(forward, -speed);
      }
      if (keysRef.current["a"] || keysRef.current["arrowleft"]) {
        explorePos.current.addScaledVector(right, -speed);
      }
      if (keysRef.current["d"] || keysRef.current["arrowright"]) {
        explorePos.current.addScaledVector(right, speed);
      }

      // Constrain inside building boundaries (allow entering the right-side Contact Lounge at z < -48)
      const maxExploreX = explorePos.current.z < -48 ? 20.0 : 6.5;
      explorePos.current.x = THREE.MathUtils.clamp(explorePos.current.x, -6.5, maxExploreX);
      explorePos.current.y = 1.7; // Eye level
      explorePos.current.z = THREE.MathUtils.clamp(explorePos.current.z, -62, 18);

      camera.position.lerp(explorePos.current, 1 - Math.exp(-12 * dt));
      camera.rotation.order = "YXZ";
      camera.rotation.y = yawRef.current;
      camera.rotation.x = pitchRef.current;
      camera.rotation.z = 0;
      return;
    }

    // -------------------------------------------------------------
    // 2. THIRD-PERSON ADVENTURE GAME FOLLOW CAMERA SYSTEM
    // -------------------------------------------------------------
    const s = THREE.MathUtils.clamp(scrollProgressRef.current, 0, 0.88);

    // Get current character position along the architectural spline
    const charPos = visitorCurve.getPointAt(s);

    // Compute character forward walking direction
    const forwardT = Math.min(1, s + 0.012);
    const forwardPoint = visitorCurve.getPointAt(forwardT);
    const forwardDir = new THREE.Vector3().subVectors(forwardPoint, charPos).normalize();
    if (forwardDir.lengthSq() < 0.001) {
      forwardDir.set(0, 0, -1);
    }

    // Separate camera rig framing for Mobile (portrait/narrow) vs Desktop
    const isMobileView =
      typeof window !== "undefined" &&
      (window.innerWidth < 768 || window.innerWidth < window.innerHeight);
    if ("fov" in camera) {
      const targetFov = isMobileView ? 58 : 46;
      if (Math.abs(camera.fov - targetFov) > 0.1) {
        camera.fov = targetFov;
        camera.updateProjectionMatrix();
      }
    }

    // Camera parameters: wider pull-back on mobile, elevated third-person on desktop
    const followDistance = isMobileView ? 6.2 : 4.2;
    const cameraHeight = isMobileView ? 2.65 : 2.15;
    const lookAheadDistance = isMobileView ? 2.6 : 2.2;

    // Ideal camera position directly following character along the movement path
    const idealPos = charPos
      .clone()
      .sub(forwardDir.clone().multiplyScalar(followDistance))
      .add(new THREE.Vector3(0, cameraHeight, 0));

    // Subtle interactive mouse parallax
    const px = reducedMotion ? 0 : pointerRef.current.x * 0.16;
    const py = reducedMotion ? 0 : pointerRef.current.y * 0.10;
    idealPos.x += px;
    idealPos.y += py;

    // -------------------------------------------------------------
    // ARCHITECTURAL COLLISION DETECTION & DOORWAY PASSAGE
    // -------------------------------------------------------------
    // Constrain camera x when passing through doorways so it never clips walls or doors:
    // 1. Front entrance portal (z ~ 0)
    if (idealPos.z >= -1.8 && idealPos.z <= 1.8) {
      idealPos.x = THREE.MathUtils.clamp(idealPos.x, -1.2, 1.2);
    }
    // 2. Reception -> Studio doorway (z ~ -8.5)
    else if (idealPos.z >= -9.8 && idealPos.z <= -7.5) {
      idealPos.x = THREE.MathUtils.clamp(idealPos.x, -1.2, 1.2);
    }
    // 3. Studio -> Meeting Room doorway (z ~ -26.5)
    else if (idealPos.z >= -27.8 && idealPos.z <= -25.2) {
      idealPos.x = THREE.MathUtils.clamp(idealPos.x, -1.2, 1.2);
    }
    // 4. Meeting Room -> Lab doorway (z ~ -42.5)
    else if (idealPos.z >= -43.8 && idealPos.z <= -41.2) {
      idealPos.x = THREE.MathUtils.clamp(idealPos.x, -1.2, 1.2);
    }
    // General interior room bounds (prevent cutting through exterior side walls & ceiling/floor)
    else if (idealPos.z < 0 && idealPos.z > -65.0) {
      idealPos.x = THREE.MathUtils.clamp(idealPos.x, -6.6, 6.6);
      idealPos.y = THREE.MathUtils.clamp(idealPos.y, 1.2, 3.8);
    }

    // Target look-at: Aim slightly downward at character's torso and forward trajectory
    const idealLook = charPos
      .clone()
      .add(new THREE.Vector3(0, 1.15, 0))
      .add(forwardDir.clone().multiplyScalar(lookAheadDistance));

    // -------------------------------------------------------------
    // WORKSTATION CAMERA ZOOM & INSPECTION (Studio s: 0.39 - 0.65)
    // -------------------------------------------------------------
    for (const ws of WORKSTATION_SERVICES) {
      const mid = (ws.scrollRange[0] + ws.scrollRange[1]) / 2;
      const span = ws.scrollRange[1] - ws.scrollRange[0];
      const dist = Math.abs(s - mid);
      if (dist < span * 0.58) {
        const rawFactor = THREE.MathUtils.clamp(1.0 - dist / (span * 0.58), 0, 1);
        const easeFactor = rawFactor * rawFactor * (3 - 2 * rawFactor); // smoothstep
        
        const wsPos = new THREE.Vector3(...ws.cameraOffset);
        const wsLook = new THREE.Vector3(...ws.cameraTargetLook);
        
        idealPos.lerp(wsPos, easeFactor * 0.85);
        idealLook.lerp(wsLook, easeFactor * 0.92);
        break;
      }
    }

    // -------------------------------------------------------------
    // RECEPTION CONCIERGE FRAMING (Receptionist s: 0.18 - 0.26)
    // -------------------------------------------------------------
    if (s >= 0.18 && s <= 0.26) {
      const mid = 0.22;
      const span = 0.08;
      const dist = Math.abs(s - mid);
      const rawFactor = THREE.MathUtils.clamp(1.0 - dist / (span * 0.5), 0, 1);
      const easeFactor = rawFactor * rawFactor * (3 - 2 * rawFactor);
      
      const receptionLook = new THREE.Vector3(1.2, 1.25, -4.8);
      idealLook.lerp(receptionLook, easeFactor * 0.55);
    }

    // -------------------------------------------------------------
    // BOARDROOM CAMERA FRAMING (Meeting Room s: 0.54 - 0.66)
    // -------------------------------------------------------------
    if (s >= 0.54 && s <= 0.66) {
      const mid = 0.60;
      const span = 0.12;
      const dist = Math.abs(s - mid);
      const rawFactor = THREE.MathUtils.clamp(1.0 - dist / (span * 0.5), 0, 1);
      const easeFactor = rawFactor * rawFactor * (3 - 2 * rawFactor);
      
      const boardroomLook = new THREE.Vector3(-0.4, 1.25, -34.0);
      idealLook.lerp(boardroomLook, easeFactor * 0.75);
    }

    // -------------------------------------------------------------
    // CONTACT LOUNGE FRAMING (only after character enters inside lounge: s >= 0.875)
    // -------------------------------------------------------------
    if (s >= 0.875) {
      const t = THREE.MathUtils.clamp((s - 0.875) / 0.025, 0, 1);
      const ease = t * t * (3 - 2 * t);
      const loungePos = new THREE.Vector3(10.8, isMobileView ? 2.45 : 2.25, -55.0);
      const loungeLook = new THREE.Vector3(18.0, 1.35, -55.0);
      idealPos.lerp(loungePos, ease);
      idealLook.lerp(loungeLook, ease);

      // Final scroll after character is inside the blue circle: zoom camera close to the 3D logo
      const rawS = scrollProgressRef.current;
      if (rawS > 0.92) {
        const zoomT = THREE.MathUtils.clamp((rawS - 0.92) / 0.08, 0, 1);
        const zoomEase = zoomT * zoomT * (3 - 2 * zoomT);
        const logoClosePos = new THREE.Vector3(17.8, 2.05, -55.0);
        const logoCloseLook = new THREE.Vector3(22.8, 2.2, -55.0);
        idealPos.lerp(logoClosePos, zoomEase);
        idealLook.lerp(logoCloseLook, zoomEase);
      }
    }

    targetPos.current.copy(idealPos);
    targetLook.current.copy(idealLook);

    // Smooth, comfortable third-person follow & turn damping
    const dt = Math.min(delta, 0.1);
    const posFollow = 1 - Math.exp(-4.8 * dt);
    const lookFollow = 1 - Math.exp(-3.8 * dt);
    currentPos.current.lerp(targetPos.current, posFollow);
    currentLook.current.lerp(targetLook.current, lookFollow);

    camera.position.copy(currentPos.current);
    camera.lookAt(currentLook.current);

    // Keep explore position synced in case the user toggles free explore
    explorePos.current.copy(charPos);
    explorePos.current.y = 1.7;
  });

  return null;
}
