import { useTheme } from "@/contexts/ThemeContext";
import { Button } from "@/components/ui/button";
import { Sun, Moon } from "lucide-react";

const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <Button
      type="button"
      variant="ghost"
      size="sm"
      onClick={toggleTheme}
      className="theme-toggle h-11 w-11 min-h-11 min-w-11 cursor-pointer p-0 text-muted-foreground hover:text-foreground hover:bg-accent/30"
      aria-label={`Switch to ${isDark ? "light" : "dark"} theme`}
    >
      <span className="theme-toggle-icon-stack">
        <Sun
          className="theme-toggle-icon h-4 w-4"
          data-visible={isDark ? "true" : "false"}
        />
        <Moon
          className="theme-toggle-icon h-4 w-4"
          data-visible={isDark ? "false" : "true"}
        />
      </span>
    </Button>
  );
};

export default ThemeToggle;
