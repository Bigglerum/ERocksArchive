import { Button } from "@/components/ui/button";

interface EmptyStateProps {
  onClearFilters: () => void;
}

export function EmptyState({ onClearFilters }: EmptyStateProps) {
  return (
    <div className="text-center py-12 px-4" data-testid="empty-state">
      <p className="text-lg text-muted-foreground mb-4">
        No specimens found matching your search
      </p>
      <Button onClick={onClearFilters} data-testid="button-clear-filters">
        Clear Filters
      </Button>
    </div>
  );
}
