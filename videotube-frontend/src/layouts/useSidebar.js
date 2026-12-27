import { useCallback, useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

export default function useSidebar() {
  const { pathname } = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  const toggle = useCallback(() => setIsOpen((previous) => !previous), []);
  const close = useCallback(() => setIsOpen(false), []);

  // New page: close the drawer and start at the top
  useEffect(() => {
    setIsOpen(false);
    window.scrollTo({ top: 0 });
  }, [pathname]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event) => {
      if (event.key === "Escape") setIsOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [isOpen]);

  return { isOpen, toggle, close };
}