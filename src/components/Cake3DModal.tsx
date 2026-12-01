import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import * as THREE from 'three';
import { Sparkles, Wind, X } from 'lucide-react';
import { CakeFlavor } from '../config/hongVanContent';
import { audioEngine } from '../lib/audioEngine';

interface Cake3DModalProps {
  flavor: CakeFlavor;
  onClose: () => void;
  onCutComplete: () => void;
}

type CakePhase = 'lit' | 'blown' | 'countdown' | 'cut';

/**
 * Procedural 3D layered Rose flower (blush/rose petals + tiny sage leaves)
 */
function create3DRose(
  petalColorHex: number,
  innerColorHex: number,
  scale = 1
): THREE.Group {
  const rose = new THREE.Group();

  const outerMat = new THREE.MeshStandardMaterial({
    color: petalColorHex,
    roughness: 0.45,
    metalness: 0.04,
    side: THREE.DoubleSide,
  });
  const innerMat = new THREE.MeshStandardMaterial({
    color: innerColorHex,
    roughness: 0.4,
    metalness: 0.05,
    side: THREE.DoubleSide,
  });
  const leafMat = new THREE.MeshStandardMaterial({
    color: 0x98b08a,
    roughness: 0.6,
    side: THREE.DoubleSide,
  });

  // Center tight bud
  const bud = new THREE.Mesh(new THREE.SphereGeometry(0.065, 12, 12), innerMat);
  bud.scale.set(1, 1.15, 1);
  bud.position.y = 0.05;
  rose.add(bud);

  // Inner ring of 5 cupped petals
  const innerPetalGeo = new THREE.SphereGeometry(0.075, 10, 10, 0, Math.PI * 1.15, 0, Math.PI * 0.78);
  for (let i = 0; i < 5; i++) {
    const angle = (i / 5) * Math.PI * 2;
    const petal = new THREE.Mesh(innerPetalGeo, innerMat);
    petal.position.set(Math.cos(angle) * 0.045, 0.055, Math.sin(angle) * 0.045);
    petal.rotation.y = -angle + Math.PI / 2;
    petal.rotation.x = 0.28;
    rose.add(petal);
  }

  // Outer ring of 7 open petals
  const outerPetalGeo = new THREE.SphereGeometry(0.11, 10, 10, 0, Math.PI * 1.1, 0, Math.PI * 0.72);
  for (let i = 0; i < 7; i++) {
    const angle = (i / 7) * Math.PI * 2 + 0.3;
    const petal = new THREE.Mesh(outerPetalGeo, outerMat);
    petal.position.set(Math.cos(angle) * 0.095, 0.04, Math.sin(angle) * 0.095);
    petal.rotation.y = -angle + Math.PI / 2;
    petal.rotation.x = 0.56;
    rose.add(petal);
  }

  // 2 delicate sage leaves tucked beneath
  const leafGeo = new THREE.ConeGeometry(0.065, 0.17, 6);
  for (let i = 0; i < 2; i++) {
    const leaf = new THREE.Mesh(leafGeo, leafMat);
    const a = i * Math.PI + 0.6;
    leaf.position.set(Math.cos(a) * 0.16, 0.01, Math.sin(a) * 0.16);
    leaf.rotation.z = Math.PI / 2;
    leaf.rotation.y = -a;
    leaf.scale.set(0.35, 1, 1);
    rose.add(leaf);
  }

  rose.scale.setScalar(scale);
  return rose;
}

/**
 * High-res Canvas Texture for the white-chocolate plaque: "Chúc mừng sinh nhật Vợ"
 */
function createInscriptionTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    // Warm ivory white-chocolate plaque fill
    const grad = ctx.createLinearGradient(0, 0, 1024, 512);
    grad.addColorStop(0, '#FFFDF9');
    grad.addColorStop(1, '#FBF1F2');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 1024, 512);

    // Delicate champagne gold inner oval border
    ctx.strokeStyle = '#C5A059';
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.roundRect(28, 28, 968, 456, 120);
    ctx.stroke();

    ctx.strokeStyle = 'rgba(212, 140, 148, 0.45)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.roundRect(46, 46, 932, 420, 106);
    ctx.stroke();

    // Small rose accent dots at top & bottom
    ctx.fillStyle = '#D48C94';
    ctx.beginPath();
    ctx.arc(512, 92, 9, 0, Math.PI * 2);
    ctx.fill();

    // Main handwritten-style Vietnamese inscription
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#A85662';
    ctx.font = '700 84px "Dancing Script", "Charm", Georgia, serif';
    ctx.fillText('Chúc mừng sinh nhật', 512, 205);

    ctx.fillStyle = '#B56A73';
    ctx.font = '700 108px "Dancing Script", "Charm", Georgia, serif';
    ctx.fillText('Vợ', 512, 318);

    // Subtle subtitle
    ctx.fillStyle = '#C5A059';
    ctx.font = '500 32px "Cormorant Garamond", Georgia, serif';
    ctx.fillText('HỒNG VÂN · 26', 512, 412);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

export function Cake3DModal({ flavor, onClose, onCutComplete }: Cake3DModalProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [phase, setPhase] = useState<CakePhase>('lit');
  const [countdown, setCountdown] = useState(3);
  const phaseRef = useRef<CakePhase>('lit');

  useEffect(() => {
    phaseRef.current = phase;
  }, [phase]);

  // Countdown sequence after blowing candles
  useEffect(() => {
    if (phase === 'blown') {
      const t = window.setTimeout(() => {
        setPhase('countdown');
        setCountdown(3);
      }, 1600);
      return () => window.clearTimeout(t);
    }

    if (phase === 'countdown') {
      if (countdown <= 0) {
        setPhase('cut');
        audioEngine.playCelebrationChord();
        onCutComplete();
        return;
      }
      const t = window.setTimeout(() => {
        audioEngine.playStarChime(3 - countdown);
        setCountdown((c) => c - 1);
      }, 850);
      return () => window.clearTimeout(t);
    }
  }, [phase, countdown, onCutComplete]);

  // Three.js procedural 3D Couture Rose Birthday Cake
  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 440;
    const height = container.clientHeight || 380;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(35, width / height, 0.1, 100);
    camera.position.set(0, 3.65, 6.25);
    camera.lookAt(0, 0.72, 0);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    container.appendChild(renderer.domElement);

    // Warm soft bakery studio lighting
    const ambientLight = new THREE.AmbientLight(0xfff7f0, 1.45);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xfff2e2, 1.25);
    keyLight.position.set(4, 8, 5);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xf6d5dc, 0.7);
    fillLight.position.set(-5, 4, -3);
    scene.add(fillLight);

    const candleLight = new THREE.PointLight(0xffcf87, 1.75, 9);
    candleLight.position.set(0, 2.55, -0.35);
    scene.add(candleLight);

    const cakeRoot = new THREE.Group();
    scene.add(cakeRoot);

    // Footed Porcelain Cake Stand with Champagne Gold Trim
    const plateMat = new THREE.MeshStandardMaterial({
      color: 0xfffdf9,
      roughness: 0.22,
      metalness: 0.05,
    });
    const goldMat = new THREE.MeshStandardMaterial({
      color: 0xc5a059,
      roughness: 0.28,
      metalness: 0.72,
    });

    const plate = new THREE.Mesh(new THREE.CylinderGeometry(2.42, 2.24, 0.14, 64), plateMat);
    plate.position.y = -0.07;
    cakeRoot.add(plate);

    const standStem = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.85, 0.55, 32), plateMat);
    standStem.position.y = -0.38;
    cakeRoot.add(standStem);

    const plateRim = new THREE.Mesh(new THREE.TorusGeometry(2.41, 0.036, 16, 64), goldMat);
    plateRim.rotation.x = Math.PI / 2;
    plateRim.position.y = 0.0;
    cakeRoot.add(plateRim);

    const baseMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(flavor.baseColor),
      roughness: 0.6,
      metalness: 0.02,
    });
    const icingMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(flavor.icingColor),
      roughness: 0.4,
      metalness: 0.04,
    });
    const accentMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(flavor.accentColor),
      roughness: 0.35,
      metalness: 0.22,
    });
    const spongeMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(flavor.spongeColor),
      roughness: 0.85,
    });
    const fillingMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(flavor.fillingColor),
      roughness: 0.48,
    });

    // Slice sits at the front-right (offset so the top plaque stays intact on main body!)
    const sliceStart = 0.25;
    const sliceAngle = Math.PI / 3; // 60 degrees
    const mainStart = sliceStart + sliceAngle;
    const mainAngle = Math.PI * 2 - sliceAngle;

    // Main cake body (300 degrees)
    const mainBody = new THREE.Mesh(
      new THREE.CylinderGeometry(1.68, 1.72, 1.32, 60, 1, false, mainStart, mainAngle),
      baseMat
    );
    mainBody.position.y = 0.66;
    cakeRoot.add(mainBody);

    // Main icing top cap
    const mainTop = new THREE.Mesh(
      new THREE.CylinderGeometry(1.72, 1.73, 0.24, 60, 1, false, mainStart, mainAngle),
      icingMat
    );
    mainTop.position.y = 1.32;
    cakeRoot.add(mainTop);

    // Subtle champagne-gold waist ribbon
    const ribbon = new THREE.Mesh(
      new THREE.CylinderGeometry(1.73, 1.735, 0.08, 60, 1, true, mainStart, mainAngle),
      goldMat
    );
    ribbon.position.y = 0.22;
    cakeRoot.add(ribbon);

    // Exposed interior sponge cut faces on main body
    const cutPlaneGeo = new THREE.PlaneGeometry(1.68, 1.32);
    const cutLeft = new THREE.Mesh(cutPlaneGeo, spongeMat);
    cutLeft.position.set(Math.sin(mainStart) * 0.84, 0.66, Math.cos(mainStart) * 0.84);
    cutLeft.rotation.y = mainStart + Math.PI / 2;
    cakeRoot.add(cutLeft);

    const cutRight = new THREE.Mesh(cutPlaneGeo, spongeMat);
    cutRight.position.set(Math.sin(sliceStart) * 0.84, 0.66, Math.cos(sliceStart) * 0.84);
    cutRight.rotation.y = sliceStart - Math.PI / 2;
    cakeRoot.add(cutRight);

    // Detachable 60-degree layered slice
    const sliceGroup = new THREE.Group();
    cakeRoot.add(sliceGroup);

    const sliceBody = new THREE.Mesh(
      new THREE.CylinderGeometry(1.68, 1.72, 1.32, 24, 1, false, sliceStart, sliceAngle),
      baseMat
    );
    sliceBody.position.y = 0.66;
    sliceGroup.add(sliceBody);

    const sliceTop = new THREE.Mesh(
      new THREE.CylinderGeometry(1.72, 1.73, 0.24, 24, 1, false, sliceStart, sliceAngle),
      icingMat
    );
    sliceTop.position.y = 1.32;
    sliceGroup.add(sliceTop);

    const sliceRibbon = new THREE.Mesh(
      new THREE.CylinderGeometry(1.73, 1.735, 0.08, 24, 1, true, sliceStart, sliceAngle),
      goldMat
    );
    sliceRibbon.position.y = 0.22;
    sliceGroup.add(sliceRibbon);

    // Sponge + cream filling sides on slice
    const sliceFaceA = new THREE.Mesh(new THREE.PlaneGeometry(1.68, 1.3), spongeMat);
    sliceFaceA.position.set(Math.sin(sliceStart) * 0.84, 0.66, Math.cos(sliceStart) * 0.84);
    sliceFaceA.rotation.y = sliceStart + Math.PI / 2;
    sliceGroup.add(sliceFaceA);

    const sliceCreamA = new THREE.Mesh(new THREE.PlaneGeometry(1.68, 0.24), fillingMat);
    sliceCreamA.position.set(
      Math.sin(sliceStart) * 0.84 + Math.cos(sliceStart) * 0.01,
      0.66,
      Math.cos(sliceStart) * 0.84 - Math.sin(sliceStart) * 0.01
    );
    sliceCreamA.rotation.y = sliceStart + Math.PI / 2;
    sliceGroup.add(sliceCreamA);

    const sliceFaceB = new THREE.Mesh(new THREE.PlaneGeometry(1.68, 1.3), spongeMat);
    sliceFaceB.position.set(Math.sin(mainStart) * 0.84, 0.66, Math.cos(mainStart) * 0.84);
    sliceFaceB.rotation.y = mainStart - Math.PI / 2;
    sliceGroup.add(sliceFaceB);

    const sliceCreamB = new THREE.Mesh(new THREE.PlaneGeometry(1.68, 0.24), fillingMat);
    sliceCreamB.position.set(
      Math.sin(mainStart) * 0.84 - Math.cos(mainStart) * 0.01,
      0.66,
      Math.cos(mainStart) * 0.84 + Math.sin(mainStart) * 0.01
    );
    sliceCreamB.rotation.y = mainStart - Math.PI / 2;
    sliceGroup.add(sliceCreamB);

    const belongsToSlice = (angle: number) => {
      const norm = ((angle % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
      return norm >= sliceStart && norm <= sliceStart + sliceAngle;
    };

    // Sculpted scalloped cream dollops around bottom & icing drips along top edge
    const dollopGeo = new THREE.SphereGeometry(0.11, 14, 14);
    const dripGeo = new THREE.CapsuleGeometry(0.055, 0.22, 6, 10);
    for (let i = 0; i < 28; i++) {
      const a = (i / 28) * Math.PI * 2;
      const targetParent = belongsToSlice(a) ? sliceGroup : cakeRoot;

      // Bottom piped cream border
      const dollop = new THREE.Mesh(dollopGeo, icingMat);
      dollop.scale.set(1, 0.72, 1);
      dollop.position.set(Math.sin(a) * 1.74, 0.08, Math.cos(a) * 1.74);
      targetParent.add(dollop);

      // Alternating icing drips
      if (i % 2 === 0) {
        const drip = new THREE.Mesh(dripGeo, icingMat);
        const lenScale = 0.75 + (i % 3) * 0.32;
        drip.scale.set(1, lenScale, 1);
        drip.position.set(Math.sin(a) * 1.71, 1.18 - lenScale * 0.06, Math.cos(a) * 1.71);
        targetParent.add(drip);
      }
    }

    // Delicate top rim gold & blush pearls
    const pearlGeo = new THREE.SphereGeometry(0.058, 14, 14);
    for (let i = 0; i < 24; i++) {
      const a = (i / 24) * Math.PI * 2;
      const pearl = new THREE.Mesh(pearlGeo, i % 2 === 0 ? goldMat : accentMat);
      pearl.position.set(Math.sin(a) * 1.56, 1.46, Math.cos(a) * 1.56);
      (belongsToSlice(a) ? sliceGroup : cakeRoot).add(pearl);
    }

    // Handcrafted 3D Rose Crescent decorating top & base of the cake!
    const topRoseAngles: Array<{ angle: number; radius: number; scale: number; outer: number; inner: number }> = [
      { angle: -0.9, radius: 1.24, scale: 1.25, outer: 0xeba8b3, inner: 0xd47686 },
      { angle: -1.45, radius: 1.3, scale: 1.08, outer: 0xf7d2d9, inner: 0xe396a4 },
      { angle: -2.0, radius: 1.26, scale: 1.18, outer: 0xdf8e9c, inner: 0xc26373 },
      { angle: 2.35, radius: 1.26, scale: 1.15, outer: 0xf5cbd3, inner: 0xd98494 },
      { angle: 1.75, radius: 1.3, scale: 1.05, outer: 0xeba8b3, inner: 0xd47686 },
      // One lovely rose sitting right on the cut slice!
      { angle: sliceStart + sliceAngle * 0.5, radius: 1.22, scale: 1.12, outer: 0xeba8b3, inner: 0xcf7282 },
    ];

    topRoseAngles.forEach((r) => {
      const rose = create3DRose(r.outer, r.inner, r.scale);
      rose.position.set(Math.sin(r.angle) * r.radius, 1.44, Math.cos(r.angle) * r.radius);
      rose.rotation.y = r.angle;
      (belongsToSlice(r.angle) ? sliceGroup : cakeRoot).add(rose);
    });

    // Two delicate roses resting on the porcelain plate beside the cake
    const baseRose1 = create3DRose(0xf3c2cb, 0xd87f8e, 1.05);
    baseRose1.position.set(-1.95, 0.05, 0.85);
    cakeRoot.add(baseRose1);

    const baseRose2 = create3DRose(0xe89faa, 0xc76b7b, 0.92);
    baseRose2.position.set(-1.62, 0.04, 1.28);
    cakeRoot.add(baseRose2);

    // White-Chocolate Plaque Inscribed: "Chúc mừng sinh nhật Vợ"
    const inscriptionTexture = createInscriptionTexture();
    const plaqueGroup = new THREE.Group();
    plaqueGroup.position.set(-0.22, 1.62, 0.42);
    plaqueGroup.rotation.x = -0.52; // Gently angled toward viewer for crystal-clear reading!
    plaqueGroup.rotation.y = -0.15;

    const plaqueBase = new THREE.Mesh(
      new THREE.BoxGeometry(1.72, 0.86, 0.055),
      new THREE.MeshStandardMaterial({ color: 0xfaf0f1, roughness: 0.35 })
    );
    plaqueGroup.add(plaqueBase);

    const plaqueFront = new THREE.Mesh(
      new THREE.PlaneGeometry(1.68, 0.82),
      new THREE.MeshBasicMaterial({ map: inscriptionTexture })
    );
    plaqueFront.position.z = 0.03;
    plaqueGroup.add(plaqueFront);

    cakeRoot.add(plaqueGroup);

    // 3 Slender Champagne & Ivory Candles positioned gracefully behind the plaque
    const candlePositions: Array<[number, number]> = [
      [-0.58, -0.55],
      [0.0, -0.78],
      [0.58, -0.52],
    ];
    const candleMat = new THREE.MeshStandardMaterial({
      color: 0xfffdf8,
      roughness: 0.35,
    });
    const flameOuterMat = new THREE.MeshBasicMaterial({ color: 0xf7b955 });
    const flameInnerMat = new THREE.MeshBasicMaterial({ color: 0xfff8dc });

    const flames: THREE.Group[] = [];
    const smokePuffs: Array<{ mesh: THREE.Mesh; baseY: number; offset: number }> = [];

    candlePositions.forEach(([x, z], idx) => {
      const candle = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.056, 0.92, 16), candleMat);
      candle.position.set(x, 1.88, z);
      cakeRoot.add(candle);

      // Gold spiral collar rings on candle
      [1.72, 2.02].forEach((ry) => {
        const ring = new THREE.Mesh(new THREE.TorusGeometry(0.056, 0.011, 8, 16), goldMat);
        ring.rotation.x = Math.PI / 2;
        ring.position.set(x, ry, z);
        cakeRoot.add(ring);
      });

      const flameGroup = new THREE.Group();
      flameGroup.position.set(x, 2.44, z);

      const outer = new THREE.Mesh(new THREE.SphereGeometry(0.085, 12, 12), flameOuterMat);
      outer.scale.set(0.75, 1.5, 0.75);
      flameGroup.add(outer);

      const inner = new THREE.Mesh(new THREE.SphereGeometry(0.044, 10, 10), flameInnerMat);
      inner.scale.set(0.7, 1.25, 0.7);
      inner.position.y = -0.02;
      flameGroup.add(inner);

      cakeRoot.add(flameGroup);
      flames.push(flameGroup);

      const smokeMat = new THREE.MeshBasicMaterial({
        color: 0xd9d2cf,
        transparent: true,
        opacity: 0,
      });
      const smoke = new THREE.Mesh(new THREE.SphereGeometry(0.095, 10, 10), smokeMat);
      smoke.position.set(x, 2.4, z);
      cakeRoot.add(smoke);
      smokePuffs.push({ mesh: smoke, baseY: 2.4, offset: idx * 0.7 });
    });

    // Animation loop
    let animId = 0;
    let sliceProgress = 0;
    let smokeProgress = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      const elapsed = clock.getElapsedTime();
      const currentPhase = phaseRef.current;

      // Gentle sway keeping "Chúc mừng sinh nhật Vợ" clearly readable to the viewer
      if (currentPhase === 'cut') {
        cakeRoot.rotation.y += (0.12 - cakeRoot.rotation.y) * 0.04;
      } else {
        cakeRoot.rotation.y = Math.sin(elapsed * 0.35) * 0.24 + 0.08;
      }

      if (currentPhase === 'lit') {
        candleLight.intensity = 1.65 + Math.sin(elapsed * 12) * 0.2;
        flames.forEach((f, i) => {
          f.visible = true;
          f.scale.set(
            1 + Math.sin(elapsed * 11 + i) * 0.08,
            1 + Math.cos(elapsed * 13 + i) * 0.12,
            1
          );
        });
      } else {
        candleLight.intensity = Math.max(0, candleLight.intensity - 0.08);
        flames.forEach((f) => {
          f.visible = false;
        });

        if (smokeProgress < 1) {
          smokeProgress = Math.min(1, smokeProgress + 0.008);
          smokePuffs.forEach(({ mesh, baseY, offset }) => {
            const mat = mesh.material as THREE.MeshBasicMaterial;
            mesh.position.y = baseY + smokeProgress * 1.15;
            mesh.position.x += Math.sin(elapsed * 2 + offset) * 0.003;
            const s = 1 + smokeProgress * 1.8;
            mesh.scale.set(s, s, s);
            mat.opacity = Math.sin(smokeProgress * Math.PI) * 0.42;
          });
        }
      }

      // Smoothly pull out the 60-degree rose-topped slice
      if (currentPhase === 'cut' && sliceProgress < 1) {
        sliceProgress = Math.min(1, sliceProgress + 0.02);
        const eased = 1 - Math.pow(1 - sliceProgress, 3);
        const midAngle = sliceStart + sliceAngle / 2;
        sliceGroup.position.x = Math.sin(midAngle) * 0.95 * eased;
        sliceGroup.position.z = Math.cos(midAngle) * 0.95 * eased;
        sliceGroup.position.y = 0.08 * eased;
      }

      renderer.render(scene, camera);
      animId = window.requestAnimationFrame(animate);
    };

    animId = window.requestAnimationFrame(animate);

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 440;
      const h = container.clientHeight || 380;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      window.cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
      inscriptionTexture.dispose();
      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh) {
          obj.geometry.dispose();
          if (Array.isArray(obj.material)) {
            obj.material.forEach((m) => m.dispose());
          } else {
            obj.material.dispose();
          }
        }
      });
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [flavor]);

  const handleBlowCandles = () => {
    audioEngine.playSoftBreath();
    setPhase('blown');
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      role="dialog"
      aria-modal="true"
      aria-label={`Cắt bánh 3D ${flavor.name}`}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#3A3132]/75 p-4 backdrop-blur-sm"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96 }}
        className="relative w-full max-w-lg overflow-hidden rounded-3xl border border-[#E8CDD1]/60 bg-[#FAF7F2] shadow-2xl"
      >
        {/* Top bar */}
        <div className="flex items-center justify-between border-b border-[#E8CDD1]/50 bg-[#FDFBF7] px-5 py-3.5">
          <div>
            <p className="text-[10px] font-medium tracking-[0.24em] text-[#C5A059] uppercase">
              Chúc Mừng Sinh Nhật Vợ · {flavor.englishName}
            </p>
            <h3 className="font-serif text-lg font-medium text-[#3A3132]">
              {flavor.name}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng phòng cắt bánh"
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#E8CDD1] bg-[#FAF7F2] text-[#7C6E70] transition-colors hover:text-[#3A3132]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Three.js Canvas Mount */}
        <div
          ref={mountRef}
          className="relative h-[340px] w-full bg-[radial-gradient(circle_at_50%_42%,rgba(255,253,248,0.96),rgba(244,228,230,0.48))] sm:h-[385px]"
        />

        {/* Controls & Status Footer */}
        <div className="border-t border-[#E8CDD1]/50 bg-[#FDFBF7] px-6 py-6 text-center">
          {phase === 'lit' && (
            <>
              <p className="font-serif text-lg text-[#3A3132]">
                Nhắm mắt lại, ước một điều thật nhỏ cho tuổi 26 nhé Vợ ơi
              </p>
              <button
                type="button"
                onClick={handleBlowCandles}
                className="mt-4 inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#D48C94] px-7 py-3 text-sm font-medium text-[#FDFBF7] shadow-sm transition-colors hover:bg-[#B56A73]"
              >
                <Wind className="h-4 w-4" />
                <span>Thổi nến ngay</span>
              </button>
            </>
          )}

          {phase === 'blown' && (
            <div className="py-2">
              <p className="text-xs font-medium tracking-[0.24em] text-[#C5A059] uppercase">
                WISH SENT GENTLY
              </p>
              <p className="mt-2 font-serif text-xl italic text-[#3A3132]">
                Điều ước tuổi 26 của Vợ sẽ thành hiện thực…
              </p>
            </div>
          )}

          {phase === 'countdown' && (
            <div className="py-1">
              <p className="text-xs text-[#7C6E70]">Chuẩn bị cắt lát bánh đầu tiên…</p>
              <p className="mt-1 font-serif text-4xl font-semibold text-[#B56A73]">
                {countdown > 0 ? countdown : '✨'}
              </p>
            </div>
          )}

          {phase === 'cut' && (
            <div>
              <p className="inline-flex items-center gap-1.5 text-xs font-medium tracking-[0.22em] text-[#C5A059] uppercase">
                <Sparkles className="h-3.5 w-3.5" />
                Chúc Mừng Sinh Nhật Vợ
              </p>
              <p className="mt-2 font-serif text-xl text-[#3A3132]">
                Chúc tuổi 26 thật ngọt ngào và bình yên, Hồng Vân nhé 🤍
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-4 cursor-pointer rounded-full bg-[#D48C94] px-6 py-2.5 text-xs font-medium text-[#FDFBF7] transition-colors hover:bg-[#B56A73]"
              >
                Mở bất ngờ cuối cùng →
              </button>
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}
