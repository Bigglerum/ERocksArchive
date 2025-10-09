import { MapPin, Heart } from "lucide-react";
import type { Specimen } from "@shared/schema";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface SpecimenCardProps {
  specimen: Specimen;
  onClick: () => void;
  isFavorite?: boolean;
  onToggleFavorite?: (e: React.MouseEvent) => void;
  onMineralClick?: (mineral: string, e: React.MouseEvent) => void;
}

export function SpecimenCard({ specimen, onClick, isFavorite, onToggleFavorite, onMineralClick }: SpecimenCardProps) {
  return (
    <div
      onClick={onClick}
      className="specimen-card rounded-lg overflow-hidden cursor-pointer p-0.5"
      data-testid={`card-specimen-${specimen.nid}`}
    >
      <div className="rounded-md overflow-visible h-full transition-all bg-card hover-elevate active-elevate-2">
        <div className="aspect-square relative overflow-hidden bg-muted rounded-t-md">
          {onToggleFavorite && (
            <Button
              size="icon"
              variant="ghost"
              className="absolute top-2 left-2 z-10 h-8 w-8 bg-white/20 dark:bg-black/20 backdrop-blur-md hover:bg-white/30 dark:hover:bg-black/30"
              onClick={onToggleFavorite}
              data-testid={`button-favorite-${specimen.nid}`}
            >
              <Heart
                size={16}
                className={isFavorite ? "fill-primary text-primary" : "text-gray-500 dark:text-gray-300"}
              />
            </Button>
          )}
          <img
            src={`https://images.weserv.nl/?url=${encodeURIComponent(specimen.image)}&w=400&h=400&fit=cover&default=1`}
            alt={specimen.title}
            loading="lazy"
            className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
            onLoad={(e) => {
              e.currentTarget.style.opacity = "1";
            }}
            onError={(e) => {
              e.currentTarget.src =
                'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="200" height="200"%3E%3Crect fill="%23e5e7eb" width="200" height="200"/%3E%3Ctext fill="%236b7280" x="50%25" y="50%25" text-anchor="middle" dy=".3em"%3ENo Image%3C/text%3E%3C/svg%3E';
            }}
            style={{ opacity: 0.8, transition: "opacity 0.3s" }}
            data-testid={`img-specimen-${specimen.nid}`}
          />
        </div>
        <div className="p-3">
          <h3
            className="font-semibold text-sm mb-1 line-clamp-2 text-card-foreground"
            data-testid={`text-title-${specimen.nid}`}
          >
            {specimen.title}
          </h3>
          <div className="text-xs mb-2 text-muted-foreground">
            <span className="line-clamp-1" data-testid={`text-locality-${specimen.nid}`}>
              {specimen.locality_full}
            </span>
          </div>
          <p className="text-xs text-muted-foreground/90 mb-2 line-clamp-3" data-testid={`text-description-${specimen.nid}`}>
            {specimen.description.replace(/\r\n/g, ' ').replace(/&nbsp;/g, ' ').trim()}
          </p>
          <div className="flex flex-wrap gap-1">
            {specimen.minerals.map((mineral) => (
              <Badge
                key={mineral}
                variant="outline"
                className="text-xs bg-primary/10 text-primary border-primary/20 cursor-pointer hover:bg-primary/20 transition-colors"
                onClick={(e) => {
                  e.stopPropagation();
                  onMineralClick?.(mineral, e);
                }}
                data-testid={`badge-mineral-${mineral.toLowerCase().replace(/\s+/g, '-')}`}
              >
                {mineral}
              </Badge>
            ))}
          </div>
          <div className="mt-2 text-xs font-mono text-muted-foreground" data-testid={`text-sku-${specimen.nid}`}>
            {specimen.sku}
          </div>
        </div>
      </div>
    </div>
  );
}
