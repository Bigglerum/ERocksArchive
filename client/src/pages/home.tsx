import { useState, useMemo } from "react";
import type { Specimen } from "@shared/schema";
import { CORNISH_DATA } from "@/data/cornish-data";
import { Header } from "@/components/header";
import { SearchFilters, type SortOption, type SortDirection } from "@/components/search-filters";
import { SpecimenCard } from "@/components/specimen-card";
import { SpecimenModal } from "@/components/specimen-modal";
import { EmptyState } from "@/components/empty-state";
import { useFavorites } from "@/hooks/use-favorites";

export default function Home() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedMineralFilter, setSelectedMineralFilter] = useState("all");
  const [selectedSpecimen, setSelectedSpecimen] = useState<Specimen | null>(null);
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);
  const [sortBy, setSortBy] = useState<SortOption>("title");
  const [sortDirection, setSortDirection] = useState<SortDirection>("asc");
  const { toggleFavorite, isFavorite, favoriteCount } = useFavorites();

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

  return (
    <div className="min-h-screen transition-colors duration-300 bg-gradient-to-br from-background via-muted/30 to-background">
      <div className="h-1 bg-primary w-full fixed top-0 z-50" />

      <Header 
        specimenCount={CORNISH_DATA.specimens.length}
        favoriteCount={favoriteCount}
        showFavoritesOnly={showFavoritesOnly}
        onToggleFavorites={() => setShowFavoritesOnly(!showFavoritesOnly)}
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

      <div className="px-4 py-2 text-sm text-muted-foreground" data-testid="text-results-count">
        {filteredAndSortedSpecimens.length}{" "}
        {filteredAndSortedSpecimens.length === 1 ? "specimen" : "specimens"} found
      </div>

      {filteredAndSortedSpecimens.length > 0 ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 p-4" data-testid="grid-specimens">
          {filteredAndSortedSpecimens.map((specimen) => (
            <SpecimenCard
              key={specimen.nid}
              specimen={specimen}
              onClick={() => setSelectedSpecimen(specimen)}
              isFavorite={isFavorite(specimen.nid)}
              onToggleFavorite={(e) => handleToggleFavorite(specimen.nid, e)}
            />
          ))}
        </div>
      ) : (
        <EmptyState onClearFilters={clearFilters} />
      )}

      {selectedSpecimen && (
        <SpecimenModal
          specimen={selectedSpecimen}
          onClose={() => setSelectedSpecimen(null)}
          isFavorite={isFavorite(selectedSpecimen.nid)}
          onToggleFavorite={() => handleToggleFavorite(selectedSpecimen.nid)}
        />
      )}
    </div>
  );
}
