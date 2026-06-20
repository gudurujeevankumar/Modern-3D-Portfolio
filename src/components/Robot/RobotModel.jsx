import React, { useRef, useMemo, useState, useEffect } from "react";
import { useGLTF, RoundedBox, Cone, Html } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export function Model({ isDark, ...props }) {
  const { nodes } = useGLTF("/white_mesh.glb");

  const group = useRef();
  const haloRef = useRef();
  const thrusterRef = useRef();
  const eyesRef = useRef();



  const bodyMaterial = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: isDark ? "#c28888ff" : "#1e293b", // White in dark mode, dark slate grey in light mode
        metalness: isDark ? 0.2 : 0.6,
        roughness: isDark ? 0.25 : 0.4,
        clearcoat: 1,
        clearcoatRoughness: 0.05,
      }),
    [isDark]
  );

  const glassMaterial = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: "#050816",
        roughness: 0.05,
        metalness: 0.8,
        clearcoat: 1,
      }),
    []
  );

  const glowColor = useMemo(
    () =>
      new THREE.Color(
        isDark ? "#00d9ff" : "#3b82f6"
      ),
    [isDark]
  );

  const glowMaterial = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: glowColor,
        emissive: glowColor,
        emissiveIntensity: isDark ? 3 : 1.5,
        toneMapped: false,
        roughness: 0.1,
        metalness: 0.8,
        clearcoat: 1,
        clearcoatRoughness: 0.1,
      }),
    [glowColor, isDark]
  );

  const softGlowMaterial = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: glowColor,
        emissive: glowColor,
        emissiveIntensity: isDark ? 1.0 : 0.8,
        toneMapped: false,
        roughness: 0.1,
        metalness: 0.8,
        clearcoat: 1,
        clearcoatRoughness: 0.1,
      }),
    [glowColor, isDark]
  );

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;

    // Floating animation
    if (group.current) {
      group.current.position.y = Math.sin(t * 2) * 0.06;
      group.current.rotation.y = Math.sin(t * 0.5) * 0.08;
    }

    // Halo animation
    if (haloRef.current) {
      haloRef.current.rotation.z += 0.01;
    }

    // Thruster pulse
    if (thrusterRef.current) {
      const s = 1 + Math.sin(t * 8) * 0.08;
      thrusterRef.current.scale.set(s, s, s);
    }

    // Eye blink
    if (eyesRef.current) {
      const isBlinking = Math.random() > 0.99;
      const blinkScale = isBlinking ? 0.1 : 1;

      // Snappy robot blink
      eyesRef.current.scale.y = THREE.MathUtils.lerp(
        eyesRef.current.scale.y,
        blinkScale,
        0.5
      );
    }
  });

  return (
    <group
      ref={group}
      {...props}
    >



      {/* =====================
            MAIN ROBOT BODY
      ====================== */}

      <mesh
        geometry={nodes.tmp__7e0am4ply.geometry}
        material={bodyMaterial}
        scale={0.8}
        position={[0, -0.1, 0]}
      />


      {/* =====================
              FACE SCREEN
      ====================== */}

      <RoundedBox
        args={[0.66, 0.4, 0.25]}
        radius={0.12}
        position={[0, 0.3, 0.2]}
        material={glassMaterial}
      />


      {/* =====================
                EYES
      ====================== */}

      <group
        ref={eyesRef}
        position={[0, 0.3, 0.33]}
      >
        <RoundedBox
          args={[0.1, 0.1, 0.03]}
          position={[-0.1, 0, 0]}
          radius={0.03}
          material={glowMaterial}
        />

        <RoundedBox
          args={[0.1, 0.1, 0.03]}
          position={[0.1, 0, 0]}
          radius={0.03}
          material={glowMaterial}
        />
      </group>


      {/* =====================
                HALO
      ====================== */}

      <mesh
        ref={haloRef}
        position={[0, 0.8, 0]}
        rotation={[Math.PI / 2, 0, 0]}
      >
        <torusGeometry
          args={[0.45, 0.03, 16, 64]}
        />
        <primitive object={softGlowMaterial} attach="material" />
      </mesh>


      {/* =====================
              AI CORE
      ====================== */}

      <mesh position={[0, -0.22, 0.3]}>
        <circleGeometry args={[0.12, 32]} />
        <primitive object={glowMaterial} attach="material" />
      </mesh>


      {/* =====================
              THRUSTER
      ====================== */}

      <group
        ref={thrusterRef}
        position={[-0.02, -0.95, 0.05]}
      >
        <Cone
          args={[0.24, 0.6, 32]}
          rotation={[Math.PI, 0, 0]}
          material={softGlowMaterial}
        />
      </group>

    </group>
  );
}

useGLTF.preload("/white_mesh.glb");