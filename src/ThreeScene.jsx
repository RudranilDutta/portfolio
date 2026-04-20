import { Canvas, useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import { useRef } from "react";

function AnimatedSphere() {
  const ref = useRef();

  useFrame(({ mouse }) => {
    ref.current.rotation.x = mouse.y * 0.5;
    ref.current.rotation.y = mouse.x * 0.5;
  });

  return (
    <Float speed={2}>
      <mesh ref={ref}>
        <sphereGeometry args={[1.5, 64, 64]} />
        <meshStandardMaterial color="#22c55e" wireframe />
      </mesh>
    </Float>
  );
}

export default function ThreeScene() {
  return (
    <Canvas
      style={{ position: "fixed", zIndex: -1 }}
      camera={{ position: [0, 0, 6] }}
    >
      <ambientLight intensity={1.5} />
      <directionalLight position={[2, 2, 2]} />
      <AnimatedSphere />
    </Canvas>
  );
}