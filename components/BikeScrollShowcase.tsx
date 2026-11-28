"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/addons/libs/meshopt_decoder.module.js";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import {
  computeNormalizedTransform,
  toNormalizedPoint,
  type NormalizedTransform,
} from "@/lib/normalizeModel";

const MODEL_URL = "/models/bike.glb";
const TARGET_LENGTH = 2.1;

interface PaintOption {
  name: string;
  hex: string;
  roughness: number;
  clearcoatRoughness: number;
}

interface ScrollChapter {
  id: string;
  index: string;
  eyebrow: string;
  heading: string;
  description: string;
  align: "left" | "right";
  cameraPosition: [number, number, number];
  cameraTarget: [number, number, number];
}

interface BikeHotspot {
  id: string;
  label: string;
  title: string;
  subtitle: string;
  specs: { key: string; value: string }[];
  /** Authored in raw model space; converted to normalised space at render time. */
  pin: [number, number, number];
  cameraPosition: [number, number, number];
  cameraTarget: [number, number, number];
}

const BODY_PAINTS: PaintOption[] = [
  { name: "Cobalt Metallic", hex: "#1749b8", roughness: 0.3, clearcoatRoughness: 0.07 },
  { name: "Obsidian Stealth", hex: "#23272e", roughness: 0.42, clearcoatRoughness: 0.26 },
  { name: "Rosso Corsa", hex: "#b31722", roughness: 0.3, clearcoatRoughness: 0.07 },
  { name: "Glacier White", hex: "#e6eaf1", roughness: 0.28, clearcoatRoughness: 0.08 },
];

const FRAME_FINISHES: PaintOption[] = [
  { name: "Crimson Trellis", hex: "#b81424", roughness: 0.34, clearcoatRoughness: 0.1 },
  { name: "TiN Gold", hex: "#c6922c", roughness: 0.3, clearcoatRoughness: 0.14 },
  { name: "Graphite", hex: "#2a2f38", roughness: 0.36, clearcoatRoughness: 0.18 },
];

const SCROLL_CHAPTERS: ScrollChapter[] = [
  {
    id: "hero",
    index: "01",
    eyebrow: "01 / Flagship · 890 R",
    heading: "Pure naked architecture.",
    description:
      "Nothing to hide behind. A compact 890 twin, a chromoly lattice and hand-finished bodywork, staged under a single overhead softbox.",
    align: "left",
    cameraPosition: [2.75, 1.55, 3.35],
    cameraTarget: [0, 0.72, 0],
  },
  {
    id: "suspension",
    index: "02",
    eyebrow: "02 / Front end",
    heading: "43 mm TiN gold forks.",
    description:
      "Fully adjustable upside-down cartridges with a low-friction TiN coating, clamped by radial four-piston calipers on 320 mm floating rotors.",
    align: "right",
    cameraPosition: [1.7, 0.98, 2.05],
    cameraTarget: [0.08, 0.6, 0.55],
  },
  {
    id: "chassis",
    index: "03",
    eyebrow: "03 / Chassis",
    heading: "Crimson chromoly trellis.",
    description:
      "A high-tensile steel lattice wraps the powertrain for torsional rigidity at minimal dry mass — every tube left deliberately visible.",
    align: "left",
    cameraPosition: [1.95, 0.95, 0.55],
    cameraTarget: [0.02, 0.62, 0.05],
  },
  {
    id: "cockpit",
    index: "04",
    eyebrow: "04 / Rider",
    heading: "Sculpted tank, upright cockpit.",
    description:
      "Deep knee recesses and a 17-litre metallic tank sit ahead of a compact TFT display, with wide bars for immediate street response.",
    align: "right",
    cameraPosition: [-1.45, 1.75, 1.5],
    cameraTarget: [0.05, 0.9, 0.3],
  },
];

const HOTSPOTS: BikeHotspot[] = [
  {
    id: "forks",
    label: "01",
    title: "43 mm USD forks",
    subtitle: "TiN gold anodised, fully adjustable",
    specs: [
      { key: "Travel", value: "120 mm" },
      { key: "Rotors", value: "Dual 320 mm floating" },
      { key: "Calipers", value: "Radial 4-piston" },
    ],
    pin: [0.19, 0.55, 0.63],
    cameraPosition: [1.5, 1.0, 1.75],
    cameraTarget: [0.08, 0.6, 0.55],
  },
  {
    id: "trellis",
    label: "02",
    title: "Chromoly trellis frame",
    subtitle: "High-tensile tubular steel lattice",
    specs: [
      { key: "Rake", value: "24.5°" },
      { key: "Wheelbase", value: "1,435 mm" },
      { key: "Finish", value: "Gloss clearcoat" },
    ],
    pin: [0.2, 0.79, 0.12],
    cameraPosition: [1.55, 1.15, 1.25],
    cameraTarget: [0.0, 0.74, 0.05],
  },
  {
    id: "engine",
    label: "03",
    title: "Compact 890 twin",
    subtitle: "Liquid-cooled parallel-twin powertrain",
    specs: [
      { key: "Output", value: "119 hp @ 10,000 rpm" },
      { key: "Torque", value: "93 Nm @ 7,200 rpm" },
      { key: "Clutch", value: "Assist & slipper" },
    ],
    pin: [0.21, 0.44, 0.22],
    cameraPosition: [1.35, 0.72, 1.3],
    cameraTarget: [0.05, 0.5, 0.12],
  },
  {
    id: "cockpit",
    label: "04",
    title: "Tank & cockpit",
    subtitle: "17 L metallic tank, 5-inch TFT",
    specs: [
      { key: "Seat height", value: "815 mm" },
      { key: "Fuel", value: "17.0 litres" },
      { key: "Display", value: "5-inch TFT" },
    ],
    pin: [0.12, 1.03, 0.36],
    cameraPosition: [-0.95, 1.7, 1.15],
    cameraTarget: [0.08, 0.95, 0.32],
  },
];

/** Camera key poses across the 0–1 scroll progress of the 400vh stage. */
const CAMERA_KEYS = [
  { t: 0, pose: SCROLL_CHAPTERS[0] },
  { t: 0.25, pose: SCROLL_CHAPTERS[0] },
  { t: 0.5, pose: SCROLL_CHAPTERS[1] },
  { t: 0.75, pose: SCROLL_CHAPTERS[2] },
  { t: 1, pose: SCROLL_CHAPTERS[3] },
];

function smoothstep(value: number) {
  const clamped = Math.min(1, Math.max(0, value));
  return clamped * clamped * (3 - 2 * clamped);
}

function subscribeToNothing() {
  return () => undefined;
}

/** Re-tunes the baked glTF materials into a studio-grade PBR finish. */
function tuneMaterials(
  root: THREE.Object3D,
  bodyPaint: PaintOption,
  frameFinish: PaintOption
) {
  root.traverse((child) => {
    const mesh = child as THREE.Mesh;
    if (!mesh.isMesh) return;

    mesh.castShadow = true;
    mesh.receiveShadow = true;

    const materials = Array.isArray(mesh.material) ? mesh.material : [mesh.material];

    for (const material of materials) {
      if (!(material instanceof THREE.MeshStandardMaterial)) continue;

      const tag = `${mesh.name} ${material.name}`.toLowerCase();
      const physical = material as THREE.MeshPhysicalMaterial;
      material.envMapIntensity = 1.25;

      if (tag.includes("tank and tail") || tag.includes("bodywork")) {
        // The source paint map is a flat colorway; drop it so the live
        // configurator can drive an exact, clean paint without muddy tinting.
        material.map = null;
        material.color.set(bodyPaint.hex);
        material.metalness = 0.34;
        material.roughness = bodyPaint.roughness;
        physical.clearcoat = 1;
        physical.clearcoatRoughness = bodyPaint.clearcoatRoughness;
      } else if (tag.includes("trellis")) {
        material.map = null;
        material.color.set(frameFinish.hex);
        material.metalness = 0.2;
        material.roughness = frameFinish.roughness;
        physical.clearcoat = 1;
        physical.clearcoatRoughness = frameFinish.clearcoatRoughness;
      } else if (tag.includes("gold anodised")) {
        material.metalness = 0.92;
        material.roughness = 0.28;
        material.envMapIntensity = 1.35;
      } else if (tag.includes("tyre rubber")) {
        material.metalness = 0;
        material.roughness = 0.8;
      } else if (tag.includes("seat")) {
        material.metalness = 0;
        material.roughness = 0.6;
      } else if (
        tag.includes("engine castings") ||
        tag.includes("satin black") ||
        tag.includes("display glass")
      ) {
        material.envMapIntensity = 1.15;
        if (material.color.getHex() < 0x101010) material.color.set("#191c22");
      } else if (tag.includes("lamp reflector")) {
        material.emissive = new THREE.Color("#cfe0ff");
        material.emissiveIntensity = 0.35;
      }

      material.needsUpdate = true;
    }
  });
}

/** Builds a soft studio IBL: overhead key, cool fill and warm rim panels. */
function buildStudioEnvironment(renderer: THREE.WebGLRenderer) {
  const envScene = new THREE.Scene();

  const addPanel = (
    position: [number, number, number],
    scale: [number, number, number],
    intensity: number,
    color: string
  ) => {
    const material = new THREE.MeshBasicMaterial({
      color: new THREE.Color(color).multiplyScalar(intensity),
      side: THREE.DoubleSide,
    });
    const panel = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), material);
    panel.position.set(...position);
    panel.scale.set(...scale);
    panel.lookAt(0, 1, 0);
    envScene.add(panel);
  };

  addPanel([0, 6, 0.5], [9, 5, 1], 3.4, "#ffffff");
  addPanel([-5, 3, 5], [3.5, 6, 1], 2.6, "#f4f7ff");
  addPanel([5, 3.5, -4], [2.5, 6, 1], 3.2, "#fff1dd");

  const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(24, 24),
    new THREE.MeshBasicMaterial({ color: new THREE.Color("#0b0d11") })
  );
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = -0.6;
  envScene.add(floor);

  const pmrem = new THREE.PMREMGenerator(renderer);
  const texture = pmrem.fromScene(envScene, 0.04).texture;
  pmrem.dispose();

  envScene.traverse((child) => {
    const mesh = child as THREE.Mesh;
    if (mesh.isMesh) {
      mesh.geometry.dispose();
      (mesh.material as THREE.Material).dispose();
    }
  });

  return texture;
}

/** A radial gradient used as a soft contact shadow beneath the bike. */
function createShadowTexture() {
  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const context = canvas.getContext("2d");

  if (context) {
    const gradient = context.createRadialGradient(
      size / 2,
      size / 2,
      size * 0.05,
      size / 2,
      size / 2,
      size / 2
    );
    gradient.addColorStop(0, "rgba(0, 0, 0, 0.85)");
    gradient.addColorStop(0.45, "rgba(0, 0, 0, 0.45)");
    gradient.addColorStop(1, "rgba(0, 0, 0, 0)");
    context.fillStyle = gradient;
    context.fillRect(0, 0, size, size);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

export default function BikeScrollShowcase({ modelUrl = MODEL_URL }: { modelUrl?: string }) {
  const containerRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const lenisRef = useRef<Lenis | null>(null);

  const [activeChapter, setActiveChapter] = useState(0);
  const [activeHotspot, setActiveHotspot] = useState<BikeHotspot | null>(null);
  const [bodyPaint, setBodyPaint] = useState<PaintOption>(BODY_PAINTS[0]);
  const [frameFinish, setFrameFinish] = useState<PaintOption>(FRAME_FINISHES[0]);
  const [hasScrolled, setHasScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  const debugMode = useSyncExternalStore(
    subscribeToNothing,
    () => new URLSearchParams(window.location.search).has("debug"),
    () => false
  );

  const progressRef = useRef(0);
  const framingRef = useRef(1);
  const hotspotRef = useRef<BikeHotspot | null>(null);
  const debugRef = useRef(false);
  const bikeRef = useRef<THREE.Object3D | null>(null);
  const transformRef = useRef<NormalizedTransform | null>(null);

  useEffect(() => {
    hotspotRef.current = activeHotspot;
  }, [activeHotspot]);

  useEffect(() => {
    debugRef.current = debugMode;
  }, [debugMode]);

  // Three.js stage: renderer, studio IBL, lighting, contact shadow and model.
  useEffect(() => {
    const canvas = canvasRef.current;
    const stage = stageRef.current;
    if (!canvas || !stage) return;

    let disposed = false;

    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFShadowMap;

    const scene = new THREE.Scene();
    const environment = buildStudioEnvironment(renderer);
    scene.environment = environment;

    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
    camera.position.set(...SCROLL_CHAPTERS[0].cameraPosition);
    camera.lookAt(new THREE.Vector3(...SCROLL_CHAPTERS[0].cameraTarget));
    camera.updateMatrixWorld();

    const keyLight = new THREE.DirectionalLight("#ffffff", 1.5);
    keyLight.position.set(4, 6, 4);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(2048, 2048);
    keyLight.shadow.bias = -0.0004;
    keyLight.shadow.radius = 4;
    keyLight.shadow.camera.left = -3;
    keyLight.shadow.camera.right = 3;
    keyLight.shadow.camera.top = 3;
    keyLight.shadow.camera.bottom = -3;
    keyLight.shadow.camera.near = 0.1;
    keyLight.shadow.camera.far = 20;
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight("#cfe0ff", 0.7);
    fillLight.position.set(-4, 3, -3);
    scene.add(fillLight);

    const floor = new THREE.Mesh(
      new THREE.PlaneGeometry(9, 9),
      new THREE.ShadowMaterial({ color: "#040507", opacity: 0.32 })
    );
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = 0.001;
    floor.receiveShadow = true;
    scene.add(floor);

    const shadowTexture = createShadowTexture();
    const contactShadow = new THREE.Mesh(
      new THREE.PlaneGeometry(1.9, 3.1),
      new THREE.MeshBasicMaterial({
        map: shadowTexture,
        transparent: true,
        opacity: 0.6,
        depthWrite: false,
      })
    );
    contactShadow.rotation.x = -Math.PI / 2;
    contactShadow.position.y = 0.002;
    scene.add(contactShadow);

    const bikeGroup = new THREE.Group();
    scene.add(bikeGroup);

    const loader = new GLTFLoader();
    const meshoptDecoder =
      typeof MeshoptDecoder === "function"
        ? (MeshoptDecoder as unknown as () => typeof MeshoptDecoder)()
        : MeshoptDecoder;
    loader.setMeshoptDecoder(meshoptDecoder);

    loader.load(
      modelUrl,
      (gltf) => {
        if (disposed) return;
        const model = gltf.scene;
        const transform = computeNormalizedTransform(model, TARGET_LENGTH);
        model.scale.setScalar(transform.scale);
        model.position.set(...transform.position);
        bikeGroup.add(model);
        bikeRef.current = model;
        transformRef.current = transform;
        tuneMaterials(model, BODY_PAINTS[0], FRAME_FINISHES[0]);
        poseAt(progressRef.current);
        applyFraming();
        camera.position.copy(goalPosition);
        camera.lookAt(goalTarget);
        renderer.render(scene, camera);
        updatePins();
        setLoaded(true);
        setProgress(100);
      },
      (event) => {
        if (disposed || !event.total) return;
        setProgress(Math.min(99, Math.round((event.loaded / event.total) * 100)));
      },
      (error) => {
        if (disposed) return;
        console.error("[studio] failed to load model", error);
        setFailed(true);
      }
    );

    const resize = () => {
      const width = stage.clientWidth;
      const height = stage.clientHeight;
      if (!width || !height) return;
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      // Pull the camera back on narrow viewports so the whole bike stays framed.
      framingRef.current = Math.min(2.1, Math.max(1, 1.1 / camera.aspect));
    };

    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(stage);

    const pointer = new THREE.Vector2();
    const raycaster = new THREE.Raycaster();
    const handlePointerDown = (event: PointerEvent) => {
      if (!debugRef.current || !bikeRef.current) return;
      const rect = canvas.getBoundingClientRect();
      pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const hit = raycaster.intersectObject(bikeRef.current, true)[0];
      if (!hit) return;

      const coords = `[${hit.point.x.toFixed(2)}, ${hit.point.y.toFixed(2)}, ${hit.point.z.toFixed(2)}]`;
      console.log("[debug] bike coordinate:", coords, "· mesh:", hit.object.name);
      void navigator.clipboard?.writeText(coords).catch(() => undefined);
    };
    canvas.addEventListener("pointerdown", handlePointerDown);

    const currentPosition = new THREE.Vector3(...SCROLL_CHAPTERS[0].cameraPosition);
    const currentTarget = new THREE.Vector3(...SCROLL_CHAPTERS[0].cameraTarget);
    const goalPosition = new THREE.Vector3();
    const goalTarget = new THREE.Vector3();
    const pinVector = new THREE.Vector3();
    let previousTime = performance.now();
    let lastChapter = -1;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const applyFraming = () => {
      if (framingRef.current !== 1) {
        goalPosition.sub(goalTarget).multiplyScalar(framingRef.current).add(goalTarget);
      }
    };

    const poseAt = (t: number) => {
      let index = 0;
      for (let i = 0; i < CAMERA_KEYS.length - 1; i += 1) {
        if (t >= CAMERA_KEYS[i].t) index = i;
      }
      const from = CAMERA_KEYS[index];
      const to = CAMERA_KEYS[Math.min(index + 1, CAMERA_KEYS.length - 1)];
      const span = Math.max(0.0001, to.t - from.t);
      const local = smoothstep((t - from.t) / span);

      goalPosition.set(
        from.pose.cameraPosition[0] +
          (to.pose.cameraPosition[0] - from.pose.cameraPosition[0]) * local,
        from.pose.cameraPosition[1] +
          (to.pose.cameraPosition[1] - from.pose.cameraPosition[1]) * local,
        from.pose.cameraPosition[2] +
          (to.pose.cameraPosition[2] - from.pose.cameraPosition[2]) * local
      );
      goalTarget.set(
        from.pose.cameraTarget[0] +
          (to.pose.cameraTarget[0] - from.pose.cameraTarget[0]) * local,
        from.pose.cameraTarget[1] +
          (to.pose.cameraTarget[1] - from.pose.cameraTarget[1]) * local,
        from.pose.cameraTarget[2] +
          (to.pose.cameraTarget[2] - from.pose.cameraTarget[2]) * local
      );
    };

    const updatePins = () => {
      const transform = transformRef.current;
      const width = renderer.domElement.clientWidth;
      const height = renderer.domElement.clientHeight;
      if (!transform || !width || !height) return;

      for (const spot of HOTSPOTS) {
        const element = document.getElementById(`bike-pin-${spot.id}`);
        if (!element) continue;

        const [x, y, z] = toNormalizedPoint(spot.pin, transform);
        pinVector.set(x, y, z).project(camera);

        const screenX = (pinVector.x * 0.5 + 0.5) * width;
        const screenY = (-pinVector.y * 0.5 + 0.5) * height;
        const visible = pinVector.z < 1;

        element.style.transform = `translate3d(${screenX}px, ${screenY}px, 0) translate(-50%, -50%)`;
        element.style.opacity = visible ? "1" : "0";
        element.style.pointerEvents = visible ? "auto" : "none";
      }
    };

    let frameId = 0;
    const renderFrame = () => {
      frameId = requestAnimationFrame(renderFrame);

      const now = performance.now();
      const delta = Math.min(0.1, (now - previousTime) / 1000);
      previousTime = now;

      const hotspot = hotspotRef.current;
      if (hotspot) {
        goalPosition.set(...hotspot.cameraPosition);
        goalTarget.set(...hotspot.cameraTarget);
      } else {
        poseAt(progressRef.current);
      }
      applyFraming();

      const damping = reduceMotion ? 1 : 1 - Math.exp(-6 * delta);
      currentPosition.lerp(goalPosition, damping);
      currentTarget.lerp(goalTarget, damping);
      camera.position.copy(currentPosition);
      camera.lookAt(currentTarget);

      updatePins();
      renderer.render(scene, camera);

      const chapter = Math.min(3, Math.floor(progressRef.current * 4 + 0.001));
      if (chapter !== lastChapter) {
        lastChapter = chapter;
        setActiveChapter(chapter);
      }
    };
    frameId = requestAnimationFrame(renderFrame);

    return () => {
      disposed = true;
      observer.disconnect();
      canvas.removeEventListener("pointerdown", handlePointerDown);
      cancelAnimationFrame(frameId);
      scene.traverse((child) => {
        const mesh = child as THREE.Mesh;
        if (mesh.isMesh) {
          mesh.geometry.dispose();
          const materials = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
          materials.forEach((material) => material.dispose());
        }
      });
      environment.dispose();
      shadowTexture.dispose();
      renderer.dispose();
    };
  }, [modelUrl]);

  useEffect(() => {
    const model = bikeRef.current;
    if (model) tuneMaterials(model, bodyPaint, frameFinish);
  }, [bodyPaint, frameFinish, loaded]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({ duration: 1.1, smoothWheel: true, wheelMultiplier: 1 });
    lenisRef.current = lenis;
    lenis.on("scroll", ScrollTrigger.update);

    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const container = containerRef.current;
    if (!container) return;

    const context = gsap.context(() => {
      ScrollTrigger.create({
        trigger: container,
        start: "top top",
        end: "bottom bottom",
        onUpdate: (self) => {
          progressRef.current = self.progress;
          setHasScrolled(self.progress > 0.01);
          if (Math.abs(self.getVelocity()) > 60) {
            setActiveHotspot((previous) => (previous ? null : previous));
          }
        },
      });
    }, container);

    const refreshId = window.setTimeout(() => ScrollTrigger.refresh(), 300);

    return () => {
      window.clearTimeout(refreshId);
      context.revert();
    };
  }, []);

  const scrollToSection = useCallback((selector: string) => {
    const target = document.querySelector<HTMLElement>(selector);
    if (!target) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target);
    } else {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      target.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    }
  }, []);

  const chapter = SCROLL_CHAPTERS[activeChapter];
  const paintLabel = useMemo(() => bodyPaint.name, [bodyPaint]);

  return (
    <section ref={containerRef} id="studio" className="relative h-[400vh] w-full bg-[#0b0d11]">
      <div
        ref={stageRef}
        className="sticky top-0 h-screen w-full overflow-hidden bg-[radial-gradient(ellipse_at_50%_38%,#1a1f2a_0%,#0e1117_42%,#0b0d11_72%)]"
      >
        <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />

        {failed ? (
          <div className="absolute inset-0 z-30 flex flex-col items-center justify-center bg-[#0b0d11]">
            <p className="font-mono text-[10px] uppercase tracking-[0.34em] text-red-400">
              Studio model unavailable
            </p>
            <p className="mt-3 max-w-xs text-center text-xs text-white/55">
              The showcase could not load /models/bike.glb. Refresh to retry.
            </p>
          </div>
        ) : progress < 100 ? (
          <div className="pointer-events-none absolute inset-0 z-30 flex flex-col items-center justify-center bg-[#0b0d11]">
            <p className="font-mono text-[10px] uppercase tracking-[0.34em] text-white/55">
              Preparing studio model
            </p>
            <div className="mt-4 h-px w-56 overflow-hidden bg-white/15">
              <div
                className="h-full bg-blue-500 transition-all duration-300"
                style={{ width: `${Math.max(6, progress)}%` }}
              />
            </div>
            <p className="mt-3 font-mono text-xs tabular-nums tracking-[0.2em] text-white/70">
              {progress} %
            </p>
          </div>
        ) : null}

        {/* Hotspot pins, projected from their 3D anchors every frame */}
        <div className="pointer-events-none absolute inset-0 z-20">
          {HOTSPOTS.map((spot) => {
            const isActive = activeHotspot?.id === spot.id;
            return (
              <button
                key={spot.id}
                id={`bike-pin-${spot.id}`}
                type="button"
                onClick={() =>
                  setActiveHotspot((previous) =>
                    previous?.id === spot.id ? null : spot
                  )
                }
                aria-label={`Inspect ${spot.title}`}
                aria-pressed={isActive}
                className={`pointer-events-auto absolute left-0 top-0 flex items-center gap-1.5 rounded-full border px-2.5 py-1.5 font-mono text-[10px] tracking-[0.16em] opacity-0 backdrop-blur-md before:absolute before:-inset-2 before:content-[''] active:scale-95 [transition:opacity_200ms,transform_120ms] ${
                  isActive
                    ? "border-blue-400 bg-blue-600 text-white shadow-[0_0_26px_rgba(37,99,235,0.7)]"
                    : "border-white/25 bg-black/60 text-white/75 hover:border-white/70 hover:text-white"
                }`}
              >
                <span className="h-1.5 w-1.5 rounded-full bg-current" />
                {spot.label}
              </button>
            );
          })}
        </div>

        {/* Studio header */}
        <div className="pointer-events-none absolute inset-x-0 top-0 z-20 flex items-start justify-between gap-6 px-6 py-6 sm:px-10">
          <div className="pointer-events-auto">
            <div className="flex items-baseline gap-3">
              <span className="font-display text-lg font-semibold tracking-[0.22em] text-white">
                VANTA
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-white/55">
                MOTO
              </span>
            </div>
            <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.34em] text-white/45">
              Motorcycles & helmets · Casablanca
            </p>
          </div>

          <nav className="pointer-events-auto hidden items-center gap-7 font-mono text-[10px] uppercase tracking-[0.22em] text-white/60 sm:flex">
            <button
              type="button"
              onClick={() => scrollToSection("#motorcycles")}
              className="transition hover:text-white"
            >
              Motorcycles
            </button>
            <button
              type="button"
              onClick={() => scrollToSection("#helmets")}
              className="transition hover:text-white"
            >
              Helmets
            </button>
            <button
              type="button"
              onClick={() => scrollToSection("#visit")}
              className="rounded-full border border-white/20 px-4 py-2 text-white/80 transition hover:border-white/60 hover:text-white"
            >
              Visit
            </button>
          </nav>
        </div>

        {/* Chapter editorial card */}
        <div
          className={`pointer-events-none absolute inset-x-4 bottom-24 z-10 mx-auto flex max-w-6xl sm:inset-x-10 sm:bottom-auto sm:top-1/2 sm:-translate-y-1/2 ${
            chapter.align === "right" ? "sm:justify-end" : "sm:justify-start"
          }`}
        >
          <div className="max-w-sm rounded-2xl border border-white/10 bg-black/45 p-6 backdrop-blur-md sm:p-7">
            <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-blue-400">
              {chapter.eyebrow}
            </p>
            <h2 className="mt-3 font-display text-3xl font-medium leading-[1.05] tracking-tight text-white sm:text-[2.6rem]">
              {chapter.heading}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-white/65">{chapter.description}</p>
            <div className="mt-6 flex items-center gap-3">
              <span className="h-px w-10 bg-white/25" />
              <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-white/55">
                {chapter.index} / 04
              </span>
            </div>
          </div>
        </div>

        {/* Chapter progress rail */}
        <div className="pointer-events-none absolute right-6 top-1/2 z-10 hidden -translate-y-1/2 flex-col items-end gap-3 md:flex">
          {SCROLL_CHAPTERS.map((item, index) => (
            <span
              key={item.id}
              className={`h-8 w-px transition-all duration-300 ${
                index === activeChapter ? "bg-blue-500" : "bg-white/20"
              }`}
            />
          ))}
        </div>

        {/* Hotspot spec drawer */}
        {activeHotspot ? (
          <div
            role="dialog"
            aria-label={`${activeHotspot.title} — specification`}
            className="absolute bottom-6 left-6 right-6 z-20 max-w-sm rounded-2xl border border-white/15 bg-panel/95 p-5 shadow-2xl backdrop-blur-xl sm:left-10"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-blue-400">
                  Pin {activeHotspot.label}
                </span>
                <h3 className="mt-1 font-display text-lg font-medium text-white">
                  {activeHotspot.title}
                </h3>
                <p className="mt-1 text-xs text-white/65">{activeHotspot.subtitle}</p>
              </div>
              <button
                type="button"
                onClick={() => setActiveHotspot(null)}
                className="shrink-0 rounded-full border border-white/20 px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.18em] text-white/70 transition hover:border-white/60 hover:text-white"
              >
                Resume scroll
              </button>
            </div>

            <dl className="mt-4 border-t border-white/10 pt-3">
              {activeHotspot.specs.map((spec) => (
                <div
                  key={spec.key}
                  className="flex items-baseline justify-between gap-4 py-1.5 text-xs"
                >
                  <dt className="font-mono text-[9px] uppercase tracking-[0.18em] text-white/55">
                    {spec.key}
                  </dt>
                  <dd className="tabular-nums text-white/90">{spec.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        ) : (
          <>
            {/* Colorway bar */}
            <div className="absolute bottom-6 left-1/2 z-20 flex -translate-x-1/2 flex-col items-center gap-2 rounded-2xl border border-white/10 bg-black/55 px-4 py-3 backdrop-blur-md sm:flex-row sm:gap-5">
              <div className="flex items-center gap-2">
                <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-white/50">
                  Paint
                </span>
                {BODY_PAINTS.map((paint) => (
                  <button
                    key={paint.name}
                    type="button"
                    onClick={() => setBodyPaint(paint)}
                    title={paint.name}
                    aria-label={`Bodywork: ${paint.name}`}
                    aria-pressed={bodyPaint.name === paint.name}
                    className={`relative h-5 w-5 rounded-full border transition after:absolute after:-inset-3 after:content-[''] active:scale-95 ${
                      bodyPaint.name === paint.name
                        ? "scale-110 border-white"
                        : "border-white/25 hover:scale-110"
                    }`}
                    style={{ backgroundColor: paint.hex }}
                  />
                ))}
              </div>

              <span
                aria-hidden
                className="hidden h-4 w-px bg-white/15 sm:block"
              />

              <div className="flex items-center gap-2">
                <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-white/50">
                  Trellis
                </span>
                {FRAME_FINISHES.map((finish) => (
                  <button
                    key={finish.name}
                    type="button"
                    onClick={() => setFrameFinish(finish)}
                    title={finish.name}
                    aria-label={`Frame: ${finish.name}`}
                    aria-pressed={frameFinish.name === finish.name}
                    className={`relative h-5 w-5 rounded-full border transition after:absolute after:-inset-3 after:content-[''] active:scale-95 ${
                      frameFinish.name === finish.name
                        ? "scale-110 border-white"
                        : "border-white/25 hover:scale-110"
                    }`}
                    style={{ backgroundColor: finish.hex }}
                  />
                ))}
              </div>

              <span className="sr-only" aria-live="polite">
                {paintLabel} bodywork, {frameFinish.name} frame
              </span>
            </div>

            {!hasScrolled && (
              <div className="pointer-events-none absolute bottom-28 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2">
                <span className="font-mono text-[9px] uppercase tracking-[0.3em] text-white/45">
                  Scroll to inspect
                </span>
                <span className="h-8 w-px animate-pulse bg-gradient-to-b from-white/50 to-transparent" />
              </div>
            )}
          </>
        )}

        {debugMode && (
          <div className="pointer-events-none absolute bottom-6 right-6 z-20 max-w-[15rem] rounded-lg border border-blue-500/40 bg-blue-950/50 px-3 py-2 font-mono text-[9px] leading-relaxed text-blue-200 backdrop-blur">
            Debug mode · click the bike to copy its [x, y, z] coordinate.
          </div>
        )}
      </div>
    </section>
  );
}
