"use client";

import React, { useRef, useMemo, useEffect, useImperativeHandle, forwardRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

export type Axis = "x" | "y" | "z";

export interface CubeMove {
  axis: Axis;
  layer: -1 | 0 | 1;
  dir: 1 | -1;
  duration?: number;
}

export interface RubiksCubeHandle {
  enqueueMoves: (moves: CubeMove[]) => void;
  reset: () => void;
}

const SPACING = 1.0;
const CUBIE_SIZE = 0.99;

interface CubieInit {
  id: string;
  ix: -1 | 0 | 1;
  iy: -1 | 0 | 1;
  iz: -1 | 0 | 1;
}

const INITIAL_CUBIES: CubieInit[] = [];
for (const ix of [-1, 0, 1] as const) {
  for (const iy of [-1, 0, 1] as const) {
    for (const iz of [-1, 0, 1] as const) {
      INITIAL_CUBIES.push({ id: `${ix}_${iy}_${iz}`, ix, iy, iz });
    }
  }
}

/** Snaps a cubie's local position to grid multiples and orthogonalizes its rotation matrix. */
function snapCubieTransform(obj: THREE.Object3D) {
  obj.position.set(
    Math.round(obj.position.x / SPACING) * SPACING,
    Math.round(obj.position.y / SPACING) * SPACING,
    Math.round(obj.position.z / SPACING) * SPACING
  );

  const m = new THREE.Matrix4().makeRotationFromQuaternion(obj.quaternion);
  const e = m.elements;
  for (let i = 0; i < 16; i++) {
    if (i % 4 !== 3 && i < 12) {
      e[i] = Math.round(e[i]);
    }
  }
  obj.quaternion.setFromRotationMatrix(m).normalize();
}

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

interface ActiveTurn {
  move: CubeMove;
  elapsed: number;
  duration: number;
  cubies: THREE.Object3D[];
}

interface RubiksRigProps {
  isRunning: boolean;
  isInView: boolean;
  reducedMotion: boolean;
}

const RubiksRig = forwardRef<RubiksCubeHandle, RubiksRigProps>(function RubiksRig(
  { isRunning, isInView, reducedMotion },
  ref
) {
  const cubeGroupRef = useRef<THREE.Group>(null!);
  const pivotGroupRef = useRef<THREE.Group>(null!);
  const cubieRefs = useRef<(THREE.Group | null)[]>([]);

  const queueRef = useRef<CubeMove[]>([]);
  const activeTurnRef = useRef<ActiveTurn | null>(null);
  const lastAxisRef = useRef<Axis | null>(null);

  const boxGeo = useMemo(() => new THREE.BoxGeometry(CUBIE_SIZE, CUBIE_SIZE, CUBIE_SIZE), []);
  const edgesGeo = useMemo(() => new THREE.EdgesGeometry(boxGeo), [boxGeo]);
  const whiteMat = useMemo(
    () =>
      new THREE.MeshBasicMaterial({
        color: "#ffffff",
        polygonOffset: true,
        polygonOffsetFactor: 1,
        polygonOffsetUnits: 1,
      }),
    []
  );
  const blackLineMat = useMemo(() => new THREE.LineBasicMaterial({ color: "#000000" }), []);

  const resetCube = () => {
    activeTurnRef.current = null;
    queueRef.current = [];
    lastAxisRef.current = null;

    if (!cubeGroupRef.current || !pivotGroupRef.current) return;
    pivotGroupRef.current.rotation.set(0, 0, 0);

    INITIAL_CUBIES.forEach((c, idx) => {
      const obj = cubieRefs.current[idx];
      if (!obj) return;
      cubeGroupRef.current.attach(obj);
      obj.position.set(c.ix * SPACING, c.iy * SPACING, c.iz * SPACING);
      obj.quaternion.identity();
    });
  };

  useImperativeHandle(ref, () => ({
    enqueueMoves: (moves: CubeMove[]) => {
      queueRef.current.push(...moves);
    },
    reset: resetCube,
  }));

  const pickNextScrambleMove = (): CubeMove => {
    const axes: Axis[] = ["x", "y", "z"];
    const layers: Array<-1 | 1> = [-1, 1];
    const dirs: Array<1 | -1> = [1, -1];
    const candidates = axes.filter((a) => a !== lastAxisRef.current);
    const axis = candidates[Math.floor(Math.random() * candidates.length)];
    lastAxisRef.current = axis;
    return {
      axis,
      layer: layers[Math.floor(Math.random() * layers.length)],
      dir: dirs[Math.floor(Math.random() * dirs.length)],
      duration: 0.42,
    };
  };

  useFrame((_, delta) => {
    if (!cubeGroupRef.current || !pivotGroupRef.current) return;
    const dt = Math.min(delta, 0.05);

    // Pause mid-turn immediately when hovered / paused
    if (!isRunning && queueRef.current.length === 0 && activeTurnRef.current) {
      return;
    }

    // Step active 90-degree layer turn
    if (activeTurnRef.current) {
      const turn = activeTurnRef.current;
      turn.elapsed += dt;
      const progress = Math.min(turn.elapsed / turn.duration, 1);
      const eased = easeInOutCubic(progress);

      pivotGroupRef.current.rotation.set(0, 0, 0);
      pivotGroupRef.current.rotation[turn.move.axis] = turn.move.dir * (Math.PI / 2) * eased;

      if (progress >= 1) {
        pivotGroupRef.current.rotation[turn.move.axis] = turn.move.dir * (Math.PI / 2);
        pivotGroupRef.current.updateMatrixWorld(true);

        turn.cubies.forEach((cubie) => {
          cubeGroupRef.current.attach(cubie);
          snapCubieTransform(cubie);
        });

        pivotGroupRef.current.rotation.set(0, 0, 0);
        activeTurnRef.current = null;
      }
      return;
    }

    // Pop next queued manual move, or generate continuous scramble move when running
    let nextMove = queueRef.current.shift();
    if (!nextMove && isRunning && isInView && !reducedMotion) {
      nextMove = pickNextScrambleMove();
    }

    if (nextMove) {
      pivotGroupRef.current.rotation.set(0, 0, 0);
      pivotGroupRef.current.updateMatrixWorld(true);

      const matchingCubies: THREE.Object3D[] = [];
      cubieRefs.current.forEach((cubie) => {
        if (!cubie) return;
        const coord = Math.round(cubie.position[nextMove.axis] / SPACING);
        if (coord === nextMove.layer) {
          matchingCubies.push(cubie);
        }
      });

      matchingCubies.forEach((cubie) => {
        pivotGroupRef.current.attach(cubie);
      });

      activeTurnRef.current = {
        move: nextMove,
        elapsed: 0,
        duration: reducedMotion ? 0.05 : (nextMove.duration ?? 0.42),
        cubies: matchingCubies,
      };
    }
  });

  useEffect(() => {
    return () => {
      boxGeo.dispose();
      edgesGeo.dispose();
      whiteMat.dispose();
      blackLineMat.dispose();
    };
  }, [boxGeo, edgesGeo, whiteMat, blackLineMat]);

  return (
    <group ref={cubeGroupRef} rotation={[0, 0, 0]}>
      <group ref={pivotGroupRef} />
      {INITIAL_CUBIES.map((c, idx) => (
        <group
          key={c.id}
          ref={(el) => {
            cubieRefs.current[idx] = el;
          }}
          position={[c.ix * SPACING, c.iy * SPACING, c.iz * SPACING]}
        >
          <mesh geometry={boxGeo} material={whiteMat} />
          <lineSegments geometry={edgesGeo} material={blackLineMat} />
        </group>
      ))}
    </group>
  );
});

export interface RubiksCubeCanvasProps {
  cubeRef: React.RefObject<RubiksCubeHandle | null>;
  isRunning: boolean;
  isInView: boolean;
  reducedMotion: boolean;
}

export default function RubiksCubeCanvas({
  cubeRef,
  isRunning,
  isInView,
  reducedMotion,
}: RubiksCubeCanvasProps) {
  return (
    <Canvas
      camera={{ position: [6.6, 5.0, 6.6], fov: 34 }}
      onCreated={({ camera }) => {
        camera.lookAt(0, 0, 0);
      }}
      dpr={[1, 2]}
      frameloop={isInView ? "always" : "demand"}
      gl={{ antialias: true, alpha: true }}
      className="w-full h-full pointer-events-none select-none"
    >
      <RubiksRig
        ref={cubeRef}
        isRunning={isRunning}
        isInView={isInView}
        reducedMotion={reducedMotion}
      />
    </Canvas>
  );
}
