import React, { useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { webglAvailable } from '../../lib/webgl.js';

const COLORS = { base: '#6c63ff', active: '#4dd8f5', secondary: '#a78bfa', found: '#a5f3d3' };

function Bar({ x, targetHeight, color, index }) {
  const ref = useRef();
  useFrame(() => {
    if (!ref.current) return;
    const next = THREE.MathUtils.damp(ref.current.scale.y, targetHeight, 8, 0.016);
    ref.current.scale.y = Math.max(0.02, next);
    ref.current.position.y = ref.current.scale.y / 2 - 1.6;
  });
  return (
    <mesh ref={ref} position={[x, 0, 0]} scale={[1, 0.02, 1]}>
      <boxGeometry args={[0.62, 1, 0.62]} />
      <meshStandardMaterial color={color} emissive={color} emissiveIntensity={color === COLORS.base ? 0.25 : 0.7} roughness={0.25} metalness={0.15} />
    </mesh>
  );
}

export default function Array3D({ values = [], active = [], secondary = [], foundIndex = -1 }) {
  const [failed, setFailed] = useState(false);
  const max = useMemo(() => Math.max(1, ...values.map((v) => Math.abs(Number(v)))), [values]);
  const activeSet = useMemo(() => new Set(active), [active]);
  const secondarySet = useMemo(() => new Set(secondary), [secondary]);
  const spacing = values.length > 1 ? Math.min(1.05, 9.5 / Math.max(1, values.length - 1)) : 1;
  const offset = ((values.length - 1) * spacing) / 2;
  if (!values.length || !webglAvailable() || failed) return null;
  const shown = values.slice(0, 60);
  return (
    <div className="array3d-wrap">
      <Canvas dpr={[1, 1.5]} camera={{ position: [0, 0.4, 8.2], fov: 42 }} gl={{ antialias: true, alpha: true }} onError={() => setFailed(true)}>
        <ambientLight intensity={0.6} />
        <pointLight position={[4, 5, 4]} intensity={22} color="#8f8bff" />
        <pointLight position={[-4, 2, 3]} intensity={14} color="#4dd8f5" />
        {shown.map((v, i) => {
          const h = Math.max(0.12, (Math.abs(Number(v)) / max) * 3.1);
          const color = i === foundIndex ? COLORS.found : activeSet.has(i) ? COLORS.active : secondarySet.has(i) ? COLORS.secondary : COLORS.base;
          return <Bar key={`${i}-${v}`} x={i * spacing - offset} targetHeight={h} color={color} index={i} />;
        })}
        <mesh position={[0, -1.62, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[11, 3]} />
          <meshBasicMaterial color="#121a2e" transparent opacity={0.7} />
        </mesh>
      </Canvas>
      <div className="array3d-caption" aria-label={`Array values: ${shown.join(', ')}`}>
        {shown.map((v, i) => (
          <span key={`${i}-${v}`} className={i === foundIndex ? 'found' : activeSet.has(i) ? 'active' : ''}>{v}</span>
        ))}
        {values.length > 60 && <span>… +{values.length - 60} more</span>}
      </div>
    </div>
  );
}
