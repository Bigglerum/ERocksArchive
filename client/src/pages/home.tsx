import { useState, useMemo, useEffect } from "react";
import type { Specimen } from "@shared/schema";
import { CORNISH_DATA } from "@/data/cornish-data";
import { Header } from "@/components/header";
import { SearchFilters, type SortOption, type SortDirection } from "@/components/search-filters";
import { SpecimenCard } from "@/components/specimen-card";
import { SpecimenModal } from "@/components/specimen-modal";
import { ComparisonModal } from "@/components/comparison-modal";
import { EmptyState } from "@/components/empty-state";
import { useFavorites } from "@/hooks/use-favorites";
import { Button } from "@/components/ui/button";
import { GitCompare, X, Download } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { exportToJSON, exportToPDF } from "@/utils/export";

export default function Home() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedMineralFilter, setSelectedMineralFilter] = useState("all");
  const [selectedSpecimen, setSelectedSpecimen] = useState<Specimen | null>(null);
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);
  const [sortBy, setSortBy] = useState<SortOption>("title");
  const [sortDirection, setSortDirection] = useState<SortDirection>("asc");
  const [comparisonMode, setComparisonMode] = useState(false);
  const [selectedForComparison, setSelectedForComparison] = useState<Set<number>>(new Set());
  const [showComparison, setShowComparison] = useState(false);
  const { toggleFavorite, isFavorite, favoriteCount } = useFavorites();

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const specimenId = params.get('specimen');
    
    if (specimenId) {
      const nid = parseInt(specimenId, 10);
      const specimen = CORNISH_DATA.specimens.find(s => s.nid === nid);
      if (specimen) {
        setSelectedSpecimen(specimen);
        window.history.replaceState({}, '', window.location.pathname);
      }
    }
  }, []);

  const allMinerals = useMemo(() => {
    const minerals = new Set<string>();
    CORNISH_DATA.specimens.forEach((spec) => {
      spec.minerals.forEach((m) => minerals.add(m));
    });
    return Array.from(minerals).sort();
  }, []);

  const filteredAndSortedSpecimens = useMemo(() => {
    const filtered = CORNISH_DATA.specimens.filter((spec) => {
      const matchesSearch =
        searchTerm === "" ||
        spec.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        spec.sku.toLowerCase().includes(searchTerm.toLowerCase()) ||
        spec.locality.toLowerCase().includes(searchTerm.toLowerCase()) ||
        spec.locality_full.toLowerCase().includes(searchTerm.toLowerCase()) ||
        spec.minerals.some((m) =>
          m.toLowerCase().includes(searchTerm.toLowerCase())
        );

      const matchesMineral =
        selectedMineralFilter === "all" ||
        spec.minerals.includes(selectedMineralFilter);

      const matchesFavorites =
        !showFavoritesOnly || isFavorite(spec.nid);

      return matchesSearch && matchesMineral && matchesFavorites;
    });

    const sorted = [...filtered].sort((a, b) => {
      let compareValue = 0;

      switch (sortBy) {
        case "title":
          compareValue = a.title.localeCompare(b.title);
          break;
        case "locality":
          compareValue = a.locality_full.localeCompare(b.locality_full);
          if (compareValue === 0) compareValue = a.title.localeCompare(b.title);
          break;
        case "sku":
          compareValue = a.sku.localeCompare(b.sku);
          if (compareValue === 0) compareValue = a.title.localeCompare(b.title);
          break;
        case "mineral":
          const mineralA = a.minerals[0] || "";
          const mineralB = b.minerals[0] || "";
          compareValue = mineralA.localeCompare(mineralB);
          if (compareValue === 0) compareValue = a.title.localeCompare(b.title);
          break;
      }

      return sortDirection === "asc" ? compareValue : -compareValue;
    });

    return sorted;
  }, [searchTerm, selectedMineralFilter, showFavoritesOnly, isFavorite, sortBy, sortDirection]);

  const getMineralCount = (mineral: string) => {
    return CORNISH_DATA.specimens.filter((s) =>
      s.minerals.includes(mineral)
    ).length;
  };

  const clearFilters = () => {
    setSearchTerm("");
    setSelectedMineralFilter("all");
    setShowFavoritesOnly(false);
  };

  const handleToggleFavorite = (nid: number, e?: React.MouseEvent) => {
    if (e) {
      e.stopPropagation();
    }
    toggleFavorite(nid);
  };

  const handleCardClick = (specimen: Specimen) => {
    if (comparisonMode) {
      toggleComparisonSelection(specimen.nid);
    } else {
      setSelectedSpecimen(specimen);
    }
  };

  const toggleComparisonSelection = (nid: number) => {
    setSelectedForComparison((prev) => {
      const next = new Set(prev);
      if (next.has(nid)) {
        next.delete(nid);
      } else if (next.size < 4) {
        next.add(nid);
      }
      return next;
    });
  };

  const selectedSpecimens = useMemo(() => {
    return CORNISH_DATA.specimens.filter((s) => selectedForComparison.has(s.nid));
  }, [selectedForComparison]);

  const exitComparisonMode = () => {
    setComparisonMode(false);
    setSelectedForComparison(new Set());
  };

  return (
    <div className="min-h-screen transition-colors duration-300 bg-gradient-to-br from-background via-muted/30 to-background">
      <div className="h-1 bg-primary w-full fixed top-0 z-50" />

      <Header 
        specimenCount={CORNISH_DATA.specimens.length}
        favoriteCount={favoriteCount}
        showFavoritesOnly={showFavoritesOnly}
        onToggleFavorites={() => setShowFavoritesOnly(!showFavoritesOnly)}
        onHomeClick={clearFilters}
      />

      <SearchFilters
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        selectedMineral={selectedMineralFilter}
        onMineralChange={setSelectedMineralFilter}
        allMinerals={allMinerals}
        totalSpecimens={CORNISH_DATA.specimens.length}
        getMineralCount={getMineralCount}
        sortBy={sortBy}
        sortDirection={sortDirection}
        onSortChange={setSortBy}
        onSortDirectionToggle={() => setSortDirection(sortDirection === "asc" ? "desc" : "asc")}
      />

      <div className="px-4 py-2 flex items-center justify-between">
        <div className="text-sm text-muted-foreground" data-testid="text-results-count">
          {filteredAndSortedSpecimens.length}{" "}
          {filteredAndSortedSpecimens.length === 1 ? "specimen" : "specimens"} found
        </div>
        <div className="flex items-center gap-2">
          {!comparisonMode && (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="outline"
                  size="sm"
                  disabled={filteredAndSortedSpecimens.length === 0}
                  data-testid="button-export"
                >
                  <Download size={16} className="mr-1" />
                  Export
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem
                  onClick={() => exportToJSON(filteredAndSortedSpecimens)}
                  data-testid="option-export-json"
                >
                  Export as JSON
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={() => exportToPDF(filteredAndSortedSpecimens)}
                  data-testid="option-export-pdf"
                >
                  Export as PDF
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          )}
          
          {!comparisonMode ? (
            <Button
              variant="outline"
              size="sm"
              onClick={() => setComparisonMode(true)}
              data-testid="button-enter-comparison"
            >
              <GitCompare size={16} className="mr-1" />
              Compare
            </Button>
          ) : (
            <>
              <Button
                variant="default"
                size="sm"
                onClick={() => setShowComparison(true)}
                disabled={selectedForComparison.size < 2}
                data-testid="button-show-comparison"
              >
                Compare ({selectedForComparison.size})
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={exitComparisonMode}
                data-testid="button-exit-comparison"
              >
                <X size={16} className="mr-1" />
                Cancel
              </Button>
            </>
          )}
        </div>
      </div>

      {comparisonMode && (
        <div className="px-4 py-2 bg-primary/10 border-y border-primary/20">
          <p className="text-sm text-primary" data-testid="text-comparison-instructions">
            Select 2-4 specimens to compare. {selectedForComparison.size}/4 selected.
          </p>
        </div>
      )}

      {filteredAndSortedSpecimens.length > 0 ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2 p-4" data-testid="grid-specimens">
          {filteredAndSortedSpecimens.map((specimen) => {
            const isSelected = selectedForComparison.has(specimen.nid);
            return (
              <div
                key={specimen.nid}
                className={`relative ${comparisonMode && isSelected ? 'ring-2 ring-primary rounded-lg' : ''}`}
              >
                <SpecimenCard
                  specimen={specimen}
                  onClick={() => handleCardClick(specimen)}
                  isFavorite={!comparisonMode && isFavorite(specimen.nid)}
                  onToggleFavorite={!comparisonMode ? (e) => handleToggleFavorite(specimen.nid, e) : undefined}
                  onMineralClick={(mineral) => setSelectedMineralFilter(mineral)}
                />
                {comparisonMode && isSelected && (
                  <div className="absolute top-2 left-2 bg-primary text-primary-foreground rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold z-10" data-testid={`badge-selected-${specimen.nid}`}>
                    {Array.from(selectedForComparison).indexOf(specimen.nid) + 1}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      ) : (
        <EmptyState onClearFilters={clearFilters} />
      )}

      {selectedSpecimen && !comparisonMode && (
        <SpecimenModal
          specimen={selectedSpecimen}
          onClose={() => setSelectedSpecimen(null)}
          isFavorite={isFavorite(selectedSpecimen.nid)}
          onToggleFavorite={() => handleToggleFavorite(selectedSpecimen.nid)}
        />
      )}

      {showComparison && selectedSpecimens.length >= 2 && (
        <ComparisonModal
          specimens={selectedSpecimens}
          onClose={() => setShowComparison(false)}
        />
      )}
    </div>
  );
}
