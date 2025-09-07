"use client";

import { Moon, SunDim } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { flushSync } from "react-dom";
import { useTheme } from "next-themes";
import { cn } from "@/lib/utils";

type props = {
  className?: string;
};

export const AnimatedThemeToggler = ({ className }: props) => {
  const { theme, setTheme } = useTheme();
  const [isDarkMode, setIsDarkMode] = useState<boolean>(false);
  const buttonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    setIsDarkMode(theme === "dark");
  }, [theme]);

  const changeTheme = async () => {
    if (!buttonRef.current) return;

    const newTheme = theme === "light" ? "dark" : "light";

    // Check if View Transitions API is supported and working
    if (!document.startViewTransition || !('startViewTransition' in document)) {
      // Fallback: Simple fade transition using CSS
      document.documentElement.style.transition = 'background-color 0.3s ease, color 0.3s ease';
      setTheme(newTheme);
      setIsDarkMode(newTheme === "dark");
      
      // Clean up the transition after completion
      setTimeout(() => {
        document.documentElement.style.transition = '';
      }, 300);
      return;
    }

    try {
      await document.startViewTransition(() => {
        flushSync(() => {
          setTheme(newTheme);
          setIsDarkMode(newTheme === "dark");
        });
      }).ready;

      const { top, left, width, height } =
        buttonRef.current.getBoundingClientRect();
      const y = top + height / 2;
      const x = left + width / 2;

      const right = window.innerWidth - left;
      const bottom = window.innerHeight - top;
      const maxRad = Math.hypot(Math.max(left, right), Math.max(top, bottom));

      document.documentElement.animate(
        {
          clipPath: [
            `circle(0px at ${x}px ${y}px)`,
            `circle(${maxRad}px at ${x}px ${y}px)`,
          ],
        },
        {
          duration: 700,
          easing: "ease-in-out",
          pseudoElement: "::view-transition-new(root)",
        },
      );
    } catch (error) {
      // If View Transitions fails, fall back to simple transition
      console.log('View Transitions not supported, using fallback');
      document.documentElement.style.transition = 'background-color 0.3s ease, color 0.3s ease';
      setTheme(newTheme);
      setIsDarkMode(newTheme === "dark");
      
      setTimeout(() => {
        document.documentElement.style.transition = '';
      }, 300);
    }
  };
  return (
    <button ref={buttonRef} onClick={changeTheme} className={cn(className)}>
      {isDarkMode ? <SunDim /> : <Moon />}
    </button>
  );
};
