"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { motion } from "framer-motion";
import { useBgmAudio } from "@/context/BgmAudioContext";
import { useNameInput } from "@/context/NameProviderContext";
import { useRouter } from "next/navigation";

const Page = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const router = useRouter();
  const { togglePlay } = useBgmAudio();
  const { setUserName, userName } = useNameInput();
  const [glitchTransform, setGlitchTransform] = useState({ x: 0, y: 0 });
  const [glitchColors] = useState({
    red: 0,
    green: 120,
    blue: 240,
  });

  useEffect(() => {
    if (!canvasRef.current) return;

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    const renderer = new THREE.WebGLRenderer({
      canvas: canvasRef.current,
      alpha: true,
    });
    renderer.setSize(window.innerWidth, window.innerHeight);

    const geometry = new THREE.PlaneGeometry(2, 2);
    const material = new THREE.ShaderMaterial({
      uniforms: {
        time: { value: 0 },
        noiseSize: { value: 150.0 },
        noiseIntensity: { value: 0.25 },
        noiseColor: { value: new THREE.Color(1.0, 1.0, 1.0) },
        glitchIntensity: { value: 1.5 },
        glitchAmount: { value: 0.2 },
      },
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform float time;
        uniform float noiseSize;
        uniform float noiseIntensity;
        uniform vec3 noiseColor;
        uniform float glitchIntensity;
        uniform float glitchAmount;
        varying vec2 vUv;
        
        float random(vec2 st) {
          return fract(sin(dot(st.xy, vec2(12.9898, 78.233))) * 43758.5453123);
        }
        
        void main() {
          vec2 uv = vUv;
          
          // Continuous glitch distortion
          float glitch = random(vec2(floor(uv.y * 20.0), time)) * glitchAmount;
          uv.x += glitch * glitchIntensity;
          
          // Scanline effect
          float scanline = sin(uv.y * 100.0 + time * 10.0) * 0.5 + 0.5;
          uv.x += scanline * glitchIntensity * 0.01;
          
          vec2 st = uv * noiseSize;
          float noise = random(st + time);
          
          // RGB split
          float r = random(st + time);
          float g = random(st + time + 0.1);
          float b = random(st + time + 0.2);
          gl_FragColor = vec4(r * noiseColor.r, g * noiseColor.g, b * noiseColor.b, noiseIntensity);
        }
      `,
      transparent: true,
    });

    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    // Continuous glitch transform update
    const updateGlitch = () => {
      setGlitchTransform({
        x: Math.random() * 15 - 7.5,
        y: Math.random() * 8 - 4,
      });
      material.uniforms.glitchIntensity.value = Math.random() * 1.0 + 1.0;
      material.uniforms.glitchAmount.value = Math.random() * 0.2 + 0.15;
    };

    // Update glitch every 100ms for continuous effect
    const glitchUpdateInterval = setInterval(updateGlitch, 100);

    const animate = () => {
      material.uniforms.time.value = performance.now() * 0.001;
      renderer.render(scene, camera);
      requestAnimationFrame(animate);
    };
    animate();

    const handleResize = () => {
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      clearInterval(glitchUpdateInterval);
      renderer.dispose();
      geometry.dispose();
      material.dispose();
    };
  }, []);

  return (
    <div className="relative w-full min-h-screen overflow-hidden">
      {/* Background Image - Red Channel */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-all duration-1000"
        style={{
          backgroundImage: "url('/bg-landing.jpg')",
          transform: `translate(${glitchTransform.x}px, ${glitchTransform.y}px)`,
          filter: `hue-rotate(${glitchColors.red}deg) saturate(2)`,
          mixBlendMode: "screen",
        }}
      />

      {/* RGB Split Effect - Green Channel */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-all duration-1000"
        style={{
          backgroundImage: "url('/bg-landing.jpg')",
          transform: `translate(${-glitchTransform.x * 0.5}px, ${
            glitchTransform.y * 0.3
          }px)`,
          filter: `hue-rotate(${glitchColors.green}deg) saturate(2)`,
          mixBlendMode: "screen",
          opacity: 0.6,
        }}
      />

      {/* RGB Split Effect - Blue Channel */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-all duration-1000"
        style={{
          backgroundImage: "url('/bg-landing.jpg')",
          transform: `translate(${glitchTransform.x * 0.7}px, ${
            -glitchTransform.y * 0.5
          }px)`,
          filter: `hue-rotate(${glitchColors.blue}deg) saturate(2)`,
          mixBlendMode: "screen",
          opacity: 0.6,
        }}
      />

      {/* Color Overlay */}
      <div className="absolute inset-0 bg-black/60 pointer-events-none" />
      <div className="absolute inset-0 bg-cyan-950/70 pointer-events-none" />

      {/* Continuous Scanlines */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0, 255, 0, 0.08) 2px, rgba(0, 255, 0, 0.08) 4px)",
          animation: "scanline 0.1s linear infinite",
        }}
      />

      {/* Vignette Effect */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, transparent 30%, rgba(0, 0, 0, 0.7) 100%)",
        }}
      />

      {/* Animated Film Grain Noise (Three.js) */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 pointer-events-none mix-blend-overlay"
        style={{ width: "100%", height: "100%" }}
      />

      <div className="relative z-10 flex flex-col items-center min-h-screen text-center select-none py-8">
        <div className="h-20"></div>
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2 }}
          className="text-6xl md:text-8xl tracking-wider font-bold text-transparent bg-clip-text bg-linear-to-b from-cyan-300 to-cyan-500 font-(family-name:--font-tilt-prism)"
        >
          ABYSSVEIL
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1.5 }}
          className="mt-4 text-lg md:text-2xl text-white max-w-2xl"
        >
          Dare to whisper your name to the Abyss?
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2, duration: 1 }}
          className="mt-10"
        >
          <input
            className="sm:min-w-96 px-4 py-3 text-lg border-2 text-cyan-300 border-cyan-300 bg-cyan-300/20 capitalize transition-all duration-300 backdrop-blur-md shadow-[0_0_20px_rgba(255,255,255,0.2)] font-semibold placeholder:text-white outline-none"
            placeholder="Enter your name..."
            onFocus={() => togglePlay("play")}
            value={userName}
            onChange={(e) => setUserName(e.target.value)}
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2, duration: 1 }}
          className="mt-10"
        >
          <button
            onClick={() => router.push("/unveil")}
            className="relative px-8 py-4 bg-cyan-950/30 border-2 border-cyan-300/50 backdrop-blur-sm text-cyan-400 text-sm font-bold tracking-wider cursor-pointer shadow-cyan-600 transition-all duration-300 overflow-hidden group"
            style={{
              textShadow:
                "0 0 10px rgba(0,255,255,0.5), 0 0 20px rgba(0,139,139,0.3)",
            }}
          >
            <span className="relative z-10 inline-block group-hover:animate-glitch">
              Unveil My Shadow →
            </span>
            <div className="absolute inset-0 bg-linear-to-r from-cyan-300/10 via-cyan-100/20 to-cyan-900/0 -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
            <div
              className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-200"
              style={{
                background:
                  "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,255,255,0.1) 2px, rgba(0,255,255,0.1) 4px)",
              }}
            />
          </button>
        </motion.div>
      </div>

      <style jsx>{`
        @keyframes scanline {
          0% {
            transform: translateY(0);
          }
          100% {
            transform: translateY(4px);
          }
        }
      `}</style>
    </div>
  );
};

export default Page;
