import { useFrame } from "@react-three/fiber";
import { useRef } from "react";

export default function AbstractObject() {
  const ref = useRef();

  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.y += 0.003;
    ref.current.rotation.x =
      Math.sin(state.clock.elapsedTime) * 0.15;
  });

  return (
    <mesh ref={ref}>
      <icosahedronGeometry args={[1.6, 1]} />
      <meshStandardMaterial
        color="#9ca3af"
        metalness={0.65}
        roughness={0.3}
      />
    </mesh>
  );
}
