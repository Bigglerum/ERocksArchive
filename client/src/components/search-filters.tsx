import { Search, X, ArrowUpDown } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export type SortOption = "title" | "locality" | "sku" | "mineral";
export type SortDirection = "asc" | "desc";

interface SearchFiltersProps {
  searchTerm: string;
  onSearchChange: (value: string) => void;
  selectedMineral: string;
  onMineralChange: (value: string) => void;
  allMinerals: string[];
  totalSpecimens: number;
  getMineralCount: (mineral: string) => number;
  sortBy?: SortOption;
  sortDirection?: SortDirection;
  onSortChange?: (sortBy: SortOption) => void;
  onSortDirectionToggle?: () => void;
}

export function SearchFilters({
  searchTerm,
  onSearchChange,
  selectedMineral,
  onMineralChange,
  allMinerals,
  totalSpecimens,
  getMineralCount,
  sortBy = "title",
  sortDirection = "asc",
  onSortChange,
  onSortDirectionToggle,
}: SearchFiltersProps) {
  return (
    <>
      <div className="px-4 pb-4">
        <div className="relative">
          <Search
            className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground"
            size={20}
          />
          <Input
            type="text"
            placeholder="Search minerals, localities, SKU..."
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full pl-10 pr-10"
            data-testid="input-search"
          />
          {searchTerm && (
            <Button
              onClick={() => onSearchChange("")}
              variant="ghost"
              size="icon"
              className="absolute right-1 top-1/2 transform -translate-y-1/2 h-8 w-8"
              data-testid="button-clear-search"
            >
              <X size={20} />
            </Button>
          )}
        </div>
      </div>

      <div className="px-4 pb-4 flex gap-2">
        <Select value={selectedMineral} onValueChange={onMineralChange}>
          <SelectTrigger className="flex-1" data-testid="select-mineral-filter">
            <SelectValue placeholder={`All Minerals (${totalSpecimens})`} />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all" data-testid="option-all-minerals">
              All Minerals ({totalSpecimens})
            </SelectItem>
            {allMinerals.map((mineral) => (
              <SelectItem
                key={mineral}
                value={mineral}
                data-testid={`option-mineral-${mineral.toLowerCase().replace(/\s+/g, '-')}`}
              >
                {mineral} ({getMineralCount(mineral)})
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        {onSortChange && (
          <div className="flex gap-1">
            <Select value={sortBy} onValueChange={onSortChange}>
              <SelectTrigger className="w-[140px]" data-testid="select-sort">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="title" data-testid="option-sort-title">Title</SelectItem>
                <SelectItem value="locality" data-testid="option-sort-locality">Locality</SelectItem>
                <SelectItem value="sku" data-testid="option-sort-sku">SKU</SelectItem>
                <SelectItem value="mineral" data-testid="option-sort-mineral">Mineral</SelectItem>
              </SelectContent>
            </Select>
            
            {onSortDirectionToggle && (
              <Button
                variant="outline"
                size="icon"
                onClick={onSortDirectionToggle}
                title={sortDirection === "asc" ? "Sort descending" : "Sort ascending"}
                data-testid="button-sort-direction"
              >
                <ArrowUpDown
                  size={16}
                  className={sortDirection === "desc" ? "rotate-180" : ""}
                />
              </Button>
            )}
          </div>
        )}
      </div>
    </>
  );
}
