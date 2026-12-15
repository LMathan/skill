"use client";

import React, { useState } from "react";
import { Cpu, Globe, HeartPulse, Bot, Eye, Wifi, Cloud, Settings } from "lucide-react";

const TECH_DOMAINS = [
  {
    id: "ai",
    name: "Artificial Intelligence",
    icon: Cpu,
    whatItDoes: "Enables software and edge devices to classify data, detect patterns, and automate decisions.",
    whereUsed: "Document processing, predictive maintenance, smart assistants, and quality inspection.",
    components: ["Python", "PyTorch / TensorFlow", "FastAPI", "Vector Databases"],
    learn: "Data preprocessing, model evaluation, inference APIs, and prompt grounding.",
  },
  {
    id: "iot",
    name: "Internet of Things",
    icon: Wifi,
    whatItDoes: "Connects physical sensors and actuators to cloud dashboards for real-time telemetry and control.",
    whereUsed: "Smart agriculture, industrial monitoring, cold-chain tracking, and energy management.",
    components: ["ESP32", "MQTT / HTTP", "DHT22 / SHT31", "Relay & Solenoid Modules"],
    learn: "Sensor calibration, Wi-Fi/BLE networking, MQTT brokers, and cloud logging.",
  },
  {
    id: "embedded",
    name: "Embedded Systems",
    icon: Settings,
    whatItDoes: "Runs deterministic firmware directly on microcontrollers to control hardware in real time.",
    whereUsed: "Automotive safety, engine locking, motor control, and industrial instrumentation.",
    components: ["ESP32", "STM32", "Arduino", "I2C / SPI / UART Peripherals"],
    learn: "Embedded C/C++, interrupt handling, PWM, ADC sampling, and PCB interfacing.",
  },
  {
    id: "biomedical",
    name: "Biomedical Instrumentation",
    icon: HeartPulse,
    whatItDoes: "Acquires and filters physiological signals for educational healthcare monitoring prototypes.",
    whereUsed: "Wearable vital-sign monitors, assistive mobility alerts, and patient telemetry concepts.",
    components: ["MAX30102", "ECG/EMG Front-Ends", "ESP32", "BLE Modules"],
    learn: "Signal conditioning, noise filtering, low-voltage safety, and telemetry visualization.",
  },
  {
    id: "robotics",
    name: "Robotics & UAVs",
    icon: Bot,
    whatItDoes: "Combines kinematics, motor drivers, and sensor fusion for autonomous or remote-controlled motion.",
    whereUsed: "UAV/drone platforms, autonomous rovers, and automated sorting conveyors.",
    components: ["F450 Frame", "Brushless Motors & ESCs", "Flight Controllers", "Ultrasonic/LiDAR"],
    learn: "PID control, power distribution, RC telemetry, and obstacle avoidance.",
  },
  {
    id: "vision",
    name: "Computer Vision",
    icon: Eye,
    whatItDoes: "Extracts actionable insights from live camera streams using object detection and tracking.",
    whereUsed: "PPE/helmet compliance, eye-blink drowsiness detection, and waste classification.",
    components: ["OpenCV", "YOLOv8", "Raspberry Pi / Edge GPU", "USB / IP Cameras"],
    learn: "Frame capture, bounding-box inference, threshold tuning, and real-time alerts.",
  },
  {
    id: "automation",
    name: "Industrial Automation",
    icon: Globe,
    whatItDoes: "Automates physical valves, motors, and relays based on sensor thresholds or remote commands.",
    whereUsed: "Smart drainage, automated irrigation, and remote motor control systems.",
    components: ["Solenoid Valves", "Opto-isolated Relays", "Flow Sensors", "GSM/Wi-Fi"],
    learn: "Fail-safe relay switching, load isolation, and automated control loops.",
  },
  {
    id: "cloud",
    name: "Cloud-Connected Hardware",
    icon: Cloud,
    whatItDoes: "Bridges edge devices with scalable web dashboards, mobile apps, and alert pipelines.",
    whereUsed: "Fleet dashboards, smart irrigation apps, and multi-device telemetry portals.",
    components: ["Next.js", "REST / WebSockets", "PostgreSQL", "AWS / Cloud Storage"],
    learn: "Full-stack telemetry APIs, real-time UI updates, and device authentication.",
  },
] as const;

export function InteractiveTechExplorer() {
  const [activeId, setActiveId] = useState<string>(TECH_DOMAINS[0].id);
  const active = TECH_DOMAINS.find((t) => t.id === activeId) ?? TECH_DOMAINS[0];

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      {/* Tech Tiles */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:col-span-7">
        {TECH_DOMAINS.map((tech) => {
          const Icon = tech.icon;
          const isSelected = tech.id === active.id;
          return (
            <button
              key={tech.id}
              type="button"
              onClick={() => setActiveId(tech.id)}
              className={`flex flex-col items-start rounded-2xl border p-4 text-left transition-all cursor-pointer ${
                isSelected
                  ? "border-[#155EEF] bg-[#EFF6FF] shadow-xs"
                  : "border-[#DCE5F2] bg-white hover:border-[#155EEF]/50"
              }`}
            >
              <Icon className={`h-5 w-5 ${isSelected ? "text-[#155EEF]" : "text-[#475569]"}`} />
              <span className="mt-3 text-sm font-bold text-[#111827]">{tech.name}</span>
            </button>
          );
        })}
      </div>

      {/* Active Tech Detail */}
      <div className="rounded-2xl border border-[#DCE5F2] bg-white p-6 lg:col-span-5">
        <p className="text-xs font-bold uppercase tracking-wider text-[#155EEF]">
          Technology Deep Dive
        </p>
        <h3 className="mt-1.5 text-2xl font-extrabold text-[#111827]">{active.name}</h3>

        <div className="mt-4 space-y-3 text-sm text-[#475569]">
          <div>
            <span className="font-bold text-[#111827]">What it does: </span>
            {active.whatItDoes}
          </div>
          <div>
            <span className="font-bold text-[#111827]">Where it is used: </span>
            {active.whereUsed}
          </div>
          <div>
            <span className="font-bold text-[#111827]">What students learn: </span>
            {active.learn}
          </div>
        </div>

        <div className="mt-5">
          <p className="text-xs font-bold uppercase tracking-wider text-[#64748B]">
            Key Components & Stack
          </p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {active.components.map((c) => (
              <span
                key={c}
                className="rounded-lg border border-[#E5EAF2] bg-[#F8FAFF] px-2.5 py-1 text-xs font-semibold text-[#111827]"
              >
                {c}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
