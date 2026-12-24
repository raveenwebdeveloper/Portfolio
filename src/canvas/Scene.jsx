import { Canvas } from "@react-three/fiber";
import { useEffect, useState } from "react";

import AbstractObject from "./AbstractObject";
import CameraRig from "./CameraRig";
import SkillsOrbit from "./SkillsOrbit";

export default function Scene() {
  const [scrollY, setScrollY] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    const onScroll = () => setScrollY(window.scrollY);

    checkMobile();
    onScroll();

    window.addEventListener("resize", checkMobile, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.removeEventListener("resize", checkMobile);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <div
      className="fixed inset-0 z-0 pointer-events-none"
      aria-hidden="true"
    >
      <Canvas
        camera={{ position: [0, 0, 5], fov: 45 }}
        dpr={[1, 1.5]}
        style={{
          width: "100%",
          height: "100%",
          position: "absolute",
          inset: 0,
        }}
      >
        <ambientLight intensity={0.35} />
        <directionalLight position={[4, 4, 6]} intensity={1.1} />
        <pointLight position={[-4, -2, -4]} intensity={0.4} />

        <AbstractObject />
        <CameraRig scrollY={scrollY} />

        {!isMobile && scrollY > 1200 && scrollY < 2200 && <SkillsOrbit />}
      </Canvas>
    </div>
  );
}
