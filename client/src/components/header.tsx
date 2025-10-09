import { Sun, Moon, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTheme } from "./theme-provider";

interface HeaderProps {
  specimenCount: number;
  favoriteCount?: number;
  showFavoritesOnly?: boolean;
  onToggleFavorites?: () => void;
  onHomeClick?: () => void;
}

export function Header({ specimenCount, favoriteCount = 0, showFavoritesOnly = false, onToggleFavorites, onHomeClick }: HeaderProps) {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="sticky top-1 z-40 shadow-sm transition-colors duration-300 bg-card">
      <div className="bg-primary px-4 py-3">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 flex-wrap">
            <div 
              className="bg-white rounded-lg px-3 py-1.5 flex items-center cursor-pointer hover:opacity-90 transition-opacity" 
              onClick={onHomeClick}
              data-testid="text-app-title"
            >
              <span className="text-red-600 font-bold text-xl">e</span>
              <span className="text-gray-800 font-bold text-xl">-</span>
              <span className="text-gray-800 font-bold text-xl">Rocks</span>
            </div>
            <span className="text-primary-foreground/60">|</span>
            <span className="text-lg text-primary-foreground" data-testid="text-subtitle">
              TVM Cornish Minerals Demo
            </span>
          </div>
          <div className="flex items-center gap-2">
            {onToggleFavorites && (
              <Button
                onClick={onToggleFavorites}
                variant="ghost"
                size="icon"
                className="flex-shrink-0 bg-primary-foreground/10 hover:bg-primary-foreground/20 text-primary-foreground relative"
                title={showFavoritesOnly ? "Show all specimens" : "Show favorites only"}
                data-testid="button-favorites-toggle"
              >
                <Heart size={20} className={showFavoritesOnly ? "fill-current" : ""} />
                {favoriteCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-primary-foreground text-primary text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold" data-testid="text-favorite-count">
                    {favoriteCount}
                  </span>
                )}
              </Button>
            )}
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
      </div>

      <div className="px-4 pt-3 pb-2">
        <p className="text-sm text-muted-foreground" data-testid="text-specimen-count">
          {specimenCount} specimens from Cornwall, England
          {favoriteCount > 0 && (
            <span className="ml-2 text-primary" data-testid="text-favorites-info">
              • {favoriteCount} favorite{favoriteCount === 1 ? "" : "s"}
            </span>
          )}
        </p>
      </div>
    </header>
  );
}
