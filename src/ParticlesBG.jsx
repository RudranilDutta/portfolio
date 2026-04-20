import Particles from "react-tsparticles";
import { loadFull } from "tsparticles";

export default function ParticlesBG() {
  const init = async (main) => {
    await loadFull(main);
  };

  return (
    <Particles
      init={init}
      options={{
        background: { color: "#020617" },
        particles: {
          number: { value: 100 },
          color: { value: "#38bdf8" },
          links: {
            enable: true,
            color: "#38bdf8",
            distance: 120
          },
          move: { enable: true, speed: 1 },
          size: { value: 2 }
        },
        interactivity: {
          events: {
            onHover: { enable: true, mode: "repulse" }
          }
        }
      }}
      style={{ position: "fixed", zIndex: -2 }}
    />
  );
}