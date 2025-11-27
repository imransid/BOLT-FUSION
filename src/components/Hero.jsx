// import React, { useRef } from "react";
// import { Canvas, useFrame } from "@react-three/fiber";
// import { Stars } from "@react-three/drei";

// /**
//  * A simple rotating cube rendered with Three.js. The component accepts a
//  * color property to theme the cube, but defaults to the primary colour.
//  */
// // A more intricate shape to give the hero section a futuristic feel.  This
// // component renders a rotating torus knot.  The bright secondary colour
// // makes the animation pop against the dark background.
// const RotatingTorus = ({ color = "#F7931E" }) => {
//   const meshRef = useRef();
//   useFrame((state, delta) => {
//     if (meshRef.current) {
//       meshRef.current.rotation.x += delta * 0.15;
//       meshRef.current.rotation.y += delta * 0.25;
//       meshRef.current.rotation.z += delta * 0.1;
//     }
//   });
//   return (
//     <mesh ref={meshRef} scale={[1.5, 1.5, 1.5]}>
//       <torusKnotGeometry args={[1, 0.4, 128, 32]} />
//       <meshStandardMaterial color={color} metalness={0.8} roughness={0.2} />
//     </mesh>
//   );
// };

// /**
//  * The Hero section introduces the company with a short tagline and a
//  * rotating 3D cube animation.  The 3D canvas uses react-three-fiber for
//  * declarative Three.js integration.
//  */
// const Hero = () => {
//   return (
//     <div className="relative h-screen flex items-center justify-center bg-dark">
//       {/* Three.js Canvas */}
//       <Canvas
//         className="absolute inset-0"
//         camera={{ position: [0, 0, 5], fov: 50 }}
//       >
//         {/* Subtle starfield to create depth */}
//         <Stars radius={50} depth={60} count={5000} factor={4} fade={true} />
//         <ambientLight intensity={0.5} />
//         <pointLight position={[10, 10, 10]} intensity={0.8} />
//         <RotatingTorus color="#F7931E" />
//       </Canvas>
//       {/* Overlayed content */}
//       <div className="relative z-10 text-center px-4">
//         <h1 className="text-4xl md:text-6xl font-bold text-light mb-4">
//           Bolt Fusion Software
//         </h1>
//         <p className="text-lg md:text-2xl text-light max-w-2xl mx-auto">
//           Innovating the future of digital experiences with security,
//           scalability and creativity.
//         </p>
//       </div>
//       {/* Semi-transparent overlay to soften the starfield */}
//       <div className="absolute inset-0 bg-dark/60"></div>
//     </div>
//   );
// };

// export default Hero;
import React, { useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";

// Rotating 3D Hexagon that represents a tech concept
const RotatingHexagon = () => {
  const ref = useRef();
  useFrame(() => {
    ref.current.rotation.y += 0.005; // Slow, continuous rotation
  });

  return (
    <mesh ref={ref}>
      <icosahedronGeometry args={[2, 1]} />
      <meshStandardMaterial
        color="#F7931E"
        emissive="#F7931E"
        emissiveIntensity={0.5}
      />
    </mesh>
  );
};

// Particle system that creates a glowing, connected network
const ParticleNetwork = () => {
  const [hovered, setHovered] = useState(false);

  const points = new Array(100)
    .fill()
    .map(() => [
      Math.random() * 10 - 5,
      Math.random() * 10 - 5,
      Math.random() * 10 - 5,
    ]);

  return (
    <group>
      {points.map((position, index) => (
        <mesh
          key={index}
          position={position}
          onPointerOver={() => setHovered(true)}
          onPointerOut={() => setHovered(false)}
        >
          <sphereGeometry args={[0.1, 10, 10]} />
          <meshStandardMaterial
            color={hovered ? "#F7931E" : "#1E40AF"}
            emissive={hovered ? "#F7931E" : "#1E40AF"}
          />
        </mesh>
      ))}
    </group>
  );
};

// Hero Section with Interactive 3D Animation and Text Overlay
const Hero = () => {
  return (
    <div className="relative h-screen flex items-center justify-center bg-gradient-to-r from-blue-700 via-blue-500 to-indigo-800">
      <Canvas
        camera={{ position: [0, 0, 10], fov: 50 }}
        className="absolute inset-0"
      >
        {/* Particle network and rotating hexagon */}
        <ParticleNetwork />
        <RotatingHexagon />
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={0.8} />
        <OrbitControls enableZoom={false} />
      </Canvas>
      <div className="relative z-10 text-center text-light px-4">
        <h1 className="text-6xl font-bold text-white animate__animated animate__fadeIn">
          Bolt Fusion Software
        </h1>
        <p className="text-2xl mt-4 text-white animate__animated animate__fadeIn animate__delay-1s">
          Cutting-Edge Digital Solutions for the Future
        </p>
      </div>
    </div>
  );
};

export default Hero;
