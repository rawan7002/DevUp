import { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface DevUpScene3DProps {
  reducedMotion: boolean;
}

function createExtrudedShape(
  points: [number, number][],
  holePoints?: [number, number][],
  depth = 0.28,
): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape();
  points.forEach(([x, y], index) => {
    if (index === 0) shape.moveTo(x, y);
    else shape.lineTo(x, y);
  });
  shape.closePath();

  if (holePoints && holePoints.length > 0) {
    const hole = new THREE.Path();
    holePoints.forEach(([x, y], index) => {
      if (index === 0) hole.moveTo(x, y);
      else hole.lineTo(x, y);
    });
    hole.closePath();
    shape.holes.push(hole);
  }

  const geometry = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelThickness: 0.035,
    bevelSize: 0.03,
    bevelSegments: 3,
  });
  geometry.center();
  return geometry;
}

export function DevUpScene3D({ reducedMotion }: DevUpScene3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const scene = new THREE.Scene();

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    const aspect = width / height;
    const baseZ = aspect < 0.75 ? 9.6 : aspect < 1.0 ? 7.8 : 5.6;
    const camera = new THREE.PerspectiveCamera(42, aspect, 0.1, 100);
    camera.position.set(0, 0, reducedMotion ? baseZ : baseZ + 3.4);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.appendChild(renderer.domElement);

    // Lighting
    const ambient = new THREE.AmbientLight('#8FA8FF', 0.9);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight('#FFFFFF', 2.2);
    keyLight.position.set(4, 5, 6);
    scene.add(keyLight);

    const cobaltLight = new THREE.PointLight('#1530FF', 18, 18);
    cobaltLight.position.set(-3.2, -1.5, 3.5);
    scene.add(cobaltLight);

    const cyanRim = new THREE.PointLight('#00D4FF', 14, 16);
    cyanRim.position.set(3.4, 2.2, 2.8);
    scene.add(cyanRim);

    // DevUp 3D Logo Group
    const logoGroup = new THREE.Group();
    scene.add(logoGroup);

    const whiteMat = new THREE.MeshStandardMaterial({
      color: '#F4F7FC',
      roughness: 0.22,
      metalness: 0.35,
    });

    const cobaltMat = new THREE.MeshStandardMaterial({
      color: '#1530FF',
      emissive: '#0A1E99',
      emissiveIntensity: 0.55,
      roughness: 0.2,
      metalness: 0.5,
    });

    const cyanMat = new THREE.MeshStandardMaterial({
      color: '#00D4FF',
      emissive: '#0077AA',
      emissiveIntensity: 0.65,
      roughness: 0.18,
      metalness: 0.45,
    });

    // Outer D
    const dGeo = createExtrudedShape(
      [
        [-1.05, 1.15],
        [-0.05, 1.15],
        [0.55, 0.55],
        [0.55, -0.55],
        [-0.05, -1.15],
        [-1.05, -1.15],
      ],
      [
        [-0.7, 0.8],
        [-0.2, 0.8],
        [0.2, 0.4],
        [0.2, -0.4],
        [-0.2, -0.8],
        [-0.7, -0.8],
      ],
      0.34,
    );
    const dMesh = new THREE.Mesh(dGeo, whiteMat);
    dMesh.position.set(-0.22, 0, 0);
    logoGroup.add(dMesh);

    // Interlocking U
    const uGeo = createExtrudedShape(
      [
        [-0.38, 0.65],
        [-0.06, 0.65],
        [-0.06, -0.42],
        [0.24, -0.72],
        [0.54, -0.42],
        [0.54, 1.15],
        [0.86, 1.15],
        [0.86, -0.56],
        [0.36, -1.06],
        [0.12, -1.06],
        [-0.38, -0.56],
      ],
      undefined,
      0.34,
    );
    const uMesh = new THREE.Mesh(uGeo, whiteMat);
    uMesh.position.set(0.24, 0.04, 0.14);
    logoGroup.add(uMesh);

    // Diagonal Cobalt Slash
    const slashGeo = createExtrudedShape(
      [
        [0.25, 1.15],
        [0.55, 1.15],
        [-0.35, -1.15],
        [-0.65, -1.15],
      ],
      undefined,
      0.22,
    );
    const slashMesh = new THREE.Mesh(slashGeo, cobaltMat);
    slashMesh.position.set(0.02, 0, -0.18);
    logoGroup.add(slashMesh);

    // Left Bracket <
    const leftBracketGeo = createExtrudedShape(
      [
        [-1.35, 0.56],
        [-1.16, 0.37],
        [-1.52, 0],
        [-1.16, -0.37],
        [-1.35, -0.56],
        [-1.9, 0],
      ],
      undefined,
      0.24,
    );
    const leftBracket = new THREE.Mesh(leftBracketGeo, cyanMat);
    leftBracket.position.set(-1.42, 0, 0.42);
    logoGroup.add(leftBracket);

    // Right Bracket >
    const rightBracketGeo = createExtrudedShape(
      [
        [1.35, 0.56],
        [1.9, 0],
        [1.35, -0.56],
        [1.16, -0.37],
        [1.52, 0],
        [1.16, 0.37],
      ],
      undefined,
      0.24,
    );
    const rightBracket = new THREE.Mesh(rightBracketGeo, cobaltMat);
    rightBracket.position.set(1.42, 0, 0.42);
    logoGroup.add(rightBracket);

    // Subtle Orbital Wireframe Ring
    const ringGeo = new THREE.TorusGeometry(2.35, 0.012, 16, 120);
    const ringMat = new THREE.MeshBasicMaterial({
      color: '#1530FF',
      transparent: true,
      opacity: 0.45,
    });
    const ringMesh = new THREE.Mesh(ringGeo, ringMat);
    ringMesh.rotation.x = Math.PI * 0.38;
    ringMesh.rotation.y = -0.22;
    logoGroup.add(ringMesh);

    // Depth Particle Field
    const particleCount = 160;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 16;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 10;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 10 - 2;
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: '#00D4FF',
      size: 0.04,
      transparent: true,
      opacity: 0.45,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // Mutable animation state (zero React re-renders)
    let targetMouseX = 0;
    let targetMouseY = 0;
    let currentMouseX = 0;
    let currentMouseY = 0;
    let currentScroll = 0;
    let animId = 0;
    const startTime = performance.now();

    const onPointerMove = (e: PointerEvent) => {
      if (reducedMotion) return;
      targetMouseX = (e.clientX / window.innerWidth) * 2 - 1;
      targetMouseY = (e.clientY / window.innerHeight) * 2 - 1;
    };

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('resize', onResize);

    const animate = (now: number) => {
      animId = requestAnimationFrame(animate);

      const elapsed = (now - startTime) / 1000;
      const introT = reducedMotion ? 1 : Math.min(1, elapsed / 1.35);
      const easeOut = 1 - Math.pow(1 - introT, 3);

      // Smooth lerp for mouse and scroll
      currentMouseX += (targetMouseX - currentMouseX) * 0.07;
      currentMouseY += (targetMouseY - currentMouseY) * 0.07;

      const heroHeight = window.innerHeight || 900;
      const targetScroll = Math.min(1.5, window.scrollY / heroHeight);
      currentScroll += (targetScroll - currentScroll) * 0.09;

      // Camera entrance + scroll zoom (responsive distance for portrait mobile)
      const curAspect = camera.aspect;
      const responsiveBaseZ = curAspect < 0.75 ? 9.6 : curAspect < 1.0 ? 7.8 : 5.6;
      const logoBaseY = curAspect < 0.75 ? 0.9 : curAspect < 1.0 ? 0.55 : 0;
      const startZ = responsiveBaseZ + 3.4;

      camera.position.z = reducedMotion
        ? responsiveBaseZ
        : startZ - easeOut * (startZ - responsiveBaseZ) + currentScroll * 2.2;
      camera.position.y = reducedMotion ? 0 : -currentScroll * 0.65;

      // Logo 3D rotation & scroll depth
      const idleFloat = reducedMotion ? 0 : Math.sin(elapsed * 1.1) * 0.06;
      logoGroup.position.y = logoBaseY + idleFloat;
      logoGroup.rotation.y = reducedMotion
        ? 0
        : (1 - easeOut) * -0.9 + currentMouseX * 0.28 + currentScroll * 0.6;
      logoGroup.rotation.x = reducedMotion
        ? 0
        : (1 - easeOut) * 0.35 + currentMouseY * 0.18 - currentScroll * 0.22;

      // Separate brackets in Z on scroll
      leftBracket.position.z = 0.42 + currentScroll * 0.65;
      rightBracket.position.z = 0.42 + currentScroll * 0.65;
      ringMesh.rotation.z = reducedMotion ? 0 : elapsed * 0.18 + currentScroll * 1.2;
      particles.rotation.y = reducedMotion ? 0 : elapsed * 0.03 + currentMouseX * 0.06;

      renderer.render(scene, camera);
    };

    animId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);
      dGeo.dispose();
      uGeo.dispose();
      slashGeo.dispose();
      leftBracketGeo.dispose();
      rightBracketGeo.dispose();
      ringGeo.dispose();
      particleGeo.dispose();
      whiteMat.dispose();
      cobaltMat.dispose();
      cyanMat.dispose();
      ringMat.dispose();
      particleMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [reducedMotion]);

  return <div ref={containerRef} className="hero-canvas-3d" aria-hidden="true" />;
}
