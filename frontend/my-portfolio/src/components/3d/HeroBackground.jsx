import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function HeroBackground() {
  const mountRef = useRef(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      48,
      window.innerWidth / window.innerHeight,
      0.1,
      100
    );
    camera.position.z = 7.5;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    const rig = new THREE.Group();
    scene.add(rig);

    // Outer architectural wireframe torus
    const outerTorus = new THREE.Mesh(
      new THREE.TorusGeometry(3.2, 0.45, 20, 80),
      new THREE.MeshBasicMaterial({
        color: 0x38bdf8,
        wireframe: true,
        transparent: true,
        opacity: 0.08,
      })
    );
    outerTorus.rotation.x = 1.05;
    outerTorus.rotation.y = -0.3;
    rig.add(outerTorus);

    // Inner glowing indigo geodesic structure
    const innerGeo = new THREE.Mesh(
      new THREE.IcosahedronGeometry(1.75, 1),
      new THREE.MeshStandardMaterial({
        color: 0x1e1b4b,
        emissive: 0x312e81,
        emissiveIntensity: 0.45,
        roughness: 0.25,
        metalness: 0.85,
        wireframe: true,
      })
    );
    rig.add(innerGeo);

    // Orbital accent ring
    const accentRing = new THREE.Mesh(
      new THREE.RingGeometry(4.1, 4.14, 96),
      new THREE.MeshBasicMaterial({
        color: 0x818cf8,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.22,
      })
    );
    accentRing.rotation.x = 1.25;
    accentRing.rotation.y = 0.35;
    rig.add(accentRing);

    // Ambient depth particles
    const count = 240;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 18;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 14;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 10;
    }

    const particlesGeo = new THREE.BufferGeometry();
    particlesGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const particlesMat = new THREE.PointsMaterial({
      color: 0x7dd3fc,
      size: 0.035,
      transparent: true,
      opacity: 0.45,
    });
    const particles = new THREE.Points(particlesGeo, particlesMat);
    rig.add(particles);

    // Subtle colored rim lights
    scene.add(new THREE.AmbientLight(0xffffff, 0.8));
    const cyanLight = new THREE.PointLight(0x38bdf8, 12, 20);
    cyanLight.position.set(4, 3, 5);
    scene.add(cyanLight);

    const indigoLight = new THREE.PointLight(0x818cf8, 10, 20);
    indigoLight.position.set(-4, -3, 4);
    scene.add(indigoLight);

    let pointerX = 0;
    let pointerY = 0;
    let smoothX = 0;
    let smoothY = 0;
    let scrollProgress = 0;
    let smoothScroll = 0;

    const onPointerMove = (e) => {
      pointerX = (e.clientX / window.innerWidth) * 2 - 1;
      pointerY = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    const onScroll = () => {
      const maxScroll = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1
      );
      scrollProgress = window.scrollY / maxScroll;
    };

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);

    let animId;
    const clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      smoothX += (pointerX - smoothX) * 0.05;
      smoothY += (pointerY - smoothY) * 0.05;
      smoothScroll += (scrollProgress - smoothScroll) * 0.06;

      // Combine cursor tilt with continuous scroll rotation
      rig.rotation.y = smoothX * 0.28 + smoothScroll * Math.PI * 1.35;
      rig.rotation.x = smoothY * 0.2 + smoothScroll * 0.65;

      // Subtle lateral drift as the user scrolls down the page
      rig.position.x = Math.sin(smoothScroll * Math.PI) * 1.1;
      camera.position.z = 7.5 - Math.sin(smoothScroll * Math.PI) * 1.2;

      outerTorus.rotation.z = t * 0.07;
      innerGeo.rotation.y = -t * 0.14;
      innerGeo.rotation.x = t * 0.09;
      accentRing.rotation.z = -t * 0.05;
      particles.rotation.y = t * 0.02;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      cancelAnimationFrame(animId);
      if (renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      outerTorus.geometry.dispose();
      outerTorus.material.dispose();
      innerGeo.geometry.dispose();
      innerGeo.material.dispose();
      accentRing.geometry.dispose();
      accentRing.material.dispose();
      particlesGeo.dispose();
      particlesMat.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className="fixed inset-0 w-screen h-screen pointer-events-none z-0 overflow-hidden"
    >
      {/* Ambient top & bottom color washes */}
      <div className="absolute -top-32 left-1/4 w-[540px] h-[540px] rounded-full bg-sky-500/10 blur-[130px]" />
      <div className="absolute bottom-0 right-1/4 w-[480px] h-[480px] rounded-full bg-indigo-500/10 blur-[130px]" />
    </div>
  );
}