import { useState, useRef, useEffect } from "react";
import { Search, X, MapPin } from "lucide-react";
import { Product, searchProducts } from "@/data/products";
import { cn } from "@/lib/utils";

interface SearchBarProps {
  onProductSelect: (product: Product) => void;
  onClear: () => void;
}

export function SearchBar({ onProductSelect, onClear }: SearchBarProps) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<Product[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const resultsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (query.length >= 1) {
      const searchResults = searchProducts(query);
      setResults(searchResults.slice(0, 10)); // Limitar a 10 resultados
      setIsOpen(true);
      setSelectedIndex(-1);
    } else {
      setResults([]);
      setIsOpen(false);
    }
  }, [query]);

  // Cerrar al hacer clic fuera
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        resultsRef.current &&
        !resultsRef.current.contains(event.target as Node) &&
        inputRef.current &&
        !inputRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (!isOpen || results.length === 0) return;

    switch (e.key) {
      case "ArrowDown":
        e.preventDefault();
        setSelectedIndex((prev) => (prev < results.length - 1 ? prev + 1 : prev));
        break;
      case "ArrowUp":
        e.preventDefault();
        setSelectedIndex((prev) => (prev > 0 ? prev - 1 : -1));
        break;
      case "Enter":
        e.preventDefault();
        if (selectedIndex >= 0 && selectedIndex < results.length) {
          handleSelectProduct(results[selectedIndex]);
        }
        break;
      case "Escape":
        setIsOpen(false);
        break;
    }
  };

  const handleSelectProduct = (product: Product) => {
    setQuery(product.codigo);
    setIsOpen(false);
    onProductSelect(product);
  };

  const handleClear = () => {
    setQuery("");
    setResults([]);
    setIsOpen(false);
    onClear();
    inputRef.current?.focus();
  };

  return (
    <div className="relative w-full max-w-4xl">
      {/* Barra de búsqueda */}
      <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
          <Search className="h-5 w-5 text-muted-foreground" />
        </div>
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={handleKeyDown}
          onFocus={() => query.length >= 1 && setIsOpen(true)}
          placeholder="Buscar por código o descripción..."
          className={cn(
            "w-full h-14 pl-12 pr-12 rounded-xl",
            "bg-card/80 backdrop-blur-md border-2 border-border/50",
            "text-foreground placeholder:text-muted-foreground",
            "font-mono text-base",
            "focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20",
            "transition-all duration-300",
            isOpen && results.length > 0 && "rounded-b-none border-b-0"
          )}
        />
        {query && (
          <button
            onClick={handleClear}
            className="absolute inset-y-0 right-0 pr-4 flex items-center text-muted-foreground hover:text-foreground transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        )}
      </div>

      {/* Resultados de búsqueda */}
      {isOpen && results.length > 0 && (
        <div
          ref={resultsRef}
          className={cn(
            "absolute z-50 w-full",
            "bg-card/95 backdrop-blur-md",
            "border-2 border-t-0 border-border/50 rounded-b-xl",
            "max-h-80 overflow-y-auto custom-scrollbar",
            "shadow-lg shadow-background/50"
          )}
        >
          {results.map((product, index) => (
            <button
              key={product.codigo}
              onClick={() => handleSelectProduct(product)}
              className={cn(
                "w-full px-4 py-3 text-left",
                "flex items-start gap-3",
                "transition-colors duration-150",
                "border-b border-border/30 last:border-b-0",
                selectedIndex === index
                  ? "bg-primary/20 text-foreground"
                  : "hover:bg-secondary/50"
              )}
            >
            <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="font-mono font-semibold text-primary">
                    {product.codigo}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground truncate mt-0.5">
                  {product.descripcion}
                </p>
                <div className="flex items-center gap-1.5 mt-1 flex-wrap">
                  {product.ubicacionTerminado && product.ubicacionTerminado !== "N/A" && (
                    <span className="flex items-center gap-1 text-xs text-blue-500 font-medium">
                      <MapPin className="h-3 w-3" />
                      {product.ubicacionTerminado}
                    </span>
                  )}
                  {product.ubicacionMantenimiento && product.ubicacionMantenimiento !== "N/A" && (
                    <span className="flex items-center gap-1 text-xs text-red-500 font-medium">
                      <MapPin className="h-3 w-3" />
                      {product.ubicacionMantenimiento}
                    </span>
                  )}
                </div>
              </div>
            </button>
          ))}
        </div>
      )}

      {/* Sin resultados */}
      {isOpen && query.length >= 1 && results.length === 0 && (
        <div
          className={cn(
            "absolute z-50 w-full",
            "bg-card/95 backdrop-blur-md",
            "border-2 border-t-0 border-border/50 rounded-b-xl",
            "p-6 text-center"
          )}
        >
          <p className="text-muted-foreground">
            No se encontraron productos para "{query}"
          </p>
        </div>
      )}
    </div>
  );
}
