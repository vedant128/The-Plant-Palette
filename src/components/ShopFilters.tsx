import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

interface ShopFiltersProps {
  totalResults: number;
  onSortChange: (value: string) => void;
}

export const ShopFilters = ({ totalResults, onSortChange }: ShopFiltersProps) => {
  return (
    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
      <p className="text-muted-foreground">
        Showing all {totalResults} results
      </p>
      
      <Select onValueChange={onSortChange} defaultValue="default">
        <SelectTrigger className="w-[200px]">
          <SelectValue placeholder="Default sorting" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="default">Default sorting</SelectItem>
          <SelectItem value="popularity">Sort by popularity</SelectItem>
          <SelectItem value="rating">Sort by average rating</SelectItem>
          <SelectItem value="latest">Sort by latest</SelectItem>
          <SelectItem value="price-low">Sort by price: low to high</SelectItem>
          <SelectItem value="price-high">Sort by price: high to low</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
};