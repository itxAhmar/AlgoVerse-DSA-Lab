import React, { useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { webglAvailable } from '../../lib/webgl.js';

// Stylised glass guide inspired by Muse: a friendly robot head, NOT a human.
// Eyes track the pointer, it blinks, looks around, and changes expression.
// mood: 'neutral' | 'thinking' | 'happy' | 'wow'
const MOODS = {
  neutral: { mouthArc: Math.PI * 0.85, mouthScale: 1, mouthY: -0.28, browY: 0, browTilt: 0, cheek: 0 },
  thinking: { mouthArc: Math.PI * 0.35, mouthScale: 0.8, mouthY: -0.3, mouthX: 0.1, browY: 0.02, browTilt: 0.18, cheek: 0 },
  happy: { mouthArc: Math.PI * 1.05, mouthScale: 1.3, mouthY: -0.24, browY: 0.07, browTilt: -0.12, cheek: 1 },
  wow: { mouthArc: Math.PI * 2, mouthScale: 0.62, mouthY: -0.3, browY: 0.14, browTilt: -0.25, cheek: 0.7 },
};

function GuideHead({ mood }) {
  const head = useRef();
  const pupils = useRef();
  const eyes = useRef();
  const mouth = useRef();
  const browL = useRef();
  const browR = useRef();
  const cfg = MOODS[mood] || MOODS.neutral;

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    const { x, y } = state.pointer;
    // Gentle float + look toward the pointer (the active work area).
    head.current.position.y = Math.sin(t * 1.1) * 0.06;
    head.current.rotation.y = THREE.MathUtils.damp(head.current.rotation.y, x * 0.35, 4, 0.016);
    head.current.rotation.x = THREE.MathUtils.damp(head.current.rotation.x, -y * 0.22, 4, 0.016);
    // Pupils follow the pointer, clamped so they stay inside the eyes.
    pupils.current.position.x = THREE.MathUtils.damp(pupils.current.position.x, x * 0.055, 6, 0.016);
    pupils.current.position.y = THREE.MathUtils.damp(pupils.current.position.y, y * 0.04, 6, 0.016);
    // Blink: brief eye squash every few seconds.
    const blink = (t % 3.7) < 0.13 ? 0.12 : 1;
    eyes.current.scale.y = THREE.MathUtils.damp(eyes.current.scale.y, blink, 18, 0.016);
    // Idle look-around when the pointer is still.
    if (Math.abs(x) < 0.05 && Math.abs(y) < 0.05) {
      pupils.current.position.x = Math.sin(t * 0.5) * 0.02;
    }
    mouth.current.scale.setScalar(THREE.MathUtils.damp(mouth.current.scale.x, cfg.mouthScale, 6, 0.016));
    browL.current.position.y = THREE.MathUtils.damp(browL.current.position.y, 0.52 + cfg.browY, 6, 0.016);
    browR.current.position.y = THREE.MathUtils.damp(browR.current.position.y, 0.52 + cfg.browY, 6, 0.016);
    browL.current.rotation.z = THREE.MathUtils.damp(browL.current.rotation.z, cfg.browTilt, 6, 0.016);
    browR.current.rotation.z = THREE.MathUtils.damp(browR.current.rotation.z, -cfg.browTilt, 6, 0.016);
  });

  return (
    <group ref={head}>
      {/* antenna */}
      <mesh position={[0, 1.28, 0]}>
        <cylinderGeometry args={[0.03, 0.03, 0.35, 12]} />
        <meshStandardMaterial color="#8f8bff" roughness={0.3} metalness={0.4} />
      </mesh>
      <mesh position={[0, 1.5, 0]}>
        <sphereGeometry args={[0.09, 20, 20]} />
        <meshStandardMaterial color="#4dd8f5" emissive="#4dd8f5" emissiveIntensity={1.6} roughness={0.2} />
      </mesh>
      {/* ears */}
      <mesh position={[-1.02, 0.05, 0]}><sphereGeometry args={[0.13, 16, 16]} /><meshStandardMaterial color="#6c63ff" roughness={0.3} metalness={0.3} /></mesh>
      <mesh position={[1.02, 0.05, 0]}><sphereGeometry args={[0.13, 16, 16]} /><meshStandardMaterial color="#6c63ff" roughness={0.3} metalness={0.3} /></mesh>
      {/* glass head */}
      <mesh scale={[1, 1.12, 0.92]}>
        <sphereGeometry args={[1, 48, 48]} />
        <meshPhysicalMaterial color="#8f8bff" transparent opacity={0.5} roughness={0.12} metalness={0.05} clearcoat={1} clearcoatRoughness={0.15} />
      </mesh>
      {/* dark visor face */}
      <mesh position={[0, 0.02, 0.42]} scale={[0.82, 0.92, 0.5]}>
        <sphereGeometry args={[1, 48, 48]} />
        <meshPhysicalMaterial color="#0d1430" roughness={0.18} metalness={0.35} clearcoat={0.8} />
      </mesh>
      {/* eyes */}
      <group ref={eyes}>
        <mesh position={[-0.33, 0.18, 0.78]}><sphereGeometry args={[0.17, 24, 24]} /><meshStandardMaterial color="#eafcff" emissive="#bfefff" emissiveIntensity={0.5} roughness={0.15} /></mesh>
        <mesh position={[0.33, 0.18, 0.78]}><sphereGeometry args={[0.17, 24, 24]} /><meshStandardMaterial color="#eafcff" emissive="#bfefff" emissiveIntensity={0.5} roughness={0.15} /></mesh>
        <group ref={pupils}>
          <mesh position={[-0.33, 0.18, 0.9]}><sphereGeometry args={[0.085, 20, 20]} /><meshStandardMaterial color="#0b1020" roughness={0.1} /></mesh>
          <mesh position={[0.33, 0.18, 0.9]}><sphereGeometry args={[0.085, 20, 20]} /><meshStandardMaterial color="#0b1020" roughness={0.1} /></mesh>
        </group>
      </group>
      {/* brows */}
      <mesh ref={browL} position={[-0.33, 0.52, 0.82]} rotation={[0.15, 0, 0]}>
        <boxGeometry args={[0.26, 0.045, 0.05]} />
        <meshStandardMaterial color="#c9c5ff" roughness={0.3} />
      </mesh>
      <mesh ref={browR} position={[0.33, 0.52, 0.82]} rotation={[0.15, 0, 0]}>
        <boxGeometry args={[0.26, 0.045, 0.05]} />
        <meshStandardMaterial color="#c9c5ff" roughness={0.3} />
      </mesh>
      {/* cheeks (happy / wow) */}
      <mesh position={[-0.58, -0.14, 0.72]} visible={cfg.cheek > 0}>
        <sphereGeometry args={[0.09, 16, 16]} />
        <meshStandardMaterial color="#a5f3d3" transparent opacity={0.55 * cfg.cheek} emissive="#a5f3d3" emissiveIntensity={0.4} />
      </mesh>
      <mesh position={[0.58, -0.14, 0.72]} visible={cfg.cheek > 0}>
        <sphereGeometry args={[0.09, 16, 16]} />
        <meshStandardMaterial color="#a5f3d3" transparent opacity={0.55 * cfg.cheek} emissive="#a5f3d3" emissiveIntensity={0.4} />
      </mesh>
      {/* mouth */}
      <mesh ref={mouth} position={[cfg.mouthX || 0, cfg.mouthY, 0.86]} rotation={[0, 0, Math.PI]}>
        <torusGeometry args={[0.22, 0.035, 10, 32, cfg.mouthArc]} />
        <meshStandardMaterial color="#4dd8f5" emissive="#4dd8f5" emissiveIntensity={0.9} roughness={0.2} />
      </mesh>
    </group>
  );
}

// --- 2D fallback (no WebGL): same character as SVG, pupils follow the mouse ---
function GuideFallback({ mood }) {
  const [look, setLook] = useState({ x: 0, y: 0 });
  const cfg = MOODS[mood] || MOODS.neutral;
  const mouthD =
    mood === 'wow' ? 'M 88 108 a 12 12 0 1 1 24 0 a 12 12 0 1 1 -24 0'
    : mood === 'thinking' ? 'M 96 112 q 8 -3 16 0'
    : mood === 'happy' ? 'M 84 104 q 16 16 32 0'
    : 'M 88 106 q 12 10 24 0';
  return (
    <div
      className="guide-fallback"
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        setLook({ x: ((e.clientX - r.left) / r.width - 0.5) * 2, y: ((e.clientY - r.top) / r.height - 0.5) * 2 });
      }}
      onMouseLeave={() => setLook({ x: 0, y: 0 })}
    >
      <svg viewBox="0 0 200 200" role="img" aria-label="Muse, the AlgoVerse guide">
        <circle cx="100" cy="100" r="62" fill="rgba(143,139,255,.28)" stroke="#8f8bff" strokeWidth="2" />
        <circle cx="100" cy="100" r="52" fill="#0d1430" />
        <circle cx="100" cy="26" r="5" fill="#4dd8f5" />
        <g className="guide-blink">
          <circle cx={78 + look.x * 4} cy={88 + look.y * 3} r="11" fill="#eafcff" />
          <circle cx={122 + look.x * 4} cy={88 + look.y * 3} r="11" fill="#eafcff" />
          <circle cx={78 + look.x * 7} cy={88 + look.y * 5} r="5.5" fill="#0b1020" />
          <circle cx={122 + look.x * 7} cy={88 + look.y * 5} r="5.5" fill="#0b1020" />
        </g>
        <path d={mouthD} fill="none" stroke="#4dd8f5" strokeWidth="4" strokeLinecap="round" />
        {cfg.cheek > 0 && (<><circle cx="62" cy="104" r="6" fill="#a5f3d3" opacity="0.5" /><circle cx="138" cy="104" r="6" fill="#a5f3d3" opacity="0.5" /></>)}
      </svg>
    </div>
  );
}

export default function MuseGuide({ mood = 'neutral', className = '' }) {
  const [failed, setFailed] = useState(false);
  if (!webglAvailable() || failed) return <GuideFallback mood={mood} />;
  return (
    <div className={`muse-guide ${className}`} aria-hidden="true">
      <Canvas dpr={[1, 1.5]} camera={{ position: [0, 0.1, 4.6], fov: 42 }} gl={{ antialias: true, alpha: true }} onError={() => setFailed(true)}>
        <ambientLight intensity={0.7} />
        <pointLight position={[3, 3, 3]} intensity={20} color="#8f8bff" />
        <pointLight position={[-3, -1, 2]} intensity={12} color="#4dd8f5" />
        <GuideHead mood={mood} />
      </Canvas>
    </div>
  );
}
