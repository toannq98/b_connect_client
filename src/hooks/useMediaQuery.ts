import { useEffect, useState } from "react";

export const useMediaQuery = (
  query: string = "(max-width: 640px)"
): boolean => {
  const [matches, setMatches] = useState<boolean>(false);

  useEffect(() => {
    const media = window.matchMedia(query);

    const handleChange = (e: MediaQueryListEvent | MediaQueryList) => {
      setMatches(e.matches);
    };

    // Check ngay lần đầu
    handleChange(media);

    // Lắng nghe khi thay đổi kích thước
    media.addEventListener("change", handleChange as EventListener);

    return () => {
      media.removeEventListener("change", handleChange as EventListener);
    };
  }, [query]);

  return matches;
};
