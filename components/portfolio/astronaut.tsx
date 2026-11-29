"use client";

import { useEffect, useRef, type FC } from "react";
import { useGLTF } from "@react-three/drei";
import { useMotionValue, useSpring } from "motion/react";
import { useFrame } from "@react-three/fiber";
import { type AstronautProps } from "@/types/portfolio-types";
import { type Group } from "three";

export const Astronaut: FC<AstronautProps> = (props) => {
  const group = useRef<Group>(null);
  const { scene } = useGLTF("/models/astronaut-v2.glb");

  // Spring physics: drops down from the sky upon page load and settles
  const targetY = props.position ? props.position[1] : 0;
  const yPosition = useMotionValue(3.5);
  const ySpring = useSpring(yPosition, { damping: 24, stiffness: 50 });

  useEffect(() => {
    ySpring.set(targetY);
  }, [ySpring, targetY]);

  useFrame(() => {
    if (group.current) {
      group.current.position.y = ySpring.get();
    }
  });

  return (
    <group
      ref={group}
      dispose={null}
      // Reclining zero-gravity floating pose
      rotation={[-0.6, 0.35, -0.25]}
      scale={props.scale ?? 2.2}
      position={props.position ?? [1.1, 0, 0]}
    >
      {/* Precisely offset model to center around (0,0,0) */}
      <primitive object={scene} position={[0.169, -0.195, -0.131]} />
    </group>
  );
};

useGLTF.preload("/models/astronaut-v2.glb");
