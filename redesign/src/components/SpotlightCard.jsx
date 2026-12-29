// Adapted from React Bits "SpotlightCard" (github.com/DavidHDev/react-bits, MIT + Commons Clause).
export default function SpotlightCard({ children }) {
  const move = (event) => {
    const box = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--x", `${event.clientX - box.left}px`);
    event.currentTarget.style.setProperty("--y", `${event.clientY - box.top}px`);
  };
  return <article className="spotlight" onPointerMove={move} onPointerDown={move}>{children}</article>;
}
