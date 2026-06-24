import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { EffectComposer, RenderPass, EffectPass, BloomEffect } from 'postprocessing'
import gsap from 'gsap'

// Simplex noise GLSL functions
const simplexNoiseGLSL = `
vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec4 mod289(vec4 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec4 permute(vec4 x) { return mod289(((x*34.0)+1.0)*x); }
vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }
float snoise(vec3 v) {
  const vec2 C = vec2(1.0/6.0, 1.0/3.0);
  const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
  vec3 i = floor(v + dot(v, C.yyy));
  vec3 x0 = v - i + dot(i, C.xxx);
  vec3 g = step(x0.yzx, x0.xyz);
  vec3 l = 1.0 - g;
  vec3 i1 = min(g.xyz, l.zxy);
  vec3 i2 = max(g.xyz, l.zxy);
  vec3 x1 = x0 - i1 + C.xxx;
  vec3 x2 = x0 - i2 + C.yyy;
  vec3 x3 = x0 - D.yyy;
  i = mod289(i);
  vec4 p = permute(permute(permute(
    i.z + vec4(0.0, i1.z, i2.z, 1.0))
    + i.y + vec4(0.0, i1.y, i2.y, 1.0))
    + i.x + vec4(0.0, i1.x, i2.x, 1.0));
  float n_ = 0.142857142857;
  vec3 ns = n_ * D.wyz - D.xzx;
  vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
  vec4 x_ = floor(j * ns.z);
  vec4 y_ = floor(j - 7.0 * x_);
  vec4 x = x_ * ns.x + ns.yyyy;
  vec4 y = y_ * ns.x + ns.yyyy;
  vec4 h = 1.0 - abs(x) - abs(y);
  vec4 b0 = vec4(x.xy, y.xy);
  vec4 b1 = vec4(x.zw, y.zw);
  vec4 s0 = floor(b0)*2.0 + 1.0;
  vec4 s1 = floor(b1)*2.0 + 1.0;
  vec4 sh = -step(h, vec4(0.0));
  vec4 a0 = b0.xzyw + s0.xzyw*sh.xxyy;
  vec4 a1 = b1.xzyw + s1.xzyw*sh.zzww;
  vec3 p0 = vec3(a0.xy, h.x);
  vec3 p1 = vec3(a0.zw, h.y);
  vec3 p2 = vec3(a1.xy, h.z);
  vec3 p3 = vec3(a1.zw, h.w);
  vec4 norm = taylorInvSqrt(vec4(dot(p0,p0), dot(p1,p1), dot(p2,p2), dot(p3,p3)));
  p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;
  vec4 m = max(0.6 - vec4(dot(x0,x0), dot(x1,x1), dot(x2,x2), dot(x3,x3)), 0.0);
  m = m * m;
  return 42.0 * dot(m*m, vec4(dot(p0,x0), dot(p1,x1), dot(p2,x2), dot(p3,x3)));
}
`

const vertexShader = `
${simplexNoiseGLSL}
uniform float uTime;
uniform float uElevation;
varying float vHeight;
varying vec2 vUv;
varying vec3 vWorldPos;

void main() {
  vUv = uv;
  vec3 pos = position;
  float noise1 = snoise(vec3(pos.x * 0.02, pos.z * 0.02, uTime * 0.1));
  float noise2 = snoise(vec3(pos.x * 0.05 + 100.0, pos.z * 0.05, uTime * 0.05)) * 0.5;
  float noise3 = snoise(vec3(pos.x * 0.1 + 200.0, pos.z * 0.1, uTime * 0.02)) * 0.25;
  float height = (noise1 + noise2 + noise3) * uElevation;
  pos.y += height;
  vHeight = height;
  vWorldPos = (modelMatrix * vec4(pos, 1.0)).xyz;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
}
`

const fragmentShader = `
uniform vec3 uColorHigh;
uniform vec3 uColorMid;
uniform vec3 uColorLow;
varying float vHeight;
varying vec2 vUv;

void main() {
  float t = smoothstep(-10.0, 15.0, vHeight);
  vec3 color;
  if (t < 0.5) {
    color = mix(uColorLow, uColorMid, t * 2.0);
  } else {
    color = mix(uColorMid, uColorHigh, (t - 0.5) * 2.0);
  }
  float emissive = smoothstep(5.0, 15.0, vHeight) * 0.6;
  color += uColorHigh * emissive;
  gl_FragColor = vec4(color, 1.0);
}
`

const EMBER_COUNT = 1500

export default function VolcanicHero() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const heroTextRef = useRef<HTMLDivElement>(null)
  const mouseRef = useRef({ x: 0, y: 0 })
  const sceneGroupRef = useRef<THREE.Group | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    // Renderer
    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: false,
    })
    renderer.setSize(window.innerWidth, window.innerHeight)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setClearColor(0x0a0a0a, 1)

    // Scene
    const scene = new THREE.Scene()
    scene.fog = new THREE.FogExp2(0x0a0a0a, 0.003)

    // Camera
    const camera = new THREE.PerspectiveCamera(
      60,
      window.innerWidth / window.innerHeight,
      0.1,
      500
    )
    camera.position.set(-25, 25, 25)
    camera.lookAt(0, 0, 0)

    // Post-processing
    const composer = new EffectComposer(renderer)
    composer.addPass(new RenderPass(scene, camera))
    const bloomEffect = new BloomEffect({
      intensity: 1.5,
      luminanceThreshold: 0.3,
      luminanceSmoothing: 0.5,
    })
    composer.addPass(new EffectPass(camera, bloomEffect))

    // Scene group for parallax
    const sceneGroup = new THREE.Group()
    scene.add(sceneGroup)
    sceneGroupRef.current = sceneGroup

    // Terrain
    const planeGeo = new THREE.PlaneGeometry(200, 200, 128, 128)
    planeGeo.rotateX(-Math.PI / 2)

    const terrainUniforms = {
      uTime: { value: 0 },
      uElevation: { value: 15.0 },
      uColorHigh: { value: new THREE.Color(0xf4a460) },
      uColorMid: { value: new THREE.Color(0x4d3020) },
      uColorLow: { value: new THREE.Color(0x0d0d0d) },
    }

    const terrainMat = new THREE.ShaderMaterial({
      vertexShader,
      fragmentShader,
      uniforms: terrainUniforms,
      side: THREE.DoubleSide,
    })

    const terrain = new THREE.Mesh(planeGeo, terrainMat)
    terrain.position.y = -5
    sceneGroup.add(terrain)

    // Lights
    const light1 = new THREE.PointLight(0xf4a460, 200, 100)
    light1.position.set(-20, 20, -10)
    sceneGroup.add(light1)

    const light2 = new THREE.PointLight(0xe06b50, 150, 80)
    light2.position.set(20, 15, 10)
    sceneGroup.add(light2)

    const ambientLight = new THREE.AmbientLight(0x1a1010, 0.5)
    sceneGroup.add(ambientLight)

    // Ember particles
    const emberGeo = new THREE.BufferGeometry()
    const positions = new Float32Array(EMBER_COUNT * 3)
    const velocities: THREE.Vector3[] = []
    const lifetimes: number[] = []
    const maxLifetimes: number[] = []

    for (let i = 0; i < EMBER_COUNT; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 160
      positions[i * 3 + 1] = Math.random() * 30 - 5
      positions[i * 3 + 2] = (Math.random() - 0.5) * 160
      velocities.push(
        new THREE.Vector3(
          (Math.random() - 0.5) * 0.05,
          0.02 + Math.random() * 0.04,
          (Math.random() - 0.5) * 0.05
        )
      )
      lifetimes.push(Math.random() * 5)
      maxLifetimes.push(2 + Math.random() * 4)
    }

    emberGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3))

    const emberMat = new THREE.PointsMaterial({
      color: 0xf4a460,
      size: 0.5,
      transparent: true,
      opacity: 0.9,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      sizeAttenuation: true,
    })

    const embers = new THREE.Points(emberGeo, emberMat)
    sceneGroup.add(embers)

    // Mouse handler
    const onMouseMove = (e: MouseEvent) => {
      mouseRef.current.x = (e.clientX - window.innerWidth / 2)
      mouseRef.current.y = (e.clientY - window.innerHeight / 2)
    }
    window.addEventListener('mousemove', onMouseMove)

    // Animation
    const clock = new THREE.Clock()
    let animId: number

    const animate = () => {
      animId = requestAnimationFrame(animate)
      const dt = clock.getDelta()
      const elapsed = clock.getElapsedTime()

      terrainUniforms.uTime.value = elapsed

      // Update ember particles
      const posArr = emberGeo.attributes.position.array as Float32Array
      for (let i = 0; i < EMBER_COUNT; i++) {
        lifetimes[i] += dt
        if (lifetimes[i] >= maxLifetimes[i]) {
          lifetimes[i] = 0
          posArr[i * 3] = (Math.random() - 0.5) * 160
          posArr[i * 3 + 1] = -5 + Math.random() * 5
          posArr[i * 3 + 2] = (Math.random() - 0.5) * 160
        }
        const lifeRatio = lifetimes[i] / maxLifetimes[i]
        posArr[i * 3] += velocities[i].x * dt * 60 + Math.sin(elapsed + i) * 0.015 * dt * 60
        posArr[i * 3 + 1] += velocities[i].y * dt * 60 * (1 - lifeRatio * 0.5)
        posArr[i * 3 + 2] += velocities[i].z * dt * 60 + Math.cos(elapsed + i) * 0.015 * dt * 60
      }
      emberGeo.attributes.position.needsUpdate = true

      // Mouse parallax
      if (sceneGroupRef.current) {
        const targetX = mouseRef.current.x * 0.0005
        const targetY = mouseRef.current.y * -0.0004
        sceneGroupRef.current.rotation.y += (targetX - sceneGroupRef.current.rotation.y) * 0.08
        sceneGroupRef.current.rotation.x += (targetY - sceneGroupRef.current.rotation.x) * 0.08
      }

      composer.render()
    }
    animate()

    // Resize handler
    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight
      camera.updateProjectionMatrix()
      renderer.setSize(window.innerWidth, window.innerHeight)
      composer.setSize(window.innerWidth, window.innerHeight)
    }
    window.addEventListener('resize', onResize)

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('resize', onResize)
      composer.dispose()
      renderer.dispose()
      planeGeo.dispose()
      terrainMat.dispose()
      emberGeo.dispose()
      emberMat.dispose()
    }
  }, [])

  // Hero text animation
  useEffect(() => {
    const el = heroTextRef.current
    if (!el) return

    const tl = gsap.timeline({ delay: 0.5 })
    tl.to(el.querySelector('.hero-name'), {
      opacity: 1,
      y: 0,
      duration: 1.2,
      ease: 'power3.out',
    })
    tl.to(
      el.querySelector('.hero-number'),
      {
        opacity: 1,
        y: 0,
        duration: 1.2,
        ease: 'power3.out',
      },
      '-=0.5'
    )
    tl.to(
      el.querySelector('.hero-tagline'),
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: 'power3.out',
      },
      '-=0.4'
    )
    tl.to(
      el.querySelector('.hero-cta'),
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: 'power3.out',
      },
      '-=0.3'
    )

    return () => { tl.kill() }
  }, [])

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="hero" className="relative" style={{ height: '100vh' }}>
      <canvas
        ref={canvasRef}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          zIndex: 0,
        }}
      />

      {/* Readability gradient overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          zIndex: 1,
          background:
            'radial-gradient(ellipse 70% 80% at 30% 50%, rgba(10,10,10,0.3) 0%, rgba(10,10,10,0.5) 100%)',
        }}
      />

      {/* Hero text */}
      <div
        ref={heroTextRef}
        className="absolute flex flex-col justify-center"
        style={{
          left: '8%',
          top: '50%',
          transform: 'translateY(-50%)',
          zIndex: 2,
          maxWidth: '560px',
        }}
      >
        <h1
          className="hero-name font-heading text-parchment opacity-0 translate-y-6"
          style={{ fontSize: 'clamp(48px, 8vw, 72px)', fontWeight: 300, letterSpacing: '0.02em', lineHeight: 1.1 }}
        >
          KAMIYA
        </h1>
        <span
          className="hero-number font-heading text-amber opacity-0 translate-y-6 block"
          style={{ fontSize: 'clamp(44px, 7vw, 80px)', fontWeight: 300, fontStyle: 'italic', letterSpacing: '0.04em', lineHeight: 1.0, marginTop: '-8px' }}
        >
          86
        </span>
        <p
          className="hero-tagline font-mono-label text-muted-parchment uppercase opacity-0 translate-y-4 mt-6"
          style={{ fontSize: '11px', letterSpacing: '0.16em' }}
        >
          The Perfect Blend of Japanese Izakaya and Sushi Bar
        </p>
        <button
          onClick={() => scrollToSection('menu')}
          className="hero-cta opacity-0 translate-y-4 mt-10 self-start px-9 py-3.5 text-parchment transition-all duration-300 hover:bg-[rgba(212,165,116,0.1)]"
          style={{
            border: '1px solid #D4A574',
            fontSize: '13px',
            fontWeight: 500,
            letterSpacing: '0.08em',
            fontFamily: "'Inter', sans-serif",
          }}
        >
          VIEW MENU
        </button>
      </div>
    </section>
  )
}
