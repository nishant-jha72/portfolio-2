"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { useAnimationActive } from "@/hooks/useInViewport";

interface DNAHelixProps {
  className?: string;
}

function createHelixCurve(
  radius: number,
  height: number,
  turns: number,
  phase: number
): THREE.CatmullRomCurve3 {
  const points: THREE.Vector3[] = [];
  const segments = 120;

  for (let i = 0; i <= segments; i++) {
    const t = (i / segments) * Math.PI * 2 * turns;
    const y = (i / segments) * height - height / 2;
    points.push(
      new THREE.Vector3(
        Math.cos(t + phase) * radius,
        y,
        Math.sin(t + phase) * radius
      )
    );
  }

  return new THREE.CatmullRomCurve3(points);
}

export default function DNAHelix({ className }: DNAHelixProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { ref: viewportRef, activeRef } = useAnimationActive("100px");

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const isMobile = window.innerWidth < 768;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      60,
      container.clientWidth / container.clientHeight,
      0.1,
      1000
    );
    camera.position.set(0, 0, 80);

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: !isMobile,
      powerPreference: "high-performance",
    });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, isMobile ? 1.5 : 2));
    container.appendChild(renderer.domElement);

    const geometries: THREE.BufferGeometry[] = [];
    const materials: THREE.MeshBasicMaterial[] = [];

    const helix1Curve = createHelixCurve(8, 120, 4, 0);
    const helix2Curve = createHelixCurve(8, 120, 4, Math.PI);
    const tubularSegments = isMobile ? 100 : 150;

    const tube1Geo = new THREE.TubeGeometry(helix1Curve, tubularSegments, 0.4, 6, false);
    const tube1Mat = new THREE.MeshBasicMaterial({
      color: 0x00f5ff,
      transparent: true,
      opacity: 0.6,
    });
    const tube1 = new THREE.Mesh(tube1Geo, tube1Mat);

    const tube2Geo = new THREE.TubeGeometry(helix2Curve, tubularSegments, 0.4, 6, false);
    const tube2Mat = new THREE.MeshBasicMaterial({
      color: 0xa855f7,
      transparent: true,
      opacity: 0.6,
    });
    const tube2 = new THREE.Mesh(tube2Geo, tube2Mat);

    const group = new THREE.Group();
    group.add(tube1, tube2);
    scene.add(group);

    geometries.push(tube1Geo, tube2Geo);
    materials.push(tube1Mat, tube2Mat);

    let animationId = 0;
    let scrollOffset = 0;

    const animate = () => {
      animationId = requestAnimationFrame(animate);
      if (!activeRef.current) return;

      scrollOffset += 0.3;
      group.position.y = Math.sin(scrollOffset * 0.01) * 10;
      group.rotation.y += 0.003;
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
