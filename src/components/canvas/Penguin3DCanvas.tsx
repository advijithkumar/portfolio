"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { animate } from "animejs";

interface Penguin3DCanvasProps {
  className?: string;
  side?: "left" | "right";
  size?: number;
  interactive?: boolean;
  onReady?: () => void;
}

export function Penguin3DCanvas({
  className = "",
  side = "right",
  size = 320,
  interactive = true,
  onReady,
}: Penguin3DCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    const container = containerRef.current;

    // Respect reduced motion
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // 1. Three.js Scene, Camera, Renderer
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
    camera.position.set(0, 0.3, 6.2);

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    
    // Reduce size on mobile screens (< 768px)
    const isMobileScreen = window.innerWidth < 768;
    const targetSize = isMobileScreen ? Math.min(size, 200) : size;
    const canvasSize = Math.min(container.clientWidth || targetSize, targetSize);
    
    renderer.setSize(canvasSize, canvasSize);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;
    container.appendChild(renderer.domElement);

    // 2. Crystal Studio Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.2);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.5);
    keyLight.position.set(5, 8, 6);
    scene.add(keyLight);

    const orangePointLight = new THREE.PointLight(0xfe7f2d, 3, 15);
    orangePointLight.position.set(-3, 2, 4);
    scene.add(orangePointLight);

    const blueRimLight = new THREE.PointLight(0x233d4d, 4, 15);
    blueRimLight.position.set(3, -2, -3);
    scene.add(blueRimLight);

    // 3. Faceted Crystal Materials
    const bodyMaterial = new THREE.MeshPhysicalMaterial({
      color: 0x1e293b,
      roughness: 0.15,
      metalness: 0.1,
      clearcoat: 1.0,
      clearcoatRoughness: 0.1,
      flatShading: true,
    });

    const bellyMaterial = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      roughness: 0.1,
      metalness: 0.05,
      clearcoat: 1.0,
      clearcoatRoughness: 0.05,
      flatShading: true,
    });

    const beakMaterial = new THREE.MeshPhysicalMaterial({
      color: 0xfe7f2d,
      roughness: 0.2,
      metalness: 0.2,
      clearcoat: 1.0,
      flatShading: true,
    });

    const eyeMaterial = new THREE.MeshStandardMaterial({
      color: 0x000000,
      roughness: 0.05,
      metalness: 0.8,
    });

    // 4. Low-Poly Crystal Penguin Construction
    const penguinGroup = new THREE.Group();
    scene.add(penguinGroup);

    if (side === "left") {
      penguinGroup.rotation.y = Math.PI * 0.2;
    } else {
      penguinGroup.rotation.y = -Math.PI * 0.2;
    }

    // Body
    const bodyGeo = new THREE.IcosahedronGeometry(1.2, 1);
    bodyGeo.scale(1, 1.35, 0.95);
    const bodyMesh = new THREE.Mesh(bodyGeo, bodyMaterial);
    penguinGroup.add(bodyMesh);

    // Belly
    const bellyGeo = new THREE.IcosahedronGeometry(0.95, 1);
    bellyGeo.scale(0.82, 1.15, 0.42);
    const bellyMesh = new THREE.Mesh(bellyGeo, bellyMaterial);
    bellyMesh.position.set(0, -0.1, 0.6);
    penguinGroup.add(bellyMesh);

    // Head
    const headGeo = new THREE.IcosahedronGeometry(0.85, 1);
    const headMesh = new THREE.Mesh(headGeo, bodyMaterial);
    headMesh.position.set(0, 1.45, 0.1);
    penguinGroup.add(headMesh);

    // Face White Patch
    const faceWhiteGeo = new THREE.IcosahedronGeometry(0.68, 1);
    faceWhiteGeo.scale(0.8, 0.8, 0.4);
    const faceWhiteMesh = new THREE.Mesh(faceWhiteGeo, bellyMaterial);
    faceWhiteMesh.position.set(0, 1.4, 0.45);
    penguinGroup.add(faceWhiteMesh);

    // Eyes
    const eyeGeo = new THREE.SphereGeometry(0.09, 12, 12);
    const leftEye = new THREE.Mesh(eyeGeo, eyeMaterial);
    leftEye.position.set(-0.28, 1.55, 0.85);

    const rightEye = new THREE.Mesh(eyeGeo, eyeMaterial);
    rightEye.position.set(0.28, 1.55, 0.85);
    penguinGroup.add(leftEye, rightEye);

    // Eye Shine
    const shineGeo = new THREE.SphereGeometry(0.03, 8, 8);
    const leftShine = new THREE.Mesh(shineGeo, bellyMaterial);
    leftShine.position.set(-0.25, 1.58, 0.92);
    const rightShine = new THREE.Mesh(shineGeo, bellyMaterial);
    rightShine.position.set(0.31, 1.58, 0.92);
    penguinGroup.add(leftShine, rightShine);

    // Beak
    const beakGeo = new THREE.ConeGeometry(0.22, 0.5, 5);
    beakGeo.rotateX(Math.PI / 2);
    const beakMesh = new THREE.Mesh(beakGeo, beakMaterial);
    beakMesh.position.set(0, 1.35, 0.92);
    penguinGroup.add(beakMesh);

    // Flippers
    const flipperGeo = new THREE.ConeGeometry(0.4, 1.3, 5);
    flipperGeo.rotateX(Math.PI);

    const leftFlipper = new THREE.Mesh(flipperGeo, bodyMaterial);
    leftFlipper.position.set(-1.25, 0.1, 0);
    leftFlipper.rotation.z = Math.PI / 5;

    const rightFlipper = new THREE.Mesh(flipperGeo, bodyMaterial);
    rightFlipper.position.set(1.25, 0.1, 0);
    rightFlipper.rotation.z = -Math.PI / 5;

    penguinGroup.add(leftFlipper, rightFlipper);

    // Feet
    const footGeo = new THREE.BoxGeometry(0.42, 0.12, 0.65);
    const leftFoot = new THREE.Mesh(footGeo, beakMaterial);
    leftFoot.position.set(-0.45, -1.65, 0.25);
    leftFoot.rotation.y = -Math.PI / 12;

    const rightFoot = new THREE.Mesh(footGeo, beakMaterial);
    rightFoot.position.set(0.45, -1.65, 0.25);
    rightFoot.rotation.y = Math.PI / 12;

    penguinGroup.add(leftFoot, rightFoot);

    // Anime.js Path Animation
    const pathObj = { t: 0 };
    const pathAnim = animate(pathObj, {
      t: 1,
      duration: 4000,
      loop: true,
      ease: "easeInOutSine",
      alternate: true,
    });

    // Mouse Tracking - Disabled on Mobile (< 768px)
    const mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };
    const handleMouseMove = (e: MouseEvent) => {
      if (!interactive || window.innerWidth < 768) return;
      mouse.targetX = (e.clientX / window.innerWidth - 0.5) * 1.5;
      mouse.targetY = (e.clientY / window.innerHeight - 0.5) * 0.8;
    };

    if (interactive) {
      window.addEventListener("mousemove", handleMouseMove, { passive: true });
    }

    // Spin Velocity on Click
    let spinVelocity = 0;
    const handleClick = () => {
      if (interactive) spinVelocity = Math.PI * 4;
    };
    if (interactive) {
      container.addEventListener("click", handleClick);
    }

    // Notify ready after initial render
    renderer.render(scene, camera);
    if (onReady) {
      onReady();
    }

    // Render Animation Loop
    let animationFrameId: number;
    const clock = new THREE.Clock();

    const animateLoop = () => {
      animationFrameId = requestAnimationFrame(animateLoop);
      const elapsedTime = clock.getElapsedTime();

      if (interactive && window.innerWidth >= 768) {
        mouse.x += (mouse.targetX - mouse.x) * 0.08;
        mouse.y += (mouse.targetY - mouse.y) * 0.08;
      }

      // Orbit Lights for Facet Sparkle
      orangePointLight.position.x = Math.sin(elapsedTime * 1.5) * 4;
      orangePointLight.position.z = Math.cos(elapsedTime * 1.5) * 4;

      blueRimLight.position.x = -Math.sin(elapsedTime * 1.5) * 4;
      blueRimLight.position.z = -Math.cos(elapsedTime * 1.5) * 4;

      if (!prefersReducedMotion) {
        // Idle Motion
        penguinGroup.position.y = Math.sin(elapsedTime * 2.2) * 0.15;
        const isDesktop = window.innerWidth >= 768;
        penguinGroup.rotation.y =
          (side === "left" ? 0.35 : -0.35) +
          (interactive && isDesktop ? mouse.x * 0.7 : Math.sin(elapsedTime * 0.8) * 0.3);
        penguinGroup.rotation.x = interactive && isDesktop ? mouse.y * 0.35 : Math.cos(elapsedTime * 0.8) * 0.15;

        // Flipper Flap
        leftFlipper.rotation.z = Math.PI / 5 + Math.sin(elapsedTime * 3) * 0.12;
        rightFlipper.rotation.z = -Math.PI / 5 - Math.sin(elapsedTime * 3) * 0.12;
      }

      // Click Spin
      if (spinVelocity > 0.01) {
        penguinGroup.rotation.y += spinVelocity * 0.1;
        spinVelocity *= 0.92;
      }

      renderer.render(scene, camera);
    };

    animateLoop();

    // Cleanup
    return () => {
      if (interactive) {
        window.removeEventListener("mousemove", handleMouseMove);
        container.removeEventListener("click", handleClick);
      }
      cancelAnimationFrame(animationFrameId);
      pathAnim.pause();

      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }

      scene.clear();
      bodyMaterial.dispose();
      bellyMaterial.dispose();
      beakMaterial.dispose();
      eyeMaterial.dispose();
      renderer.dispose();
    };
  }, [side, size, interactive, onReady]);

  return (
    <div
      ref={containerRef}
      className={`relative flex items-center justify-center bg-transparent border-0 shadow-none ${
        interactive ? "interactive cursor-pointer pointer-events-auto" : "pointer-events-none"
      } ${className}`}
      title={interactive ? "Click to spin the crystal penguin!" : undefined}
    />
  );
}
