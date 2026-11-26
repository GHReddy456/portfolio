import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { createSoftwareTextures } from "./proceduralTextures";

interface SoftwareSphereProps {
  hovered: boolean;
  onHoverChange: (hovered: boolean) => void;
  onSelect: () => void;
  segments?: number;
}

export function SoftwareSphere({
  hovered,
  onHoverChange,
  onSelect,
  segments = 64,
}: SoftwareSphereProps) {
  const groupRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const latticeRef = useRef<THREE.Group>(null);
  const matRef = useRef<THREE.MeshPhysicalMaterial>(null);

  const textures = useMemo(() => createSoftwareTextures(), []);

  // Build neural geodesic wireframe + vertex point positions once
  const { nodePositions, lineGeometry } = useMemo(() => {
    const ico = new THREE.IcosahedronGeometry(1.58, 2);
    const posAttr = ico.getAttribute("position");
    const uniqueVerts: THREE.Vector3[] = [];
    const seen = new Set<string>();

    for (let i = 0; i < posAttr.count; i++) {
      const vx = posAttr.getX(i);
      const vy = posAttr.getY(i);
      const vz = posAttr.getZ(i);
      const key = `${vx.toFixed(3)},${vy.toFixed(3)},${vz.toFixed(3)}`;
      if (!seen.has(key)) {
        seen.add(key);
        uniqueVerts.push(new THREE.Vector3(vx, vy, vz));
      }
    }

    const linePts: number[] = [];
    for (let i = 0; i < uniqueVerts.length; i++) {
      const a = uniqueVerts[i]!;
      for (let j = i + 1; j < uniqueVerts.length; j++) {
        const b = uniqueVerts[j]!;
        if (a.distanceTo(b) < 0.92) {
          linePts.push(a.x, a.y, a.z, b.x, b.y, b.z);
        }
      }
    }

    const lGeo = new THREE.BufferGeometry();
    lGeo.setAttribute("position", new THREE.Float32BufferAttribute(linePts, 3));

    const pArr = new Float32Array(uniqueVerts.length * 3);
    uniqueVerts.forEach((v, idx) => {
      pArr[idx * 3] = v.x;
      pArr[idx * 3 + 1] = v.y;
      pArr[idx * 3 + 2] = v.z;
    });

    ico.dispose();
    return { nodePositions: pArr, lineGeometry: lGeo };
  }, []);

  const pointsGeometry = useMemo(() => {
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute("position", new THREE.BufferAttribute(nodePositions, 3));
    return pGeo;
  }, [nodePositions]);

  useEffect(() => {
    return () => {
      textures.dispose();
      lineGeometry.dispose();
      pointsGeometry.dispose();
    };
  }, [textures, lineGeometry, pointsGeometry]);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    if (coreRef.current) {
      coreRef.current.rotation.y -= dt * (hovered ? 0.25 : 0.13);
      coreRef.current.rotation.z += dt * 0.04;
    }
    if (latticeRef.current) {
      latticeRef.current.rotation.y += dt * (hovered ? 0.2 : 0.09);
      latticeRef.current.rotation.x += dt * 0.05;
    }
    if (matRef.current) {
      const targetIntensity = hovered ? 1.8 : 1.0;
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
      {/* Obsidian computational core with glossy clearcoat and neural pathways */}
      <mesh ref={coreRef}>
        <sphereGeometry args={[1.35, segments, segments]} />
        <meshPhysicalMaterial
          ref={matRef}
          color="#0a0e1a"
          metalness={0.2}
          roughness={0.18}
          clearcoat={0.95}
          clearcoatRoughness={0.12}
          roughnessMap={textures.roughnessMap}
          emissive="#ffffff"
          emissiveMap={textures.emissiveMap}
          emissiveIntensity={1.0}
        />
      </mesh>

      {/* Outer neural synaptic network lattice */}
      <group ref={latticeRef}>
        <lineSegments geometry={lineGeometry}>
          <lineBasicMaterial
            color={hovered ? "#60a5fa" : "#3b82f6"}
            transparent
            opacity={hovered ? 0.45 : 0.22}
          />
        </lineSegments>
        <points geometry={pointsGeometry}>
          <pointsMaterial
            color={hovered ? "#ffffff" : "#8b5cf6"}
            size={hovered ? 0.048 : 0.036}
            sizeAttenuation
            transparent
            opacity={hovered ? 0.95 : 0.72}
          />
        </points>
      </group>
    </group>
  );
}
