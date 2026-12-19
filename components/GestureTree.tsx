import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { gsap } from 'gsap';
import { Landmark, Results } from '../types';

// 手机端探测：小屏 / 触摸设备降低分辨率与装饰密度，保证动画流畅
const IS_MOBILE =
  typeof window !== 'undefined' &&
  (window.matchMedia?.('(pointer: coarse)').matches || Math.min(window.innerWidth, window.innerHeight) <= 600);

// 应用内浏览器（微信/QQ/UC 等）：摄像头与 wasm 支持不稳定，给出复制链接提示
const IN_APP_BROWSER =
  typeof navigator !== 'undefined' &&
  /MicroMessenger|QQ\/|MQQBrowser|QQBrowser|UCBrowser|Quark|baiduboxapp|Weibo|DingTalk|Alipay/i.test(navigator.userAgent);

const PARTICLE_COUNT = 5000;
const TREE_HEIGHT = 25;
const TREE_RADIUS = 10;

// 主题配置：权重之和为 1，boost 控制粒子亮度层次
type ThemeDef = {
  name: string;
  accent: number;
  palette: Array<{ hex: number; weight: number; boost: number }>;
};
const THEMES: ThemeDef[] = [
  { name: '经典圣诞', accent: 0xffd700, palette: [
    { hex: 0xffd700, weight: 0.35, boost: 1.5 }, { hex: 0xffffff, weight: 0.25, boost: 1.3 },
    { hex: 0xff6b6b, weight: 0.2, boost: 1.2 }, { hex: 0x4ecdc4, weight: 0.2, boost: 1.0 },
  ]},
  { name: '冰雪奇缘', accent: 0x87cefa, palette: [
    { hex: 0xffffff, weight: 0.4, boost: 1.4 }, { hex: 0x4169e1, weight: 0.3, boost: 1.5 },
    { hex: 0xc0c0c0, weight: 0.3, boost: 1.3 },
  ]},
  { name: '梦幻粉紫', accent: 0xff69b4, palette: [
    { hex: 0xff69b4, weight: 0.4, boost: 1.5 }, { hex: 0x9370db, weight: 0.3, boost: 1.3 },
    { hex: 0xffffff, weight: 0.3, boost: 1.4 },
  ]},
  { name: '暖金日落', accent: 0xffa500, palette: [
    { hex: 0xffd700, weight: 0.4, boost: 1.5 }, { hex: 0xffa500, weight: 0.3, boost: 1.4 },
    { hex: 0xff6b6b, weight: 0.2, boost: 1.2 }, { hex: 0xffffff, weight: 0.1, boost: 1.3 },
  ]},
  { name: '森林秘境', accent: 0x4ecdc4, palette: [
    { hex: 0x2e8b57, weight: 0.4, boost: 1.3 }, { hex: 0x9acd32, weight: 0.2, boost: 1.3 },
    { hex: 0xffd700, weight: 0.2, boost: 1.4 }, { hex: 0xffffff, weight: 0.2, boost: 1.2 },
  ]},
  { name: '糖果童话', accent: 0xffb6c1, palette: [
    { hex: 0xff69b4, weight: 0.3, boost: 1.4 }, { hex: 0x00ffff, weight: 0.25, boost: 1.3 },
    { hex: 0xffe700, weight: 0.25, boost: 1.4 }, { hex: 0xffffff, weight: 0.2, boost: 1.3 },
  ]},
  { name: '深海蓝调', accent: 0x00bfff, palette: [
    { hex: 0x4169e1, weight: 0.4, boost: 1.4 }, { hex: 0x00bfff, weight: 0.25, boost: 1.4 },
    { hex: 0x9370db, weight: 0.2, boost: 1.3 }, { hex: 0xffffff, weight: 0.15, boost: 1.3 },
  ]},
  { name: '霓虹幻彩', accent: 0xff00ff, palette: [
    { hex: 0xff00ff, weight: 0.25, boost: 1.4 }, { hex: 0x00ffff, weight: 0.25, boost: 1.4 },
    { hex: 0x9acd32, weight: 0.25, boost: 1.3 }, { hex: 0xffd700, weight: 0.25, boost: 1.4 },
  ]},
];

function themeColor(themeIndex: number, rand: number): THREE.Color {
  const theme = THEMES[((themeIndex % THEMES.length) + THEMES.length) % THEMES.length];
  let r = rand;
  for (const c of theme.palette) {
    r -= c.weight;
    if (r <= 0) return new THREE.Color(c.hex).multiplyScalar(c.boost);
  }
  const last = theme.palette[theme.palette.length - 1];
  return new THREE.Color(last.hex).multiplyScalar(last.boost);
}

// Custom Shader Material for glowing golden particles
const particleVertexShader = `
  attribute float size;
  attribute float alpha;
  varying vec3 vColor;
  varying float vAlpha;
  varying float vSize;
  
  void main() {
    vColor = color;
    vAlpha = alpha;
    vSize = size;
    
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    gl_PointSize = size * (210.0 / -mvPosition.z);
    gl_Position = projectionMatrix * mvPosition;
  }
`;

const particleFragmentShader = `
  uniform float time;
  varying vec3 vColor;
  varying float vAlpha;
  varying float vSize;
  
  void main() {
    vec2 center = gl_PointCoord - vec2(0.5);
    float dist = length(center);
    
    // Enhanced glowing effect with softer, brighter edges
    float alpha = vAlpha * 0.7 * (1.0 - smoothstep(0.0, 0.6, dist));
    
    // Multiple twinkle frequencies for rich sparkle effect
    float twinkle1 = sin(time * 4.0 + vSize * 15.0) * 0.4 + 0.6;
    float twinkle2 = sin(time * 6.5 + vSize * 8.0) * 0.3 + 0.7;
    float twinkle3 = sin(time * 2.0 + vSize * 20.0) * 0.2 + 0.8;
    float combinedTwinkle = (twinkle1 + twinkle2 + twinkle3) / 3.0;
    
    // Preserve original colors while adding sparkle
    // Only apply golden tint to particles that are already gold/yellow
    float isGold = step(0.5, vColor.r + vColor.g - vColor.b); // Detect gold/yellow colors
    vec3 goldenBoost = vec3(1.0, 0.9, 0.6);
    vec3 colorBoost = mix(vColor, vColor * goldenBoost, isGold * 0.6); // Only boost gold colors
    
    vec3 sparkleColor = colorBoost * (0.55 + combinedTwinkle * 0.45);
    
    // Add inner glow for extra shine (white glow, preserves color)
    float innerGlow = 1.0 - smoothstep(0.0, 0.3, dist);
    sparkleColor += vec3(1.0, 1.0, 1.0) * innerGlow * 0.3; // White glow, less intense
    
    alpha *= (0.8 + combinedTwinkle * 0.4);
    
    gl_FragColor = vec4(sparkleColor, alpha);
  }
`;

// 3D Noise function for explosion state
function noise3D(x: number, y: number, z: number): number {
  const n = Math.sin(x * 12.9898 + y * 78.233 + z * 37.719) * 43758.5453;
  return n - Math.floor(n);
}

// 碎钻外层：沿树表面分布，逐点相位闪烁
const diamondVertexShader = `
  attribute float sparkle;
  attribute float phase;
  uniform float time;
  uniform float uFade;
  varying float vSparkle;
  void main() {
    vSparkle = sparkle * (0.42 + 0.38 * sin(time * 2.4 + phase)) * uFade;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_PointSize = (0.32 + vSparkle * 0.42) * (240.0 / -mv.z);
    gl_Position = projectionMatrix * mv;
  }
`;
const diamondFragmentShader = `
  varying float vSparkle;
  uniform float uFade;
  void main() {
    vec2 c = gl_PointCoord - vec2(0.5);
    float d = length(c);
    if (d > 0.5) discard;
    float core = 1.0 - smoothstep(0.0, 0.18, d);
    float halo = 1.0 - smoothstep(0.1, 0.5, d);
    vec3 col = mix(vec3(0.55, 0.68, 0.9), vec3(0.95, 0.97, 1.0), core);
    gl_FragColor = vec4(col * (0.32 + vSparkle * 0.42), halo * 0.22 * (0.35 + vSparkle * 0.65)) * uFade;
  }
`;

// 全屏背景：按视口比例做 cover 裁切（不拉伸），并做压暗与渐变遮罩保证文字可读
const bgVertexShader = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;
const bgFragmentShader = `
  uniform sampler2D uImage;
  uniform vec2 uViewport;
  uniform vec2 uImageSize;
  varying vec2 vUv;
  void main() {
    float screenAspect = uViewport.x / max(uViewport.y, 1.0);
    float imageAspect = uImageSize.x / max(uImageSize.y, 1.0);
    vec2 scale = vec2(1.0);
    vec2 offset = vec2(0.0);
    if (screenAspect > imageAspect) {
      scale.y = imageAspect / screenAspect;
      offset.y = (1.0 - scale.y) * 0.5;
    } else {
      scale.x = screenAspect / imageAspect;
      offset.x = (1.0 - scale.x) * 0.5;
    }
    vec2 uv = vUv * scale + offset;
    vec3 col = texture2D(uImage, uv).rgb;
    col = (col - 0.5) * 1.06 + 0.5;   // 轻微对比度
    col *= 0.62;                       // 压暗，突出粒子树
    float top = smoothstep(0.55, 1.0, vUv.y) * 0.30;
    float bottom = (1.0 - smoothstep(0.0, 0.55, vUv.y)) * 0.50;
    float veil = max(0.12, max(top, bottom));
    gl_FragColor = vec4(col * (1.0 - veil), 1.0);
  }
`;

const GestureTree: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  
  // UI States
  const [cameraStatus, setCameraStatus] = useState<'LOADING' | 'ACTIVE' | 'ERROR'>('LOADING');
  const [interactionState, setInteractionState] = useState<'IDLE' | 'PINCHING'>('IDLE');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [currentTheme, setCurrentTheme] = useState<string>(THEMES[0].name);
  const [themeOpen, setThemeOpen] = useState<boolean>(false);
  const [manualFormed, setManualFormed] = useState(false);
  const [gestureInfo, setGestureInfo] = useState('等待摄像头…');
  const [snowOn, setSnowOn] = useState(false);
  const [showCamera, setShowCamera] = useState(true);
  const [hintDismissed, setHintDismissed] = useState(false);
  const [hintCopied, setHintCopied] = useState(false);
  const [musicOn, setMusicOn] = useState(true);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const manualOverrideRef = useRef(false);
  const lastGestureAtRef = useRef(0);
  const lastHudAtRef = useRef(0);
  const stableGestureRef = useRef<{ key: string; count: number }>({ key: '', count: 0 });
  const gestureHandlerRef = useRef<((r: Results) => void) | null>(null);
  const cameraRetryRef = useRef<(() => void) | null>(null);
  const dragRef = useRef<{ active: boolean; x: number; y: number } | null>(null);
  const dragStoppedAtRef = useRef(0);

  // Logic Refs
  const isPinchingRef = useRef(false);
  const pinchStrengthRef = useRef(0);
  const pinchTargetRef = useRef(0);   // 目标聚合度：握拳=1，张开=0（立即写入，动画在渲染循环里平滑跟随）
  const lastFistAtRef = useRef(0);    // 最后一次判定为握拳的时间，用于释放宽限
  const lastHandAtRef = useRef(0);    // 最后一次检测到手的时间，偶发丢帧不立刻散开
  const starFlashRef = useRef(1);     // 烟花触发的星星闪光倍率（随时间衰减回 1）
  const rotationTargetRef = useRef({ x: 0, y: 0 });
  const rotationCurrentRef = useRef({ x: 0, y: 0 });
  const timeRef = useRef(0);
  const colorThemeRef = useRef(0);
  const wasOneFingerRef = useRef(false);
  const wasTwoFingersRef = useRef(false);
  const wasThreeFingersRef = useRef(false);
  const isSnowingRef = useRef(false);
  
  // Three.js Refs
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const composerRef = useRef<EffectComposer | null>(null);
  const particlesRef = useRef<THREE.Points | null>(null);
  const treeGroupRef = useRef<THREE.Group | null>(null);
  const starRef = useRef<THREE.Sprite | null>(null);
  const trunkRef = useRef<THREE.Mesh | null>(null);
  const snowParticlesRef = useRef<THREE.Points | null>(null);
  const giftsRef = useRef<THREE.Group | null>(null);
  const diamondsRef = useRef<THREE.Points | null>(null);
  const fireworksRef = useRef<any[]>([]);
  
  // Particle system data
  const positionsRef = useRef<Float32Array | null>(null);
  const velocitiesRef = useRef<Float32Array | null>(null);
  const targetTreeRef = useRef<Float32Array | null>(null);
  const targetExplodedRef = useRef<Float32Array | null>(null);
  const sizesRef = useRef<Float32Array | null>(null);
  const alphasRef = useRef<Float32Array | null>(null);

  // 主题切换：手势与界面共用同一实现，保证颜色与星星光晕一起更新
  const applyTheme = (index: number) => {
    const i = ((index % THEMES.length) + THEMES.length) % THEMES.length;
    colorThemeRef.current = i;
    setCurrentTheme(THEMES[i].name);

    const pts = particlesRef.current;
    if (pts) {
      const colors = pts.geometry.attributes.color.array as Float32Array;
      const c = new THREE.Color();
      for (let n = 0; n < PARTICLE_COUNT; n++) {
        const i3 = n * 3;
        c.copy(themeColor(i, Math.random()));
        colors[i3] = c.r;
        colors[i3 + 1] = c.g;
        colors[i3 + 2] = c.b;
      }
      pts.geometry.attributes.color.needsUpdate = true;
    }
    if (starRef.current) {
      (starRef.current.material as THREE.SpriteMaterial).color.setHex(THEMES[i].accent);
    }
  };


  // 烟花：手势 3 指与界面按钮共用
  const triggerFireworks = (nx: number, ny: number) => {
    const fireworkPos = { x: (nx - 0.5) * 40, y: (ny - 0.5) * -30 + 10, z: 0 };

// 创建3个不同层次的烟花（多层爆炸）
const layers = [
  { count: 200, speed: 0.8, size: 0.8, delay: 0 },      // 外层：快速、大粒子
  { count: 150, speed: 0.5, size: 0.6, delay: 0.1 },   // 中层：中速、中粒子
  { count: 100, speed: 0.3, size: 0.4, delay: 0.2 },   // 内层：慢速、小粒子
];

layers.forEach((layer, layerIndex) => {
  setTimeout(() => {
    const FW_PARTICLES = layer.count;
    const fwGeometry = new THREE.BufferGeometry();
    const fwPositions = new Float32Array(FW_PARTICLES * 3);
    const fwVelocities = new Float32Array(FW_PARTICLES * 3);
    const fwColors = new Float32Array(FW_PARTICLES * 3);
    const fwSizes = new Float32Array(FW_PARTICLES);

    // 每层不同颜色，更丰富
    const fwColor1 = new THREE.Color();
    const fwColor2 = new THREE.Color();
    fwColor1.setHSL(Math.random(), 1.0, 0.6);
    fwColor2.setHSL((Math.random() + 0.3) % 1.0, 1.0, 0.7); // 互补色

    for (let i = 0; i < FW_PARTICLES; i++) {
      fwPositions[i * 3] = fireworkPos.x;
      fwPositions[i * 3 + 1] = fireworkPos.y;
      fwPositions[i * 3 + 2] = fireworkPos.z;

      // 球形均匀分布
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1); // 均匀球面分布
      const speed = (Math.random() * 0.4 + 0.8) * layer.speed;

      fwVelocities[i * 3] = Math.sin(phi) * Math.cos(theta) * speed;
      fwVelocities[i * 3 + 1] = Math.sin(phi) * Math.sin(theta) * speed;
      fwVelocities[i * 3 + 2] = Math.cos(phi) * speed;

      // 渐变颜色（从颜色1到颜色2）
      const colorMix = i / FW_PARTICLES;
      const tempColor = new THREE.Color().lerpColors(fwColor1, fwColor2, colorMix);
      
      fwColors[i * 3] = tempColor.r;
      fwColors[i * 3 + 1] = tempColor.g;
      fwColors[i * 3 + 2] = tempColor.b;
      
      // 粒子大小变化
      fwSizes[i] = layer.size * (0.8 + Math.random() * 0.4);
    }

    fwGeometry.setAttribute('position', new THREE.BufferAttribute(fwPositions, 3).setUsage(THREE.DynamicDrawUsage));
    fwGeometry.setAttribute('color', new THREE.BufferAttribute(fwColors, 3));
    fwGeometry.setAttribute('size', new THREE.BufferAttribute(fwSizes, 1));

    const fwMaterial = new THREE.PointsMaterial({
      size: layer.size,
      vertexColors: true,
      blending: THREE.AdditiveBlending,
      transparent: true,
      sizeAttenuation: true, // 距离衰减
    });

    const fwParticles = new THREE.Points(fwGeometry, fwMaterial);
    sceneRef.current?.add(fwParticles);

    fireworksRef.current.push({
      particles: fwParticles,
      velocities: fwVelocities,
      age: 0,
      lifetime: 3.0, // 增加到3秒
      active: true,
      layerIndex: layerIndex
    });
  }, layer.delay * 1000);
});

  };

  // 背景音乐：默认开启，浏览器要求用户交互后才允许播放，故首次点击自动补播
  useEffect(() => {
    const el = audioRef.current;
    if (!el) return;
    el.volume = 0.45;
    const tryPlay = () => { if (musicOn && el.paused) void el.play().catch(() => undefined); };
    tryPlay();
    window.addEventListener('pointerdown', tryPlay, { passive: true });
    window.addEventListener('keydown', tryPlay);
    return () => {
      window.removeEventListener('pointerdown', tryPlay);
      window.removeEventListener('keydown', tryPlay);
    };
  }, [musicOn]);

  const toggleMusic = () => {
    const el = audioRef.current;
    setMusicOn(prev => {
      const next = !prev;
      if (el) {
        if (next) void el.play().catch(() => undefined);
        else el.pause();
      }
      return next;
    });
  };

  // 飘雪：显式开关，直到再次点击才停止（手势 2 指仍可打开）
  const startSnow = () => {
    isSnowingRef.current = true;
    if (snowParticlesRef.current) snowParticlesRef.current.visible = true;
    setSnowOn(true);
  };
  const stopSnow = () => {
    isSnowingRef.current = false;
    if (snowParticlesRef.current) {
      snowParticlesRef.current.visible = false;
      // 清理雪花位置，下次开始时从新分布重新开始
      const arr = snowParticlesRef.current.geometry.attributes.position.array as Float32Array;
      for (let i = 0; i < arr.length / 3; i++) {
        const i3 = i * 3;
        arr[i3] = (Math.random() - 0.5) * 60;
        arr[i3 + 1] = Math.random() * 40 + 10;
        arr[i3 + 2] = (Math.random() - 0.5) * 60;
      }
      snowParticlesRef.current.geometry.attributes.position.needsUpdate = true;
    }
    setSnowOn(false);
  };

  // 1. Initialize Three.js with Post-Processing
  useEffect(() => {
    if (!containerRef.current) return;

    // Scene Setup
    const scene = new THREE.Scene();
    // 背景图由页面 CSS 层等比铺满（cover），Three.js 画布透明叠在其上，避免贴图被拉伸变形。
    scene.background = null;
    scene.fog = new THREE.FogExp2(0x05070c, 0.012);
    sceneRef.current = scene;

    const camera = new THREE.PerspectiveCamera(
      60,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    // 竖屏手机视野窄，拉远相机保证整棵树可见
    const aspect0 = window.innerWidth / Math.max(window.innerHeight, 1);
    camera.position.set(0, 0, IS_MOBILE ? (aspect0 < 0.75 ? 50 : 42) : 35); 
    camera.lookAt(0, 0, 0);
    cameraRef.current = camera;

    const renderer = new THREE.WebGLRenderer({ 
      antialias: true,
      powerPreference: 'high-performance',
        alpha: true, 
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, IS_MOBILE ? 1.25 : 2));
    renderer.setClearColor(0x000000, 0);
    containerRef.current.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    // 全屏背景平面：放在树后方，使用 cover 裁切，避免 scene.background 拉伸
    const bgMaterial = new THREE.ShaderMaterial({
      uniforms: {
        uImage: { value: null as THREE.Texture | null },
        uViewport: { value: new THREE.Vector2(window.innerWidth, window.innerHeight) },
        uImageSize: { value: new THREE.Vector2(1706, 1280) },
      },
      vertexShader: bgVertexShader,
      fragmentShader: bgFragmentShader,
      depthWrite: false,
      depthTest: false,
    });
    const bgTexture = new THREE.TextureLoader().load(
      `${import.meta.env.BASE_URL}media/bg-tree.jpg`,
      (tex) => {
        const img = tex.image as { width?: number; height?: number } | undefined;
        if (img?.width && img?.height) bgMaterial.uniforms.uImageSize.value.set(img.width, img.height);
      }
    );
    bgTexture.colorSpace = THREE.SRGBColorSpace;
    bgMaterial.uniforms.uImage.value = bgTexture;
    const bgMesh = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), bgMaterial);
    bgMesh.position.set(0, 0, -100);
    bgMesh.renderOrder = -1000;
    scene.add(bgMesh);
    const fitBackground = () => {
      const distance = camera.position.z - bgMesh.position.z;
      const h = 2 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * distance;
      const w = h * camera.aspect;
      bgMesh.scale.set(w, h, 1);
      bgMaterial.uniforms.uViewport.value.set(window.innerWidth, window.innerHeight);
    };
    fitBackground();

    // Post-Processing Setup (UnrealBloomPass for cinematic glow)
    const composer = new EffectComposer(renderer);
    const renderPass = new RenderPass(scene, camera);
    composer.addPass(renderPass);

    const bloomPass = new UnrealBloomPass(
      new THREE.Vector2(window.innerWidth, window.innerHeight),
      0.42, // strength：原版 2.2 会把整棵树烧成纯白
      0.25, // radius
      0.9 // threshold
    );
    composer.addPass(bloomPass);
    composerRef.current = composer;

    // Particle System Setup
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(PARTICLE_COUNT * 3);
    const velocities = new Float32Array(PARTICLE_COUNT * 3);
    const targetTree = new Float32Array(PARTICLE_COUNT * 3);
    const targetExploded = new Float32Array(PARTICLE_COUNT * 3);
    const colors = new Float32Array(PARTICLE_COUNT * 3);
    const sizes = new Float32Array(PARTICLE_COUNT);
    const alphas = new Float32Array(PARTICLE_COUNT);
    
    const colorGold = new THREE.Color(0xFFD700);
    const colorWhite = new THREE.Color(0xFFFFFF);
    const colorRed = new THREE.Color(0xFF6B6B);
    const colorGreen = new THREE.Color(0x4ECDC4);
    const tempColor = new THREE.Color();

    // Initialize particle positions and targets
    for (let i = 0; i < PARTICLE_COUNT; i++) {
        const i3 = i * 3;

      // Tree Shape: Linear Cone with Volume-based Density Distribution
      const randomCheck = Math.random();
      const layerPct = (i / PARTICLE_COUNT);
      
      if (randomCheck > (1 - layerPct * 0.7)) {
        const redistributedPct = Math.random() * 0.5;
        const actualLayerPct = redistributedPct;
        const layerIndex = Math.floor(actualLayerPct * 12);
        const normalizedY = layerIndex / 12;
        
        const linearFactor = 1 - normalizedY;
        const curvedFactor = Math.pow(1 - normalizedY, 1.3);
        const layerRadiusMax = TREE_RADIUS * (linearFactor * 0.8 + curvedFactor * 0.2);
        
        const GOLDEN_ANGLE = 2.399963229728653;
        const angle = i * GOLDEN_ANGLE;
        const r = layerRadiusMax * Math.sqrt(Math.random());
        
        let y = -TREE_HEIGHT / 2 + (normalizedY * TREE_HEIGHT);
        const droop = r * 0.4;
        y -= droop;
        
        const yRandomness = (Math.random() - 0.5) * 0.6;
        const depthJitter = (Math.random() - 0.5) * (0.8 + normalizedY * 1.2);
        
        targetTree[i3] = Math.cos(angle) * r + depthJitter * 0.3;
        targetTree[i3 + 1] = y + yRandomness;
        targetTree[i3 + 2] = Math.sin(angle) * r + depthJitter * 0.3;
      } else {
        const layerIndex = Math.floor(layerPct * 12);
        const normalizedY = layerIndex / 12;
        
        const linearFactor = 1 - normalizedY;
        const curvedFactor = Math.pow(1 - normalizedY, 1.3);
        const layerRadiusMax = TREE_RADIUS * (linearFactor * 0.8 + curvedFactor * 0.2);
        
        const minRadius = 0.2;
        const finalRadius = Math.max(minRadius, layerRadiusMax);
        
        const GOLDEN_ANGLE = 2.399963229728653;
        const angle = i * GOLDEN_ANGLE;
        const r = finalRadius * Math.sqrt(Math.random());
        
        let y = -TREE_HEIGHT / 2 + (normalizedY * TREE_HEIGHT);
        const droop = r * 0.4;
        y -= droop;
        
        const yRandomness = (Math.random() - 0.5) * 0.6;
        const depthJitter = (Math.random() - 0.5) * (0.8 + normalizedY * 1.2);
        
        targetTree[i3] = Math.cos(angle) * r + depthJitter * 0.3;
        targetTree[i3 + 1] = y + yRandomness;
        targetTree[i3 + 2] = Math.sin(angle) * r + depthJitter * 0.3;
      }

      // Exploded State (3D Noise Distribution)
      const spread = 60;
      const noiseX = noise3D(i, 0, 0);
      const noiseY = noise3D(0, i, 0);
      const noiseZ = noise3D(0, 0, i);
      
      targetExploded[i3] = (noiseX - 0.5) * spread;
      targetExploded[i3 + 1] = (noiseY - 0.5) * spread;
      targetExploded[i3 + 2] = (noiseZ - 0.5) * spread;

      // Start in exploded state
      positions[i3] = targetExploded[i3];
      positions[i3 + 1] = targetExploded[i3 + 1];
      positions[i3 + 2] = targetExploded[i3 + 2];

      // Initial velocities (zero)
      velocities[i3] = 0;
      velocities[i3 + 1] = 0;
      velocities[i3 + 2] = 0;

      // 初始配色取自主题配置（经典圣诞），与后续切换逻辑共用同一份数据
      tempColor.copy(themeColor(0, Math.random()));

        colors[i3] = tempColor.r;
      colors[i3 + 1] = tempColor.g;
      colors[i3 + 2] = tempColor.b;

      // Sizes and alphas (variation for depth)
      sizes[i] = 0.8 + Math.random() * 0.6;
      alphas[i] = 0.7 + Math.random() * 0.3;
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3).setUsage(THREE.DynamicDrawUsage));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1));
    geometry.setAttribute('alpha', new THREE.BufferAttribute(alphas, 1));

    // Custom Shader Material
    const material = new THREE.ShaderMaterial({
      uniforms: {
        time: { value: 0 },
      },
      vertexShader: particleVertexShader,
      fragmentShader: particleFragmentShader,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        transparent: true,
      vertexColors: true,
    });

    const particles = new THREE.Points(geometry, material);
    particlesRef.current = particles;
    
    // Group for rotation
    const treeGroup = new THREE.Group();
    treeGroup.add(particles);
    // 向上移动整棵树，上下都留有空白
    treeGroup.position.y = 2; // 向上移动2个单位，上下平衡
    scene.add(treeGroup);
    treeGroupRef.current = treeGroup;

    // Store refs
    positionsRef.current = positions;
    velocitiesRef.current = velocities;
    targetTreeRef.current = targetTree;
    targetExplodedRef.current = targetExploded;
    sizesRef.current = sizes;
    alphasRef.current = alphas;

    // Star Sprite (brighter at tree top)
    const starCanvas = document.createElement('canvas');
    starCanvas.width = 128;
    starCanvas.height = 128;
    const starCtx = starCanvas.getContext('2d');
    if (starCtx) {
      const grad = starCtx.createRadialGradient(64, 64, 0, 64, 64, 64);
      grad.addColorStop(0, 'rgba(255, 255, 255, 1)');
      grad.addColorStop(0.3, 'rgba(255, 215, 0, 0.9)');
      grad.addColorStop(0.6, 'rgba(255, 215, 0, 0.3)');
      grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      starCtx.fillStyle = grad;
      starCtx.fillRect(0, 0, 128, 128);
    }
    const starTexture = new THREE.CanvasTexture(starCanvas);
    const starMaterial = new THREE.SpriteMaterial({
      map: starTexture,
      blending: THREE.AdditiveBlending,
      transparent: true,
    });
    const star = new THREE.Sprite(starMaterial);
    star.scale.set(0, 0, 1);
    star.position.set(0, TREE_HEIGHT / 2 + 0.5, 0);
    treeGroup.add(star);
    starRef.current = star;

    // Tree Trunk (长度9，明显可见)
    // 高度 9，从树底部向下延伸
    const trunkGeometry = new THREE.CylinderGeometry(1.0, 1.6, 9, 16);
    const trunkMaterial = new THREE.MeshStandardMaterial({
      color: 0x4A2511, // 深棕色
      roughness: 0.9,
      metalness: 0.1,
      transparent: true,   // 随 pinchStrength 淡入淡出
      opacity: 1,
    });
    const trunk = new THREE.Mesh(trunkGeometry, trunkMaterial);
    // 位置：树底部在 -12.5，树干高度9，中心在 -12.5 - 4.5 = -17
    // 树干从 -21.5 延伸到 -12.5（刚好连接树底部）
    trunk.position.set(0, -TREE_HEIGHT / 2 - 4.5, 0);
    trunk.visible = false;
    treeGroup.add(trunk);
    trunkRef.current = trunk;

    // 礼物装饰：树底周围一圈礼盒（成树时显示）
    const gifts = new THREE.Group();
    const giftColors = [0xd32f2f, 0x1565c0, 0x2e7d32, 0xffd700, 0x8e24aa, 0xffffff];
    const giftGeo = new THREE.BoxGeometry(1, 1, 1);
    const ribbonGeo = new THREE.BoxGeometry(1.08, 0.14, 1.08);
    const ribbonGeo2 = new THREE.BoxGeometry(0.14, 1.08, 1.08);
    const giftTotal = IS_MOBILE ? 6 : 9;
    for (let i = 0; i < giftTotal; i++) {
      const g = new THREE.Group();
      const size = 1.3 + Math.random() * 1.1;
      const baseColor = giftColors[i % giftColors.length];
      const box = new THREE.Mesh(giftGeo, new THREE.MeshStandardMaterial({ color: baseColor, roughness: 0.45, metalness: 0.15, transparent: true, opacity: 1 }));
      box.scale.set(size, size * (0.7 + Math.random() * 0.5), size);
      g.add(box);
      const ribbonMat = new THREE.MeshStandardMaterial({ color: i % 2 ? 0xffd700 : 0xffffff, roughness: 0.3, metalness: 0.5, transparent: true, opacity: 1 });
      const r1 = new THREE.Mesh(ribbonGeo, ribbonMat);
      const r2 = new THREE.Mesh(ribbonGeo2, ribbonMat);
      const bh = size * (0.7 + Math.random() * 0.5);
      r1.scale.set(size, size * bh, size);
      r2.scale.set(size, size * bh, size);
      g.add(r1); g.add(r2);
      const angle = (i / giftTotal) * Math.PI * 2 + Math.random() * 0.3;
      const radius = 10.5 + Math.random() * 2.5;
      g.position.set(Math.cos(angle) * radius, -TREE_HEIGHT / 2 - 2 + Math.random() * 1.5, Math.sin(angle) * radius);
      g.rotation.y = Math.random() * Math.PI;
      gifts.add(g);
    }
    gifts.visible = false;
    scene.add(gifts);
    giftsRef.current = gifts;

    // 碎钻外层：树表面高密度包裹，成树时显示，随树旋转
    const DIAMOND_COUNT = IS_MOBILE ? 1400 : 3000;
    const dg = new THREE.BufferGeometry();
    const dp = new Float32Array(DIAMOND_COUNT * 3);
    const ds = new Float32Array(DIAMOND_COUNT);
    const dph = new Float32Array(DIAMOND_COUNT);
    for (let i = 0; i < DIAMOND_COUNT; i++) {
      const y = -TREE_HEIGHT / 2 + Math.random() * TREE_HEIGHT;
      const norm = (y + TREE_HEIGHT / 2) / TREE_HEIGHT;
      const radius = TREE_RADIUS * Math.pow(1 - norm, 1.15) + 0.65 + Math.random() * 0.35;
      const angle = i * 2.399963229728653 + Math.random() * 0.25;
      const i3 = i * 3;
      dp[i3] = Math.cos(angle) * radius;
      dp[i3 + 1] = y;
      dp[i3 + 2] = Math.sin(angle) * radius;
      ds[i] = 0.35 + Math.random() * 0.85;
      dph[i] = Math.random() * Math.PI * 2;
    }
    dg.setAttribute('position', new THREE.BufferAttribute(dp, 3));
    dg.setAttribute('sparkle', new THREE.BufferAttribute(ds, 1));
    dg.setAttribute('phase', new THREE.BufferAttribute(dph, 1));
    const diamondMat = new THREE.ShaderMaterial({
      uniforms: { time: { value: 0 }, uFade: { value: 0 } },
      vertexShader: diamondVertexShader,
      fragmentShader: diamondFragmentShader,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      transparent: true,
    });
    const diamonds = new THREE.Points(dg, diamondMat);
    diamonds.visible = false;
    treeGroup.add(diamonds);
    diamondsRef.current = diamonds;

    const ambientLight = new THREE.AmbientLight(0xffffff, 0.3);
    scene.add(ambientLight);
    
    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.5);
    directionalLight.position.set(5, 10, 5);
    scene.add(directionalLight);

    // Snow Particle System
    const SNOW_COUNT = 1000;
    const snowGeometry = new THREE.BufferGeometry();
    const snowPositions = new Float32Array(SNOW_COUNT * 3);
    
    for (let i = 0; i < SNOW_COUNT; i++) {
      snowPositions[i * 3] = (Math.random() - 0.5) * 60;
      snowPositions[i * 3 + 1] = Math.random() * 40 + 10;
      snowPositions[i * 3 + 2] = (Math.random() - 0.5) * 60;
    }
    
    snowGeometry.setAttribute('position', new THREE.BufferAttribute(snowPositions, 3).setUsage(THREE.DynamicDrawUsage));
    
    const snowMaterial = new THREE.PointsMaterial({
      size: 0.3,
      color: 0xffffff,
      transparent: true,
      opacity: 0.8,
      blending: THREE.AdditiveBlending,
    });
    
    const snowParticles = new THREE.Points(snowGeometry, snowMaterial);
    snowParticles.visible = false;
    scene.add(snowParticles);
    snowParticlesRef.current = snowParticles;

    // Animation Loop with Physics
    let animationFrameId: number;
    const GRAVITY_STRENGTH = 0.35;
    const EXPLOSION_STRENGTH = 0.25;
    const DAMPING = 0.90;
    const BROWN_MOTION = 0.03;
    
    let lastFrameTs = performance.now();
    const animate = () => {
        animationFrameId = requestAnimationFrame(animate);
      if (!rendererRef.current || !composerRef.current) return;

      // 用真实帧间隔驱动，低帧率设备上的过渡速度与 60fps 设备一致（上限 100ms 防止切后台回来跳变）
      const frameNow = performance.now();
      const dt = Math.min(0.1, Math.max(0.001, (frameNow - lastFrameTs) / 1000));
      lastFrameTs = frameNow;
      timeRef.current += dt;

      const positions = positionsRef.current!;
      const velocities = velocitiesRef.current!;
      const targetTree = targetTreeRef.current!;
      const targetExploded = targetExplodedRef.current!;
      const material = particlesRef.current!.material as THREE.ShaderMaterial;

      material.uniforms.time.value = timeRef.current;

      const isPinching = isPinchingRef.current;
      // 聚合度平滑：握拳（目标 1）约 105ms 到 90%，张手（目标 0）约 145ms，指数收敛无过冲
      const pinchTarget = pinchTargetRef.current;
      const pinchLambda = pinchTarget > pinchStrengthRef.current ? 22 : 16;
      pinchStrengthRef.current = THREE.MathUtils.damp(pinchStrengthRef.current, pinchTarget, pinchLambda, dt);
      if (pinchTarget === 0 && pinchStrengthRef.current < 0.001) pinchStrengthRef.current = 0;
      const pinchStrength = pinchStrengthRef.current;
      if (import.meta.env.DEV) {
        (window as unknown as Record<string, unknown>).__pinch = pinchStrength;
      }
      // 物理步长按 60fps 基准归一化，保证不同帧率下聚合/散开速度一致
      const k = Math.min(3, Math.max(0.5, dt * 60));
      const dampFactor = Math.pow(0.9, k);
        
        for (let i = 0; i < PARTICLE_COUNT; i++) {
            const i3 = i * 3;
        const x = positions[i3];
        const y = positions[i3 + 1];
        const z = positions[i3 + 2];

        let targetX, targetY, targetZ;
        
        if (pinchStrength > 0.01) {
          targetX = targetTree[i3];
          targetY = targetTree[i3 + 1];
          targetZ = targetTree[i3 + 2];

          const dx = targetX - x;
          const dy = targetY - y;
          const dz = targetZ - z;
          const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);

          if (dist > 0.01) {
            const force = GRAVITY_STRENGTH * pinchStrength * k;
            velocities[i3] += (dx / dist) * force;
            velocities[i3 + 1] += (dy / dist) * force;
            velocities[i3 + 2] += (dz / dist) * force;
          }
            } else {
          targetX = targetExploded[i3];
          targetY = targetExploded[i3 + 1];
          targetZ = targetExploded[i3 + 2];

          const dx = targetX - x;
          const dy = targetY - y;
          const dz = targetZ - z;
          const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);

          if (dist > 0.01) {
            const force = EXPLOSION_STRENGTH * k;
            velocities[i3] += (dx / dist) * force;
            velocities[i3 + 1] += (dy / dist) * force;
            velocities[i3 + 2] += (dz / dist) * force;
          }

          velocities[i3] += (Math.random() - 0.5) * BROWN_MOTION * k;
          velocities[i3 + 1] += (Math.random() - 0.5) * BROWN_MOTION * k;
          velocities[i3 + 2] += (Math.random() - 0.5) * BROWN_MOTION * k;
        }

        velocities[i3] *= dampFactor;
        velocities[i3 + 1] *= dampFactor;
        velocities[i3 + 2] *= dampFactor;

        positions[i3] += velocities[i3] * k;
        positions[i3 + 1] += velocities[i3 + 1] * k;
        positions[i3 + 2] += velocities[i3 + 2] * k;
      }

        geometry.attributes.position.needsUpdate = true;

      // 附着物透明度：跟随 pinchStrength 平滑淡入淡出，避免瞬间弹出/消失
      const attachFade = Math.min(1, Math.max(0, (pinchStrength - 0.05) / 0.75));

      // Star Animation：随 pinchStrength 平滑放大 + 烟花闪光衰减（不再每帧新建 tween）
      if (starRef.current) {
        starFlashRef.current = THREE.MathUtils.damp(starFlashRef.current, 1, 5, dt);
        const targetScale = pinchTarget > 0 || pinchStrength > 0.02
          ? pinchStrength * (5 + Math.sin(timeRef.current * 4) * 1.5) * starFlashRef.current
          : 0;
        const cur = starRef.current.scale.x;
        const next = THREE.MathUtils.damp(cur, targetScale, 11, dt);
        starRef.current.scale.set(next, next, 1);
        starRef.current.visible = next > 0.01;
      }

      // Trunk / 礼物 / 碎钻：随聚合度平滑显隐
      if (trunkRef.current) {
        const trunkMat = trunkRef.current.material as THREE.MeshStandardMaterial;
        trunkMat.opacity = attachFade;
        trunkRef.current.visible = attachFade > 0.01;
        trunkRef.current.rotation.y += dt * 0.06;
      }
      if (giftsRef.current) {
        giftsRef.current.visible = attachFade > 0.01;
        giftsRef.current.traverse((o) => {
          if ((o as THREE.Mesh).isMesh) {
            const m = (o as THREE.Mesh).material as THREE.MeshStandardMaterial;
            if (m) m.opacity = attachFade;
          }
        });
        giftsRef.current.rotation.y = treeGroupRef.current ? treeGroupRef.current.rotation.y * 0.35 : 0;
      }
      if (diamondsRef.current) {
        const dm = diamondsRef.current.material as THREE.ShaderMaterial;
        dm.uniforms.time.value = timeRef.current;
        dm.uniforms.uFade.value = attachFade;
        diamondsRef.current.visible = attachFade > 0.01;
      }

      // Snow Animation
      if (snowParticlesRef.current && snowParticlesRef.current.visible) {
        const snowPos = snowParticlesRef.current.geometry.attributes.position.array as Float32Array;
        const SNOW_COUNT = snowPos.length / 3;
        
        for (let i = 0; i < SNOW_COUNT; i++) {
          const i3 = i * 3;
          snowPos[i3 + 1] -= 0.05 + Math.sin(timeRef.current + i) * 0.02;
          snowPos[i3] += Math.sin(timeRef.current * 0.5 + i) * 0.02;
          
          if (snowPos[i3 + 1] < -15) {
            snowPos[i3 + 1] = 40;
            snowPos[i3] = (Math.random() - 0.5) * 60;
            snowPos[i3 + 2] = (Math.random() - 0.5) * 60;
          }
        }
        snowParticlesRef.current.geometry.attributes.position.needsUpdate = true;
      }

      // Fireworks Animation with enhanced effects
      const activeFireworks = fireworksRef.current.filter(fw => fw.active);
      activeFireworks.forEach(fw => {
        fw.age += 0.016;
        if (fw.age > fw.lifetime) {
          fw.active = false;
          if (fw.particles) {
            scene.remove(fw.particles);
            fw.particles.geometry.dispose();
            (fw.particles.material as THREE.Material).dispose();
          }
          return;
        }
        
        if (fw.particles) {
          const positions = fw.particles.geometry.attributes.position.array as Float32Array;
          const velocities = fw.velocities;
          const colors = fw.particles.geometry.attributes.color.array as Float32Array;
          
          for (let i = 0; i < positions.length / 3; i++) {
            const i3 = i * 3;
            
            // 位置更新
            positions[i3] += velocities[i3];
            positions[i3 + 1] += velocities[i3 + 1];
            positions[i3 + 2] += velocities[i3 + 2];
            
            // 重力效果（增强）
            velocities[i3 + 1] -= 0.015;
            
            // 空气阻力
            velocities[i3] *= 0.97;
            velocities[i3 + 1] *= 0.97;
            velocities[i3 + 2] *= 0.97;
            
            // 颜色渐变到白色（后期变亮效果）
            const ageFactor = fw.age / fw.lifetime;
            if (ageFactor > 0.5) {
              const whiteMix = (ageFactor - 0.5) * 0.6; // 后半段逐渐变白
              colors[i3] = colors[i3] * (1 - whiteMix) + whiteMix;
              colors[i3 + 1] = colors[i3 + 1] * (1 - whiteMix) + whiteMix;
              colors[i3 + 2] = colors[i3 + 2] * (1 - whiteMix) + whiteMix;
            }
          }
          
          fw.particles.geometry.attributes.position.needsUpdate = true;
          fw.particles.geometry.attributes.color.needsUpdate = true;
          
          // 非线性透明度衰减（先亮后快速消失）
          const ageFactor = fw.age / fw.lifetime;
          const opacity = ageFactor < 0.7 ? 1.0 : (1 - (ageFactor - 0.7) / 0.3);
          (fw.particles.material as THREE.PointsMaterial).opacity = opacity;
        }
      });

      // Rotation Control
      const targetRotX = rotationTargetRef.current.y * 1.8;
      const targetRotY = -rotationTargetRef.current.x * 2.5;

      if (isPinching) {
        rotationCurrentRef.current.x = THREE.MathUtils.damp(rotationCurrentRef.current.x, targetRotX, 9, dt);
        rotationCurrentRef.current.y = THREE.MathUtils.damp(rotationCurrentRef.current.y, targetRotY, 9, dt);
      } else {
        rotationCurrentRef.current.y += 0.12 * dt;
      }

      if (treeGroupRef.current) {
        treeGroupRef.current.rotation.x = rotationCurrentRef.current.x;
        treeGroupRef.current.rotation.y = rotationCurrentRef.current.y;
      }

      composer.render();
    };

    animate();

    const handleResize = () => {
      if (!cameraRef.current || !rendererRef.current || !composerRef.current) return;
      const aspect = window.innerWidth / Math.max(window.innerHeight, 1);
      cameraRef.current.aspect = aspect;
      // 竖屏越窄，相机越远，避免树被裁掉
      cameraRef.current.position.z = IS_MOBILE ? (aspect < 0.75 ? 50 : 42) : 35;
      cameraRef.current.updateProjectionMatrix();
      fitBackground();
      rendererRef.current.setSize(window.innerWidth, window.innerHeight);
      rendererRef.current.setPixelRatio(Math.min(window.devicePixelRatio, IS_MOBILE ? 1.25 : 2));
      composerRef.current.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', handleResize);

    return () => {
        window.removeEventListener('resize', handleResize);
        cancelAnimationFrame(animationFrameId);
        if (rendererRef.current) {
             const domEl = rendererRef.current.domElement;
             if (domEl && domEl.parentNode) domEl.parentNode.removeChild(domEl);
             rendererRef.current.dispose();
             rendererRef.current = null;
        }
      if (composerRef.current) {
        composerRef.current.dispose();
        composerRef.current = null;
        }
        geometry.dispose();
        material.dispose();
        bgMesh.geometry.dispose();
        bgMaterial.dispose();
        bgTexture.dispose();
        starMaterial.dispose();
      starTexture.dispose();
    };
  }, []); 

  // 2. Initialize MediaPipe
  useEffect(() => {
    let handsInstance: any = null;
    let cameraInstance: any = null;
    let isMounted = true;

    let stream: MediaStream | null = null;
    let rafId = 0;
    let lastSendAt = 0;
    let sending = false;
    let failStreak = 0;
    let modelReady = false;

    const stopCamera = () => {
      if (rafId) { cancelAnimationFrame(rafId); rafId = 0; }
      if (stream) {
        stream.getTracks().forEach((t) => t.stop());
        stream = null;
      }
      const v = videoRef.current;
      if (v) {
        try { v.pause(); } catch {}
        v.srcObject = null;
      }
    };

    const initCamera = async () => {
      try {
      if (!isMounted) return;
      stopCamera();
      // 重试时复用已加载的 Hands 实例：MediaPipe wasm 不支持同页反复重建
      setErrorMessage(null);
      setCameraStatus('LOADING');
      setGestureInfo('正在加载手势模型…');

      if (!handsInstance) {
        // 等待本地 MediaPipe 脚本就绪
        let attempts = 0;
        while (!window.Hands && attempts < 100) {
          await new Promise((r) => setTimeout(r, 50));
          attempts++;
        }
        if (!isMounted) return;
        if (!window.Hands) {
          setErrorMessage('MediaPipe 脚本加载失败，请刷新页面重试。');
          setCameraStatus('ERROR');
          setGestureInfo('手势库未加载');
          return;
        }

        handsInstance = new window.Hands({
          locateFile: (file: string) =>
            `${import.meta.env.BASE_URL}mediapipe/${file}`,
        });

        handsInstance.setOptions({
          maxNumHands: 1,
          modelComplexity: 0,   // lite 模型：手机也能跑到可用帧率
          minDetectionConfidence: 0.4,
          minTrackingConfidence: 0.4,
          selfieMode: true,
          // Android WebView/部分手机浏览器的 GPU delegate 会让 send() 直接抛错，
          // 手机端改用 CPU 推理（lite 模型够用）；桌面端保留 GPU 加速
          useCpuInference: IS_MOBILE,
        } as any);
      }

            const handleResults = (rawResults: Results) => {
              try {
                const results = rawResults;
                if (!isMounted) return;
                const hasHand = !!(results.multiHandLandmarks && results.multiHandLandmarks.length > 0);
                // 手动模式：只有真正检测到手才交还控制权，否则完全忽略（避免被手动状态锁死）
                if (manualOverrideRef.current) {
                  if (!hasHand) return;
                  manualOverrideRef.current = false;
                  setManualFormed(false);
                }
                const now = performance.now();
                
                if (hasHand) {
                    lastHandAtRef.current = now;
                    const landmarks = results.multiHandLandmarks[0];
            const wrist = landmarks[0];
            const thumbTip = landmarks[4];
            const indexTip = landmarks[8];
            const middleTip = landmarks[12];
            const ringTip = landmarks[16];
            const pinkyTip = landmarks[20];
            const palmBase = landmarks[9];

            // 手指伸直判定：指尖到手腕的距离 > 指根 PIP 到手腕的距离 ×1.12。
            // 原版只比较 y 坐标，手掌一倾斜就全错，这是手势失灵的主因。
            const dist3 = (a: Landmark, b: Landmark) =>
              Math.hypot(a.x - b.x, a.y - b.y, (a.z ?? 0) - (b.z ?? 0));
            const isExtended = (tip: Landmark, pip: Landmark) => dist3(tip, wrist) > dist3(pip, wrist) * 1.12;

            const indexExtended = isExtended(indexTip, landmarks[6]);
            const middleExtended = isExtended(middleTip, landmarks[10]);
            const ringExtended = isExtended(ringTip, landmarks[14]);
            const pinkyExtended = isExtended(pinkyTip, landmarks[18]);

            const fingersExtended = [indexExtended, middleExtended, ringExtended, pinkyExtended].filter(Boolean).length;
            const fingersCurled = 4 - fingersExtended;
            // 手指计数（严格模式：只认食指起始的组合，避免张开手误判）
            const isOneFinger = indexExtended && !middleExtended && !ringExtended && !pinkyExtended;
            const isTwoFingers = indexExtended && middleExtended && !ringExtended && !pinkyExtended;
            const isThreeFingers = indexExtended && middleExtended && ringExtended && !pinkyExtended;
            // 四指蜷起即握拳；拇指姿态差异大，不作为必要条件。
            // 关键：必须与 1/2/3 指互斥，否则伸 1 指会同时触发握拳和换主题。
            const isFist = fingersExtended <= 1 && !isOneFinger && !isTwoFingers && !isThreeFingers;

            // 识别状态回显（200ms 节流，避免每帧触发 React 重渲染）
            if (now - lastHudAtRef.current > 200) {
              lastHudAtRef.current = now;
              const label = isOneFinger ? '1指' : isTwoFingers ? '2指' : isThreeFingers ? '3指' : isFist ? '握拳' : '张开/其他';
              setGestureInfo(`手 1 · ${label} · 伸指 ${fingersExtended}`);
            }

            // 连续 3 帧同一手势才认有效，避免误检/抖动瞬间切换主题或放烟花
            const gestureKey = isOneFinger ? 'one' : isTwoFingers ? 'two' : isThreeFingers ? 'three' : '';
            if (gestureKey !== stableGestureRef.current.key) {
              stableGestureRef.current = { key: gestureKey, count: 1 };
            } else {
              stableGestureRef.current.count += 1;
            }
            const stable = stableGestureRef.current.count >= 3;

            // Handle gestures with priority（300ms 冷却，防止抖动导致连切）
            const triggerReady = now - lastGestureAtRef.current > 300;
            if (isOneFinger && stable && !wasOneFingerRef.current && triggerReady) {
              lastGestureAtRef.current = now;
              // 1 finger: 切换颜色主题
              wasOneFingerRef.current = true;

              applyTheme(colorThemeRef.current + 1);
            } else if (!isOneFinger) {
              wasOneFingerRef.current = false;
            }

            if (isTwoFingers && stable && !wasTwoFingersRef.current && !isSnowingRef.current && triggerReady) {
              lastGestureAtRef.current = now;
              // 2 fingers: 飘雪
              wasTwoFingersRef.current = true;
              startSnow();
            } else if (!isTwoFingers) {
              wasTwoFingersRef.current = false;
            }

            if (isThreeFingers && stable && !wasThreeFingersRef.current && triggerReady) {
              lastGestureAtRef.current = now;
              // 3 fingers: 烟花 - 多层爆炸效果
              wasThreeFingersRef.current = true;

              triggerFireworks(palmBase.x, palmBase.y);

              // Star flash（由渲染循环里的 starFlashRef 衰减实现，避免与逐帧平滑冲突）
              if (isPinchingRef.current) starFlashRef.current = 1.55;
            } else if (!isThreeFingers) {
              wasThreeFingersRef.current = false;
            }

            // 握拳：目标立即切到 1，渲染循环里用指数平滑快速跟上（不再等 gsap 0.3s tween）
            if (isFist) {
              lastFistAtRef.current = now;
              pinchTargetRef.current = 1;
              isPinchingRef.current = true;
              setInteractionState('PINCHING');

              rotationTargetRef.current = {
                x: (palmBase.x - 0.5) * 2,
                y: (palmBase.y - 0.5) * 2,
              };
            } else if (!isOneFinger && !isTwoFingers && !isThreeFingers) {
              // 张开/其他：50ms 宽限防止手指切换瞬间抖动，之后立即释放目标
              if (now - lastFistAtRef.current > 50) {
                pinchTargetRef.current = 0;
                isPinchingRef.current = false;
                setInteractionState('IDLE');
              }
            }
                } else {
            // No hands：偶发丢一帧不立刻炸开，300ms 内保持当前形态，避免识别抖动带来的闪烁
            if (now - lastHudAtRef.current > 200) {
              lastHudAtRef.current = now;
              setGestureInfo('未检测到手');
            }
            if (now - lastHandAtRef.current > 300) {
              pinchTargetRef.current = 0;
              isPinchingRef.current = false;
              setInteractionState('IDLE');
            }
                }
              } catch (err: any) {
                // 吞掉业务异常：否则 MediaPipe 内部结果链 rejected，后续 send 全部失败
                console.warn('[gesture] handleResults error', err);
                (window as unknown as Record<string, unknown>).__gestureHandlerError = String(err?.message || err);
              }
            };
            gestureHandlerRef.current = handleResults;
            // 仅开发环境暴露测试入口：用合成关键点验证手势触发链路
            if (import.meta.env.DEV) {
              (window as unknown as Record<string, unknown>).__gestureResults = handleResults;
            }
            handsInstance.onResults(handleResults);

            // 先把模型加载好（wasm + 模型），失败时明确报错，不再静默
            if (!modelReady && typeof handsInstance.initialize === 'function') {
              const mediaBase = `${import.meta.env.BASE_URL}mediapipe/`;
              // 关键资源并行预取：MediaPipe 默认按顺序下载，手机上 12MB 会被串行延迟拖很久；
              // 并行下完后进入浏览器缓存，initialize 直接命中缓存。同时能显示真实下载进度。
              const assets: Array<[string, number]> = [
                ['hands_solution_simd_wasm_bin.js', 276479],
                ['hands_solution_simd_wasm_bin.wasm', 6026259],
                ['hands_solution_packed_assets_loader.js', 8327],
                ['hands_solution_packed_assets.data', 4326731],
                ['hands.binarypb', 550],
                ['hand_landmark_lite.tflite', 2071408],
              ];
              const totalBytes = assets.reduce((sum, [, size]) => sum + size, 0);
              let loadedBytes = 0;
              const initStart = performance.now();
              const progressTimer = window.setInterval(() => {
                if (!isMounted) return;
                const sec = Math.round((performance.now() - initStart) / 1000);
                const mb = (Math.min(loadedBytes, totalBytes) / 1048576).toFixed(1);
                setGestureInfo(`正在加载手势模型 ${mb}/${(totalBytes / 1048576).toFixed(0)}MB · ${sec}s`);
              }, 400);
              setGestureInfo(`正在加载手势模型 0.0/${(totalBytes / 1048576).toFixed(0)}MB · 0s`);

              const fetchAsset = async (url: string, tries = 2): Promise<void> => {
                for (let attempt = 0; attempt <= tries; attempt++) {
                  try {
                    const res = await fetch(url, { cache: 'default' });
                    if (!res.ok) throw new Error(`HTTP ${res.status}`);
                    const reader = res.body?.getReader();
                    if (reader) {
                      for (;;) {
                        const { done, value } = await reader.read();
                        if (done) break;
                        loadedBytes += value?.length ?? 0;
                      }
                    } else {
                      await res.arrayBuffer();
                      loadedBytes += Number(res.headers.get('content-length') || 0);
                    }
                    return;
                  } catch (e) {
                    if (attempt === tries) throw e;
                    await new Promise((r) => setTimeout(r, 500));
                  }
                }
              };

              try {
                await Promise.all(assets.map(([name]) => fetchAsset(`${mediaBase}${name}`)));
              } catch {
                clearInterval(progressTimer);
                const err: any = new Error('MODEL_NETWORK_FAILED');
                err.name = 'MODEL_NETWORK_FAILED';
                throw err;
              }
              clearInterval(progressTimer);
              setGestureInfo('模型文件已下载，正在初始化…');

              try {
                await Promise.race([
                  handsInstance.initialize(),
                  new Promise((_, reject) => window.setTimeout(() => {
                    const err: any = new Error('MODEL_TIMEOUT');
                    err.name = 'MODEL_TIMEOUT';
                    reject(err);
                  }, 90000)),
                ]);
                modelReady = true;
              } catch (initErr: any) {
                // 统一成带 name 的错误，避免只显示一个笼统的 Error
                const err: any = new Error(initErr?.message || 'MODEL_LOAD_FAILED');
                err.name = initErr?.name && initErr.name !== 'Error' ? initErr.name : 'MODEL_LOAD_FAILED';
                throw err;
              }
            }
            if (!isMounted) return;
            const video = videoRef.current;
            if (!video) return;
            setGestureInfo('模型就绪，请在弹窗中允许使用摄像头…');

            // 自己取流（不再用 camera_utils：它失败时会 alert 且不支持竖屏约束）
            const openStream = async (): Promise<MediaStream> => {
              const md = navigator.mediaDevices;
              if (!md?.getUserMedia) {
                const err: any = new Error('INSECURE_CONTEXT');
                err.name = 'SecurityError';
                throw err;
              }
              const tries: MediaStreamConstraints[] = [
                { video: { facingMode: 'user', width: { ideal: 640 }, height: { ideal: 480 } }, audio: false },
                { video: { facingMode: 'user' }, audio: false },
                { video: true, audio: false },
              ];
              let lastErr: any = null;
              for (const c of tries) {
                try {
                  return await md.getUserMedia(c);
                } catch (e: any) {
                  lastErr = e;
                  if (e?.name === 'NotAllowedError' || e?.name === 'NotFoundError') break;
                }
              }
              throw lastErr ?? new Error('CAMERA_UNAVAILABLE');
            };

            const opened = await Promise.race([
              openStream(),
              new Promise<MediaStream>((_, reject) => window.setTimeout(() => {
                const err: any = new Error('CAMERA_TIMEOUT');
                err.name = 'CAMERA_TIMEOUT';
                reject(err);
              }, 25000)),
            ]);
            if (!isMounted) { opened.getTracks().forEach((t) => t.stop()); return; }
            stream = opened;

            video.srcObject = opened;
            video.muted = true;
            try { await video.play(); } catch { /* 循环里会持续重试 */ }

            // 等首帧真正到达才显示 ACTIVE，避免"假就绪"
            await new Promise<void>((resolve, reject) => {
              const t0 = performance.now();
              const tick = () => {
                if (!isMounted) return reject(new Error('UNMOUNTED'));
                if (video.readyState >= 2 && video.videoWidth > 0) return resolve();
                if (performance.now() - t0 > 8000) {
                  const err: any = new Error('NO_FRAMES');
                  err.name = 'NO_FRAMES';
                  return reject(err);
                }
                window.setTimeout(tick, 100);
              };
              tick();
            });
            if (!isMounted) return;
            setCameraStatus('ACTIVE');
            setGestureInfo('摄像头已就绪，请把手放进画面');

            // 识别循环：sending 已保证串行，这里只做最小间隔，避免人为增加手势延迟
            let lastVideoTime = -1;
            const minInterval = 16;
            const loop = async () => {
              if (!isMounted || !handsInstance) return;
              if (video.paused) { try { await video.play(); } catch {} }
              const now = performance.now();
              const validFrame =
                video.readyState >= 2 &&
                video.videoWidth > 0 &&
                video.videoHeight > 0 &&
                video.currentTime !== lastVideoTime;
              if (!sending && validFrame && now - lastSendAt >= minInterval) {
                lastSendAt = now;
                lastVideoTime = video.currentTime;
                sending = true;
                try {
                  await handsInstance.send({ image: video });
                  failStreak = 0;
                } catch (err: any) {
                  failStreak += 1;
                  if (failStreak === 1 || failStreak === 3) {
                    console.warn('[gesture] send failed', err);
                    const msg = String(err?.message || err || 'unknown').slice(0, 46);
                    setGestureInfo(`识别失败: ${msg}`);
                    (window as unknown as Record<string, unknown>).__gestureSendError = String(err?.message || err);
                  }
                } finally {
                  sending = false;
                }
              }
              rafId = requestAnimationFrame(() => { void loop(); });
            };
            rafId = requestAnimationFrame(() => { void loop(); });
        } catch (e: any) {
            console.error(e);
            stopCamera();
            if (isMounted) {
              setCameraStatus('ERROR');
              const name = e?.name || 'Error';
              const detail = e?.message && e.message !== name ? `：${String(e.message).slice(0, 90)}` : '';
              const diagMap: Record<string, string> = {
                NotAllowedError: '摄像头权限被拒绝。请在地址栏锁形图标里允许摄像头；OPPO 手机还要在「设置 → 应用 → 浏览器/微信 → 权限 → 相机」里开启，然后点「重试摄像头」。',
                NotFoundError: '没有找到摄像头设备。请确认设备有可用摄像头，或改用下方按钮操作。',
                NotReadableError: '摄像头被其他程序占用（如相机、会议软件、扫码）。关闭后点「重试摄像头」。',
                OverconstrainedError: '摄像头不支持请求的分辨率，请重试或改用系统浏览器打开。',
                SecurityError: '浏览器阻止了摄像头访问。页面必须通过 https 打开，且不能在受限的内嵌页面中。请用系统浏览器打开本链接。',
                CAMERA_TIMEOUT: '摄像头 25 秒内未响应（权限弹窗未确认，或系统禁止了该应用的相机权限）。请确认弹窗已点「允许」，再点「重试摄像头」。',
                NO_FRAMES: '摄像头已打开但没有画面（可能被其他程序占用或被系统禁止）。关闭占用程序后重试。',
                MODEL_TIMEOUT: '模型文件已下载，但初始化超时（手机性能或浏览器兼容问题）。请点「重试摄像头」，或换 Chrome/系统浏览器打开。',
                MODEL_NETWORK_FAILED: '模型文件下载失败（网络中断或当前网络访问 GitHub Pages 过慢）。请切换 Wi-Fi/5G 后点「重试摄像头」，或使用国内镜像链接。',
                MODEL_LOAD_FAILED: '手势模型初始化失败。请刷新页面重试；若仍失败，可能是当前浏览器不支持 WebAssembly，请改用系统浏览器打开。',
                Error: '摄像头启动失败。若在微信/QQ 等应用内打开，请复制链接改用系统浏览器；同时确认系统已给该应用开启相机权限。',
              };
              setErrorMessage(`${diagMap[name] || '摄像头启动失败'}（${name}${detail}）`);
              setGestureInfo(`摄像头失败: ${name}`);
            }
        }
    };

    cameraRetryRef.current = () => { void initCamera(); };
    initCamera();

    return () => {
        isMounted = false;
        stopCamera();
        if (handsInstance) { try { handsInstance.close(); } catch {} }
    };
  }, []);

  // 无摄像头 / 手势不灵时的兜底：直接用按钮聚合或散开
  const toggleManualForm = () => {
    const next = !manualFormed;
    setManualFormed(next);
    manualOverrideRef.current = true;
    pinchTargetRef.current = next ? 1 : 0;
    isPinchingRef.current = next;
    setInteractionState('IDLE');
  };

  const resumeGestures = () => {
    manualOverrideRef.current = false;
    setManualFormed(false);
  };

  // 鼠标/触摸拖拽旋转：摄像头不可用时的可靠替代
  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    dragRef.current = { active: true, x: e.clientX, y: e.clientY };
    (e.currentTarget as HTMLDivElement).setPointerCapture?.(e.pointerId);
  };
  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = dragRef.current;
    if (!d?.active) return;
    const dx = e.clientX - d.x;
    const dy = e.clientY - d.y;
    rotationTargetRef.current = {
      x: rotationTargetRef.current.x + dx * 0.006,
      y: rotationTargetRef.current.y + dy * 0.006,
    };
    d.x = e.clientX;
    d.y = e.clientY;
    // 拖拽只是临时视角控制，不关闭手势识别（之前在这里置 true 导致手势永久失效）
    dragStoppedAtRef.current = performance.now();
  };
  const onPointerUp = () => {
    if (dragRef.current) dragRef.current.active = false;
  };

  return (
    <div className="relative w-full h-full bg-black">
      {/* 整页背景：等比 cover、居中、不重复；压暗与渐变遮罩保证前景文字可读 */}
      <div
        className="page-bg"
        style={{ backgroundImage: `url("${import.meta.env.BASE_URL}media/bg-tree.jpg")` }}
      />
      <div
        ref={containerRef}
        className="absolute inset-0 z-[1] overflow-hidden cursor-grab active:cursor-grabbing"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
      />
      {/* 摄像头画面：不能用 display:none（浏览器会停止解码）；默认移到屏幕外保活，点「摄像头」可预览 */}
      <video
        ref={videoRef}
        className={`camera-feed${showCamera ? ' on' : ''}`}
        playsInline
        muted
        autoPlay
      />
      <audio ref={audioRef} src={`${import.meta.env.BASE_URL}media/bgm.mp3`} loop preload="auto" />

      <div className="absolute top-0 left-0 w-full h-full z-10 pointer-events-none p-6 flex flex-col justify-between">
        <div className="flex justify-between items-start w-full">
            <div className="intro-panel bg-black/60 backdrop-blur-md p-4 rounded-xl border border-white/10 shadow-xl">
                <h1 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-200 via-yellow-400 to-yellow-600">
                    Gesture Christmas Tree
                </h1>
                <div className="mt-2 text-sm text-gray-300 font-mono">
                    <div className="flex items-center gap-2">
                <span className="text-xl">✊</span>
                <span>握拳形成圣诞树并旋转</span>
                    </div>
                    <div className="flex items-center gap-2 mt-1">
                        <span className="text-xl">🖐️</span>
                <span>张开手爆炸散开</span>
              </div>
              <div className="mt-3 pt-2 border-t border-white/10">
                <div className="text-xs text-gray-400 mb-1">手指数量：</div>
                <div className="flex items-center gap-2">
                  <span className="text-xl">☝️</span>
                  <span>1根手指切换颜色</span>
                </div>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-xl">✌️</span>
                  <span>2根手指飘雪</span>
                </div>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-xl">🤟</span>
                  <span>3根手指烟花</span>
                </div>
                    </div>
                </div>
            </div>

          <div className="control-panel flex flex-col gap-2 items-end">
            <div className="flex flex-col gap-2 pointer-events-auto">
              <button
                onClick={toggleManualForm}
                className="px-4 py-2 rounded-full border border-yellow-500/40 bg-yellow-900/40 backdrop-blur-md text-yellow-200 font-bold text-xs tracking-wider hover:bg-yellow-800/60"
              >
                {manualFormed ? '💥 散开粒子' : '🎄 形成圣诞树'}
              </button>
              <button
                onClick={() => triggerFireworks(0.5, 0.45)}
                className="px-4 py-2 rounded-full border border-fuchsia-500/40 bg-fuchsia-900/40 backdrop-blur-md text-fuchsia-200 font-bold text-xs hover:bg-fuchsia-800/60"
              >
                🎆 烟花
              </button>
              {snowOn ? (
                <button
                  onClick={stopSnow}
                  className="px-4 py-2 rounded-full border border-sky-400/70 bg-sky-700/60 text-white font-bold text-xs hover:bg-sky-600/70"
                >
                  ⏹ 关闭飘雪
                </button>
              ) : (
                <button
                  onClick={startSnow}
                  className="px-4 py-2 rounded-full border border-sky-500/40 bg-sky-900/40 backdrop-blur-md text-sky-200 font-bold text-xs hover:bg-sky-800/60"
                >
                  ❄️ 开始飘雪
                </button>
              )}
              <button
                onClick={() => setShowCamera(v => !v)}
                className={`px-4 py-2 rounded-full border font-bold text-xs backdrop-blur-md ${
                  showCamera
                    ? 'border-cyan-400/70 bg-cyan-700/50 text-white hover:bg-cyan-600/60'
                    : 'border-cyan-500/40 bg-cyan-900/40 text-cyan-200 hover:bg-cyan-800/60'
                }`}
              >
                {showCamera ? '📷 关闭画面' : '📷 摄像头'}
              </button>
              {cameraStatus === 'ERROR' && (
                <button
                  onClick={() => cameraRetryRef.current?.()}
                  className="px-4 py-2 rounded-full border border-red-500/50 bg-red-900/50 text-red-200 font-bold text-xs hover:bg-red-800/60"
                >
                  📷 重试摄像头
                </button>
              )}
              {manualOverrideRef.current && (
                <button
                  onClick={resumeGestures}
                  className="px-3 py-1 rounded-full border border-white/20 bg-white/10 text-white/70 text-xs hover:bg-white/20"
                >
                  恢复手势控制
                </button>
              )}
            </div>
            <div
              className={`
                flex items-center gap-2 px-4 py-2 rounded-full border backdrop-blur-md font-bold text-xs tracking-wider shadow-lg
                ${cameraStatus === 'ACTIVE' ? 'border-green-500/30 bg-green-900/30 text-green-400' : ''}
                ${cameraStatus === 'LOADING' ? 'border-blue-500/30 bg-blue-900/30 text-blue-400' : ''}
                ${cameraStatus === 'ERROR' ? 'border-red-500/30 bg-red-900/30 text-red-400' : ''}
              `}
            >
                <span className={`flex h-3 w-3 relative`}>
                <span
                  className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${
                    cameraStatus === 'ACTIVE'
                      ? 'bg-green-400'
                      : cameraStatus === 'LOADING'
                      ? 'bg-blue-400'
                      : 'bg-red-400'
                  }`}
                ></span>
                <span
                  className={`relative inline-flex rounded-full h-3 w-3 ${
                    cameraStatus === 'ACTIVE'
                      ? 'bg-green-500'
                      : cameraStatus === 'LOADING'
                      ? 'bg-blue-500'
                      : 'bg-red-500'
                  }`}
                ></span>
                </span>
              {cameraStatus === 'LOADING'
                ? 'INITIALIZING VISION...'
                : cameraStatus === 'ACTIVE'
                ? 'VISION ACTIVE'
                : 'VISION FAILED'}
            </div>

            <div className="px-3 py-1 rounded-full border border-cyan-500/30 bg-cyan-900/30 backdrop-blur-md text-cyan-200 font-mono text-xs">
              识别: {gestureInfo}{manualOverrideRef.current ? ' · 手动模式' : ''}
            </div>
            <div className="px-4 py-2 rounded-full border border-purple-500/30 bg-purple-900/30 backdrop-blur-md font-bold text-xs tracking-wider shadow-lg text-purple-300">
              当前主题: {currentTheme}
            </div>
            <div className="flex flex-col items-end gap-1 pointer-events-auto">
              <div className="flex gap-1">
                <button
                  onClick={toggleMusic}
                  className={`px-3 py-1 rounded-full border text-[10px] font-bold backdrop-blur-md ${
                    musicOn
                      ? 'border-yellow-400/60 bg-yellow-500/25 text-yellow-100'
                      : 'border-white/20 bg-black/50 text-white/50'
                  }`}
                >
                  {musicOn ? '🎵 音乐开' : '🔇 音乐关'}
                </button>
                <button
                  onClick={() => setThemeOpen(v => !v)}
                  className="px-3 py-1 rounded-full border border-purple-400/50 bg-purple-900/40 text-purple-100 text-[10px] font-bold backdrop-blur-md"
                >
                  🎨 主题 {themeOpen ? '▲' : '▼'}
                </button>
              </div>
              {themeOpen && (
                <div className="flex flex-wrap gap-1 justify-end max-w-[280px] rounded-lg bg-black/40 p-1.5 border border-white/10">
                  {THEMES.map((t, i) => (
                    <button
                      key={t.name}
                      onClick={() => { applyTheme(i); if (window.innerWidth <= 720) setThemeOpen(false); }}
                      className={`px-2 py-1 rounded text-[10px] border backdrop-blur-md transition-colors ${
                        i === colorThemeRef.current
                          ? 'border-yellow-400 bg-yellow-500/30 text-yellow-100'
                          : 'border-white/15 bg-black/50 text-white/60 hover:text-white hover:border-white/40'
                      }`}
                    >
                      {t.name}
                    </button>
                  ))}
                </div>
              )}
            </div>
            </div>
        </div>

        <div
          className={`
            absolute top-10 left-1/2 transform -translate-x-1/2
            transition-all duration-500 ease-out pointer-events-none
            ${interactionState === 'PINCHING' ? 'scale-110 opacity-100' : 'scale-50 opacity-0'}
        `}
        >
             <div className="merry-banner text-6xl font-black text-yellow-100 drop-shadow-[0_0_30px_rgba(255,215,0,0.8)] tracking-tighter mix-blend-screen">
                 MERRY CHRISTMAS
             </div>
        </div>

        {errorMessage && (
            <div className="absolute bottom-24 left-6 bg-red-950/90 text-white p-4 rounded-xl border border-red-500 shadow-2xl pointer-events-auto max-w-sm text-left">
                <div className="text-4xl mb-2">⚠️</div>
                <h3 className="font-bold text-lg mb-2">System Error</h3>
                <p className="text-red-200 mb-2 break-words">{errorMessage}</p>
                {IN_APP_BROWSER && (
                  <p className="text-yellow-200 text-xs mb-3 leading-relaxed">
                    检测到应用内浏览器：摄像头权限受宿主 App 限制，建议点上方「复制链接」到系统浏览器（OPPO 自带浏览器/Chrome）打开。
                  </p>
                )}
                <button 
                    onClick={() => window.location.reload()}
                    className="bg-white/10 hover:bg-white/20 text-white px-4 py-2 rounded transition-colors w-full font-bold"
                >
                    刷新页面重试
                </button>
            </div>
        )}
      </div>

      {IN_APP_BROWSER && !hintDismissed && !errorMessage && (
        <div className="app-browser-hint">
          <span>应用内浏览器可能无法使用摄像头，建议到系统浏览器打开</span>
          <button
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(location.href);
              } catch {
                // 剪贴板不可用时退回手动复制提示
                window.prompt('请复制链接到系统浏览器打开：', location.href);
              }
              setHintCopied(true);
            }}
          >
            {hintCopied ? '已复制，去浏览器粘贴' : '复制链接'}
          </button>
          <button className="close" aria-label="关闭" onClick={() => setHintDismissed(true)}>×</button>
        </div>
      )}
    </div>
  );
};

export default GestureTree;
