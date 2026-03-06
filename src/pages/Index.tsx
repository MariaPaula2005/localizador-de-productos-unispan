import { useState, useCallback } from "react";
import { Header } from "@/components/Header";
import { SearchBar } from "@/components/SearchBar";
import { PDFViewer } from "@/components/PDFViewer";
import { ProductInfoCard } from "@/components/ProductInfoCard";
import { Product } from "@/data/products";
import {
  Coordinates,
  getAllCoordinatesForLocation,
  getCoordinatesForLocation,
} from "@/data/locationCoordinates";
import { toast } from "sonner";
import { usePdfLabelCoordinates } from "@/hooks/usePdfLabelCoordinates";
import { MarkerVariant } from "@/components/LocationMarker";

const PDF_URL = "/plano-bt.pdf";

type Marker = { coordinates: Coordinates; label?: string; variant: MarkerVariant; locationType: "terminado" | "mantenimiento" };

/**
 * Parsea ubicaciones para extraer códigos de zona
 */
/**
 * Resultado de parseo: puede ser una zona normal o un RACK
 */
type ParsedLocation = { type: "zone"; zone: string } | { type: "rack"; rack: string };

function parseLocations(ubicacion: string): ParsedLocation[] {
  if (!ubicacion || ubicacion === "N/A") return [];

  const raw = ubicacion
    .split(",")
    .map((p) => p.trim())
    .filter(Boolean);

  const results: ParsedLocation[] = [];
  const seen = new Set<string>();

  for (const part of raw) {
    // Detectar RACK_N o RACK N
    const rackMatch = part.match(/^RACK[_\s]*(\d+)$/i);
    if (rackMatch) {
      const key = `RACK ${rackMatch[1]}`;
      if (!seen.has(key)) {
        seen.add(key);
        results.push({ type: "rack", rack: key });
      }
      continue;
    }

    // Zona normal: quitar prefijo BT-/BM-
    let cleaned = part.replace(/^B[TM]-/i, "").trim();
    const m = cleaned.toUpperCase().match(/^([A-Z]{1,2}\d{0,2})/);
    if (m?.[1] && !seen.has(m[1])) {
      seen.add(m[1]);
      results.push({ type: "zone", zone: m[1] });
    }
  }

  return results;
}

const Index = () => {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [markers, setMarkers] = useState<Marker[]>([]);
  const [focusMarkerIndex, setFocusMarkerIndex] = useState(0);

  const { labelCoordinates } = usePdfLabelCoordinates(PDF_URL);

  const locateProduct = useCallback(
    (product: Product) => {
      const nextMarkers: Marker[] = [];

      // --- Terminado ---
      const locsTerminado = parseLocations(product.ubicacionTerminado || "");
      for (const loc of locsTerminado) {
        let coords: Coordinates | null = null;
        let label = "";
        if (loc.type === "rack") {
          coords = getCoordinatesForLocation(loc.rack);
          label = `${loc.rack} (T)`;
        } else {
          const key = `BT-${loc.zone}`;
          coords = getCoordinatesForLocation(key) ?? labelCoordinates[key];
          label = `${loc.zone} (T)`;
        }
        if (coords) nextMarkers.push({ coordinates: coords, label, variant: "terminado", locationType: "terminado" });
      }

      // --- Mantenimiento ---
      const locsMantenimiento = parseLocations(product.ubicacionMantenimiento || "");
      for (const loc of locsMantenimiento) {
        let coords: Coordinates | null = null;
        let label = "";
        if (loc.type === "rack") {
          coords = getCoordinatesForLocation(loc.rack);
          label = `${loc.rack} (M)`;
        } else {
          const keyBM = `BM-${loc.zone}`;
          const keyBT = `BT-${loc.zone}`;
          coords =
            getCoordinatesForLocation(keyBM) ??
            getCoordinatesForLocation(keyBT) ??
            labelCoordinates[keyBM] ??
            labelCoordinates[keyBT];
          label = `${loc.zone} (M)`;
        }
        if (coords) nextMarkers.push({ coordinates: coords, label, variant: "mantenimiento", locationType: "mantenimiento" });
      }

      const unique = nextMarkers.filter(
        (m, idx) =>
          idx ===
          nextMarkers.findIndex(
            (x) => x.coordinates.x === m.coordinates.x && x.coordinates.y === m.coordinates.y && x.variant === m.variant
          )
      );

      const ubicacionDisplay = [product.ubicacionTerminado, product.ubicacionMantenimiento]
        .filter(u => u && u !== "N/A")
        .join(" / ");

      console.log("Producto seleccionado:", product.codigo);
      console.log("Terminado:", product.ubicacionTerminado, "Mantenimiento:", product.ubicacionMantenimiento);
      console.log("Marcadores:", unique);

      if (unique.length) {
        setMarkers(unique);
        setFocusMarkerIndex(0); 
        toast.success(`Producto localizado`, { 
          description: ubicacionDisplay,
          duration: 3000 
        });
      } else {
        setMarkers([]);
        setFocusMarkerIndex(0);
        toast.warning("No se encontraron coordenadas para esta ubicación", {
          description: ubicacionDisplay,
          duration: 4000,
        });
      }
    },
    [labelCoordinates]
  );

 
  const handleLocationClick = useCallback(
    (location: string, type: "terminado" | "mantenimiento") => {
      console.log("handleLocationClick:", location, type, markers);
      
      // Buscar el marcador que coincida con el tipo solicitado
      const markerIndex = markers.findIndex((m) => m.locationType === type);
      
      if (markerIndex !== -1) {
        // Actualizar el índice para que PDFViewer centre en este marcador
        setFocusMarkerIndex(markerIndex);
        toast.info(`Navegando a ${type === "terminado" ? "Terminado" : "Mantenimiento"}`, {
          description: location,
          duration: 2000,
        });
      } else {
        toast.warning(`No se encontró ubicación de ${type}`, {
          description: `Ubicación: ${location}`,
          duration: 3000,
        });
      }
    },
    [markers]
  );

  const handleProductSelect = useCallback(
    (product: Product) => {
      setSelectedProduct(product);
      locateProduct(product);
    },
    [locateProduct]
  );

  const handleClear = useCallback(() => {
    setSelectedProduct(null);
    setMarkers([]);
    setFocusMarkerIndex(0);
  }, []);

  return (
    <div className="min-h-screen bg-background grid-pattern flex flex-col">
      <Header />

      <main className="flex-1 flex flex-col w-full mx-auto p-4 md:p-6 gap-4">
        <div>
          <SearchBar onProductSelect={handleProductSelect} onClear={handleClear} />
        </div>
        
        {!selectedProduct && (
          <div className="text-sm text-muted-foreground bg-secondary/30 rounded-lg p-3">
            <p className="font-medium mb-1">¿Cómo buscar?</p>
            <p>Ingresa el código del producto (ej: <span className="font-mono text-foreground">PANM-0008</span>) o parte de la descripción para localizarlo en el plano.</p>
          </div>
        )}
        
        {selectedProduct && (
          <div className="flex gap-4 text-sm">
            <span className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-sky-500"></span>
              Terminado
            </span>
            <span className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-rose-500"></span>
              Mantenimiento
            </span>
          </div>
        )}

        <div className="flex-1 flex flex-col lg:flex-row gap-4" style={{ height: "calc(100vh - 260px)", minHeight: "400px" }}>
          <div className="flex-1 bg-card rounded-xl border border-border overflow-hidden">
            <PDFViewer pdfUrl={PDF_URL} markers={markers} focusMarkerIndex={focusMarkerIndex} />
          </div>

          {selectedProduct && (
            <div className="lg:w-72 flex-shrink-0">
              <ProductInfoCard 
                product={selectedProduct} 
                onClose={handleClear} 
                onLocationClick={handleLocationClick}
              />
            </div>
          )}
        </div>
      </main>

      <footer className="py-3 px-6 text-center text-xs text-muted-foreground/60 border-t border-border/30">
        © {new Date().getFullYear()} María Paula Mora · Todos los derechos reservados
      </footer>
    </div>
  );
};

export default Index;
