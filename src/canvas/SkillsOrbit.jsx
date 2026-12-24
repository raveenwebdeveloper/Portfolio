import { useFrame } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import { useRef } from "react";

const skills = [
  "React PWA",
  "Node.js",
  "Express",
  "PostgreSQL",
  "Tailwind",
  "Three.js",
];

export default function SkillsOrbit() {
  const group = useRef(null);

  useFrame(() => {
    if (!group.current) return;
    group.current.rotation.y += 0.003;
  });

  return (
    <group ref={group} position={[0, -4, 0]}>
      {skills.map((skill, i) => {
        const angle = (i / skills.length) * Math.PI * 2;
        return (
          <Html
            key={skill}
            position={[Math.cos(angle) * 2.5, Math.sin(angle) * 1.5, 0]}
            center
          >
            <div className="px-3.5 py-1.5 bg-slate-950/75 border border-teal-400/30 rounded-lg text-xs font-medium text-teal-300 whitespace-nowrap">
              {skill}
            </div>
          </Html>
        );
      })}
    </group>
  );
}
