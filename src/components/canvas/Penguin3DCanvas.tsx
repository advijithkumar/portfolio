"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { animate } from "animejs";

export function Penguin3DCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const svgPathRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    const container = containerRef.current;

    // Respect reduced motion
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // 1. Anime.js Line Draw for SVG Penguin Accent
    if (svgPathRef.current) {
      const path = svgPathRef.current;
      const length = path.getTotalLength();
      path.style.strokeDasharray = `${length}`;
      path.style.strokeDashoffset = `${length}`;

      animate(path, {
        strokeDashoffset: [length, 0],
        duration: 1800,
        ease: "easeInOutQuart",
      });
    }

    // 2. Three.js 3D Line/Wireframe Vector Penguin
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
    camera.position.set(0, 0.5, 7.5);

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    const size = Math.min(container.clientWidth || 260, 300);
    renderer.setSize(size, size);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // Group Container
    const penguinGroup = new THREE.Group();
    scene.add(penguinGroup);

    // Line Materials
    const mainLineMaterial = new THREE.LineBasicMaterial({
      color: 0xfe7f2d,
      linewidth: 2,
    });
    const secondaryLineMaterial = new THREE.LineBasicMaterial({
      color: 0x233d4d,
      linewidth: 2,
    });
    const accentLineMaterial = new THREE.LineBasicMaterial({
      color: 0xffffff,
      linewidth: 2,
    });

    // Body Wireframe Outline
    const bodyGeo = new THREE.SphereGeometry(1.2, 12, 12);
    bodyGeo.scale(1, 1.4, 0.9);
    const bodyEdges = new THREE.EdgesGeometry(bodyGeo);
    const bodyLines = new THREE.LineSegments(bodyEdges, mainLineMaterial);
    penguinGroup.add(bodyLines);

    // Belly Line Outline
    const bellyGeo = new THREE.SphereGeometry(0.95, 10, 10);
    bellyGeo.scale(0.8, 1.15, 0.4);
    const bellyEdges = new THREE.EdgesGeometry(bellyGeo);
    const bellyLines = new THREE.LineSegments(bellyEdges, accentLineMaterial);
    bellyLines.position.set(0, -0.1, 0.6);
    penguinGroup.add(bellyLines);

    // Head Line Outline
    const headGeo = new THREE.SphereGeometry(0.8, 10, 10);
    const headEdges = new THREE.EdgesGeometry(headGeo);
    const headLines = new THREE.LineSegments(headEdges, mainLineMaterial);
    headLines.position.set(0, 1.4, 0.1);
    penguinGroup.add(headLines);

    // Beak Line Cone
    const beakGeo = new THREE.ConeGeometry(0.2, 0.45, 8);
    beakGeo.rotateX(Math.PI / 2);
    const beakEdges = new THREE.EdgesGeometry(beakGeo);
    const beakLines = new THREE.LineSegments(beakEdges, mainLineMaterial);
    beakLines.position.set(0, 1.3, 0.9);
    penguinGroup.add(beakLines);

    // Flippers Line Outlines
    const flipperGeo = new THREE.SphereGeometry(0.4, 8, 8);
    flipperGeo.scale(0.25, 1.3, 0.5);

    const leftFlipperEdges = new THREE.EdgesGeometry(flipperGeo);
    const leftFlipper = new THREE.LineSegments(leftFlipperEdges, secondaryLineMaterial);
    leftFlipper.position.set(-1.25, 0.2, 0);
    leftFlipper.rotation.z = Math.PI / 6;

    const rightFlipperEdges = new THREE.EdgesGeometry(flipperGeo);
    const rightFlipper = new THREE.LineSegments(rightFlipperEdges, secondaryLineMaterial);
    rightFlipper.position.set(1.25, 0.2, 0);
    rightFlipper.rotation.z = -Math.PI / 6;

    penguinGroup.add(leftFlipper, rightFlipper);

    // Feet Line Outlines
    const footGeo = new THREE.BoxGeometry(0.35, 0.1, 0.6);
    const leftFootEdges = new THREE.EdgesGeometry(footGeo);
    const leftFoot = new THREE.LineSegments(leftFootEdges, mainLineMaterial);
    leftFoot.position.set(-0.4, -1.6, 0.25);

    const rightFootEdges = new THREE.EdgesGeometry(footGeo);
    const rightFoot = new THREE.LineSegments(rightFootEdges, mainLineMaterial);
    rightFoot.position.set(0.4, -1.6, 0.25);

    penguinGroup.add(leftFoot, rightFoot);

    // Mouse Tracking
    const mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };
    const handleMouseMove = (e: MouseEvent) => {
      mouse.targetX = (e.clientX / window.innerWidth - 0.5) * 1.5;
      mouse.targetY = (e.clientY / window.innerHeight - 0.5) * 0.8;
    };
    window.addEventListener("mousemove", handleMouseMove, { passive: true });

    // Spin on click
    let spinVelocity = 0;
    const handleClick = () => {
      spinVelocity = Math.PI * 4;
    };
    container.addEventListener("click", handleClick);

    // Animation Loop
    let animationFrameId: number;
    let clock = new THREE.Clock();

    const animateLoop = () => {
      animationFrameId = requestAnimationFrame(animateLoop);
      const elapsedTime = clock.getElapsedTime();

      mouse.x += (mouse.targetX - mouse.x) * 0.08;
      mouse.y += (mouse.targetY - mouse.y) * 0.08;

      if (!prefersReducedMotion) {
        // Idle motion
        penguinGroup.position.y = Math.sin(elapsedTime * 2.5) * 0.1;
        penguinGroup.rotation.y = mouse.x * 0.7;
        penguinGroup.rotation.x = mouse.y * 0.4;

        leftFlipper.rotation.z = Math.PI / 6 + Math.sin(elapsedTime * 3) * 0.12;
        rightFlipper.rotation.z = -Math.PI / 6 - Math.sin(elapsedTime * 3) * 0.12;
      }

      if (spinVelocity > 0.01) {
        penguinGroup.rotation.y += spinVelocity * 0.1;
        spinVelocity *= 0.92;
      }

      renderer.render(scene, camera);
    };

    animateLoop();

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
      className="interactive cursor-pointer relative flex flex-col items-center justify-center border-4 border-black dark:border-[#DEDFE0] bg-card p-3 shadow-flat hover:shadow-flat-hover transition-all duration-200"
      title="Click to spin the wireframe penguin!"
    >
      <span className="absolute top-2 right-3 text-[10px] font-extrabold uppercase tracking-widest text-[#FE7F2D] border border-black dark:border-[#DEDFE0] px-1.5 py-0.5 bg-white dark:bg-black">
        line vector mascot 🐧
      </span>

      {/* SVG Line Draw Accent Penguin Path */}
      <svg className="w-16 h-16 my-1 overflow-visible" viewBox="0 0 100 100" fill="none">
        <path
          ref={svgPathRef}
          d="M 50 10 C 35 10 30 25 30 40 C 20 45 15 65 25 80 C 30 88 70 88 75 80 C 85 65 80 45 70 40 C 70 25 65 10 50 10 Z M 42 32 A 4 4 0 1 1 42 32.1 M 58 32 A 4 4 0 1 1 58 32.1 M 50 36 L 50 44 L 45 40 Z"
          stroke="#FE7F2D"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}
