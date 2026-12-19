"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export function HeroCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const scene = new THREE.Scene();

    const width = container.clientWidth;
    const height = container.clientHeight;
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 0, 8);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    // Architectural studio group
    const group = new THREE.Group();
    group.position.set(1.8, 0.15, 0);
    scene.add(group);

    // Outer geodesic wireframe
    const icoGeom = new THREE.IcosahedronGeometry(2.15, 1);
    const icoWire = new THREE.WireframeGeometry(icoGeom);
    const icoMat = new THREE.LineBasicMaterial({
      color: 0x2b4c7e,
      transparent: true,
      opacity: 0.22,
    });
    const icoMesh = new THREE.LineSegments(icoWire, icoMat);
    group.add(icoMesh);

    // Inner sculptural torus knot
    const knotGeom = new THREE.TorusKnotGeometry(0.95, 0.24, 96, 16);
    const knotWire = new THREE.WireframeGeometry(knotGeom);
    const knotMat = new THREE.LineBasicMaterial({
      color: 0xc2593f,
      transparent: true,
      opacity: 0.18,
    });
    const knotMesh = new THREE.LineSegments(knotWire, knotMat);
    group.add(knotMesh);

    // Orbital ring
    const ringGeom = new THREE.TorusGeometry(2.75, 0.008, 8, 96);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0x141413,
      transparent: true,
      opacity: 0.14,
    });
    const ringMesh = new THREE.Mesh(ringGeom, ringMat);
    ringMesh.rotation.x = Math.PI / 2.6;
    ringMesh.rotation.y = Math.PI / 7;
    group.add(ringMesh);

    // Subtle floating particles
    const particleCount = 140;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 14;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 9;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 6;
    }
    const particleGeom = new THREE.BufferGeometry();
    particleGeom.setAttribute(
      "position",
      new THREE.BufferAttribute(positions, 3)
    );
    const particleMat = new THREE.PointsMaterial({
      color: 0x2b4c7e,
      size: 0.045,
      transparent: true,
      opacity: 0.35,
    });
    const particles = new THREE.Points(particleGeom, particleMat);
    scene.add(particles);

    let mouseX = 0;
    let mouseY = 0;
    let scrollY = 0;

    const onMouseMove = (e: MouseEvent) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const onScroll = () => {
      scrollY = window.scrollY;
    };

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);

    let frameId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      icoMesh.rotation.y = t * 0.14 + mouseX * 0.25;
      icoMesh.rotation.x = t * 0.08 + mouseY * 0.2;

      knotMesh.rotation.y = -t * 0.22;
      knotMesh.rotation.z = t * 0.12;

      ringMesh.rotation.z = t * 0.08;
      particles.rotation.y = t * 0.02 + mouseX * 0.08;
      particles.position.y = -scrollY * 0.0025;

      group.position.y = 0.15 - scrollY * 0.0018;
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      icoGeom.dispose();
      icoWire.dispose();
      icoMat.dispose();
      knotGeom.dispose();
      knotWire.dispose();
      knotMat.dispose();
      ringGeom.dispose();
      ringMat.dispose();
      particleGeom.dispose();
      particleMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-0 overflow-hidden opacity-90"
    />
  );
}
