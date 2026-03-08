import React, { useRef, Suspense, useMemo } from 'react';
import { motion, useScroll, useTransform, useTime } from 'framer-motion';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Float, Text, MeshDistortMaterial, Sphere } from '@react-three/drei';
import { ArrowRight, Brain, Code, MessageSquare, Zap, Shield, Users, Cpu, Database, Network, Layers, BookOpen, Target } from 'lucide-react';
import * as THREE from 'three';
import { Link } from 'react-router-dom';

// Advanced 3D Neural Network Component
function NeuralNetwork() {
  const groupRef = useRef();
  const time = useTime();
  
  const nodes = useMemo(() => {
    const nodePositions = [];
    for (let i = 0; i < 20; i++) {
      nodePositions.push([
        (Math.random() - 0.5) * 8,
        (Math.random() - 0.5) * 8,
        (Math.random() - 0.5) * 4
      ]);
    }
    return nodePositions;
  }, []);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.1;
      groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.1) * 0.1;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Central AI Core */}
      <Float speed={2} rotationIntensity={0.5} floatIntensity={0.8}>
        <Sphere args={[1.2, 64, 64]} position={[0, 0, 0]}>
          <MeshDistortMaterial
            color="#00FFFF"
            emissive="#0080FF"
            emissiveIntensity={0.4}
            distort={0.3}
            speed={2}
            roughness={0.1}
            metalness={0.8}
          />
        </Sphere>
      </Float>

      {/* Neural Network Nodes */}
      {nodes.map((position, index) => (
        <Float key={index} speed={1 + index * 0.1} rotationIntensity={0.2}>
          <mesh position={position}>
            <sphereGeometry args={[0.15, 16, 16]} />
            <meshStandardMaterial
              color="#FF00FF"
              emissive="#8000FF"
              emissiveIntensity={0.3}
              metalness={0.9}
              roughness={0.1}
            />
          </mesh>
        </Float>
      ))}

      {/* Holographic Rings */}
      <Float speed={0.5} rotationIntensity={1}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[3, 0.1, 16, 100]} />
          <meshStandardMaterial
            color="#00FFFF"
            emissive="#0080FF"
            emissiveIntensity={0.5}
            transparent
            opacity={0.6}
          />
        </mesh>
      </Float>

      <Float speed={0.8} rotationIntensity={1}>
        <mesh rotation={[0, Math.PI / 4, Math.PI / 3]}>
          <torusGeometry args={[2.5, 0.08, 16, 100]} />
          <meshStandardMaterial
            color="#FF00FF"
            emissive="#8000FF"
            emissiveIntensity={0.4}
            transparent
            opacity={0.7}
          />
        </mesh>
      </Float>

      {/* Data Streams */}
      <Float speed={1.5} rotationIntensity={0.3}>
        <mesh rotation={[Math.PI / 3, Math.PI / 6, 0]}>
          <torusGeometry args={[4, 0.05, 8, 100]} />
          <meshStandardMaterial
            color="#FFFF00"
            emissive="#FFAA00"
            emissiveIntensity={0.6}
            transparent
            opacity={0.4}
          />
        </mesh>
      </Float>
    </group>
  );
}

// Quantum Particles Background
function QuantumParticles() {
  const particlesRef = useRef();
  const particleCount = 100;
  
  const particles = useMemo(() => {
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount * 3; i++) {
      positions[i] = (Math.random() - 0.5) * 50;
    }
    return positions;
  }, []);

  useFrame((state) => {
    if (particlesRef.current) {
      particlesRef.current.rotation.y = state.clock.elapsedTime * 0.02;
    }
  });

  return (
    <points ref={particlesRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={particleCount}
          array={particles}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.1}
        color="#00FFFF"
        transparent
        opacity={0.6}
        sizeAttenuation={true}
      />
    </points>
  );
}

// Enhanced 3D Scene
function FuturisticScene() {
  return (
    <Canvas camera={{ position: [0, 0, 10], fov: 50 }}>
      <Suspense fallback={null}>
        {/* Advanced Lighting Setup */}
        <ambientLight intensity={0.1} />
        <pointLight position={[10, 10, 10]} intensity={0.8} color="#00FFFF" />
        <pointLight position={[-10, -10, -10]} intensity={0.6} color="#FF00FF" />
        <pointLight position={[0, 15, 0]} intensity={0.4} color="#FFFF00" />
        <spotLight
          position={[0, 10, 5]}
          angle={0.3}
          penumbra={1}
          intensity={0.5}
          color="#0080FF"
        />
        
        <QuantumParticles />
        <NeuralNetwork />
        <OrbitControls
          enableZoom={false}
          autoRotate
          autoRotateSpeed={0.5}
          enablePan={false}
        />
      </Suspense>
    </Canvas>
  );
}

const LandingPage = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0.3]);

  return (
    <div ref={containerRef} className="relative bg-black">
      {/* Hero Section with Advanced 3D */}
      <div className="relative min-h-screen bg-gradient-to-br from-black via-purple-900/20 to-cyan-900/20 overflow-hidden">
        {/* Quantum Grid Background */}
        <div className="absolute inset-0 bg-quantum-grid opacity-30" />
        
        {/* Neural Network Overlay */}
        <div className="absolute inset-0 bg-neural-pattern opacity-20" />
        
        <motion.div
          style={{ opacity }}
          className="absolute inset-0"
        >
          <FuturisticScene />
        </motion.div>

        {/* Holographic UI Elements */}
        {/* <div className="absolute top-20 left-10 w-32 h-32 border border-cyan-400/50 rounded-full animate-pulse">
          <div className="absolute inset-4 border border-magenta-400/50 rounded-full animate-spin-slow" />
        </div>
        <div className="absolute top-40 right-20 w-24 h-24 border border-yellow-400/50 rotate-45 animate-pulse" />
        <div className="absolute bottom-40 left-20 w-20 h-20 border border-cyan-400/50 rounded-full animate-bounce" /> */}

        {/* Main Content */}
        <div className="relative z-10 pt-32 pb-20 px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2 }}
            className="max-w-7xl mx-auto text-center"
          >
            <motion.h1
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              transition={{ duration: 1, delay: 0.2 }}
              className="text-6xl md:text-8xl font-black mb-6"
            >
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#3de533] via-[#2dcc29] to-[#1db914] animate-gradient-x">
                MENA
              </span>
              <br />
              <span className="bg-clip-text text-transparent bg-gradient-to-r text-white">
                DEVS AI
              </span>
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="text-xl md:text-2xl text-gray-300 max-w-4xl mx-auto mb-8 leading-relaxed"
            >
              The Middle East's leading
              <span className="text-[#3de533] font-semibold"> prompt engineering</span> specialists,
              crafting <span className="text-[#3de533] font-semibold">intelligent conversations</span> and
              <span className="text-[#3de533] font-semibold"> AI optimization</span> solutions
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2 }}
              className="flex flex-col sm:flex-row gap-6 justify-center"
            >
              <Link
                to="/register"
                className="group relative inline-flex items-center justify-center px-8 py-4 text-lg font-bold text-white bg-gradient-to-r from-[#3de533] to-[#2dcc29] rounded-full overflow-hidden transition-all duration-300 hover:scale-105"
              >
                <span className="absolute w-full h-full bg-gradient-to-r from-[#2dcc29] to-[#3de533] blur-lg group-hover:blur-xl transition-all duration-300"></span>
                <span className="relative flex items-center">
                  Begin Your Journey
                  <ArrowRight className="ml-2 h-5 w-5" />
                </span>
              </Link>
            </motion.div>
          </motion.div>
        </div>

      </div>

      {/* Revolutionary Features Section */}
      <section className="relative py-24 bg-gradient-to-b from-black via-purple-900/10 to-black">
        <div className="absolute inset-0 bg-circuit-pattern opacity-5" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-20"
          >
            <h2 className="text-5xl font-black text-white mb-6">
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#3de533] to-[#2dcc29]">
                PROMPT MASTERY
              </span>
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Advanced prompt engineering techniques that unlock the full potential of AI systems
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {[
              {
                icon: <Brain className="h-10 w-10" />,
                title: "Advanced Prompt Architecture",
                description: "Complex multi-layered prompts designed for maximum AI comprehension and output quality across all major language models",
                color: "from-[#3de533] to-[#2dcc29]",
                accent: "cyan"
              },
              {
                icon: <Target className="h-10 w-10 text-[#3de533]" />,
                title: "Context Optimization",
                description: "Precision-crafted context windows that maximize token efficiency while maintaining conversation coherence and accuracy",
                color: "from-[#3de533] to-[#2dcc29]",
                accent: "magenta"
              },
              {
                icon: <Layers className="h-10 w-10" />,
                title: "Chain-of-Thought Engineering",
                description: "Advanced reasoning frameworks that guide AI through complex problem-solving processes with step-by-step logical progression",
                color: "from-[#3de533] to-[#2dcc29]",
                accent: "yellow"
              }
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="group relative h-[400px]"
              >
                <div className="absolute -inset-0.5 bg-gradient-to-r from-[#3de533] to-[#2dcc29] rounded-lg blur opacity-25 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-tilt"></div>
                <div className="relative h-full p-8 bg-black rounded-lg border border-[#3de533]/20">
                  <div className="flex items-center justify-center w-12 h-12 rounded-full bg-[#3de533]/10 text-[#3de533] mb-4">
                    {feature.icon}
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-[#3de533] transition-colors">
                    {feature.title}
                  </h3>
                  <p className="text-gray-400 leading-relaxed group-hover:text-gray-300 transition-colors flex-grow">
                    {feature.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Advanced Services Matrix */}
      <section className="relative py-24 bg-gradient-to-b from-black via-cyan-900/5 to-black overflow-hidden">
        <motion.div
          style={{ y }}
          className="absolute inset-0 bg-hologram-pattern opacity-10"
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1 }}
            className="text-center mb-20"
          >
            <h2 className="text-5xl font-black text-white mb-6">
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#3de533] via-[#2dcc29] to-[#1db914]">
                OUR SERVICES
              </span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: <MessageSquare className="h-8 w-8" />,
                title: "Custom Prompt Development",
                description: "Bespoke prompt engineering solutions tailored to your specific AI applications and business requirements",
                gradient: "from-[#3de533]/20 to-[#2dcc29]/20"
              },
              {
                icon: <Code className="h-8 w-8" />,
                title: "AI Model Fine-Tuning",
                description: "Expert optimization of language models through advanced prompt strategies and parameter adjustments",
                gradient: "from-[#3de533]/20 to-[#2dcc29]/20"
              },
              {
                icon: <Users className="h-8 w-8" />,
                title: "Team Training & Workshops",
                description: "Comprehensive prompt engineering training programs for developers and AI practitioners in the MENA region",
                gradient: "from-[#3de533]/20 to-[#2dcc29]/20"
              },
              {
                icon: <Shield className="h-8 w-8" />,
                title: "AI Safety & Alignment",
                description: "Robust prompt safety measures to ensure AI outputs align with ethical guidelines and business standards",
                gradient: "from-[#3de533]/20 to-[#2dcc29]/20"
              },
              {
                icon: <Database className="h-8 w-8" />,
                title: "Prompt Library Solutions",
                description: "Curated collections of high-performance prompts for various industries and use cases",
                gradient: "from-[#3de533]/20 to-[#2dcc29]/20"
              },
              {
                icon: <Zap className="h-8 w-8" />,
                title: "Performance Optimization",
                description: "Advanced techniques to maximize AI response quality, speed, and cost-effectiveness",
                gradient: "from-[#3de533]/20 to-[#2dcc29]/20"
              }
            ].map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                className="bg-black/50 backdrop-blur-xl rounded-xl p-8 border border-[#3de533]/10 hover:border-[#3de533]/30 transition-all duration-300"
              >
                <div className="text-[#3de533] mb-4">{service.icon}</div>
                <h3 className="text-xl font-bold text-white mb-4 group-hover:text-[#3de533] transition-colors">
                  {service.title}
                </h3>
                <p className="text-gray-400 leading-relaxed group-hover:text-gray-300 transition-colors">
                  {service.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Quantum CTA Section */}
      <section className="relative py-24 bg-black">
        <div className="absolute inset-0 bg-data-stream opacity-20" />
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#3de533]/10 to-[#2dcc29]/10 border border-[#3de533]/20"
          >
            <div className="absolute inset-0 bg-holographic-noise opacity-30" />
            <div className="relative px-12 py-20 text-center">
              <h2 className="text-4xl md:text-6xl font-black text-white mb-6">
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#3de533] via-[#2dcc29] to-[#1db914]">
                  READY TO OPTIMIZE?
                </span>
              </h2>
              <p className="text-xl text-gray-300 mb-10 max-w-3xl mx-auto leading-relaxed">
                Transform your AI interactions with expertly crafted prompts. 
                Let MENADEVS unlock the full potential of your AI systems.
              </p>
              <div className="flex flex-col sm:flex-row gap-6 justify-center">
                <Link
                  to="/register"
                  className="inline-flex items-center px-6 py-3 text-base font-medium text-black bg-[#3de533] rounded-full hover:bg-[#2dcc29] transition-all duration-200"
                >
                  Get Started
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Futuristic Footer */}
      <footer className="bg-black border-t border-[#3de533]/20">
        <div className="max-w-7xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-2xl font-bold text-white mb-4 md:mb-0">
              Mena<span className="text-[#3de533]">Devs</span> AI
            </div>
            <div className="flex space-x-6">
              <a href="#" className="text-gray-400 hover:text-[#3de533] transition-colors duration-200">
                Twitter
              </a>
              <a href="#" className="text-gray-400 hover:text-[#3de533] transition-colors duration-200">
                GitHub
              </a>
              <a href="#" className="text-gray-400 hover:text-[#3de533] transition-colors duration-200">
                LinkedIn
              </a>
            </div>
          </div>
          <div className="mt-12 text-center">
            <p className="text-gray-500 text-lg">
              © 2025 MENADEVS • Mastering the Art of AI Communication
            </p>
          </div>
        </div>
      </footer>

      <style jsx>{`
        .bg-quantum-grid {
          background-size: 60px 60px;
          background-image: 
            linear-gradient(to right, rgba(0, 255, 255, 0.1) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255, 0, 255, 0.1) 1px, transparent 1px);
        }
        
        .bg-neural-pattern {
          background-image: radial-gradient(circle at 20% 80%, rgba(0, 255, 255, 0.1) 0%, transparent 20%),
                           radial-gradient(circle at 80% 20%, rgba(255, 0, 255, 0.1) 0%, transparent 20%),
                           radial-gradient(circle at 40% 40%, rgba(255, 255, 0, 0.05) 0%, transparent 20%);
        }
        
        .bg-circuit-pattern {
          background-image: url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%2300FFFF' fill-opacity='0.1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E");
        }
        
        .bg-hologram-pattern {
          background-image: linear-gradient(45deg, rgba(0, 255, 255, 0.05) 25%, transparent 25%),
                           linear-gradient(-45deg, rgba(255, 0, 255, 0.05) 25%, transparent 25%),
                           linear-gradient(45deg, transparent 75%, rgba(255, 255, 0, 0.05) 75%);
          background-size: 30px 30px;
        }
        
        .bg-data-stream {
          background-image: repeating-linear-gradient(
            90deg,
            transparent,
            transparent 2px,
            rgba(0, 255, 255, 0.1) 2px,
            rgba(0, 255, 255, 0.1) 4px
          );
          animation: stream 3s linear infinite;
        }
        
        .bg-holographic-noise {
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='1' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='0.1'/%3E%3C/svg%3E");
        }
        
        @keyframes stream {
          0% { background-position: 0 0; }
          100% { background-position: 30px 0; }
        }
        
        @keyframes gradient-x {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        
        .animate-gradient-x {
          background-size: 400% 400%;
          animation: gradient-x 3s ease infinite;
        }
        
        .animate-spin-slow {
          animation: spin 3s linear infinite;
        }
        
        .hover\\:glow-cyan:hover {
          text-shadow: 0 0 10px rgba(0, 255, 255, 0.8);
        }
      `}</style>
    </div>
  );
};

export default LandingPage;