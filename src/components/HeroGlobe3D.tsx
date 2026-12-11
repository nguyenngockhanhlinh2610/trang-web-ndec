import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export const HeroGlobe3D: React.FC = () => {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 640;
    const height = container.clientHeight || 560;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
    camera.position.set(0, 0.85, 7.6);
    camera.lookAt(0, 0.15, 0);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;
    container.appendChild(renderer.domElement);

    // Studio & Rim Lighting
    const ambientLight = new THREE.AmbientLight('#5CABC6', 1.1);
    scene.add(ambientLight);

    const topLight = new THREE.DirectionalLight('#FFFFFF', 2.8);
    topLight.position.set(4, 7, 5);
    scene.add(topLight);

    const cyanGlowLight = new THREE.PointLight('#00BFEA', 24, 18);
    cyanGlowLight.position.set(0, -0.5, 3.2);
    scene.add(cyanGlowLight);

    const rimLight = new THREE.PointLight('#186499', 16, 20);
    rimLight.position.set(-4, 3, -2);
    scene.add(rimLight);

    const rootGroup = new THREE.Group();
    rootGroup.position.set(0, -0.32, 0);
    scene.add(rootGroup);

    // 1. Circular Multi-Tiered Tech Pedestal
    const pedestalGroup = new THREE.Group();
    pedestalGroup.position.y = -1.15;
    rootGroup.add(pedestalGroup);

    const baseMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#03275C'),
      metalness: 0.65,
      roughness: 0.25,
      clearcoat: 0.8,
    });

    const outerDisc = new THREE.Mesh(new THREE.CylinderGeometry(2.35, 2.5, 0.22, 64), baseMat);
    pedestalGroup.add(outerDisc);

    const midDisc = new THREE.Mesh(new THREE.CylinderGeometry(1.95, 2.05, 0.16, 64), baseMat);
    midDisc.position.y = 0.18;
    pedestalGroup.add(midDisc);

    const innerDisc = new THREE.Mesh(
      new THREE.CylinderGeometry(1.62, 1.65, 0.08, 64),
      new THREE.MeshPhysicalMaterial({
        color: new THREE.Color('#053C78'),
        metalness: 0.4,
        roughness: 0.2,
      })
    );
    innerDisc.position.y = 0.29;
    pedestalGroup.add(innerDisc);

    // Glowing Cyan Pedestal Rings
    const ringMat = new THREE.MeshBasicMaterial({ color: '#00BFEA' });
    const ring1 = new THREE.Mesh(new THREE.TorusGeometry(2.38, 0.025, 16, 96), ringMat);
    ring1.rotation.x = Math.PI / 2;
    ring1.position.y = 0.11;
    pedestalGroup.add(ring1);

    const ring2 = new THREE.Mesh(new THREE.TorusGeometry(1.98, 0.022, 16, 96), ringMat);
    ring2.rotation.x = Math.PI / 2;
    ring2.position.y = 0.26;
    pedestalGroup.add(ring2);

    const ring3 = new THREE.Mesh(
      new THREE.TorusGeometry(1.64, 0.015, 12, 96),
      new THREE.MeshBasicMaterial({ color: '#E4F1F0', transparent: true, opacity: 0.85 })
    );
    ring3.rotation.x = Math.PI / 2;
    ring3.position.y = 0.34;
    pedestalGroup.add(ring3);

    // 2. Digital Dot-Matrix Globe Behind the Bars
    const globeGroup = new THREE.Group();
    globeGroup.position.set(0, 0.52, -0.55);
    rootGroup.add(globeGroup);

    const GLOBE_RADIUS = 1.68;

    // Subtle dark navy core
    const globeCore = new THREE.Mesh(
      new THREE.SphereGeometry(GLOBE_RADIUS * 0.97, 48, 48),
      new THREE.MeshBasicMaterial({
        color: '#03275C',
        transparent: true,
        opacity: 0.62,
      })
    );
    globeGroup.add(globeCore);

    // Dense Fibonacci Dot-Matrix Globe
    const dotCount = 1200;
    const dotPositions = new Float32Array(dotCount * 3);
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < dotCount; i++) {
      const y = 1 - (i / (dotCount - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const theta = goldenAngle * i;
      dotPositions[i * 3] = Math.cos(theta) * r * GLOBE_RADIUS;
      dotPositions[i * 3 + 1] = y * GLOBE_RADIUS;
      dotPositions[i * 3 + 2] = Math.sin(theta) * r * GLOBE_RADIUS;
    }
    const dotGeom = new THREE.BufferGeometry();
    dotGeom.setAttribute('position', new THREE.BufferAttribute(dotPositions, 3));
    const dotMat = new THREE.PointsMaterial({
      color: '#00BFEA',
      size: 0.032,
      transparent: true,
      opacity: 0.78,
    });
    const globeDots = new THREE.Points(dotGeom, dotMat);
    globeGroup.add(globeDots);

    // Wireframe latitude/longitude shell
    const globeWire = new THREE.Mesh(
      new THREE.IcosahedronGeometry(GLOBE_RADIUS * 1.005, 3),
      new THREE.MeshBasicMaterial({
        color: '#5CABC6',
        wireframe: true,
        transparent: true,
        opacity: 0.16,
      })
    );
    globeGroup.add(globeWire);

    // 3. Five Ascending Translucent Crystal/Glass Bar-Chart Columns
    const barsGroup = new THREE.Group();
    barsGroup.position.set(0, -0.82, 0.25);
    rootGroup.add(barsGroup);

    const glassBarMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#5CABC6'),
      emissive: new THREE.Color('#053C78'),
      emissiveIntensity: 0.45,
      transmission: 0.76,
      transparent: true,
      opacity: 0.92,
      roughness: 0.08,
      metalness: 0.1,
      ior: 1.5,
      thickness: 0.9,
      clearcoat: 1,
      clearcoatRoughness: 0.06,
    });

    const barHeights = [0.55, 0.95, 1.38, 1.85, 2.38];
    const barSpacing = 0.56;
    const barMeshes: THREE.Mesh[] = [];

    barHeights.forEach((h, i) => {
      const x = (i - 2) * barSpacing;
      const geom = new THREE.BoxGeometry(0.38, h, 0.38);
      const mesh = new THREE.Mesh(geom, glassBarMat);
      mesh.position.set(x, h / 2, (i - 2) * 0.05);

      // Glowing cyan edges for crisp crystal look
      const edges = new THREE.EdgesGeometry(geom);
      const edgeLine = new THREE.LineSegments(
        edges,
        new THREE.LineBasicMaterial({ color: '#00BFEA', transparent: true, opacity: 0.85 })
      );
      mesh.add(edgeLine);

      // Bright top cap glow
      const cap = new THREE.Mesh(
        new THREE.PlaneGeometry(0.36, 0.36),
        new THREE.MeshBasicMaterial({
          color: '#E4F1F0',
          transparent: true,
          opacity: 0.45,
          side: THREE.DoubleSide,
        })
      );
      cap.rotation.x = Math.PI / 2;
      cap.position.y = h / 2 + 0.002;
      mesh.add(cap);

      barsGroup.add(mesh);
      barMeshes.push(mesh);
    });

    // 4. Sweeping 3D Growth Arrow Across the Bars
    const arrowCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-1.35, 0.12, 0.48),
      new THREE.Vector3(-0.45, 0.52, 0.55),
      new THREE.Vector3(0.42, 1.15, 0.62),
      new THREE.Vector3(1.15, 2.02, 0.68),
    ]);

    const arrowTubeGeom = new THREE.TubeGeometry(arrowCurve, 48, 0.065, 16, false);
    const arrowMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#00BFEA'),
      emissive: new THREE.Color('#00BFEA'),
      emissiveIntensity: 0.65,
      roughness: 0.15,
      metalness: 0.2,
      clearcoat: 1,
    });
    const arrowTube = new THREE.Mesh(arrowTubeGeom, arrowMat);
    barsGroup.add(arrowTube);

    const arrowHeadGeom = new THREE.ConeGeometry(0.18, 0.38, 24);
    const arrowHead = new THREE.Mesh(arrowHeadGeom, arrowMat);
    const endPoint = arrowCurve.getPoint(1);
    const tangent = arrowCurve.getTangent(1).normalize();
    arrowHead.position.copy(endPoint);
    arrowHead.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), tangent);
    barsGroup.add(arrowHead);

    // 5. Subtle 3D Particle Field
    const particleCount = 180;
    const particlePositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      particlePositions[i * 3] = (Math.random() - 0.5) * 6.5;
      particlePositions[i * 3 + 1] = (Math.random() - 0.3) * 4.5;
      particlePositions[i * 3 + 2] = (Math.random() - 0.5) * 4.0;
    }
    const particleGeom = new THREE.BufferGeometry();
    particleGeom.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    const particles = new THREE.Points(
      particleGeom,
      new THREE.PointsMaterial({ color: '#5CABC6', size: 0.03, transparent: true, opacity: 0.6 })
    );
    rootGroup.add(particles);

    // Mouse Parallax
    const targetMouse = { x: 0, y: 0 };
    const currentMouse = { x: 0, y: 0 };
    const onPointerMove = (e: PointerEvent) => {
      targetMouse.x = ((e.clientX / window.innerWidth) * 2 - 1) * 0.16;
      targetMouse.y = (-(e.clientY / window.innerHeight) * 2 + 1) * 0.1;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 640;
      const h = container.clientHeight || 560;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    let animId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      currentMouse.x += (targetMouse.x - currentMouse.x) * 0.05;
      currentMouse.y += (targetMouse.y - currentMouse.y) * 0.05;

      rootGroup.rotation.y = currentMouse.x - 0.12;
      rootGroup.rotation.x = -currentMouse.y * 0.6;

      globeGroup.rotation.y = t * 0.15;
      particles.rotation.y = t * 0.04;

      // Subtle breathing on bars
      barMeshes.forEach((bar, idx) => {
        bar.position.y = barHeights[idx] / 2 + Math.sin(t * 1.4 + idx * 0.5) * 0.025;
      });

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('pointermove', onPointerMove);
      resizeObserver.disconnect();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      style={{
        width: '100%',
        height: '100%',
        minHeight: '420px',
        position: 'relative',
      }}
      aria-label="Mô hình 3D Quả địa cầu, Biểu đồ tăng trưởng và Bệ công nghệ NDEC"
    />
  );
};
