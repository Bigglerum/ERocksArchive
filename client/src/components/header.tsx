import { Sun, Moon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTheme } from "./theme-provider";

interface HeaderProps {
  specimenCount: number;
}

export function Header({ specimenCount }: HeaderProps) {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="sticky top-1 z-40 shadow-sm transition-colors duration-300 bg-card">
      <div className="bg-primary px-4 py-3">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 flex-wrap">
            <h1 className="text-2xl font-bold text-primary-foreground" data-testid="text-app-title">
              e-rocks
            </h1>
            <span className="text-primary-foreground/60">|</span>
            <span className="text-lg text-primary-foreground" data-testid="text-subtitle">
              TVM Cornish Minerals Demo
            </span>
          </div>
          <Button
            onClick={toggleTheme}
            variant="ghost"
            size="icon"
            className="flex-shrink-0 bg-primary-foreground/10 hover:bg-primary-foreground/20 text-primary-foreground"
            title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            data-testid="button-theme-toggle"
          >
            {theme === "dark" ? <Sun size={20} /> : <Moon size={20} />}
          </Button>
        </div>
      </div>

      <div className="px-4 pt-3 pb-2">
        <p className="text-sm text-muted-foreground" data-testid="text-specimen-count">
          {specimenCount} specimens from Cornwall, England
        </p>
      </div>
    </header>
  );
}
