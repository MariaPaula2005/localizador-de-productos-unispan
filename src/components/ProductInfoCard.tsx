import { Product } from "@/data/products";
import { MapPin, Package, Hash, X } from "lucide-react";
import { cn } from "@/lib/utils";

interface ProductInfoCardProps {
  product: Product;
  onClose: () => void;
  onLocationClick?: (location: string, type: "terminado" | "mantenimiento") => void;
}

export function ProductInfoCard({ product, onClose, onLocationClick }: ProductInfoCardProps) {
  return (
    <div className={cn("glass rounded-xl p-4", "fade-in-up", "max-w-sm w-full")}>
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          {/* Código */}
          <div className="flex items-center gap-2 mb-2">
            <Hash className="h-4 w-4 text-primary flex-shrink-0" />
            <span className="font-mono font-bold text-primary text-lg">{product.codigo}</span>
          </div>

          {/* Descripción */}
          <div className="flex items-start gap-2 mb-3">
            <Package className="h-4 w-4 text-muted-foreground flex-shrink-0 mt-0.5" />
            <p className="text-sm text-foreground">{product.descripcion}</p>
          </div>

          {/* Ubicación Terminado (Azul) - Clickeable */}
          {product.ubicacionTerminado && product.ubicacionTerminado !== "N/A" && (
            <button
              onClick={() => onLocationClick?.(product.ubicacionTerminado!, "terminado")}
              className={cn(
                "w-full flex items-center gap-2 px-3 py-2 rounded-lg",
                "bg-blue-500/10 border border-blue-500/20 mb-2",
                "hover:bg-blue-500/20 hover:border-blue-500/40",
                "transition-colors cursor-pointer text-left"
              )}
            >
              <MapPin className="h-4 w-4 text-blue-500 flex-shrink-0" />
              <div>
                <span className="text-xs text-blue-400 block">Terminado</span>
                <span className="font-mono text-sm font-semibold text-blue-500">{product.ubicacionTerminado}</span>
              </div>
            </button>
          )}

          {/* Ubicación Mantenimiento (Rojo) - Clickeable */}
          {product.ubicacionMantenimiento && product.ubicacionMantenimiento !== "N/A" && (
            <button
              onClick={() => onLocationClick?.(product.ubicacionMantenimiento!, "mantenimiento")}
              className={cn(
                "w-full flex items-center gap-2 px-3 py-2 rounded-lg",
                "bg-red-500/10 border border-red-500/20",
                "hover:bg-red-500/20 hover:border-red-500/40",
                "transition-colors cursor-pointer text-left"
              )}
            >
              <MapPin className="h-4 w-4 text-red-500 flex-shrink-0" />
              <div>
                <span className="text-xs text-red-400 block">Mantenimiento</span>
                <span className="font-mono text-sm font-semibold text-red-500">{product.ubicacionMantenimiento}</span>
              </div>
            </button>
          )}
        </div>

        {/* Botón cerrar */}
        <button
          onClick={onClose}
          className={cn(
            "p-1.5 rounded-lg",
            "text-muted-foreground hover:text-foreground",
            "hover:bg-secondary/50",
            "transition-colors"
          )}
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
