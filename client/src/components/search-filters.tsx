import { Search, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface SearchFiltersProps {
  searchTerm: string;
  onSearchChange: (value: string) => void;
  selectedMineral: string;
  onMineralChange: (value: string) => void;
  allMinerals: string[];
  totalSpecimens: number;
  getMineralCount: (mineral: string) => number;
}

export function SearchFilters({
  searchTerm,
  onSearchChange,
  selectedMineral,
  onMineralChange,
  allMinerals,
  totalSpecimens,
  getMineralCount,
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

      <div className="px-4 pb-4">
        <Select value={selectedMineral} onValueChange={onMineralChange}>
          <SelectTrigger className="w-full" data-testid="select-mineral-filter">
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
      </div>
    </>
  );
}
