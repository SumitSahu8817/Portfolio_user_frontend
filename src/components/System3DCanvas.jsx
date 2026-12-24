import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function System3DCanvas({ nodes, selectedId, onSelect }) {
  const mountRef = useRef(null);
  const selectedRef = useRef(selectedId);
  selectedRef.current = selectedId;

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 500;
    const height = container.clientHeight || 360;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 1.2, 6.2);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    // Subtle blueprint 3D grid floor
    const grid = new THREE.GridHelper(10, 20, 0x38bdf8, 0x1e293b);
    grid.position.y = -1.6;
    grid.material.opacity = 0.25;
    grid.material.transparent = true;
    scene.add(grid);

    // Central wireframe icosahedron core
    const coreGeo = new THREE.IcosahedronGeometry(0.65, 1);
    const coreMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      wireframe: true,
      transparent: true,
      opacity: 0.5,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    scene.add(coreMesh);

    // 4 System Nodes in 3D space
    const positions = [
      new THREE.Vector3(-2.1, 0.7, 0.4),
      new THREE.Vector3(2.1, 0.8, -0.3),
      new THREE.Vector3(-1.6, -0.7, 1.1),
      new THREE.Vector3(1.8, -0.6, 0.9),
    ];

    const nodeMeshes = [];
    const lineGroup = new THREE.Group();
    scene.add(lineGroup);

    nodes.forEach((node, idx) => {
      const geo = new THREE.OctahedronGeometry(0.36, 0);
      const isSelected = node.id === selectedRef.current;
      const mat = new THREE.MeshStandardMaterial({
        color: isSelected ? 0x38bdf8 : 0x1e293b,
        emissive: isSelected ? 0x38bdf8 : 0x0f172a,
        emissiveIntensity: isSelected ? 0.75 : 0.2,
        roughness: 0.25,
        metalness: 0.7,
      });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.copy(positions[idx]);
      mesh.userData = { id: node.id, basePos: positions[idx].clone() };
      scene.add(mesh);
      nodeMeshes.push(mesh);

      // Connecting line to core
      const lineGeo = new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(0, 0, 0),
        positions[idx],
      ]);
      const lineMat = new THREE.LineBasicMaterial({
        color: 0x1d4ed8,
        transparent: true,
        opacity: 0.28,
      });
      lineGroup.add(new THREE.Line(lineGeo, lineMat));
    });

    // Lighting
    const ambient = new THREE.AmbientLight(0xffffff, 0.9);
    scene.add(ambient);
    const dirLight = new THREE.DirectionalLight(0xffffff, 1.2);
    dirLight.position.set(4, 6, 5);
    scene.add(dirLight);

    // Mouse parallax & raycasting
    const mouse = new THREE.Vector2(0, 0);
    const raycaster = new THREE.Raycaster();
    let targetCamX = 0;
    let targetCamY = 1.2;

    const onMouseMove = (e) => {
      const rect = container.getBoundingClientRect();
      mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      targetCamX = mouse.x * 0.65;
      targetCamY = 1.2 + mouse.y * 0.35;
    };

    const onClick = (e) => {
      const rect = container.getBoundingClientRect();
      mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(mouse, camera);
      const hits = raycaster.intersectObjects(nodeMeshes);
      if (hits.length > 0 && onSelect) {
        onSelect(hits[0].object.userData.id);
      }
    };

    container.addEventListener('mousemove', onMouseMove);
    container.addEventListener('click', onClick);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 500;
      const h = container.clientHeight || 360;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let animId;
    const clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      if (!reducedMotion) {
        coreMesh.rotation.y = t * 0.35;
        coreMesh.rotation.x = t * 0.2;
        nodeMeshes.forEach((m, i) => {
          m.rotation.y = t * 0.6 + i;
          m.position.y = m.userData.basePos.y + Math.sin(t * 1.4 + i) * 0.1;
        });
      }

      // Highlight selected node
      nodeMeshes.forEach((m) => {
        const active = m.userData.id === selectedRef.current;
        m.material.color.setHex(active ? 0x38bdf8 : 0x1e293b);
        m.material.emissive.setHex(active ? 0x38bdf8 : 0x0f172a);
        m.material.emissiveIntensity = active ? 0.8 : 0.2;
        const targetScale = active ? 1.25 : 0.95;
        m.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.1);
      });

      camera.position.x += (targetCamX - camera.position.x) * 0.06;
      camera.position.y += (targetCamY - camera.position.y) * 0.06;
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(animId);
      container.removeEventListener('mousemove', onMouseMove);
      container.removeEventListener('click', onClick);
      window.removeEventListener('resize', onResize);
      renderer.dispose();
    };
  }, [nodes, onSelect]);

  return (
    <div
      ref={mountRef}
      className="h-[260px] w-full cursor-pointer sm:h-[300px]"
      title="Drag/hover to orbit · Click any 3D node to inspect"
    />
  );
}
