"use client";

import * as React from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";

export function ModeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [isSpinning, setIsSpinning] = React.useState(false);
  const timeoutRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);

  React.useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  const changeTheme = () => {
    setIsSpinning(true);
    setTheme(resolvedTheme === "dark" ? "light" : "dark");

    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => {
      setIsSpinning(false);
    }, 500);
  };

  return (
    <div>
      <Button size="icon" onClick={changeTheme} aria-label="Toggle theme">
        <Moon
          className={`flex h-[1.2rem] w-[1.2rem] dark:hidden ${isSpinning ? "animate-spin duration-500 ease-in-out" : ""}`}
        />
        <Sun
          className={`hidden h-[1.2rem] w-[1.2rem] dark:flex ${isSpinning ? "animate-spin duration-500 ease-in-out" : ""}`}
        />
        <span className="sr-only">Toggle theme</span>
      </Button>
    </div>
  );
}
