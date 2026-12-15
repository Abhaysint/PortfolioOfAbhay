"use client";

import React, { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Html } from "@react-three/drei";
import * as THREE from "three";

interface TopologyNode {
  id: string;
  label: string;
  position: [number, number, number];
  color: string;
}

const NODES: TopologyNode[] = [
  { id: "sup", label: "Meta-Supervisor", position: [-2.2, 0.2, 0], color: "#22d3ee" },
  { id: "react", label: "7+ ReAct Agents", position: [0, 1.35, 0.5], color: "#c084fc" },
  { id: "rag", label: "HANA 3072-D RAG", position: [0, 0, -0.7], color: "#22d3ee" },
  { id: "odata", label: "S/4HANA OData", position: [0, -1.35, 0.4], color: "#34d399" },
  { id: "cache", label: "<100ms Cache", position: [2.2, 0.1, 0], color: "#10b981" },
];

const EDGES: [number, number][] = [
  [0, 1],
  [0, 2],
  [0, 3],
  [1, 4],
  [2, 4],
  [3, 4],
];

function TopologyScene() {
  const groupRef = useRef<THREE.Group>(null);
  const pulseRefs = useRef<(THREE.Mesh | null)[]>([]);

  const lines = useMemo(() => {
    const material = new THREE.LineBasicMaterial({
      color: "#22d3ee",
      transparent: true,
      opacity: 0.35,
    });
    return EDGES.map(([a, b]) => {
      const geo = new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(...NODES[a].position),
        new THREE.Vector3(...NODES[b].position),
      ]);
      return new THREE.Line(geo, material);
    });
  }, []);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(t * 0.25) * 0.22;
      groupRef.current.rotation.x = Math.cos(t * 0.2) * 0.08;
    }

    EDGES.forEach(([a, b], idx) => {
      const mesh = pulseRefs.current[idx];
      if (!mesh) return;
      const progress = (t * 0.45 + idx * 0.18) % 1;
      const start = NODES[a].position;
      const end = NODES[b].position;
      mesh.position.set(
        start[0] + (end[0] - start[0]) * progress,
        start[1] + (end[1] - start[1]) * progress,
        start[2] + (end[2] - start[2]) * progress
      );
    });
  });

  return (
    <group ref={groupRef}>
      {lines.map((lineObj, idx) => (
        <primitive key={idx} object={lineObj} />
      ))}

      {EDGES.map((_, idx) => (
        <mesh
          key={`pulse-${idx}`}
          ref={(el) => {
            pulseRefs.current[idx] = el;
          }}
        >
          <sphereGeometry args={[0.06, 12, 12]} />
          <meshBasicMaterial color="#10b981" />
        </mesh>
      ))}

      {NODES.map((node) => (
        <group key={node.id} position={node.position}>
          <mesh>
            <sphereGeometry args={[0.18, 24, 24]} />
            <meshStandardMaterial
              color={node.color}
              emissive={node.color}
              emissiveIntensity={0.65}
              roughness={0.25}
              metalness={0.5}
            />
          </mesh>
          <Html
            position={[0, 0.34, 0]}
            center
            distanceFactor={8}
            style={{ pointerEvents: "none" }}
          >
            <span className="whitespace-nowrap rounded border border-[#1B2230] bg-[#07090D]/90 px-2 py-0.5 font-mono text-[10px] text-slate-200 shadow-sm">
              {node.label}
            </span>
          </Html>
        </group>
      ))}
    </group>
  );
}

const AgentTopologyCanvas = () => {
  return (
    <div className="w-full h-[270px] sm:h-[310px] rounded-lg bg-[#05070B] border border-[#1B2230] overflow-hidden relative">
      <Canvas
        dpr={[1, 2]}
        camera={{ position: [0, 0.2, 5.4], fov: 44 }}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.6} />
        <pointLight position={[4, 4, 4]} intensity={1.4} color="#22d3ee" />
        <pointLight position={[-4, -3, 2]} intensity={1.1} color="#c084fc" />
        <TopologyScene />
        <OrbitControls enableZoom={false} enablePan={false} autoRotate={false} />
      </Canvas>
      <div className="pointer-events-none absolute bottom-2 right-3 font-mono text-[10px] text-slate-500">
        drag to orbit
      </div>
    </div>
  );
};

export default AgentTopologyCanvas;
