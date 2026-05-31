"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { useAnimationActive } from "@/hooks/useInViewport";

interface FloatingCubeProps {
  className?: string;
}

interface CubeConfig {
  size: number;
  position: [number, number, number];
  rotationSpeed: [number, number, number];
}

const cubes: CubeConfig[] = [
  { size: 5, position: [-15, 8, -10], rotationSpeed: [0.003, 0.005, 0.002] },
  { size: 3, position: [18, -5, -5], rotationSpeed: [0.005, 0.003, 0.004] },
  { size: 1.5, position: [-8, -12, 5], rotationSpeed: [0.008, 0.006, 0.007] },
];

export default function FloatingCube({ className }: FloatingCubeProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { ref: viewportRef, activeRef } = useAnimationActive("50px");

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const isMobile = window.innerWidth < 768;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      75,
      container.clientWidth / container.clientHeight,
      0.1,
      1000
    );
    camera.position.z = 30;

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: !isMobile,
      powerPreference: "high-performance",
    });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, isMobile ? 1.5 : 2));
    container.appendChild(renderer.domElement);

    const cubeGroups: THREE.Group[] = [];
    const geometries: THREE.BufferGeometry[] = [];
    const materials: THREE.LineBasicMaterial[] = [];

    cubes.forEach((config) => {
      const group = new THREE.Group();
      group.position.set(...config.position);

      const geometry = new THREE.BoxGeometry(config.size, config.size, config.size);
      const edges = new THREE.EdgesGeometry(geometry);
      const material = new THREE.LineBasicMaterial({
        color: 0x00f5ff,
        transparent: true,
        opacity: 0.8,
      });
      group.add(new THREE.LineSegments(edges, material));
      scene.add(group);
      cubeGroups.push(group);
      geometries.push(geometry, edges);
      materials.push(material);
    });

    let animationId = 0;

    const animate = () => {
      animationId = requestAnimationFrame(animate);
      if (!activeRef.current) return;

      cubeGroups.forEach((group, i) => {
        const speed = cubes[i].rotationSpeed;
        group.rotation.x += speed[0];
        group.rotation.y += speed[1];
        group.rotation.z += speed[2];
      });

      renderer.render(scene, camera);
    };
    animate();

    const handleResize = () => {
      camera.aspect = container.clientWidth / container.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", handleResize);
      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div ref={viewportRef} className={className}>
      <div ref={containerRef} className="absolute inset-0" aria-hidden="true" />
    </div>
  );
}
