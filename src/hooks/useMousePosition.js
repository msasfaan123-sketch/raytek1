import { useEffect, useRef } from "react";

/**
 * Tracks normalized pointer position (-1 to 1 on both axes, origin at
 * viewport center) into a mutable ref so consumers can read it inside a
 * useFrame loop without triggering React re-renders on every mouse move.
 *
 * Also tracks "idle" state: true once the pointer has stopped moving for
 * `idleDelayMs`, so callers can smoothly return the robot's head to center.
 */
export function useMousePosition(idleDelayMs = 1400) {
  const position = useRef({ x: 0, y: 0, idle: true });
  const idleTimer = useRef(null);

  useEffect(() => {
    function handleMove(e) {
      const x = (e.clientX / window.innerWidth) * 2 - 1;
      const y = (e.clientY / window.innerHeight) * 2 - 1;
      position.current.x = x;
      position.current.y = y;
      position.current.idle = false;

      if (idleTimer.current) clearTimeout(idleTimer.current);
      idleTimer.current = setTimeout(() => {
        position.current.idle = true;
      }, idleDelayMs);
    }

    function handleLeave() {
      position.current.idle = true;
    }

    window.addEventListener("pointermove", handleMove, { passive: true });
    window.addEventListener("pointerleave", handleLeave);
    return () => {
      window.removeEventListener("pointermove", handleMove);
      window.removeEventListener("pointerleave", handleLeave);
      if (idleTimer.current) clearTimeout(idleTimer.current);
    };
  }, [idleDelayMs]);

  return position;
}
