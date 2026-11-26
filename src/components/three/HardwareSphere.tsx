import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { createHardwareTextures } from "./proceduralTextures";

interface HardwareSphereProps {
  hovered: boolean;
  onHoverChange: (hovered: boolean) => void;
  onSelect: () => void;
  segments?: number;
}

export function HardwareSphere({
  hovered,
  onHoverChange,
  onSelect,
  segments = 64,
}: HardwareSphereProps) {
  const groupRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const nodesRef = useRef<THREE.Group>(null);
  const matRef = useRef<THREE.MeshStandardMaterial>(null);

  const textures = useMemo(() => createHardwareTextures(), []);

  useEffect(() => {
    return () => {
      textures.dispose();
    };
  }, [textures]);

  const sensorNodes = useMemo(() => {
    const pts: Array<[number, number, number]> = [];
    const count = 12;
    const radius = 1.48;
    for (let i = 0; i < count; i++) {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / count);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      pts.push([
        radius * Math.sin(phi) * Math.cos(theta),
        radius * Math.sin(phi) * Math.sin(theta),
        radius * Math.cos(phi),
      ]);
    }
    return pts;
  }, []);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    if (coreRef.current) {
      coreRef.current.rotation.y += dt * (hovered ? 0.24 : 0.12);
      coreRef.current.rotation.x += dt * 0.03;
    }
    if (ring1Ref.current) {
      ring1Ref.current.rotation.z += dt * (hovered ? 0.35 : 0.15);
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.x -= dt * (hovered ? 0.28 : 0.11);
    }
    if (nodesRef.current) {
      nodesRef.current.rotation.y -= dt * 0.08;
    }
    if (matRef.current) {
      const targetIntensity = hovered ? 1.5 : 0.72;
      matRef.current.emissiveIntensity +=
        (targetIntensity - matRef.current.emissiveIntensity) * 0.1;
    }
  });

  return (
    <group
      ref={groupRef}
      onPointerOver={(e) => {
        e.stopPropagation();
        document.body.style.cursor = "pointer";
        onHoverChange(true);
      }}
      onPointerOut={() => {
        document.body.style.cursor = "auto";
        onHoverChange(false);
      }}
      onClick={(e) => {
        e.stopPropagation();
        document.body.style.cursor = "auto";
        onSelect();
      }}
    >
      {/* Core engineered metallic sphere */}
      <mesh ref={coreRef} castShadow receiveShadow>
        <sphereGeometry args={[1.35, segments, segments]} />
        <meshStandardMaterial
          ref={matRef}
          color="#26272b"
          metalness={0.88}
          roughness={0.34}
          bumpMap={textures.bumpMap}
          bumpScale={0.055}
          roughnessMap={textures.roughnessMap}
          emissive="#f59e0b"
          emissiveMap={textures.emissiveMap}
          emissiveIntensity={0.72}
        />
      </mesh>

      {/* Precision mechanical outer gimbal ring 1 */}
      <mesh ref={ring1Ref} rotation={[Math.PI * 0.38, 0.2, 0]}>
        <torusGeometry args={[1.64, 0.018, 16, 128]} />
        <meshStandardMaterial
          color="#d4d4d8"
          metalness={0.95}
          roughness={0.22}
          emissive="#f59e0b"
          emissiveIntensity={hovered ? 0.45 : 0.12}
        />
      </mesh>

      {/* Precision mechanical outer gimbal ring 2 */}
      <mesh ref={ring2Ref} rotation={[-Math.PI * 0.28, -0.5, 0.4]}>
        <torusGeometry args={[1.82, 0.012, 12, 128]} />
        <meshStandardMaterial
          color="#a1a1aa"
          metalness={0.9}
          roughness={0.3}
          emissive="#ffffff"
          emissiveIntensity={hovered ? 0.28 : 0.06}
        />
      </mesh>

      {/* Embedded sensor/IC standoff pins orbiting shell */}
      <group ref={nodesRef}>
        {sensorNodes.map((pos, idx) => (
          <mesh key={idx} position={pos}>
            <boxGeometry args={[0.06, 0.06, 0.06]} />
            <meshStandardMaterial
              color={idx % 3 === 0 ? "#f59e0b" : "#e4e4e7"}
              metalness={0.8}
              roughness={0.2}
              emissive={idx % 3 === 0 ? "#f59e0b" : "#ffffff"}
              emissiveIntensity={hovered ? 0.9 : 0.3}
            />
          </mesh>
        ))}
      </group>
    </group>
  );
}
