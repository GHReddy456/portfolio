import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface HumanEyeProps {
  /** 0 = hidden, 0..1 = emerging -> iris focus -> pupil dilation -> entry */
  eyeProgressRef: React.MutableRefObject<number>;
  segments?: number;
}

const EYE_VERTEX = `
varying vec2 vUv;
varying vec3 vNormal;
varying vec3 vViewPosition;
varying vec3 vLocalPos;

void main() {
  vUv = uv;
  vLocalPos = position;
  vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
  vViewPosition = -mvPosition.xyz;
  vNormal = normalize(normalMatrix * normal);
  gl_Position = projectionMatrix * mvPosition;
}
`;

const EYE_FRAGMENT = `
precision highp float;

varying vec2 vUv;
varying vec3 vNormal;
varying vec3 vViewPosition;
varying vec3 vLocalPos;

uniform float uTime;
uniform float uPupilRadius;
uniform float uOpacity;
uniform vec2 uGaze;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 5; i++) {
    v += a * noise(p);
    p *= 2.05;
    a *= 0.5;
  }
  return v;
}

void main() {
  if (uOpacity <= 0.005) discard;

  vec3 N = normalize(vNormal);
  vec3 V = normalize(vViewPosition);

  // Project front hemisphere coordinates onto anatomical eye plane
  vec3 localN = normalize(vLocalPos);
  vec2 eyePlane = localN.xy - uGaze * 0.04;
  float r = length(eyePlane);
  float angle = atan(eyePlane.y, eyePlane.x);

  float irisOuter = 0.44;
  float pupilR = clamp(uPupilRadius, 0.08, 0.425);

  // Sclera base with subtle organic micro-capillaries & corner shadowing
  float cornerShadow = smoothstep(0.45, 0.98, r);
  float veins = fbm(vec2(angle * 4.5, r * 12.0 + 3.0));
  float veinLine = smoothstep(0.66, 0.72, veins) * smoothstep(0.44, 0.78, r) * (1.0 - smoothstep(0.86, 0.98, r));
  vec3 scleraBase = mix(vec3(0.86, 0.87, 0.89), vec3(0.45, 0.42, 0.44), cornerShadow * 0.7);
  scleraBase = mix(scleraBase, vec3(0.68, 0.34, 0.34), veinLine * 0.45);

  // Realistic multi-layered iris stroma, radial fibers, collarette & crypts
  float irisNorm = clamp((r - pupilR) / max(irisOuter - pupilR, 0.001), 0.0, 1.0);
  float radialAngle = angle * 26.0 + fbm(vec2(angle * 6.0, r * 16.0)) * 2.2;
  float fiber1 = fbm(vec2(radialAngle, irisNorm * 4.2));
  float fiber2 = fbm(vec2(angle * 52.0, irisNorm * 7.5 + 8.3));
  float crypts = smoothstep(0.56, 0.74, fbm(vec2(angle * 15.0 + 2.0, irisNorm * 10.0)));

  // Collarette wavy ring separating pupillary zone and ciliary zone
  float collarettePos = 0.28 + 0.04 * sin(angle * 11.0 + fiber1 * 3.0);
  float collarette = exp(-pow((irisNorm - collarettePos) * 14.0, 2.0));

  // Iris palette: deep cool slate outer, silver-blue fibers, subtle warm amber inner heterochromia
  vec3 outerIris = vec3(0.08, 0.14, 0.22);
  vec3 midIris = vec3(0.24, 0.42, 0.58);
  vec3 brightFiber = vec3(0.62, 0.76, 0.88);
  vec3 amberInner = vec3(0.66, 0.44, 0.22);

  vec3 irisCol = mix(outerIris, midIris, fiber1 * 0.85 + 0.15);
  irisCol = mix(irisCol, brightFiber, smoothstep(0.54, 0.86, fiber2) * 0.65);
  irisCol = mix(irisCol, amberInner, (1.0 - smoothstep(0.0, 0.42, irisNorm)) * 0.68);
  irisCol += vec3(0.18, 0.16, 0.12) * collarette * 0.55;
  irisCol *= 1.0 - crypts * 0.38;

  // Limbal dark ring around iris edge
  float limbus = smoothstep(0.84, 1.0, irisNorm);
  irisCol = mix(irisCol, vec3(0.04, 0.06, 0.09), limbus * 0.82);

  // Combine pupil -> iris -> sclera seamlessly
  float isPupil = 1.0 - smoothstep(pupilR - 0.012, pupilR + 0.012, r);
  float isIris = (1.0 - smoothstep(irisOuter - 0.022, irisOuter + 0.018, r)) * (1.0 - isPupil);

  vec3 surfaceCol = scleraBase;
  surfaceCol = mix(surfaceCol, irisCol, isIris);
  surfaceCol = mix(surfaceCol, vec3(0.005, 0.005, 0.008), isPupil);

  // Subtle caustic light bounce on opposite side of iris from key light
  vec3 lightDir = normalize(vec3(0.45, 0.55, 0.75));
  float diffuse = max(dot(N, lightDir), 0.0);
  float rim = pow(1.0 - max(dot(N, V), 0.0), 3.0);

  // Sharp corneal softbox specular catchlights + secondary rim reflection
  vec3 H = normalize(lightDir + V);
  float specKey = pow(max(dot(N, H), 0.0), 180.0);
  vec3 fillDir = normalize(vec3(-0.6, -0.35, 0.72));
  vec3 H2 = normalize(fillDir + V);
  float specFill = pow(max(dot(N, H2), 0.0), 90.0);

  // Dim corneal catchlights slightly as camera plunges deep inside pupil
  float pupilEntryFade = 1.0 - smoothstep(0.32, 0.42, uPupilRadius);

  vec3 lit = surfaceCol * (0.28 + 0.76 * diffuse);
  lit += vec3(0.16, 0.22, 0.32) * rim * 0.32 * pupilEntryFade;
  lit += vec3(1.0, 0.99, 0.96) * specKey * 0.95 * pupilEntryFade;
  lit += vec3(0.55, 0.72, 0.96) * specFill * 0.28 * pupilEntryFade;

  // Anterior lid curvature shadow across top & bottom edge
  float lidShadow = smoothstep(0.45, 0.96, abs(localN.y));
  lit *= 1.0 - lidShadow * 0.72;

  gl_FragColor = vec4(lit, uOpacity);
}
`;

export function HumanEye({ eyeProgressRef, segments = 64 }: HumanEyeProps) {
  const groupRef = useRef<THREE.Group>(null);
  const eyeMeshRef = useRef<THREE.Mesh>(null);
  const upperLidRef = useRef<THREE.Mesh>(null);
  const lowerLidRef = useRef<THREE.Mesh>(null);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uPupilRadius: { value: 0.13 },
      uOpacity: { value: 0 },
      uGaze: { value: new THREE.Vector2(0, 0) },
    }),
    []
  );

  const eyeMaterial = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: EYE_VERTEX,
        fragmentShader: EYE_FRAGMENT,
        uniforms,
        transparent: true,
        depthWrite: true,
      }),
    [uniforms]
  );

  useEffect(() => {
    return () => {
      eyeMaterial.dispose();
    };
  }, [eyeMaterial]);

  useFrame((state) => {
    const p = eyeProgressRef.current; // 0 -> 1 across the eye scene
    uniforms.uTime.value = state.clock.elapsedTime;

    // Subtle pointer-reactive micro gaze before entry
    const gazeWeight = Math.max(0, 1 - p * 1.6);
    uniforms.uGaze.value.x +=
      (state.pointer.x * 0.45 * gazeWeight - uniforms.uGaze.value.x) * 0.08;
    uniforms.uGaze.value.y +=
      (state.pointer.y * 0.35 * gazeWeight - uniforms.uGaze.value.y) * 0.08;

    // Fade in cleanly as spheres converge
    const visibility = THREE.MathUtils.smoothstep(p, 0.02, 0.25);
    // Fade out at very end inside pupil pitch black
    const exitFade = 1 - THREE.MathUtils.smoothstep(p, 0.88, 1.0);
    uniforms.uOpacity.value = visibility * exitFade;

    // Pupil dilates continuously as visitor scrolls closer into the mind
    const dilated = THREE.MathUtils.lerp(
      0.125,
      0.42,
      THREE.MathUtils.smoothstep(p, 0.2, 0.88)
    );
    uniforms.uPupilRadius.value = dilated;

    if (groupRef.current) {
      groupRef.current.visible = p > 0.01 && p < 0.995;
      const baseScale = THREE.MathUtils.lerp(
        0.55,
        1.15,
        THREE.MathUtils.smoothstep(p, 0.02, 0.4)
      );
      // Enlarge dramatically during final pupil entry
      const plungeScale = THREE.MathUtils.lerp(
        1,
        3.4,
        THREE.MathUtils.smoothstep(p, 0.55, 0.98)
      );
      groupRef.current.scale.setScalar(baseScale * plungeScale);
    }

    if (eyeMeshRef.current) {
      eyeMeshRef.current.rotation.y = uniforms.uGaze.value.x * 0.22;
      eyeMeshRef.current.rotation.x = -uniforms.uGaze.value.y * 0.16;
    }

    // Upper and lower eyelids widen cleanly as camera approaches
    const lidOpen = THREE.MathUtils.lerp(
      0.72,
      1.32,
      THREE.MathUtils.smoothstep(p, 0.08, 0.65)
    );
    if (upperLidRef.current) {
      upperLidRef.current.position.y = lidOpen;
      upperLidRef.current.rotation.x = -0.35 - p * 0.35;
    }
    if (lowerLidRef.current) {
      lowerLidRef.current.position.y = -lidOpen * 0.98;
      lowerLidRef.current.rotation.x = 0.35 + p * 0.35;
    }
  });

  return (
    <group ref={groupRef} position={[0, 0, 0]} visible={false}>
      <mesh ref={eyeMeshRef} material={eyeMaterial}>
        <sphereGeometry args={[1.45, segments, segments]} />
      </mesh>

      {/* Outer translucent corneal gloss dome for realistic specular depth */}
      <mesh>
        <sphereGeometry args={[1.465, segments, segments]} />
        <meshPhysicalMaterial
          transparent
          opacity={0.14}
          roughness={0.04}
          metalness={0.05}
          clearcoat={1}
          clearcoatRoughness={0.05}
          color="#ffffff"
          depthWrite={false}
        />
      </mesh>

      {/* Sculpted upper eyelid contour shadow */}
      <mesh ref={upperLidRef} position={[0, 0.85, 0.65]}>
        <torusGeometry args={[1.42, 0.34, 24, 64, Math.PI]} />
        <meshStandardMaterial
          color="#0e0d0d"
          roughness={0.85}
          metalness={0.05}
        />
      </mesh>

      {/* Sculpted lower eyelid contour shadow */}
      <mesh ref={lowerLidRef} position={[0, -0.85, 0.65]} rotation={[0, 0, Math.PI]}>
        <torusGeometry args={[1.42, 0.32, 24, 64, Math.PI]} />
        <meshStandardMaterial
          color="#0d0c0c"
          roughness={0.88}
          metalness={0.05}
        />
      </mesh>
    </group>
  );
}
