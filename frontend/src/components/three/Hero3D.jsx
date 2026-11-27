import React, { useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';
import { webglAvailable, prefersReducedMotion } from '../../lib/webgl.js';

function GlassCube({ position, size, color, speed }) {
  const ref = useRef();
  useFrame((state) => {
    const t = state.clock.elapsedTime;
    ref.current.rotation.x = t * 0.12 * speed + position[0];
    ref.current.rotation.y = t * 0.16 * speed + position[1];
  });
  return (
    <Float speed={1.1} rotationIntensity={0.25} floatIntensity={0.9}>
      <mesh ref={ref} position={position}>
        <boxGeometry args={[size, size, size]} />
        <meshPhysicalMaterial color={color} transparent opacity={0.32} roughness={0.12} metalness={0.1} clearcoat={1} clearcoatRoughness={0.2} />
      </mesh>
      <mesh position={position} scale={1.001}>
        <boxGeometry args={[size, size, size]} />
        <meshBasicMaterial color={color} wireframe transparent opacity={0.16} />
      </mesh>
    </Float>
  );
}

function DataCore() {
  const core = useRef();
  const shell = useRef();
  const ring = useRef();
  useFrame((state) => {
    const t = state.clock.elapsedTime;
    core.current.rotation.y = t * 0.25;
    core.current.rotation.x = t * 0.1;
    shell.current.rotation.y = -t * 0.18;
    shell.current.rotation.x = t * 0.07;
    ring.current.rotation.z = t * 0.35;
    ring.current.rotation.x = Math.PI / 2.6;
  });
  return (
    <group>
      <mesh ref={core}>
        <icosahedronGeometry args={[1.05, 1]} />
        <meshPhysicalMaterial color="#7d75ff" transparent opacity={0.55} roughness={0.15} metalness={0.2} clearcoat={1} emissive="#3b2fd6" emissiveIntensity={0.35} flatShading />
      </mesh>
      <mesh ref={shell}>
        <icosahedronGeometry args={[1.28, 1]} />
        <meshBasicMaterial color="#4dd8f5" wireframe transparent opacity={0.22} />
      </mesh>
      <mesh ref={ring}>
        <torusGeometry args={[1.85, 0.02, 8, 90]} />
        <meshBasicMaterial color="#8f8bff" transparent opacity={0.5} />
      </mesh>
      <mesh rotation={[Math.PI / 2.4, 0.4, 0]}>
        <torusGeometry args={[2.25, 0.012, 8, 90]} />
        <meshBasicMaterial color="#4dd8f5" transparent opacity={0.3} />
      </mesh>
    </group>
  );
}

function Particles({ count = 260 }) {
  const ref = useRef();
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 11;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 6.5;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 4 - 0.5;
    }
    return arr;
  }, [count]);
  useFrame((state) => {
    ref.current.rotation.y = state.clock.elapsedTime * 0.02;
  });
  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.045} color="#7fd8f5" transparent opacity={0.75} sizeAttenuation depthWrite={false} />
    </points>
  );
}

function NetworkLines() {
  const geometry = useMemo(() => {
    const nodes = [
      [-3.4, 1.4, -0.6], [-1.8, 2.1, 0.4], [2.6, 1.7, -0.4], [3.6, 0.4, 0.6],
      [-3.2, -1.5, 0.3], [3.3, -1.6, -0.3], [0.4, -2.1, 0.8], [-0.6, 2.4, -0.8],
    ];
    const pairs = [[0, 1], [1, 7], [2, 3], [3, 5], [4, 6], [0, 4], [2, 5], [1, 2], [6, 5]];
    const pts = [];
    pairs.forEach(([a, b]) => { pts.push(...nodes[a], ...nodes[b]); });
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
    return g;
  }, []);
  return <lineSegments geometry={geometry}><lineBasicMaterial color="#6f82cf" transparent opacity={0.45} /></lineSegments>;
}

function Rig() {
  useFrame((state) => {
    const { x, y } = state.pointer;
    state.camera.position.x = THREE.MathUtils.damp(state.camera.position.x, x * 0.9, 2, 0.016);
    state.camera.position.y = THREE.MathUtils.damp(state.camera.position.y, y * 0.55 + 0.1, 2, 0.016);
    state.camera.lookAt(0, 0, 0);
  });
  return null;
}

export default function Hero3D() {
  const [failed, setFailed] = useState(false);
  const reduced = prefersReducedMotion();
  if (!webglAvailable() || failed) {
    return (
      <div className="hero3d-fallback" aria-hidden="true">
        <div className="fallback-orb orb-a" /><div className="fallback-orb orb-b" />
        <div className="fallback-core">A<span>V</span></div>
      </div>
    );
  }
  return (
    <div className="hero3d-wrap" aria-hidden="true">
      <Canvas
        dpr={[1, 1.75]}
        camera={{ position: [0, 0.1, 9], fov: 45 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        onCreated={({ gl }) => { gl.setClearColor(0x000000, 0); }}
        onError={() => setFailed(true)}
        frameloop={reduced ? 'demand' : 'always'}
      >
        <ambientLight intensity={0.55} />
        <pointLight position={[5, 4, 4]} intensity={26} color="#7d75ff" />
        <pointLight position={[-5, -2, 3]} intensity={18} color="#4dd8f5" />
        <pointLight position={[0, 3, -3]} intensity={10} color="#a5f3d3" />
        <Rig />
        <DataCore />
        <Particles count={typeof window !== 'undefined' && window.innerWidth < 700 ? 140 : 260} />
        <NetworkLines />
        <GlassCube position={[-3.1, 1.5, -0.4]} size={0.85} color="#8f8bff" speed={1} />
        <GlassCube position={[3.2, 1.35, -0.6]} size={0.65} color="#4dd8f5" speed={1.3} />
        <GlassCube position={[-3.5, -1.6, 0.2]} size={0.55} color="#4dd8f5" speed={0.8} />
        <GlassCube position={[3.4, -1.5, 0.1]} size={0.95} color="#7d75ff" speed={0.7} />
        <GlassCube position={[0.2, 2.5, -1]} size={0.45} color="#a5f3d3" speed={1.5} />
      </Canvas>
    </div>
  );
}
