import React, { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Float, useScroll } from "@react-three/drei";
import * as THREE from "three";
import { Model } from "../Model";

export default function Scene({ isDark, scale = 1.2 }) {
  const botRef = useRef();
  const scroll = useScroll();

  useFrame((state) => {
    if (!botRef.current) return;

    const time = state.clock.elapsedTime;

    // Calculate target X position based on scroll offset (0 to 1)
    // Math.cos smoothly oscillates between 1 (right) and -1 (left) over the 5 sections
    // Reduced amplitude from 2.5 to 1.8 so the bot stays fully inside the screen
    const targetX = Math.cos(scroll.offset * Math.PI * 4) * 1.8;

    // Make the bot slightly turn its body to look at the text section
    // Negative Y rotation turns left (towards center), Positive Y rotation turns right (towards center)
    // Increased strength to 0.8 so it remains visible even when the mouse pulls it the other way
    const lookRotation = -Math.cos(scroll.offset * Math.PI * 4) * 0.8;

    // Mouse movement combined with the look rotation
    const targetRotationY = (state.mouse.x * 0.4) + lookRotation;
    const targetRotationX = -state.mouse.y * 0.15;

    // Smooth head/body movement
    botRef.current.rotation.y = THREE.MathUtils.lerp(
      botRef.current.rotation.y,
      targetRotationY,
      0.05
    );

    botRef.current.rotation.x = THREE.MathUtils.lerp(
      botRef.current.rotation.x,
      targetRotationX,
      0.05
    );

    botRef.current.position.x = THREE.MathUtils.lerp(
      botRef.current.position.x,
      targetX,
      0.04
    );

    botRef.current.position.y = THREE.MathUtils.lerp(
      botRef.current.position.y,
      0,
      0.04
    );

    // Slight breathing effect
    botRef.current.position.z =
      Math.sin(time * 1.5) * 0.05;
  });

  return (
    <group scale={scale}>
      <Float
        speed={1.5}
        rotationIntensity={0.1}
        floatIntensity={0.25}
        floatingRange={[-0.15, 0.15]}
      >
        <group ref={botRef}>
          <Model isDark={isDark} />
        </group>
      </Float>
    </group>
  );
}