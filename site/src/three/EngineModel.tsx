'use client';
import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { parts, type Part } from '@/content/parts';

// Brushed metal material
const brushed = (color: string, rough = 0.32, metal = 1) =>
  new THREE.MeshStandardMaterial({
    color,
    metalness: metal,
    roughness: rough,
    envMapIntensity: 1.4,
  });

const m = {
  block: brushed('#3a3a3e', 0.45, 0.85),
  brass: brushed('#A8884F', 0.3, 1),
  steel: brushed('#9aa0a6', 0.25, 1),
  dark: brushed('#1c1c1f', 0.55, 0.7),
  red: brushed('#FF3B1F', 0.3, 0.6),
  cyan: new THREE.MeshStandardMaterial({
    color: '#7DD3FC', metalness: 0.4, roughness: 0.2, emissive: '#7DD3FC', emissiveIntensity: 0.4,
  }),
  glow: new THREE.MeshBasicMaterial({ color: '#FF3B1F', toneMapped: false }),
};

function PartMesh({ part }: { part: Part }) {
  const g = part.shape;
  if (g === 'crank') {
    return (
      <group>
        <mesh material={m.steel}>
          <cylinderGeometry args={[0.08, 0.08, 1.6, 32]} />
        </mesh>
        {[-0.55, -0.18, 0.18, 0.55].map((y, i) => (
          <mesh key={i} position={[0, y, 0]} material={m.steel}>
            <boxGeometry args={[0.36, 0.08, 0.36]} />
          </mesh>
        ))}
      </group>
    );
  }
  if (g === 'rod') {
    return (
      <group>
        {[-0.55, -0.18, 0.18, 0.55].map((y, i) => (
          <group key={i} position={[0, y + 0.18, 0]}>
            <mesh material={m.steel}>
              <boxGeometry args={[0.05, 0.4, 0.12]} />
            </mesh>
            <mesh position={[0, 0.22, 0]} material={m.steel}>
              <torusGeometry args={[0.06, 0.02, 12, 24]} />
            </mesh>
            <mesh position={[0, -0.2, 0]} material={m.steel}>
              <torusGeometry args={[0.08, 0.025, 12, 24]} />
            </mesh>
          </group>
        ))}
      </group>
    );
  }
  if (g === 'piston') {
    return (
      <group>
        {[-0.55, -0.18, 0.18, 0.55].map((y, i) => (
          <mesh key={i} position={[0, y + 0.5, 0]} material={m.steel}>
            <cylinderGeometry args={[0.155, 0.155, 0.22, 32]} />
          </mesh>
        ))}
      </group>
    );
  }
  if (g === 'stud') {
    return (
      <group>
        {[-0.55, -0.18, 0.18, 0.55].map((y, i) =>
          [-0.18, 0.18].map((z, j) => (
            <mesh key={`${i}-${j}`} position={[0, y + 0.5, z]} material={m.brass}>
              <cylinderGeometry args={[0.018, 0.018, 0.6, 12]} />
            </mesh>
          )),
        )}
      </group>
    );
  }
  if (g === 'head') {
    return (
      <mesh material={m.block}>
        <boxGeometry args={[0.6, 0.28, 1.7]} />
      </mesh>
    );
  }
  if (g === 'valve') {
    return (
      <group>
        {[-0.55, -0.18, 0.18, 0.55].map((y, i) => (
          <group key={i} position={[0.08, y, 0]}>
            <mesh material={m.steel}><cylinderGeometry args={[0.012, 0.012, 0.22, 12]} /></mesh>
            <mesh position={[0, -0.13, 0]} material={m.steel}><coneGeometry args={[0.05, 0.05, 16]} /></mesh>
          </group>
        ))}
      </group>
    );
  }
  if (g === 'cam') {
    return (
      <group>
        {[-0.12, 0.12].map((z, i) => (
          <mesh key={i} position={[0, 0, z]} rotation={[0, 0, Math.PI / 2]} material={m.steel}>
            <cylinderGeometry args={[0.06, 0.06, 1.5, 24]} />
          </mesh>
        ))}
      </group>
    );
  }
  if (g === 'oilpump') {
    return <mesh material={m.brass}><boxGeometry args={[0.28, 0.22, 0.32]} /></mesh>;
  }
  if (g === 'turbo') {
    return (
      <group>
        <mesh material={m.steel}><sphereGeometry args={[0.22, 24, 24]} /></mesh>
        <mesh position={[-0.28, 0, 0]} material={m.steel}>
          <cylinderGeometry args={[0.16, 0.18, 0.18, 24]} />
        </mesh>
        <mesh position={[0.28, 0, 0]} material={m.dark}>
          <cylinderGeometry args={[0.14, 0.18, 0.18, 24]} />
        </mesh>
      </group>
    );
  }
  if (g === 'manifold') {
    return (
      <group>
        {[-0.55, -0.18, 0.18, 0.55].map((y, i) => (
          <mesh key={i} position={[0, y, 0]} rotation={[0, 0, Math.PI / 2]} material={m.dark}>
            <torusGeometry args={[0.18, 0.04, 12, 24, Math.PI / 1.6]} />
          </mesh>
        ))}
      </group>
    );
  }
  if (g === 'intercooler') {
    return <mesh material={m.steel}><boxGeometry args={[1.2, 0.5, 0.18]} /></mesh>;
  }
  if (g === 'intake') {
    return (
      <group>
        <mesh material={m.steel}><boxGeometry args={[0.36, 0.18, 1.5]} /></mesh>
        {[-0.55, -0.18, 0.18, 0.55].map((z, i) => (
          <mesh key={i} position={[-0.22, -0.16, z]} material={m.steel}>
            <cylinderGeometry args={[0.05, 0.05, 0.22, 16]} />
          </mesh>
        ))}
      </group>
    );
  }
  if (g === 'rail') {
    return <mesh material={m.brass}><boxGeometry args={[0.06, 0.06, 1.5]} /></mesh>;
  }
  if (g === 'ecu') {
    return (
      <group>
        <mesh material={m.dark}><boxGeometry args={[0.35, 0.05, 0.25]} /></mesh>
        <mesh position={[0, 0.03, 0]} material={m.cyan}>
          <boxGeometry args={[0.08, 0.005, 0.12]} />
        </mesh>
      </group>
    );
  }
  if (g === 'coil') {
    return (
      <group>
        {[-0.55, -0.18, 0.18, 0.55].map((y, i) => (
          <mesh key={i} position={[0, y, 0]} material={m.dark}>
            <boxGeometry args={[0.08, 0.16, 0.08]} />
          </mesh>
        ))}
      </group>
    );
  }
  if (g === 'sump') {
    return <mesh material={m.dark}><boxGeometry args={[0.7, 0.22, 1.6]} /></mesh>;
  }
  if (g === 'flywheel') {
    return (
      <mesh rotation={[Math.PI / 2, 0, 0]} material={m.steel}>
        <cylinderGeometry args={[0.32, 0.32, 0.06, 32]} />
      </mesh>
    );
  }
  if (g === 'chain') {
    return <mesh material={m.steel}><torusGeometry args={[0.22, 0.02, 8, 32]} /></mesh>;
  }
  if (g === 'pulley') {
    return (
      <mesh rotation={[Math.PI / 2, 0, 0]} material={m.steel}>
        <cylinderGeometry args={[0.18, 0.18, 0.05, 24]} />
      </mesh>
    );
  }
  if (g === 'sensor' || g === 'wideband' || g === 'nozzle') {
    return (
      <group>
        <mesh material={m.steel}><cylinderGeometry args={[0.04, 0.04, 0.12, 12]} /></mesh>
        <mesh position={[0, 0.08, 0]} material={m.brass}>
          <cylinderGeometry args={[0.015, 0.015, 0.06, 8]} />
        </mesh>
      </group>
    );
  }
  return <mesh material={m.steel}><boxGeometry args={[0.1, 0.1, 0.1]} /></mesh>;
}

export type EngineModelProps = {
  /** 0..1, controls part separation */
  explodeAmount?: number;
  /** Highlighted part id (others dim) */
  activeId?: string | null;
  /** Idle vibration on/off */
  idleVibrate?: boolean;
  /** Slow auto-rotate */
  spin?: boolean;
};

export function EngineModel({
  explodeAmount = 0,
  activeId = null,
  idleVibrate = true,
  spin = false,
}: EngineModelProps) {
  const root = useRef<THREE.Group>(null);

  // Pre-compute exploded/seated targets
  const placements = useMemo(
    () =>
      parts.map((p) => ({
        seated: new THREE.Vector3(...p.pos),
        exploded: new THREE.Vector3(p.pos[0] + p.explode[0], p.pos[1] + p.explode[1], p.pos[2] + p.explode[2]),
      })),
    [],
  );

  useFrame(({ clock }, dt) => {
    const t = clock.getElapsedTime();
    if (root.current && spin) {
      root.current.rotation.y += dt * 0.12;
    }
    if (root.current && idleVibrate) {
      root.current.position.y = Math.sin(t * 14 * Math.PI * 2) * 0.0015;
    }
  });

  // Block (engine body)
  return (
    <group ref={root} dispose={null}>
      {/* Block */}
      <mesh material={m.block} position={[0, 0.1, 0]}>
        <boxGeometry args={[0.62, 0.9, 1.7]} />
      </mesh>
      {/* Block ribs */}
      {[-0.6, -0.2, 0.2, 0.6].map((z, i) => (
        <mesh key={i} position={[0.32, 0.05, z]} material={m.dark}>
          <boxGeometry args={[0.02, 0.7, 0.04]} />
        </mesh>
      ))}

      {parts.map((p, i) => {
        const target = explodeAmount > 0
          ? placements[i].seated.clone().lerp(placements[i].exploded, explodeAmount)
          : placements[i].seated;
        const dim = activeId && activeId !== p.id;
        return (
          <group key={p.id} position={target.toArray()}>
            <group scale={activeId === p.id ? 1.08 : 1}>
              <PartOpacity dim={!!dim}>
                <PartMesh part={p} />
              </PartOpacity>
            </group>
          </group>
        );
      })}
    </group>
  );
}

function PartOpacity({ dim, children }: { dim: boolean; children: React.ReactNode }) {
  // wraps in a group; dim materials by setting transparent + opacity via a useEffect-y approach
  const ref = useRef<THREE.Group>(null);
  useFrame(() => {
    if (!ref.current) return;
    ref.current.traverse((obj) => {
      const mesh = obj as THREE.Mesh;
      if (mesh.material) {
        const mat = mesh.material as THREE.Material & { opacity?: number; transparent?: boolean };
        mat.transparent = true;
        const target = dim ? 0.22 : 1;
        if (typeof mat.opacity === 'number') {
          mat.opacity += (target - mat.opacity) * 0.15;
        }
      }
    });
  });
  return <group ref={ref}>{children}</group>;
}
