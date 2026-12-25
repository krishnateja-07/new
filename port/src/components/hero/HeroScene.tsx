"use client";

import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, RoundedBox, Sparkles } from "@react-three/drei";
import * as THREE from "three";

interface HeroSceneProps {
  pointer: { x: number; y: number };
}

/**
 * Generates a crisp procedural CanvasTexture for the 3D laptop screen
 * so zero external texture assets are needed.
 */
function createLaptopScreenTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 640;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    // Deep navy terminal background
    const grad = ctx.createLinearGradient(0, 0, 1024, 640);
    grad.addColorStop(0, "#040917");
    grad.addColorStop(1, "#0b1a3a");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 1024, 640);

    // Subtle grid
    ctx.strokeStyle = "rgba(56, 189, 248, 0.08)";
    ctx.lineWidth = 1;
    for (let x = 0; x < 1024; x += 48) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, 640);
      ctx.stroke();
    }
    for (let y = 0; y < 640; y += 48) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(1024, y);
      ctx.stroke();
    }

    // Window header bar
    ctx.fillStyle = "rgba(15, 23, 42, 0.9)";
    ctx.fillRect(32, 28, 960, 44);
    ctx.strokeStyle = "rgba(56, 189, 248, 0.28)";
    ctx.strokeRect(32, 28, 960, 44);

    const dots = ["#ef4444", "#f59e0b", "#22c55e"];
    dots.forEach((color, idx) => {
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(62 + idx * 24, 50, 7, 0, Math.PI * 2);
      ctx.fill();
    });

    ctx.fillStyle = "#94a3b8";
    ctx.font = "600 18px monospace";
    ctx.fillText("portfolio-3d.tsx  —  B.Tech CSE Studio", 150, 56);

    // Left editor pane
    ctx.fillStyle = "rgba(8, 17, 38, 0.78)";
    ctx.fillRect(32, 86, 560, 514);
    ctx.strokeStyle = "rgba(59, 130, 246, 0.25)";
    ctx.strokeRect(32, 86, 560, 514);

    const codeLines = [
      { text: "import { Canvas } from '@react-three/fiber';", color: "#38bdf8" },
      { text: "import { motion } from 'motion/react';", color: "#38bdf8" },
      { text: "", color: "#94a3b8" },
      { text: "const developer = {", color: "#e2e8f0" },
      { text: "  track: 'B.Tech CSE · Year 01',", color: "#60a5fa" },
      { text: "  stack: ['Next.js', 'Python', 'Three.js', 'C'],", color: "#a5f3fc" },
      { text: "  focus: 'Web, Data & Applied AI',", color: "#93c5fd" },
      { text: "  status: 'BUILDING_NEXT_GEN_UI'", color: "#34d399" },
      { text: "};", color: "#e2e8f0" },
      { text: "", color: "#94a3b8" },
      { text: "export function LaunchScene() {", color: "#818cf8" },
      { text: "  return <FloatingLaptop interactive />;", color: "#38bdf8" },
      { text: "}", color: "#818cf8" },
    ];

    ctx.font = "500 20px monospace";
    codeLines.forEach((line, i) => {
      ctx.fillStyle = "#475569";
      ctx.fillText(String(i + 1).padStart(2, "0"), 52, 132 + i * 33);
      ctx.fillStyle = line.color;
      ctx.fillText(line.text, 94, 132 + i * 33);
    });

    // Right telemetry preview card
    ctx.fillStyle = "rgba(12, 25, 56, 0.84)";
    ctx.fillRect(612, 86, 380, 514);
    ctx.strokeStyle = "rgba(56, 189, 248, 0.28)";
    ctx.strokeRect(612, 86, 380, 514);

    ctx.fillStyle = "#38bdf8";
    ctx.font = "700 16px monospace";
    ctx.fillText("LIVE WEBGL TELEMETRY", 640, 128);

    // Wireframe diamond emblem on screen
    ctx.save();
    ctx.translate(802, 275);
    ctx.strokeStyle = "#38bdf8";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(0, -88);
    ctx.lineTo(78, 0);
    ctx.lineTo(0, 88);
    ctx.lineTo(-78, 0);
    ctx.closePath();
    ctx.stroke();

    ctx.strokeStyle = "rgba(96, 165, 250, 0.55)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(0, 0, 112, 42, -0.35, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();

    // Bottom metrics bars
    const bars = [
      { label: "WEBGL FPS", pct: 0.94 },
      { label: "PYTHON ENGINE", pct: 0.86 },
      { label: "UI PRECISION", pct: 0.92 },
    ];
    bars.forEach((bar, i) => {
      const y = 430 + i * 52;
      ctx.fillStyle = "#cbd5e1";
      ctx.font = "600 14px monospace";
      ctx.fillText(bar.label, 640, y);

      ctx.fillStyle = "rgba(30, 41, 59, 0.9)";
      ctx.fillRect(640, y + 10, 324, 10);

      const barGrad = ctx.createLinearGradient(640, 0, 964, 0);
      barGrad.addColorStop(0, "#2563eb");
      barGrad.addColorStop(1, "#38bdf8");
      ctx.fillStyle = barGrad;
      ctx.fillRect(640, y + 10, 324 * bar.pct, 10);
    });
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}

function FloatingLaptop({ pointer }: HeroSceneProps) {
  const groupRef = useRef<THREE.Group>(null);
  const screenTexture = useMemo(() => createLaptopScreenTexture(), []);

  useEffect(() => {
    return () => {
      screenTexture.dispose();
    };
  }, [screenTexture]);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    const t = state.clock.elapsedTime;
    const targetRotY = -0.24 + pointer.x * 0.38 + Math.sin(t * 0.55) * 0.08;
    const targetRotX = 0.14 + pointer.y * 0.22 + Math.cos(t * 0.45) * 0.03;

    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      targetRotY,
      Math.min(1, delta * 4.5)
    );
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      targetRotX,
      Math.min(1, delta * 4.5)
    );
    groupRef.current.position.y = Math.sin(t * 1.1) * 0.08;
  });

  return (
    <group ref={groupRef} position={[0, -0.15, 0]}>
      {/* Laptop Base Chassis */}
      <RoundedBox args={[2.75, 0.1, 1.85]} radius={0.04} smoothness={4} castShadow receiveShadow>
        <meshStandardMaterial color="#111c38" metalness={0.78} roughness={0.28} />
      </RoundedBox>

      {/* Subtle electric-blue front lip accent */}
      <mesh position={[0, 0.01, 0.92]}>
        <boxGeometry args={[0.75, 0.018, 0.025]} />
        <meshStandardMaterial
          color="#38bdf8"
          emissive="#38bdf8"
          emissiveIntensity={1.2}
        />
      </mesh>

      {/* Keyboard recessed well */}
      <RoundedBox args={[2.38, 0.02, 0.96]} radius={0.01} position={[0, 0.052, -0.22]}>
        <meshStandardMaterial color="#070d1e" metalness={0.35} roughness={0.6} />
      </RoundedBox>

      {/* Stylized keyboard rows */}
      {[-0.5, -0.32, -0.14, 0.04].map((zPos, rowIdx) => (
        <mesh key={rowIdx} position={[0, 0.066, zPos]}>
          <boxGeometry args={[2.22, 0.012, 0.11]} />
          <meshStandardMaterial color="#16254a" metalness={0.5} roughness={0.4} />
        </mesh>
      ))}

      {/* Glass trackpad */}
      <RoundedBox args={[0.88, 0.012, 0.52]} radius={0.01} position={[0, 0.056, 0.54]}>
        <meshStandardMaterial
          color="#132347"
          metalness={0.65}
          roughness={0.18}
        />
      </RoundedBox>

      {/* Hinged Display Lid */}
      <group position={[0, 0.05, -0.9]} rotation={[-0.24, 0, 0]}>
        {/* Outer aluminum shell */}
        <RoundedBox
          args={[2.75, 1.72, 0.06]}
          radius={0.03}
          smoothness={4}
          position={[0, 0.86, 0]}
          castShadow
        >
          <meshStandardMaterial color="#0f1a36" metalness={0.82} roughness={0.24} />
        </RoundedBox>

        {/* Inner dark glass bezel */}
        <mesh position={[0, 0.86, 0.032]}>
          <planeGeometry args={[2.62, 1.59]} />
          <meshStandardMaterial color="#030712" metalness={0.2} roughness={0.15} />
        </mesh>

        {/* Procedural glowing screen */}
        <mesh position={[0, 0.86, 0.035]}>
          <planeGeometry args={[2.5, 1.48]} />
          <meshBasicMaterial map={screenTexture} toneMapped={false} />
        </mesh>

        {/* Back lid subtle geometric emblem */}
        <mesh position={[0, 0.86, -0.033]} rotation={[0, Math.PI, 0]}>
          <ringGeometry args={[0.16, 0.19, 32]} />
          <meshStandardMaterial
            color="#38bdf8"
            emissive="#2563eb"
            emissiveIntensity={0.8}
          />
        </mesh>
      </group>
    </group>
  );
}

function OrbitingShapes({ pointer }: HeroSceneProps) {
  const orbitRef = useRef<THREE.Group>(null);
  const crystalRef = useRef<THREE.Mesh>(null);
  const cubeRef = useRef<THREE.Mesh>(null);
  const torusRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    if (orbitRef.current) {
      orbitRef.current.rotation.y = THREE.MathUtils.lerp(
        orbitRef.current.rotation.y,
        pointer.x * 0.25 + t * 0.1,
        Math.min(1, delta * 2.5)
      );
      orbitRef.current.rotation.x = THREE.MathUtils.lerp(
        orbitRef.current.rotation.x,
        pointer.y * 0.15,
        Math.min(1, delta * 2.5)
      );
    }
    if (crystalRef.current) {
      crystalRef.current.rotation.y += delta * 0.55;
      crystalRef.current.rotation.z += delta * 0.25;
    }
    if (cubeRef.current) {
      cubeRef.current.rotation.x += delta * 0.45;
      cubeRef.current.rotation.y += delta * 0.5;
    }
    if (torusRef.current) {
      torusRef.current.rotation.z -= delta * 0.35;
      torusRef.current.rotation.x = 0.6 + Math.sin(t * 0.7) * 0.2;
    }
  });

  return (
    <group ref={orbitRef}>
      {/* Faceted Crystalline Octahedron (Monolith inspired) */}
      <Float speed={1.8} rotationIntensity={0.4} floatIntensity={0.7}>
        <mesh ref={crystalRef} position={[-2.15, 0.95, -0.35]}>
          <octahedronGeometry args={[0.36, 0]} />
          <meshStandardMaterial
            color="#38bdf8"
            emissive="#1d4ed8"
            emissiveIntensity={0.7}
            metalness={0.85}
            roughness={0.14}
          />
        </mesh>
      </Float>

      {/* Glossy Cube (Monobuild inspired) */}
      <Float speed={1.5} rotationIntensity={0.35} floatIntensity={0.65}>
        <mesh ref={cubeRef} position={[2.2, 1.0, 0.15]}>
          <boxGeometry args={[0.42, 0.42, 0.42]} />
          <meshStandardMaterial
            color="#1e3a8a"
            emissive="#3b82f6"
            emissiveIntensity={0.45}
            metalness={0.75}
            roughness={0.18}
          />
        </mesh>
      </Float>

      {/* Wireframe Torus Ring */}
      <Float speed={1.4} rotationIntensity={0.25} floatIntensity={0.55}>
        <mesh ref={torusRef} position={[2.0, -0.85, -0.6]}>
          <torusGeometry args={[0.42, 0.08, 16, 48]} />
          <meshStandardMaterial
            color="#60a5fa"
            emissive="#2563eb"
            emissiveIntensity={0.7}
            wireframe
          />
        </mesh>
      </Float>

      {/* Small Icosahedron accent */}
      <Float speed={2.1} rotationIntensity={0.5} floatIntensity={0.6}>
        <mesh position={[-1.95, -0.8, 0.55]}>
          <icosahedronGeometry args={[0.24, 0]} />
          <meshStandardMaterial
            color="#22d3ee"
            emissive="#0284c7"
            emissiveIntensity={0.65}
            metalness={0.65}
            roughness={0.25}
          />
        </mesh>
      </Float>

      {/* Subtle architectural plinth ring beneath the laptop */}
      <mesh position={[0, -1.08, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[1.65, 1.72, 64]} />
        <meshBasicMaterial color="#38bdf8" transparent opacity={0.28} />
      </mesh>
      <mesh position={[0, -1.08, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[2.3, 2.32, 64]} />
        <meshBasicMaterial color="#3b82f6" transparent opacity={0.16} />
      </mesh>
    </group>
  );
}

export default function HeroScene({ pointer }: HeroSceneProps) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0.85, 5.1], fov: 40 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      className="h-full w-full"
    >
      <ambientLight intensity={0.65} />
      <directionalLight position={[4, 6, 5]} intensity={1.7} color="#e0f2fe" />
      <pointLight position={[-4, 2, 3]} intensity={2.2} color="#3b82f6" />
      <pointLight position={[3, -2, 2]} intensity={1.4} color="#38bdf8" />

      <FloatingLaptop pointer={pointer} />
      <OrbitingShapes pointer={pointer} />

      <Sparkles
        count={48}
        scale={[7, 4.5, 4]}
        size={1.6}
        speed={0.35}
        opacity={0.55}
        color="#38bdf8"
      />
    </Canvas>
  );
}
