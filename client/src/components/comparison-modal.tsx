import { X, MapPin, Gem, ExternalLink } from "lucide-react";
import { useEffect } from "react";
import type { Specimen } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface ComparisonModalProps {
  specimens: Specimen[];
  onClose: () => void;
}

export function ComparisonModal({ specimens, onClose }: ComparisonModalProps) {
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
      data-testid="modal-comparison"
      role="dialog"
      aria-modal="true"
      aria-labelledby="comparison-title"
    >
      <div className="min-h-screen p-4 flex items-start justify-center" onClick={handleBackdropClick}>
        <div className="rounded-lg max-w-7xl w-full my-8 border-t-4 border-primary shadow-2xl bg-card" onClick={(e) => e.stopPropagation()}>
          <div className="sticky top-0 p-4 border-b border-border flex justify-between items-center z-10 bg-card">
            <h2 id="comparison-title" className="text-xl font-bold text-card-foreground" data-testid="text-comparison-title">
              Compare Specimens ({specimens.length})
            </h2>
            <Button
              onClick={onClose}
              variant="ghost"
              size="icon"
              className="flex-shrink-0"
              data-testid="button-close-comparison"
            >
              <X size={24} />
            </Button>
          </div>

          <div className={`grid gap-4 p-6 ${specimens.length === 2 ? 'grid-cols-2' : specimens.length === 3 ? 'grid-cols-3' : 'grid-cols-2 md:grid-cols-4'}`}>
            {specimens.map((specimen) => (
              <div key={specimen.nid} className="border border-border rounded-lg overflow-hidden" data-testid={`comparison-item-${specimen.nid}`}>
                <div className="aspect-square relative overflow-hidden bg-muted">
                  <img
                    src={`https://images.weserv.nl/?url=${encodeURIComponent(specimen.image)}&w=400&h=400&fit=cover&default=1`}
                    alt={specimen.title}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.currentTarget.src =
                        'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="400"%3E%3Crect fill="%23e5e7eb" width="400" height="400"/%3E%3Ctext x="50%25" y="50%25" text-anchor="middle" fill="%236b7280" dy=".3em"%3ENo Image%3C/text%3E%3C/svg%3E';
                    }}
                  />
                </div>

                <div className="p-4 space-y-3">
                  <h3 className="font-bold text-card-foreground line-clamp-2" data-testid={`text-comparison-title-${specimen.nid}`}>
                    {specimen.title}
                  </h3>

                  <div>
                    <p className="text-xs text-muted-foreground mb-1 flex items-center gap-1">
                      <MapPin size={12} />
                      Locality
                    </p>
                    <p className="text-sm text-card-foreground line-clamp-2">
                      {specimen.locality_full}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-muted-foreground mb-1 flex items-center gap-1">
                      <Gem size={12} />
                      Minerals
                    </p>
                    <div className="flex flex-wrap gap-1">
                      {specimen.minerals.map((mineral) => (
                        <Badge
                          key={mineral}
                          variant="outline"
                          className="text-xs bg-primary/10 text-primary border-primary/20"
                        >
                          {mineral}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div>
                    <p className="text-xs text-muted-foreground">SKU</p>
                    <p className="text-sm font-mono text-card-foreground">{specimen.sku}</p>
                  </div>

                  <div>
                    <p className="text-xs text-muted-foreground">Node ID</p>
                    <p className="text-sm font-mono text-card-foreground">{specimen.nid}</p>
                  </div>

                  <Button
                    variant="outline"
                    size="sm"
                    className="w-full"
                    onClick={() => window.open(`https://e-rocks.com/item/${specimen.nid}`, "_blank")}
                    data-testid={`button-view-erocks-${specimen.nid}`}
                  >
                    <ExternalLink size={14} className="mr-1" />
                    View on e-rocks.com
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
