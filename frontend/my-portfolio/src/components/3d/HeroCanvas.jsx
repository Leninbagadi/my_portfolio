import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function HeroCanvas() {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const scene = new THREE.Scene();

    const getSize = () => ({
      width: container.clientWidth || 420,
      height: container.clientHeight || 420,
    });

    const { width, height } = getSize();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 0, 5.2);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.domElement.style.display = 'block';
    container.appendChild(renderer.domElement);

    // Group to hold our 3D assembly
    const coreGroup = new THREE.Group();
    scene.add(coreGroup);

    // 1. Inner metallic core
    const innerGeo = new THREE.IcosahedronGeometry(1.15, 1);
    const innerMat = new THREE.MeshStandardMaterial({
      color: 0x090d16,
      metalness: 0.9,
      roughness: 0.15,
      flatShading: true,
    });
    const innerMesh = new THREE.Mesh(innerGeo, innerMat);
    coreGroup.add(innerMesh);

    // 2. Outer glowing cyan wireframe cage
    const outerGeo = new THREE.IcosahedronGeometry(1.55, 1);
    const outerMat = new THREE.MeshBasicMaterial({
      color: 0x22d3ee,
      wireframe: true,
      transparent: true,
      opacity: 0.35,
    });
    const outerMesh = new THREE.Mesh(outerGeo, outerMat);
    coreGroup.add(outerMesh);

    // 3. Orbiting particle ring
    const particleCount = 160;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const angle = (i / particleCount) * Math.PI * 2;
      const radius = 2.1 + (Math.random() - 0.5) * 0.35;
      positions[i * 3] = Math.cos(angle) * radius;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 0.45;
      positions[i * 3 + 2] = Math.sin(angle) * radius;
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: 0x38bdf8,
      size: 0.045,
      transparent: true,
      opacity: 0.85,
    });
    const ringParticles = new THREE.Points(particleGeo, particleMat);
    ringParticles.rotation.x = 0.45;
    ringParticles.rotation.z = -0.25;
    coreGroup.add(ringParticles);

    // 4. Studio Lighting
    scene.add(new THREE.AmbientLight(0xffffff, 0.9));

    const cyanLight = new THREE.PointLight(0x22d3ee, 14, 15);
    cyanLight.position.set(3, 3, 4);
    scene.add(cyanLight);

    const indigoLight = new THREE.PointLight(0x818cf8, 12, 15);
    indigoLight.position.set(-3, -2, 3);
    scene.add(indigoLight);

    // 5. Pointer interaction
    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;

    const onPointerMove = (e) => {
      const rect = container.getBoundingClientRect();
      mouseX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      mouseY = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    };

    window.addEventListener('pointermove', onPointerMove);

    // 6. ResizeObserver for bulletproof responsiveness
    const resizeObserver = new ResizeObserver(() => {
      if (!container) return;
      const updated = getSize();
      camera.aspect = updated.width / updated.height;
      camera.updateProjectionMatrix();
      renderer.setSize(updated.width, updated.height);
    });
    resizeObserver.observe(container);

    // 7. Render loop
    let animId;
    const clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      targetX += (mouseX - targetX) * 0.06;
      targetY += (mouseY - targetY) * 0.06;

      innerMesh.rotation.y = t * 0.35 + targetX * 0.9;
      innerMesh.rotation.x = t * 0.2 - targetY * 0.9;

      outerMesh.rotation.y = -t * 0.2 + targetX * 0.5;
      outerMesh.rotation.z = t * 0.15;

      ringParticles.rotation.y = t * 0.3;
      coreGroup.position.y = Math.sin(t * 1.4) * 0.12;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      resizeObserver.disconnect();
      cancelAnimationFrame(animId);
      if (renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      innerGeo.dispose();
      innerMat.dispose();
      outerGeo.dispose();
      outerMat.dispose();
      particleGeo.dispose();
      particleMat.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div className="relative w-full h-[360px] sm:h-[440px] flex items-center justify-center">
      {/* Subtle radial glow behind 3D object */}
      <div className="absolute w-72 h-72 rounded-full bg-cyan-500/15 blur-3xl pointer-events-none" />
      <div
        ref={containerRef}
        className="w-full h-full cursor-grab active:cursor-grabbing"
      />
      <span className="absolute bottom-3 text-[11px] font-mono text-zinc-500 pointer-events-none">
        Interactive 3D Core • Move cursor to orbit
      </span>
    </div>
  );
}