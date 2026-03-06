 import { useState } from "react";
 import { Crosshair, Copy, Check, X } from "lucide-react";
 import { cn } from "@/lib/utils";
 
// Zonas pendientes de calibrar
const ZONES_TO_CALIBRATE = [
  // BM-A1 a BM-A8
  ...Array.from({ length: 8 }, (_, i) => `BM-A${i + 1}`),
  // BT-A1 a BT-A4
  ...Array.from({ length: 4 }, (_, i) => `BT-A${i + 1}`),
  // BM-B1 a BM-B17
  ...Array.from({ length: 17 }, (_, i) => `BM-B${i + 1}`),
  // BM-C, BT-D, BM-E, BM-F, BM-G
  "BM-C", "BT-D", "BM-E", "BM-F", "BM-G",
  // BT-D1 a BT-D3
  ...Array.from({ length: 3 }, (_, i) => `BT-D${i + 1}`),
  // BT-E1 a BT-E3
  ...Array.from({ length: 3 }, (_, i) => `BT-E${i + 1}`),
  // BT-F1 a BT-F3
  ...Array.from({ length: 3 }, (_, i) => `BT-F${i + 1}`),
  // BT-G1 a BT-G3
  ...Array.from({ length: 3 }, (_, i) => `BT-G${i + 1}`),
  // BT-H1 a BT-H3
  ...Array.from({ length: 3 }, (_, i) => `BT-H${i + 1}`),
  // BM-H1 a BM-H22
  ...Array.from({ length: 22 }, (_, i) => `BM-H${i + 1}`),
  // BT-I1 a BT-I3
  ...Array.from({ length: 3 }, (_, i) => `BT-I${i + 1}`),
  // BM-I1 a BM-I5
  ...Array.from({ length: 5 }, (_, i) => `BM-I${i + 1}`),
  // BT-J1 a BT-J3
  ...Array.from({ length: 3 }, (_, i) => `BT-J${i + 1}`),
  // BT-K1 a BT-K5
  ...Array.from({ length: 5 }, (_, i) => `BT-K${i + 1}`),
  // BM-K1 a BM-K2
  ...Array.from({ length: 2 }, (_, i) => `BM-K${i + 1}`),
  // BT-L1 a BT-L5
  ...Array.from({ length: 5 }, (_, i) => `BT-L${i + 1}`),
  // BT-AE1 a BT-AE9
  ...Array.from({ length: 9 }, (_, i) => `BT-AE${i + 1}`),
  // BT-AI, BT-AJ, BT-AK
  "BT-AI", "BT-AJ", "BT-AK",
  // BT-AL1 a BT-AL25
  ...Array.from({ length: 25 }, (_, i) => `BT-AL${i + 1}`),
  // BT-AM1 a BT-AM5
  ...Array.from({ length: 5 }, (_, i) => `BT-AM${i + 1}`),
  // BT-U1 a BT-U9
  ...Array.from({ length: 9 }, (_, i) => `BT-U${i + 1}`),
  // BT-V1 a BT-V6
  ...Array.from({ length: 6 }, (_, i) => `BT-V${i + 1}`),
  // BT-X1 a BT-X10
  ...Array.from({ length: 10 }, (_, i) => `BT-X${i + 1}`),
  // BT-Y1 a BT-Y12
  ...Array.from({ length: 12 }, (_, i) => `BT-Y${i + 1}`),
  // Z y Z1-Z16
  "Z", ...Array.from({ length: 16 }, (_, i) => `Z${i + 1}`),
  // BT-AP1 a BT-AP7
  ...Array.from({ length: 7 }, (_, i) => `BT-AP${i + 1}`),
   // BT-T1 a BT-T8
   ...Array.from({ length: 8 }, (_, i) => `BT-T${i + 1}`),
   // BT-M1 a BT-M4
   ...Array.from({ length: 4 }, (_, i) => `BT-M${i + 1}`),
   // BT-N1 a BT-N4
   ...Array.from({ length: 4 }, (_, i) => `BT-N${i + 1}`),
   // BT-O1 a BT-O5
   ...Array.from({ length: 5 }, (_, i) => `BT-O${i + 1}`),
   // BT-P1 a BT-P5
   ...Array.from({ length: 5 }, (_, i) => `BT-P${i + 1}`),
   // BT-Q1 a BT-Q5
   ...Array.from({ length: 5 }, (_, i) => `BT-Q${i + 1}`),
   // BT-R1 a BT-R2
   ...Array.from({ length: 2 }, (_, i) => `BT-R${i + 1}`),
   // BT-S1 a BT-S2
   ...Array.from({ length: 2 }, (_, i) => `BT-S${i + 1}`),
   // RACKs 1-32
   ...Array.from({ length: 32 }, (_, i) => `RACK ${i + 1}`),
];
 
 interface CalibrationOverlayProps {
   isActive: boolean;
   onToggle: () => void;
   clickedCoords: { x: number; y: number } | null;
   selectedZone: string | null;
   onSelectZone: (zone: string | null) => void;
 }
 
 export function CalibrationOverlay({
   isActive,
   onToggle,
   clickedCoords,
   selectedZone,
   onSelectZone,
 }: CalibrationOverlayProps) {
   const [copied, setCopied] = useState(false);
 
   const handleCopy = () => {
     if (!clickedCoords || !selectedZone) return;
    const code = `"${selectedZone}": { x: ${clickedCoords.x.toFixed(1)}, y: ${clickedCoords.y.toFixed(1)} },`;
    // Also log for easy batch copy
    console.log(code);
     navigator.clipboard.writeText(code);
     setCopied(true);
     setTimeout(() => setCopied(false), 2000);
   };
 
   if (!isActive) {
     return (
       <button
         onClick={onToggle}
         className={cn(
           "absolute top-2 right-2 z-50 flex items-center gap-1 px-2 py-1 text-xs rounded-lg",
          "bg-primary text-primary-foreground hover:bg-primary/90 transition-colors shadow-lg"
         )}
       >
         <Crosshair className="h-3 w-3" />
         Calibrar
       </button>
     );
   }
 
   return (
     <div className="absolute top-2 right-2 z-50 w-64 bg-background/95 backdrop-blur border border-border rounded-lg shadow-xl text-sm">
       {/* Header */}
       <div className="flex items-center justify-between p-2 border-b border-border">
        <span className="font-medium flex items-center gap-1 text-primary">
           <Crosshair className="h-4 w-4" />
           Modo Calibración
         </span>
         <button onClick={onToggle} className="p-1 hover:bg-secondary rounded">
           <X className="h-4 w-4" />
         </button>
       </div>
 
       {/* Selected zone */}
       <div className="p-2 border-b border-border">
         <label className="text-muted-foreground text-xs">Zona seleccionada:</label>
         <select
           value={selectedZone || ""}
           onChange={(e) => onSelectZone(e.target.value || null)}
           className="w-full mt-1 px-2 py-1 rounded bg-secondary text-foreground text-xs"
         >
           <option value="">-- Elige zona --</option>
           {ZONES_TO_CALIBRATE.map((z) => (
             <option key={z} value={z}>
               {z}
             </option>
           ))}
         </select>
       </div>
 
       {/* Coordinates display */}
       <div className="p-2 border-b border-border">
         <label className="text-muted-foreground text-xs">Coordenadas (clic en el plano):</label>
         {clickedCoords ? (
           <div className="mt-1 font-mono text-xs bg-secondary p-2 rounded flex items-center justify-between">
             <span>
               x: {clickedCoords.x.toFixed(1)}%, y: {clickedCoords.y.toFixed(1)}%
             </span>
           </div>
         ) : (
           <div className="mt-1 text-muted-foreground text-xs italic">
             Haz clic en el plano...
           </div>
         )}
       </div>
 
       {/* Generated code */}
       {selectedZone && clickedCoords && (
         <div className="p-2 border-b border-border">
           <label className="text-muted-foreground text-xs">Código para copiar:</label>
           <div className="mt-1 font-mono text-xs bg-muted p-2 rounded break-all">
             "{selectedZone}": {"{"} x: {clickedCoords.x.toFixed(1)}, y: {clickedCoords.y.toFixed(1)} {"}"},
           </div>
         </div>
       )}
 
       {/* Copy button */}
       <div className="p-2">
         <button
           onClick={handleCopy}
           disabled={!selectedZone || !clickedCoords}
           className={cn(
             "w-full flex items-center justify-center gap-1 px-2 py-1.5 rounded text-xs transition-colors",
             selectedZone && clickedCoords
               ? "bg-primary text-primary-foreground hover:bg-primary/90"
               : "bg-secondary text-muted-foreground cursor-not-allowed"
           )}
         >
           {copied ? (
             <>
               <Check className="h-3 w-3" />
               Copiado
             </>
           ) : (
             <>
               <Copy className="h-3 w-3" />
               Copiar código
             </>
           )}
         </button>
       </div>
 
       {/* Instructions */}
       <div className="p-2 text-xs text-muted-foreground bg-muted/50 rounded-b-lg">
         1. Elige la zona a calibrar<br />
         2. Clic en la posición correcta del plano<br />
         3. Copia el código y pégalo en locationCoordinates.ts
       </div>
     </div>
   );
 }