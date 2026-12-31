import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function AmbientCanvas({ motionEnabled }) {
  const canvasRef = useRef(null);
  const motionRef = useRef(motionEnabled);

  useEffect(() => {
    motionRef.current = motionEnabled;
  }, [motionEnabled]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      50,
      window.innerWidth / window.innerHeight,
      0.1,
      80
    );
    camera.position.z = 12;

    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: 'low-power',
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.8));

    // Warm ivory + coral atmospheric 3D dust field
    const count = 420;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const warmCoral = new THREE.Color(0xff8c59);
    const ivory = new THREE.Color(0xf1eee8);

    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 34;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 28;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 20;

      const c = Math.random() < 0.28 ? warmCoral : ivory;
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const mat = new THREE.PointsMaterial({
      size: 0.052,
      vertexColors: true,
      transparent: true,
      opacity: 0.38,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    const points = new THREE.Points(geo, mat);
    scene.add(points);

    // Subtle thin orbital horizon arc for quiet 3D architectural depth
    const ringGeo = new THREE.TorusGeometry(6.8, 0.012, 8, 140);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xff8c59,
      transparent: true,
      opacity: 0.08,
    });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.rotation.x = Math.PI * 0.44;
    ring.rotation.y = -0.18;
    ring.position.set(2.2, -0.5, -4);
    scene.add(ring);

    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
    let scrollY = window.scrollY;

    const onMove = (e) => {
      mouse.tx = (e.clientX / window.innerWidth - 0.5) * 2;
      mouse.ty = -(e.clientY / window.innerHeight - 0.5) * 2;
    };
    const onScroll = () => {
      scrollY = window.scrollY;
    };
    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);

    const clock = new THREE.Clock();
    let rafId;

    const render = () => {
      rafId = requestAnimationFrame(render);
      const t = clock.getElapsedTime();

      if (motionRef.current) {
        mouse.x += (mouse.tx - mouse.x) * 0.03;
        mouse.y += (mouse.ty - mouse.y) * 0.03;

        const maxScroll = Math.max(document.body.scrollHeight - window.innerHeight, 1);
        const progress = Math.min(scrollY / maxScroll, 1);

        points.rotation.y = t * 0.015 + mouse.x * 0.06;
        points.rotation.x = progress * 0.22 + mouse.y * 0.04;
        ring.rotation.z = t * 0.045;
        ring.position.y = -0.5 + Math.sin(t * 0.25) * 0.25;

        camera.position.x = mouse.x * 0.35;
        camera.position.y = mouse.y * 0.22;
        camera.lookAt(0, 0, 0);
      }

      renderer.render(scene, camera);
    };

    render();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      geo.dispose();
      mat.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      renderer.dispose();
    };
  }, []);

  return <canvas ref={canvasRef} className="ambient-canvas" aria-hidden="true" />;
}
