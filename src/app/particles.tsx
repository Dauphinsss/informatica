"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function Particles() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(
      75,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    camera.position.z = 5;

    const renderer = new THREE.WebGLRenderer({ alpha: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    containerRef.current?.appendChild(renderer.domElement);

    const PARTICLE_COUNT = 1000;
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(PARTICLE_COUNT * 3);
    const velocities = new Float32Array(PARTICLE_COUNT * 3);

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const i3 = i * 3;
      positions[i3] = (Math.random() - 0.5) * 10;
      positions[i3 + 1] = (Math.random() - 0.5) * 10;
      positions[i3 + 2] = (Math.random() - 0.5) * 10;

      velocities[i3] = (Math.random() - 0.5) * 0.002;
      velocities[i3 + 1] = (Math.random() - 0.5) * 0.002;
      velocities[i3 + 2] = 0;
    }

    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));

    const material = new THREE.PointsMaterial({
      color: 0xffffff,
      size: 0.02,
    });

    const points = new THREE.Points(geometry, material);
    scene.add(points);

    const mouse = new THREE.Vector2();
    const mousePosition3D = new THREE.Vector3();

    const onMouseMove = (event: MouseEvent) => {
      mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
      mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;

      // Convierte las coordenadas del mouse a posición 3D en el plano z=0
      const vector = new THREE.Vector3(mouse.x, mouse.y, 0.5);
      vector.unproject(camera);
      const dir = vector.sub(camera.position).normalize();
      const distance = -camera.position.z / dir.z;
      mousePosition3D.copy(camera.position).add(dir.multiplyScalar(distance));
    };

    window.addEventListener("mousemove", onMouseMove);

    const animate = () => {
      const posAttr = geometry.getAttribute("position");

      for (let i = 0; i < PARTICLE_COUNT; i++) {
        const i3 = i * 3;

        // Movimiento flotante
        positions[i3] += velocities[i3];
        positions[i3 + 1] += velocities[i3 + 1];

        // Rebote simple
        if (positions[i3] > 5 || positions[i3] < -5) velocities[i3] *= -1;
        if (positions[i3 + 1] > 5 || positions[i3 + 1] < -5)
          velocities[i3 + 1] *= -1;

        // Repulsión con el mouse (mejorada)
        const dx = positions[i3] - mousePosition3D.x;
        const dy = positions[i3 + 1] - mousePosition3D.y;
        const dz = positions[i3 + 2] - mousePosition3D.z;
        const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);

        if (dist < 1.5 && dist > 0) {
          const factor = 0.05 / (dist * dist); // Repulsión más fuerte e inversa al cuadrado
          const normalizedDx = dx / dist;
          const normalizedDy = dy / dist;
          const normalizedDz = dz / dist;

          positions[i3] += normalizedDx * factor;
          positions[i3 + 1] += normalizedDy * factor;
          positions[i3 + 2] += normalizedDz * factor;
        }
      }

      posAttr.needsUpdate = true;
      renderer.render(scene, camera);
      requestAnimationFrame(animate);
    };

    animate();

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener("resize", onResize);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("resize", onResize);
      containerRef.current?.removeChild(renderer.domElement);
    };
  }, []);

  return (
      <div
        ref={containerRef}
        className="pointer-events-none absolute inset-0 z-50 overflow-hidden"
      />

  );
}
