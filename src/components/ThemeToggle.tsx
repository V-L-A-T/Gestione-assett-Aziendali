"use client";

import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";
import { Sun, Moon } from "lucide-react";
import { useEffect, useState } from "react";

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    if (!localStorage.getItem("theme")) {
      setTheme("light"); // Imposta tema chiaro di default
    }
  }, [setTheme]);

  if (!mounted) return null;

  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };

  return (
    <Button
      variant="outline"
      size="sm"
      onClick={toggleTheme}
      aria-label={`Passa al tema ${theme === "dark" ? "chiaro" : "scuro"}`}
      className="flex items-center gap-2 text-sm font-medium"
    >
      {theme === "dark" ? (
        <>
          <Sun className="h-4 w-4 text-yellow-400" />
          <span>Chiaro</span>
        </>
      ) : (
        <>
          <Moon className="h-4 w-4 text-gray-700" />
          <span>Scuro</span>
        </>
      )}
    </Button>
  );
}