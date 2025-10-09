import { X, MapPin, Gem, ChevronRight, Heart } from "lucide-react";
import { useEffect } from "react";
import type { Specimen } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface SpecimenModalProps {
  specimen: Specimen;
  onClose: () => void;
  isFavorite?: boolean;
  onToggleFavorite?: () => void;
}

export function SpecimenModal({ specimen, onClose, isFavorite, onToggleFavorite }: SpecimenModalProps) {
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [onClose]);

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div
      className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 overflow-y-auto"
      onClick={handleBackdropClick}
      data-testid="modal-specimen-detail"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div className="min-h-screen p-4 flex items-start justify-center" onClick={handleBackdropClick}>
        <div className="rounded-lg max-w-2xl w-full my-8 border-t-4 border-primary shadow-2xl bg-card" onClick={(e) => e.stopPropagation()}>
          <div className="sticky top-0 p-4 border-b border-border flex justify-between items-center z-10 bg-card">
            <h2 id="modal-title" className="text-xl font-bold pr-4 text-card-foreground" data-testid="text-modal-title">
              {specimen.title}
            </h2>
            <div className="flex items-center gap-2">
              {onToggleFavorite && (
                <Button
                  onClick={onToggleFavorite}
                  variant="ghost"
                  size="icon"
                  className="flex-shrink-0"
                  data-testid="button-modal-favorite"
                >
                  <Heart
                    size={20}
                    className={isFavorite ? "fill-primary text-primary" : "text-muted-foreground"}
                  />
                </Button>
              )}
              <Button
                onClick={onClose}
                variant="ghost"
                size="icon"
                className="flex-shrink-0"
                data-testid="button-close-modal"
              >
                <X size={24} />
              </Button>
            </div>
          </div>

          <div className="aspect-video relative overflow-hidden bg-muted">
            <img
              src={`https://images.weserv.nl/?url=${encodeURIComponent(specimen.image)}&w=800&h=600&fit=inside&default=1`}
              alt={specimen.title}
              className="w-full h-full object-contain"
              onError={(e) => {
                e.currentTarget.src =
                  'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="800" height="600"%3E%3Crect fill="%23e5e7eb" width="800" height="600"/%3E%3Ctext x="50%25" y="50%25" text-anchor="middle" fill="%236b7280" dy=".3em" font-size="24"%3ENo Image Available%3C/text%3E%3C/svg%3E';
              }}
              data-testid="img-modal-specimen"
            />
          </div>

          <div className="p-6 space-y-4">
            <div>
              <h3 className="text-sm mb-2 flex items-center gap-2 text-muted-foreground">
                <MapPin size={16} />
                Locality
              </h3>
              <p className="text-lg text-card-foreground" data-testid="text-modal-locality">
                {specimen.locality_full}
              </p>
            </div>

            <div>
              <h3 className="text-sm mb-2 flex items-center gap-2 text-muted-foreground">
                <Gem size={16} />
                Minerals Present
              </h3>
              <div className="flex flex-wrap gap-2">
                {specimen.minerals.map((mineral) => (
                  <Badge
                    key={mineral}
                    variant="outline"
                    className="px-3 py-1.5 text-sm font-medium bg-primary/10 text-primary border-primary/20"
                    data-testid={`badge-modal-mineral-${mineral.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    {mineral}
                  </Badge>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-sm mb-2 text-muted-foreground">SKU</h3>
              <p className="font-mono text-card-foreground" data-testid="text-modal-sku">
                {specimen.sku}
              </p>
            </div>

            <div>
              <h3 className="text-sm mb-2 text-muted-foreground">Specimen ID</h3>
              <p className="text-sm text-muted-foreground" data-testid="text-modal-nid">
                Node ID: {specimen.nid}
              </p>
            </div>

            <div className="pt-4">
              <a
                href={`https://e-rocks.com/node/${specimen.nid}`}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="link-erocks"
              >
                <Button className="inline-flex items-center gap-2">
                  View on e-rocks.com
                  <ChevronRight size={20} />
                </Button>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
