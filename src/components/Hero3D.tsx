import React, { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { useTexture, Float, OrbitControls, Sphere } from "@react-three/drei";
import * as THREE from "three";
import dockerIcon    from "../assets/icons/dockericon.svg";
import awsIcon       from "../assets/icons/awsiconwhite.svg";
import pythonIcon    from "../assets/icons/pythonicon.svg";
import terraformIcon from "../assets/icons/terraformicon.svg";
import linuxIcon     from "../assets/icons/linuxicon.svg";
import githubIcon    from "../assets/icons/githubicon.svg";

const ICONS = [
  { path: dockerIcon,    label: "Docker" },
  { path: awsIcon,       label: "AWS" },
  { path: pythonIcon,    label: "Python" },
  { path: terraformIcon, label: "Terraform" },
  { path: linuxIcon,     label: "Linux" },
  { path: githubIcon,    label: "GitHub" },
];

function IconOrb({ texturePath, index, total }: { texturePath: string; index: number; total: number }) {
  const meshRef = useRef<THREE.Mesh>(null!);
  const texture = useTexture(texturePath);

  const angle = (index / total) * Math.PI * 2;
  const radius = 2.2;
  const speed = 0.25 + index * 0.04;
  const yOffset = Math.sin(angle) * 0.6;

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime() * speed + angle;
    meshRef.current.position.x = Math.cos(t) * radius;
    meshRef.current.position.z = Math.sin(t) * radius;
    meshRef.current.position.y = Math.sin(t * 0.7) * 0.8 + yOffset;
    meshRef.current.rotation.y += 0.01;
  });

  return (
    <mesh ref={meshRef}>
      <planeGeometry args={[0.7, 0.7]} />
      <meshStandardMaterial map={texture} transparent alphaTest={0.1} side={THREE.DoubleSide} />
    </mesh>
  );
}

function CoreSphere() {
  const meshRef = useRef<THREE.Mesh>(null!);
  useFrame(({ clock }) => {
    meshRef.current.rotation.y = clock.getElapsedTime() * 0.15;
    meshRef.current.rotation.x = Math.sin(clock.getElapsedTime() * 0.1) * 0.2;
  });

  return (
    <Float speed={2} rotationIntensity={0.3} floatIntensity={0.5}>
      <Sphere ref={meshRef} args={[0.9, 64, 64]}>
        <meshStandardMaterial
          color="#1a2238"
          emissive="#ff6a3d"
          emissiveIntensity={0.12}
          roughness={0.3}
          metalness={0.8}
          wireframe={false}
        />
      </Sphere>
      {/* wireframe overlay */}
      <Sphere args={[0.92, 24, 24]}>
        <meshStandardMaterial
          color="#9daaf2"
          wireframe
          transparent
          opacity={0.15}
        />
      </Sphere>
    </Float>
  );
}

function OrbitRing() {
  const geom = useMemo(() => {
    const g = new THREE.TorusGeometry(2.2, 0.01, 8, 120);
    return g;
  }, []);

  return (
    <mesh geometry={geom} rotation={[Math.PI / 2, 0.3, 0]}>
      <meshStandardMaterial color="#9daaf2" transparent opacity={0.18} />
    </mesh>
  );
}

const Scene: React.FC = () => (
  <>
    <ambientLight intensity={0.6} />
    <pointLight position={[4, 4, 4]} intensity={1.2} color="#ff6a3d" />
    <pointLight position={[-4, -2, -4]} intensity={0.6} color="#9daaf2" />
    <CoreSphere />
    <OrbitRing />
    {ICONS.map((ic, i) => (
      <IconOrb key={ic.label} texturePath={ic.path} index={i} total={ICONS.length} />
    ))}
    <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.4} />
  </>
);

const Hero3D: React.FC = () => (
  <div className="w-full h-full min-h-[38rem]">
    <Canvas
      camera={{ position: [0, 0.5, 5.5], fov: 45 }}
      gl={{ antialias: true, alpha: true }}
      style={{ background: "transparent" }}
    >
      <React.Suspense fallback={null}>
        <Scene />
      </React.Suspense>
    </Canvas>
  </div>
);

export default Hero3D;
