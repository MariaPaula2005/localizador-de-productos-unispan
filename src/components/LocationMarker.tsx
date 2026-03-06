import { Coordinates } from "@/data/locationCoordinates";
import { cn } from "@/lib/utils";

export type MarkerVariant = "terminado" | "mantenimiento";

interface LocationMarkerProps {
  coordinates: Coordinates;
  label?: string;
  isActive?: boolean;
  variant?: MarkerVariant;
}

export function LocationMarker({ coordinates, label, isActive = true, variant = "terminado" }: LocationMarkerProps) {
  if (!isActive) return null;

  const isTerminado = variant === "terminado";
  
  // Colors based on variant
  const ringColor = isTerminado ? "bg-blue-500/30 border-blue-500/50" : "bg-red-500/30 border-red-500/50";
  const centerColor = isTerminado ? "bg-blue-500" : "bg-red-500";
  const labelColor = isTerminado ? "bg-blue-500 text-white" : "bg-red-500 text-white";
  const glowColor = isTerminado ? "shadow-[0_0_20px_rgba(59,130,246,0.6)]" : "shadow-[0_0_20px_rgba(239,68,68,0.6)]";

  return (
    <div
      className="absolute pointer-events-none z-50"
      style={{
        left: `${coordinates.x}%`,
        top: `${coordinates.y}%`,
      }}
    >
      {/* Contenedor centrado */}
      <div className="relative -translate-x-1/2 -translate-y-1/2">
        {/* Anillo exterior pulsante 1 */}
        <div
          className={cn(
            "absolute w-20 h-20 rounded-full border-2",
            ringColor
          )}
          style={{
            left: "50%",
            top: "50%",
            marginLeft: "-40px",
            marginTop: "-40px",
            animation: "marker-ring 2s ease-out infinite",
          }}
        />
        
        {/* Anillo exterior pulsante 2 */}
        <div
          className={cn(
            "absolute w-20 h-20 rounded-full border-2",
            ringColor
          )}
          style={{
            left: "50%",
            top: "50%",
            marginLeft: "-40px",
            marginTop: "-40px",
            animation: "marker-ring 2s ease-out infinite 0.7s",
          }}
        />
        
        {/* Círculo central pulsante */}
        <div
          className={cn(
            "relative w-10 h-10 rounded-full",
            centerColor,
            glowColor,
            "border-4 border-white/50",
            "flex items-center justify-center"
          )}
          style={{
            animation: "marker-pulse 1.5s ease-in-out infinite",
          }}
        >
          <div className="w-4 h-4 rounded-full bg-white" />
        </div>
        
        {/* Etiqueta de ubicación */}
        {label && (
          <div
            className={cn(
              "absolute left-1/2 -translate-x-1/2 top-full mt-3",
              "px-3 py-1.5 rounded-lg",
              labelColor,
              "font-mono text-sm font-bold",
              "whitespace-nowrap",
              glowColor
            )}
          >
            {label}
          </div>
        )}
      </div>
    </div>
  );
}
