"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export function Penguin3DCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    const container = containerRef.current;

    // Respect reduced motion
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Scene & Camera setup
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
    camera.position.set(0, 1, 8);

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    const size = Math.min(container.clientWidth || 280, 320);
    renderer.setSize(size, size);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.2);
    scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight(0xffffff, 1.8);
    dirLight.position.set(5, 10, 7);
    scene.add(dirLight);

    const fillLight = new THREE.DirectionalLight(0xfe7f2d, 0.6);
    fillLight.position.set(-5, -2, 4);
    scene.add(fillLight);

    // Penguin Group Container
    const penguinGroup = new THREE.Group();
    scene.add(penguinGroup);

    // Materials
    const darkMaterial = new THREE.MeshStandardMaterial({
      color: 0x1e293b,
      roughness: 0.3,
      metalness: 0.1,
    });
    const whiteMaterial = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.2,
    });
    const orangeMaterial = new THREE.MeshStandardMaterial({
      color: 0xfe7f2d,
      roughness: 0.4,
    });
    const eyeMaterial = new THREE.MeshStandardMaterial({
      color: 0x000000,
      roughness: 0.1,
    });

    // 1. Body (Black/Dark)
    const bodyGeo = new THREE.SphereGeometry(1.2, 32, 32);
    bodyGeo.scale(1, 1.35, 0.95);
    const bodyMesh = new THREE.Mesh(bodyGeo, darkMaterial);
    bodyMesh.position.y = 0;
    penguinGroup.add(bodyMesh);

    // 2. Belly Tummy (White)
    const bellyGeo = new THREE.SphereGeometry(1.05, 32, 32);
    bellyGeo.scale(0.85, 1.15, 0.45);
    const bellyMesh = new THREE.Mesh(bellyGeo, whiteMaterial);
    bellyMesh.position.set(0, -0.1, 0.62);
    penguinGroup.add(bellyMesh);

    // 3. Head (Dark)
    const headGeo = new THREE.SphereGeometry(0.85, 32, 32);
    const headMesh = new THREE.Mesh(headGeo, darkMaterial);
    headMesh.position.set(0, 1.45, 0.1);
    penguinGroup.add(headMesh);

    // Face White Patches
    const faceWhiteGeo = new THREE.SphereGeometry(0.7, 32, 32);
    faceWhiteGeo.scale(0.8, 0.8, 0.4);
    const faceWhiteMesh = new THREE.Mesh(faceWhiteGeo, whiteMaterial);
    faceWhiteMesh.position.set(0, 1.4, 0.45);
    penguinGroup.add(faceWhiteMesh);

    // 4. Eyes
    const eyeGeo = new THREE.SphereGeometry(0.1, 16, 16);
    const leftEye = new THREE.Mesh(eyeGeo, eyeMaterial);
    leftEye.position.set(-0.28, 1.55, 0.85);

    const rightEye = new THREE.Mesh(eyeGeo, eyeMaterial);
    rightEye.position.set(0.28, 1.55, 0.85);

    penguinGroup.add(leftEye, rightEye);

    // Eye Shine
    const shineGeo = new THREE.SphereGeometry(0.03, 8, 8);
    const leftShine = new THREE.Mesh(shineGeo, whiteMaterial);
    leftShine.position.set(-0.25, 1.58, 0.93);
    const rightShine = new THREE.Mesh(shineGeo, whiteMaterial);
    rightShine.position.set(0.31, 1.58, 0.93);
    penguinGroup.add(leftShine, rightShine);

    // 5. Beak (Orange Cone)
    const beakGeo = new THREE.ConeGeometry(0.18, 0.45, 16);
    beakGeo.rotateX(Math.PI / 2);
    const beakMesh = new THREE.Mesh(beakGeo, orangeMaterial);
    beakMesh.position.set(0, 1.35, 0.95);
    penguinGroup.add(beakMesh);

    // 6. Flippers / Wings
    const flipperGeo = new THREE.SphereGeometry(0.4, 16, 16);
    flipperGeo.scale(0.3, 1.4, 0.6);

    const leftFlipper = new THREE.Mesh(flipperGeo, darkMaterial);
    leftFlipper.position.set(-1.2, 0.2, 0);
    leftFlipper.rotation.z = Math.PI / 7;

    const rightFlipper = new THREE.Mesh(flipperGeo, darkMaterial);
    rightFlipper.position.set(1.2, 0.2, 0);
    rightFlipper.rotation.z = -Math.PI / 7;

    penguinGroup.add(leftFlipper, rightFlipper);

    // 7. Feet (Orange)
    const footGeo = new THREE.BoxGeometry(0.4, 0.12, 0.65);
    const leftFoot = new THREE.Mesh(footGeo, orangeMaterial);
    leftFoot.position.set(-0.45, -1.6, 0.3);
    leftFoot.rotation.y = -Math.PI / 12;

    const rightFoot = new THREE.Mesh(footGeo, orangeMaterial);
    rightFoot.position.set(0.45, -1.6, 0.3);
    rightFoot.rotation.y = Math.PI / 12;

    penguinGroup.add(leftFoot, rightFoot);

    // 8. Cute Scarf
    const scarfGeo = new THREE.TorusGeometry(0.78, 0.12, 16, 32);
    scarfGeo.rotateX(Math.PI / 2);
    const scarfMesh = new THREE.Mesh(scarfGeo, orangeMaterial);
    scarfMesh.position.set(0, 0.92, 0.1);
    penguinGroup.add(scarfMesh);

    // Mouse Tracking
    const mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };
    const handleMouseMove = (e: MouseEvent) => {
      mouse.targetX = (e.clientX / window.innerWidth - 0.5) * 1.2;
      mouse.targetY = (e.clientY / window.innerHeight - 0.5) * 0.8;
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });

    // Click Spin Action
    let spinVelocity = 0;
    const handleClick = () => {
      spinVelocity = Math.PI * 4; // 2 full spins
    };
    container.addEventListener("click", handleClick);

    // Animation Loop
    let animationFrameId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();

      // Mouse Look Damping
      mouse.x += (mouse.targetX - mouse.x) * 0.08;
      mouse.y += (mouse.targetY - mouse.y) * 0.08;

      if (!prefersReducedMotion) {
        // Idle Bobbing & Waddling
        penguinGroup.position.y = Math.sin(elapsedTime * 2.5) * 0.12;

        // Flipper Flap
        leftFlipper.rotation.z = Math.PI / 7 + Math.sin(elapsedTime * 3) * 0.1;
        rightFlipper.rotation.z = -Math.PI / 7 - Math.sin(elapsedTime * 3) * 0.1;

        // Head/Body Look At Cursor
        penguinGroup.rotation.y = mouse.x * 0.8;
        penguinGroup.rotation.x = mouse.y * 0.4;
      }

      // Spin physics on click
      if (spinVelocity > 0.01) {
        penguinGroup.rotation.y += spinVelocity * 0.1;
        spinVelocity *= 0.92;
      }

      renderer.render(scene, camera);
    };

    animate();

    // Cleanup
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      container.removeEventListener("click", handleClick);
      cancelAnimationFrame(animationFrameId);

      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }

      scene.clear();
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="interactive cursor-pointer relative flex items-center justify-center border-4 border-black dark:border-[#DEDFE0] bg-card p-2 shadow-flat hover:shadow-flat-hover transition-all duration-200"
      title="Click to make the 3D Penguin spin!"
    >
      <span className="absolute top-2 right-3 text-[10px] font-extrabold uppercase tracking-widest text-[#FE7F2D] border border-black dark:border-[#DEDFE0] px-1.5 py-0.5 bg-white dark:bg-black">
        3d mascot 🐧
      </span>
    </div>
  );
}
