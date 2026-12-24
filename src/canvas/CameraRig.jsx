import { useThree, useFrame } from "@react-three/fiber";
import { useEffect, useRef } from "react";

export default function CameraRig({ scrollY }) {
  const { camera } = useThree();
  const targetY = useRef(0);

  useEffect(() => {
    if (scrollY < 600) targetY.current = 0;
    else if (scrollY < 1400) targetY.current = -2;
    else if (scrollY < 2200) targetY.current = -4;
    else targetY.current = -6;
  }, [scrollY]);

  useFrame(() => {
    camera.position.y += (targetY.current - camera.position.y) * 0.05;
    camera.lookAt(0, 0, 0);
  });

  return null;
}
