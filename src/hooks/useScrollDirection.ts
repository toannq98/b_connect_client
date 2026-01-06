import { useEffect, useRef, useState } from "react";

export const useScrollDirection = (
  thresholdDown: number = 20,
  thresholdUp: number = 35
): boolean => {
  const [visible, setVisible] = useState(true);
  const lastY = useRef(0);
  const ticking = useRef(false);

  useEffect(() => {
    const update = () => {
      const y = window.scrollY;
      const diff = y - lastY.current;

      const winH = window.innerHeight;
      const docH = document.documentElement.scrollHeight;
      const isBottom = y + winH >= docH - 1;

      if (y <= 0) {
        setVisible(true);
      } else if (isBottom) {
        setVisible(false);
      } else {
        if (diff > thresholdDown) {
          setVisible(false);
        } else if (diff < -thresholdUp) {
          setVisible(true);
        }
      }

      lastY.current = y;
      ticking.current = false;
    };

    const onScroll = () => {
      if (!ticking.current) {
        window.requestAnimationFrame(update);
        ticking.current = true;
      }
    };

    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, [thresholdDown, thresholdUp]);

  return visible;
};
