"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { animate } from "animejs";

interface Penguin3DCanvasProps {
  className?: string;
  side?: "left" | "right";
}

export function Penguin3DCanvas({ className = "", side = "right" }: Penguin3DCanvasProps) {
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
    camera.position.set(0, 0.4, 5.8); // Closer camera for larger penguin

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    const size = Math.min(container.clientWidth || 360, 440);
    renderer.setSize(size, size);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // Group Container
    const penguinGroup = new THREE.Group();
    scene.add(penguinGroup);

    // Initial offset per side
    if (side === "left") {
      penguinGroup.rotation.y = Math.PI * 0.15;
    } else {
      penguinGroup.rotation.y = -Math.PI * 0.15;
    }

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
    const bodyGeo = new THREE.SphereGeometry(1.25, 14, 14);
    bodyGeo.scale(1, 1.4, 0.9);
    const bodyEdges = new THREE.EdgesGeometry(bodyGeo);
    const bodyLines = new THREE.LineSegments(bodyEdges, mainLineMaterial);
    penguinGroup.add(bodyLines);

    // Belly Line Outline
    const bellyGeo = new THREE.SphereGeometry(1.0, 12, 12);
    bellyGeo.scale(0.82, 1.15, 0.42);
    const bellyEdges = new THREE.EdgesGeometry(bellyGeo);
    const bellyLines = new THREE.LineSegments(bellyEdges, accentLineMaterial);
    bellyLines.position.set(0, -0.1, 0.62);
    penguinGroup.add(bellyLines);

    // Head Line Outline
    const headGeo = new THREE.SphereGeometry(0.85, 12, 12);
    const headEdges = new THREE.EdgesGeometry(headGeo);
    const headLines = new THREE.LineSegments(headEdges, mainLineMaterial);
    headLines.position.set(0, 1.45, 0.1);
    penguinGroup.add(headLines);

    // Beak Line Cone
    const beakGeo = new THREE.ConeGeometry(0.22, 0.5, 10);
    beakGeo.rotateX(Math.PI / 2);
    const beakEdges = new THREE.EdgesGeometry(beakGeo);
    const beakLines = new THREE.LineSegments(beakEdges, mainLineMaterial);
    beakLines.position.set(0, 1.35, 0.92);
    penguinGroup.add(beakLines);

    // Flippers Line Outlines
    const flipperGeo = new THREE.SphereGeometry(0.42, 10, 10);
    flipperGeo.scale(0.25, 1.35, 0.5);

    const leftFlipperEdges = new THREE.EdgesGeometry(flipperGeo);
    const leftFlipper = new THREE.LineSegments(leftFlipperEdges, secondaryLineMaterial);
    leftFlipper.position.set(-1.3, 0.2, 0);
    leftFlipper.rotation.z = Math.PI / 6;

    const rightFlipperEdges = new THREE.EdgesGeometry(flipperGeo);
    const rightFlipper = new THREE.LineSegments(rightFlipperEdges, secondaryLineMaterial);
    rightFlipper.position.set(1.3, 0.2, 0);
    rightFlipper.rotation.z = -Math.PI / 6;

    penguinGroup.add(leftFlipper, rightFlipper);

    // Feet Line Outlines
    const footGeo = new THREE.BoxGeometry(0.4, 0.1, 0.65);
    const leftFootEdges = new THREE.EdgesGeometry(footGeo);
    const leftFoot = new THREE.LineSegments(leftFootEdges, mainLineMaterial);
    leftFoot.position.set(-0.42, -1.65, 0.25);

    const rightFootEdges = new THREE.EdgesGeometry(footGeo);
    const rightFoot = new THREE.LineSegments(rightFootEdges, mainLineMaterial);
    rightFoot.position.set(0.42, -1.65, 0.25);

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
        penguinGroup.position.y = Math.sin(elapsedTime * 2.2) * 0.14;
        penguinGroup.rotation.y = (side === "left" ? 0.3 : -0.3) + mouse.x * 0.7;
        penguinGroup.rotation.x = mouse.y * 0.35;

        leftFlipper.rotation.z = Math.PI / 6 + Math.sin(elapsedTime * 3) * 0.14;
        rightFlipper.rotation.z = -Math.PI / 6 - Math.sin(elapsedTime * 3) * 0.14;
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
  }, [side]);

  return (
    <div
      ref={containerRef}
      className={`interactive cursor-pointer relative flex flex-col items-center justify-center bg-transparent border-0 shadow-none pointer-events-auto ${className}`}
      title="Click to spin the wireframe penguin!"
    >
      {/* SVG Line Draw Accent Penguin Path */}
      <svg className="w-20 h-20 mb-2 overflow-visible opacity-90" viewBox="0 0 100 100" fill="none">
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
