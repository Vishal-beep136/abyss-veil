"use client";

import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js";
import { RenderPass } from "three/addons/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/addons/postprocessing/UnrealBloomPass.js";
import { ShaderPass } from "three/addons/postprocessing/ShaderPass.js";
import { gsap } from "gsap";
import styles from "./demo-2.module.css";

export default function EpicSpiritScene() {
  const router = useRouter();
  const containerRef = useRef<HTMLDivElement>(null);
  const loadingRef = useRef<HTMLDivElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);
  const spiritTriggeredRef = useRef<boolean>(false);

  useEffect(() => {
    if (!containerRef.current) return;

    let scene: THREE.Scene,
      camera: THREE.PerspectiveCamera,
      renderer: THREE.WebGLRenderer,
      controls: OrbitControls,
      composer: EffectComposer,
      clock: THREE.Clock;
    let catPumpkin: THREE.Group, mixer: THREE.AnimationMixer;
    const animations: { [key: string]: THREE.AnimationAction } = {};
    const spiritParticles: THREE.Points[] = [],
      magicCircles: THREE.Mesh[] = [],
      energyTrails: THREE.Mesh[] = [];
    let ambientParticles: THREE.Points;
    let isLoaded = false;
    let animationFrameId: number;

    const VolumetricLightShader = {
      uniforms: {
        tDiffuse: { value: null },
        lightPosition: { value: new THREE.Vector2(0.5, 0.5) },
        exposure: { value: 0.4 },
        decay: { value: 0.95 },
        density: { value: 0.8 },
        weight: { value: 0.6 },
        samples: { value: 100 },
      },
      vertexShader: `
            varying vec2 vUv;
            void main() {
                vUv = uv;
                gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
            }
        `,
      fragmentShader: `
            varying vec2 vUv;
            uniform sampler2D tDiffuse;
            uniform vec2 lightPosition;
            uniform float exposure;
            uniform float decay;
            uniform float density;
            uniform float weight;
            uniform int samples;
            
            void main() {
                vec2 coord = vUv;
                vec2 deltaCoord = coord - lightPosition;
                deltaCoord *= 1.0 / float(samples) * density;
                
                float illuminationDecay = 1.0;
                vec4 color = vec4(0.0);
                
                for(int i = 0; i < 100; i++) {
                    if(i >= samples) break;
                    coord -= deltaCoord;
                    vec4 texel = texture2D(tDiffuse, coord);
                    texel *= illuminationDecay * weight;
                    color += texel;
                    illuminationDecay *= decay;
                }
                
                color *= exposure;
                gl_FragColor = color + texture2D(tDiffuse, vUv);
            }
        `,
    };

    const SpiritParticleShader = {
      uniforms: {
        time: { value: 0.0 },
        size: { value: 50.0 },
        opacity: { value: 1.0 },
      },
      vertexShader: `
            uniform float time;
            uniform float size;
            attribute float scale;
            attribute vec3 velocity;
            attribute float life;
            varying float vLife;
            varying vec3 vColor;
            
            void main() {
                vLife = life;
                vec3 pos = position + velocity * time;
                
                float angle = time * 2.0 + position.x;
                pos.x += sin(angle) * 0.5;
                pos.z += cos(angle) * 0.5;
                
                vColor = mix(vec3(0.0, 0.8, 1.0), vec3(0.8, 0.2, 1.0), sin(time + position.x) * 0.5 + 0.5);
                
                vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
                gl_PointSize = size * scale * (1.0 / -mvPosition.z);
                gl_Position = projectionMatrix * mvPosition;
            }
        `,
      fragmentShader: `
            uniform float opacity;
            varying float vLife;
            varying vec3 vColor;
            
            void main() {
                vec2 center = gl_PointCoord - 0.5;
                float dist = length(center);
                if(dist > 0.5) discard;
                
                float alpha = (1.0 - dist * 2.0) * vLife * opacity;
                gl_FragColor = vec4(vColor, alpha);
            }
        `,
    };

    function createEpicEnvironment() {
      const skyGeometry = new THREE.SphereGeometry(500, 60, 40);
      const skyMaterial = new THREE.ShaderMaterial({
        uniforms: {
          topColor: { value: new THREE.Color(0x001122) },
          bottomColor: { value: new THREE.Color(0x000000) },
          offset: { value: 400 },
          exponent: { value: 0.6 },
        },
        vertexShader: `
                varying vec3 vWorldPosition;
                void main() {
                    vec4 worldPosition = modelMatrix * vec4(position, 1.0);
                    vWorldPosition = worldPosition.xyz;
                    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
                }
            `,
        fragmentShader: `
                uniform vec3 topColor;
                uniform vec3 bottomColor;
                uniform float offset;
                uniform float exponent;
                varying vec3 vWorldPosition;
                void main() {
                    float h = normalize(vWorldPosition + offset).y;
                    gl_FragColor = vec4(mix(bottomColor, topColor, max(pow(max(h, 0.0), exponent), 0.0)), 1.0);
                }
            `,
        side: THREE.BackSide,
      });
      scene.add(new THREE.Mesh(skyGeometry, skyMaterial));

      const groundGeometry = new THREE.PlaneGeometry(200, 200, 100, 100);
      const positions = groundGeometry.attributes.position.array;

      for (let i = 0; i < positions.length; i += 3) {
        const x = positions[i];
        const y = positions[i + 1];
        positions[i + 2] = Math.sin(x * 0.02) * Math.cos(y * 0.02) * 2;
      }
      groundGeometry.attributes.position.needsUpdate = true;
      groundGeometry.computeVertexNormals();

      const groundMaterial = new THREE.MeshStandardMaterial({
        color: 0x1a1a2e,
        roughness: 0.8,
        metalness: 0.3,
        transparent: true,
        opacity: 0.9,
      });

      const ground = new THREE.Mesh(groundGeometry, groundMaterial);
      ground.rotation.x = -Math.PI / 2;
      ground.receiveShadow = true;
      scene.add(ground);

      scene.fog = new THREE.FogExp2(0x000011, 0.01);
    }

    function createCinematicLighting() {
      const ambientLight = new THREE.AmbientLight(0x404080, 0.8);
      scene.add(ambientLight);

      const keyLight = new THREE.DirectionalLight(0xffffff, 3.5);
      keyLight.position.set(20, 30, 10);
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.width = 4096;
      keyLight.shadow.mapSize.height = 4096;
      keyLight.shadow.camera.near = 0.5;
      keyLight.shadow.camera.far = 100;
      keyLight.shadow.camera.left = -50;
      keyLight.shadow.camera.right = 50;
      keyLight.shadow.camera.top = 50;
      keyLight.shadow.camera.bottom = -50;
      keyLight.shadow.bias = -0.0001;
      scene.add(keyLight);

      const rimLight = new THREE.DirectionalLight(0x0088ff, 2.5);
      rimLight.position.set(-15, 10, -10);
      scene.add(rimLight);

      const fillLight = new THREE.DirectionalLight(0xffaa44, 1.5);
      fillLight.position.set(8, 5, 15);
      scene.add(fillLight);

      const accentLight1 = new THREE.PointLight(0x00ffff, 2, 30);
      accentLight1.position.set(10, 5, 10);
      scene.add(accentLight1);

      const accentLight2 = new THREE.PointLight(0xff00ff, 2, 30);
      accentLight2.position.set(-10, 5, -10);
      scene.add(accentLight2);
    }

    function createAtmosphere() {
      const particleCount = 3000;
      const geometry = new THREE.BufferGeometry();
      const positions = new Float32Array(particleCount * 3);
      const velocities = new Float32Array(particleCount * 3);
      const scales = new Float32Array(particleCount);

      for (let i = 0; i < particleCount; i++) {
        positions[i * 3] = (Math.random() - 0.5) * 200;
        positions[i * 3 + 1] = Math.random() * 50;
        positions[i * 3 + 2] = (Math.random() - 0.5) * 200;

        velocities[i * 3] = (Math.random() - 0.5) * 0.1;
        velocities[i * 3 + 1] = Math.random() * 0.2 + 0.1;
        velocities[i * 3 + 2] = (Math.random() - 0.5) * 0.1;

        scales[i] = Math.random();
      }

      geometry.setAttribute(
        "position",
        new THREE.BufferAttribute(positions, 3)
      );
      geometry.setAttribute(
        "velocity",
        new THREE.BufferAttribute(velocities, 3)
      );
      geometry.setAttribute("scale", new THREE.BufferAttribute(scales, 1));

      const material = new THREE.ShaderMaterial({
        uniforms: {
          time: { value: 0 },
          size: { value: 2.0 },
        },
        vertexShader: `
                uniform float time;
                uniform float size;
                attribute float scale;
                attribute vec3 velocity;
                varying float vAlpha;
                
                void main() {
                    vAlpha = scale;
                    vec3 pos = position + velocity * time;
                    pos.y = mod(pos.y, 50.0);
                    
                    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
                    gl_PointSize = size * scale * (300.0 / -mvPosition.z);
                    gl_Position = projectionMatrix * mvPosition;
                }
            `,
        fragmentShader: `
                varying float vAlpha;
                void main() {
                    vec2 center = gl_PointCoord - 0.5;
                    float dist = length(center);
                    if(dist > 0.5) discard;
                    
                    float alpha = (1.0 - dist * 2.0) * vAlpha * 0.3;
                    gl_FragColor = vec4(0.5, 0.8, 1.0, alpha);
                }
            `,
        transparent: true,
        depthWrite: false,
      });

      ambientParticles = new THREE.Points(geometry, material);
      scene.add(ambientParticles);
    }

    async function loadCatPumpkin() {
      const loader = new GLTFLoader();

      try {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const gltf = await new Promise<any>((resolve, reject) => {
          loader.load("/the_halloween_cat.glb", resolve, undefined, reject);
        });

        catPumpkin = gltf.scene;
        catPumpkin.scale.set(0.01, 0.01, 0.01);
        catPumpkin.position.set(0, 0, 0);
        catPumpkin.rotation.y = Math.PI;

        catPumpkin.traverse((child) => {
          if ((child as THREE.Mesh).isMesh) {
            const mesh = child as THREE.Mesh;
            mesh.castShadow = true;
            mesh.receiveShadow = true;

            if (mesh.material) {
              const material = mesh.material as THREE.MeshStandardMaterial;
              material.roughness = 0.7;
              material.metalness = 0.2;
            }
          }
        });

        scene.add(catPumpkin);

        mixer = new THREE.AnimationMixer(catPumpkin);
        gltf.animations.forEach((clip: THREE.AnimationClip) => {
          animations[clip.name] = mixer.clipAction(clip);
        });

        if (animations["Idle"]) {
          animations["Idle"].play();
        }

        if (loadingRef.current) loadingRef.current.style.display = "none";
        isLoaded = true;

        console.log("Soldier loaded successfully!");
      } catch (error) {
        console.error("Error loading soldier:", error);
        if (loadingRef.current) {
          loadingRef.current.textContent =
            "Error loading model. Creating fallback...";
        }
        createFallbackSoldier();
      }
    }

    function createFallbackSoldier() {
      const geometry = new THREE.CapsuleGeometry(0.8, 3, 4, 8);
      const material = new THREE.MeshStandardMaterial({
        color: 0x4a4a4a,
        roughness: 0.7,
        metalness: 0.2,
      });

      catPumpkin = new THREE.Group();
      const mesh = new THREE.Mesh(geometry, material);
      mesh.position.set(0, 1.5, 0);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      catPumpkin.add(mesh);
      scene.add(catPumpkin);

      if (loadingRef.current) loadingRef.current.style.display = "none";
      isLoaded = true;
    }

    function releaseSpiritEffect() {
      // if (!catPumpkin) return;
      createSpiritParticles();
      createMagicCircle();
      createEnergyTrails();

      console.log("Epic spirit effect released!");
    }

    function createSpiritParticles() {
      const particleCount = 2000;
      const geometry = new THREE.BufferGeometry();
      const positions = new Float32Array(particleCount * 3);
      const velocities = new Float32Array(particleCount * 3);
      const scales = new Float32Array(particleCount);
      const lives = new Float32Array(particleCount);

      const soldierPos = catPumpkin.position;

      for (let i = 0; i < particleCount; i++) {
        positions[i * 3] = soldierPos.x + (Math.random() - 0.5) * 4;
        positions[i * 3 + 1] = soldierPos.y + Math.random() * 4;
        positions[i * 3 + 2] = soldierPos.z + (Math.random() - 0.5) * 4;

        velocities[i * 3] = (Math.random() - 0.5) * 2;
        velocities[i * 3 + 1] = Math.random() * 8 + 5;
        velocities[i * 3 + 2] = (Math.random() - 0.5) * 2;

        scales[i] = Math.random() * 0.5 + 0.5;
        lives[i] = Math.random() * 2 + 3;
      }

      geometry.setAttribute(
        "position",
        new THREE.BufferAttribute(positions, 3)
      );
      geometry.setAttribute(
        "velocity",
        new THREE.BufferAttribute(velocities, 3)
      );
      geometry.setAttribute("scale", new THREE.BufferAttribute(scales, 1));
      geometry.setAttribute("life", new THREE.BufferAttribute(lives, 1));

      const material = new THREE.ShaderMaterial({
        uniforms: {
          time: { value: 0.0 },
          size: { value: 50.0 },
          opacity: { value: 1.0 },
        },
        vertexShader: SpiritParticleShader.vertexShader,
        fragmentShader: SpiritParticleShader.fragmentShader,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      });

      const spiritSystem = new THREE.Points(geometry, material);
      spiritSystem.userData = {
        life: 8,
        maxLife: 8,
        startTime: clock.getElapsedTime(),
      };

      spiritParticles.push(spiritSystem);
      scene.add(spiritSystem);
    }

    function createMagicCircle() {
      const circleGeometry = new THREE.RingGeometry(2, 2.1, 64);
      const circleMaterial = new THREE.ShaderMaterial({
        uniforms: {
          time: { value: 0 },
          opacity: { value: 1 },
        },
        vertexShader: `
                uniform float time;
                varying vec2 vUv;
                void main() {
                    vUv = uv;
                    vec3 pos = position;
                    pos.y += sin(time * 4.0 + position.x * 10.0) * 0.1;
                    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
                }
            `,
        fragmentShader: `
                uniform float time;
                uniform float opacity;
                varying vec2 vUv;
                void main() {
                    float pulse = sin(time * 3.0) * 0.5 + 0.5;
                    vec3 color = mix(vec3(0.0, 0.8, 1.0), vec3(0.8, 0.2, 1.0), pulse);
                    gl_FragColor = vec4(color, opacity);
                }
            `,
        transparent: true,
        blending: THREE.AdditiveBlending,
      });

      const magicCircle = new THREE.Mesh(circleGeometry, circleMaterial);
      magicCircle.position.copy(catPumpkin.position);
      magicCircle.position.y += 0.1;
      magicCircle.rotation.x = -Math.PI / 2;
      magicCircle.userData = {
        life: 5,
        maxLife: 5,
        startTime: clock.getElapsedTime(),
      };

      magicCircles.push(magicCircle);
      scene.add(magicCircle);
    }

    function createEnergyTrails() {
      for (let i = 0; i < 8; i++) {
        const trailGeometry = new THREE.CylinderGeometry(0.05, 0.2, 10, 8);
        const trailMaterial = new THREE.MeshBasicMaterial({
          color: new THREE.Color().setHSL(0.6 + Math.random() * 0.2, 1, 0.5),
          transparent: true,
          opacity: 0.8,
        });

        const trail = new THREE.Mesh(trailGeometry, trailMaterial);
        const angle = (i / 8) * Math.PI * 2;
        trail.position.copy(catPumpkin.position);
        trail.position.x += Math.cos(angle) * 3;
        trail.position.z += Math.sin(angle) * 3;
        trail.position.y += 2;

        trail.userData = {
          life: 4,
          maxLife: 4,
          angle: angle,
          startTime: clock.getElapsedTime(),
        };

        energyTrails.push(trail);
        scene.add(trail);
      }
    }

    function setupPostProcessing() {
      composer = new EffectComposer(renderer);

      const renderPass = new RenderPass(scene, camera);
      composer.addPass(renderPass);

      const bloomPass = new UnrealBloomPass(
        new THREE.Vector2(window.innerWidth, window.innerHeight),
        0.3,
        0.8,
        0.1
      );
      composer.addPass(bloomPass);

      const volumetricPass = new ShaderPass(VolumetricLightShader);
      volumetricPass.needsSwap = true;
      composer.addPass(volumetricPass);
    }

    function animate() {
      animationFrameId = requestAnimationFrame(animate);
      const delta = clock.getDelta();
      const elapsed = clock.getElapsedTime();

      // Reduce animation frequency when page is not visible
      if (document.hidden) {
        return;
      }

      controls.update();

      if (mixer && isLoaded) {
        mixer.update(delta);
      }

      if (ambientParticles) {
        (
          ambientParticles.material as THREE.ShaderMaterial
        ).uniforms.time.value = elapsed * 0.5;
      }

      spiritParticles.forEach((system, index) => {
        const life = system.userData.life - delta;
        system.userData.life = life;

        if (life > 0) {
          const progress = life / system.userData.maxLife;
          (system.material as THREE.ShaderMaterial).uniforms.time.value =
            elapsed - system.userData.startTime;
          (system.material as THREE.ShaderMaterial).uniforms.opacity.value =
            progress;
        } else {
          scene.remove(system);
          system.geometry.dispose();
          (system.material as THREE.Material).dispose();
          spiritParticles.splice(index, 1);
        }
      });

      magicCircles.forEach((circle, index) => {
        const life = circle.userData.life - delta;
        circle.userData.life = life;

        if (life > 0) {
          const progress = life / circle.userData.maxLife;
          (circle.material as THREE.ShaderMaterial).uniforms.time.value =
            elapsed - circle.userData.startTime;
          (circle.material as THREE.ShaderMaterial).uniforms.opacity.value =
            progress;
          circle.scale.setScalar(2 - progress);
        } else {
          scene.remove(circle);
          circle.geometry.dispose();
          (circle.material as THREE.Material).dispose();
          magicCircles.splice(index, 1);
        }
      });

      energyTrails.forEach((trail, index) => {
        const life = trail.userData.life - delta;
        trail.userData.life = life;

        if (life > 0) {
          const progress = life / trail.userData.maxLife;
          trail.position.y += 8 * delta;
          (trail.material as THREE.MeshBasicMaterial).opacity = progress;
          trail.rotation.y += delta * 2;
        } else {
          scene.remove(trail);
          trail.geometry.dispose();
          (trail.material as THREE.Material).dispose();
          energyTrails.splice(index, 1);
        }
      });

      if (composer) {
        composer.render();
      } else {
        renderer.render(scene, camera);
      }
    }

    function onWindowResize() {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
      if (composer) {
        composer.setSize(window.innerWidth, window.innerHeight);
      }
    }

    function createCameraMovingAnimation() {
      // Disable controls during animation
      controls.enabled = false;

      const timeline = gsap.timeline({
        onComplete: () => {
          // Wait 2 seconds after animation completes
          setTimeout(() => {
            router.push("/abyss");
          }, 2500);
        },
      });

      // Phase 1: Start from below looking up (at soldier's feet)
      camera.position.set(0, 0.5, 8);
      camera.lookAt(0, 1, 0);

      // Phase 2: Rise up while rotating around the soldier (3 seconds - much faster)
      const rotationDuration = 3;
      const topViewDuration = 1.5;

      timeline.to(
        camera.position,
        {
          duration: rotationDuration,
          ease: "power1.inOut",
          onUpdate: function () {
            const progress = this.progress();
            const angle = progress * Math.PI * 2; // Full 360-degree rotation
            const radius = 10;
            const height = 0.5 + progress * 8; // Rise from 0.5 to 8.5

            camera.position.x = Math.sin(angle) * radius;
            camera.position.z = Math.cos(angle) * radius;
            camera.position.y = height;

            // Always look at soldier's center
            camera.lookAt(0, 2, 0);
          },
        },
        0
      );

      // Phase 3: Move to top view (1.5 seconds)
      timeline.to(
        camera.position,
        {
          x: 0,
          y: 15,
          z: 0,
          duration: topViewDuration,
          ease: "power2.in",
          onUpdate: function () {
            camera.lookAt(0, 0, 0);

            // Trigger spirit effect when reaching head/top view (at the start of this phase)
            const progress = this.progress();
            if (progress >= 0.23 && !spiritTriggeredRef.current && isLoaded) {
              // setVolume(0.2);
              spiritTriggeredRef.current = true;
              releaseSpiritEffect();
              console.log("Spirit effect triggered at head/top view!");
            }
          },
        },
        rotationDuration
      );
    } // Initialize scene
    async function init() {
      scene = new THREE.Scene();
      clock = new THREE.Clock();

      camera = new THREE.PerspectiveCamera(
        60,
        window.innerWidth / window.innerHeight,
        0.1,
        1000
      );
      camera.position.set(0, 4, 12);

      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      renderer.setSize(window.innerWidth, window.innerHeight);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.2;
      renderer.shadowMap.enabled = true;
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;
      renderer.outputColorSpace = THREE.SRGBColorSpace;

      if (containerRef.current) {
        containerRef.current.appendChild(renderer.domElement);
      }

      controls = new OrbitControls(camera, renderer.domElement);
      controls.enableDamping = true;
      controls.dampingFactor = 0.05;
      controls.target.set(0, 2, 0);
      controls.maxPolarAngle = Math.PI * 0.8;
      controls.minDistance = 5;
      controls.maxDistance = 30;

      createEpicEnvironment();
      createCinematicLighting();
      createAtmosphere();
      await loadCatPumpkin();
      setupPostProcessing();

      window.addEventListener("resize", onWindowResize);

      animate();

      setTimeout(() => {
        createCameraMovingAnimation();
      }, 1000);
    }

    init();

    // Mouse move handler
    const handleMouseMove = (e: MouseEvent) => {
      if (cursorRef.current) {
        cursorRef.current.style.left = e.clientX - 10 + "px";
        cursorRef.current.style.top = e.clientY - 10 + "px";
      }
    };

    const container = containerRef.current;
    document.addEventListener("mousemove", handleMouseMove);
    
    // Add visibility change listener for performance
    const handleVisibilityChange = () => {
      if (document.hidden && mixer) {
        mixer.timeScale = 0; // Pause animations when not visible
      } else if (!document.hidden && mixer) {
        mixer.timeScale = 1; // Resume animations when visible
      }
    };
    
    document.addEventListener("visibilitychange", handleVisibilityChange);

    // Cleanup
    return () => {
      // Cancel any ongoing animations
      cancelAnimationFrame(animationFrameId);
      
      // Remove event listeners
      window.removeEventListener("resize", onWindowResize);
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("visibilitychange", handleVisibilityChange);

      // Stop and cleanup mixer
      if (mixer) {
        mixer.stopAllAction();
        mixer.uncacheRoot(mixer.getRoot());
      }

      // Cleanup particle systems
      spiritParticles.forEach((system) => {
        scene?.remove(system);
        system.geometry?.dispose();
        (system.material as THREE.Material)?.dispose();
      });
      spiritParticles.length = 0;

      // Cleanup magic circles
      magicCircles.forEach((circle) => {
        scene?.remove(circle);
        circle.geometry?.dispose();
        (circle.material as THREE.Material)?.dispose();
      });
      magicCircles.length = 0;

      // Cleanup energy trails
      energyTrails.forEach((trail) => {
        scene?.remove(trail);
        trail.geometry?.dispose();
        (trail.material as THREE.Material)?.dispose();
      });
      energyTrails.length = 0;

      // Cleanup ambient particles
      if (ambientParticles) {
        scene?.remove(ambientParticles);
        ambientParticles.geometry?.dispose();
        (ambientParticles.material as THREE.Material)?.dispose();
      }

      // Cleanup composer and passes
      if (composer) {
        composer.passes.forEach(pass => {
          if ('dispose' in pass && typeof pass.dispose === 'function') {
            pass.dispose();
          }
        });
        composer.dispose();
      }

      // Cleanup controls
      if (controls) {
        controls.dispose();
      }

      // Cleanup renderer
      if (renderer && container) {
        container.removeChild(renderer.domElement);
        renderer.dispose();
        renderer.forceContextLoss();
      }

      // Deep cleanup of scene
      if (scene && scene.traverse) {
        try {
          scene.traverse((object) => {
            if ((object as THREE.Mesh).isMesh) {
              const mesh = object as THREE.Mesh;
              
              // Dispose geometry
              if (mesh.geometry) {
                mesh.geometry.dispose();
              }
              
              // Dispose materials
              if (mesh.material) {
                if (Array.isArray(mesh.material)) {
                  mesh.material.forEach((material) => {
                    if (material.dispose) material.dispose();
                    // Dispose textures
                    Object.values(material).forEach((value) => {
                      if (value && typeof value === 'object' && 'dispose' in value && typeof (value as { dispose: () => void }).dispose === 'function') {
                        (value as { dispose: () => void }).dispose();
                      }
                    });
                  });
                } else {
                  if (mesh.material.dispose) mesh.material.dispose();
                  // Dispose textures in material
                  Object.values(mesh.material).forEach((value) => {
                    if (value && typeof value === 'object' && 'dispose' in value && typeof (value as { dispose: () => void }).dispose === 'function') {
                      (value as { dispose: () => void }).dispose();
                    }
                  });
                }
              }
            }
            
            // Remove from parent
            if (object.parent) {
              object.parent.remove(object);
            }
          });
          
          // Clear the scene
          scene.clear();
        } catch (error) {
          console.warn('Error during scene cleanup:', error);
        }
      }

      // Force garbage collection if available
      if ('gc' in window && typeof (window as { gc?: () => void }).gc === 'function') {
        setTimeout(() => (window as { gc: () => void }).gc(), 100);
      }
    };
  }, [router]);

  return (
    <div className={styles.container} ref={containerRef}>
      <div className={styles.uiOverlay}>
        <div className={styles.loading} ref={loadingRef}>
          Summoning veil spirit...
        </div>
        <div className={styles.customCursor} ref={cursorRef}></div>
      </div>
    </div>
  );
}
