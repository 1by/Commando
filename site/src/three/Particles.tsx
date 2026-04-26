'use client';
import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';

/** Embers — additive particles drifting up */
export function Embers({ count = 240, color = '#FF3B1F', spread = 4, speed = 0.4 }: {
  count?: number; color?: string; spread?: number; speed?: number;
}) {
  const ref = useRef<THREE.Points>(null);

  const { positions, seeds } = useMemo(() => {
    const p = new Float32Array(count * 3);
    const s = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      p[i * 3] = (Math.random() - 0.5) * spread;
      p[i * 3 + 1] = Math.random() * spread - spread / 2;
      p[i * 3 + 2] = (Math.random() - 0.5) * spread;
      s[i] = Math.random();
    }
    return { positions: p, seeds: s };
  }, [count, spread]);

  useFrame((_, dt) => {
    if (!ref.current) return;
    const arr = (ref.current.geometry.attributes.position as THREE.BufferAttribute).array as Float32Array;
    for (let i = 0; i < count; i++) {
      arr[i * 3 + 1] += dt * (speed + seeds[i] * 0.4);
      arr[i * 3] += Math.sin(performance.now() * 0.001 + seeds[i] * 10) * dt * 0.05;
      if (arr[i * 3 + 1] > spread / 2) arr[i * 3 + 1] = -spread / 2;
    }
    (ref.current.geometry.attributes.position as THREE.BufferAttribute).needsUpdate = true;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.04}
        color={color}
        transparent
        opacity={0.8}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        toneMapped={false}
      />
    </points>
  );
}

/** Ambient dust motes — small slow specks */
export function Dust({ count = 120, spread = 6 }: { count?: number; spread?: number }) {
  const ref = useRef<THREE.Points>(null);
  const positions = useMemo(() => {
    const p = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      p[i * 3] = (Math.random() - 0.5) * spread;
      p[i * 3 + 1] = (Math.random() - 0.5) * spread;
      p[i * 3 + 2] = (Math.random() - 0.5) * spread;
    }
    return p;
  }, [count, spread]);

  useFrame(({ clock }) => {
    if (ref.current) ref.current.rotation.y = clock.getElapsedTime() * 0.02;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.015} color="#E8E6E1" transparent opacity={0.35} depthWrite={false} />
    </points>
  );
}

/** Flowing airflow — line streaks moving along curl-noise-ish path */
export function Airflow({ count = 80 }: { count?: number }) {
  const ref = useRef<THREE.LineSegments>(null);

  const geom = useMemo(() => {
    const positions = new Float32Array(count * 6);
    for (let i = 0; i < count; i++) {
      const x = (Math.random() - 0.5) * 4;
      const y = (Math.random() - 0.5) * 3;
      const z = (Math.random() - 0.5) * 4;
      positions[i * 6] = x;
      positions[i * 6 + 1] = y;
      positions[i * 6 + 2] = z;
      positions[i * 6 + 3] = x + 0.3;
      positions[i * 6 + 4] = y + 0.05;
      positions[i * 6 + 5] = z;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    return g;
  }, [count]);

  useFrame((_, dt) => {
    if (!ref.current) return;
    const arr = (ref.current.geometry.attributes.position as THREE.BufferAttribute).array as Float32Array;
    for (let i = 0; i < count; i++) {
      const k = i * 6;
      const speed = 1.4 + (i % 5) * 0.2;
      arr[k] += dt * speed;
      arr[k + 3] += dt * speed;
      if (arr[k] > 3) {
        arr[k] = -3; arr[k + 3] = -3 + 0.3;
      }
    }
    (ref.current.geometry.attributes.position as THREE.BufferAttribute).needsUpdate = true;
  });

  return (
    <lineSegments ref={ref} geometry={geom}>
      <lineBasicMaterial color="#7DD3FC" transparent opacity={0.5} toneMapped={false} />
    </lineSegments>
  );
}
