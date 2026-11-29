"use client";

import { Suspense, useRef, type FC } from "react";
import { Canvas, useFrame, type RootState } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import { useMediaQuery } from "react-responsive";
import { easing } from "maath";
import { Astronaut } from "@/components/portfolio/astronaut";
import { Loader } from "@/components/portfolio/loader";
import { useSceneActive } from "@/hooks/use-scene-active";

const Rig: FC = () => {
  useFrame((state: RootState, delta: number) => {
    easing.damp3(
      state.camera.position,
      [state.mouse.x / 8, 1 + state.mouse.y / 8, 3],
      0.5,
      delta
    );
  });
  return null;
};

export const HeroScene: FC = () => {
  const isMobile = useMediaQuery({ maxWidth: 853 });
  const frame = useRef<HTMLElement>(null);
  const active = useSceneActive({ whenVisible: frame });

  return (
    <figure
      ref={frame}
      className="absolute inset-0 pointer-events-none"
      style={{ width: "100vw", height: "100vh" }}
    >
      <Canvas
        camera={{ position: [0, 1, 3] }}
        frameloop={active ? "always" : "never"}
      >
        {/* Full studio lighting for photorealistic space suit rendering */}
        <ambientLight intensity={1.8} />
        <directionalLight position={[6, 8, 5]} intensity={2.8} />
        <directionalLight
          position={[-6, -4, -3]}
          intensity={1.5}
          color="#ea4884"
        />
        <pointLight position={[0, 0, 4]} intensity={1.2} color="#ffffff" />

        <Suspense fallback={<Loader />}>
          <Float speed={2.2} rotationIntensity={0.6} floatIntensity={1.2}>
            <Astronaut
              scale={isMobile ? 1.5 : 2.2}
              position={isMobile ? [0, 0, 0] : [1.1, 0, 0]}
            />
          </Float>
          <Rig />
        </Suspense>
      </Canvas>
    </figure>
  );
};
