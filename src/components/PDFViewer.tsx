import { useState, useCallback, useRef, useEffect } from "react";
import { Document, Page, pdfjs } from "react-pdf";
import { ZoomIn, ZoomOut, RotateCw, Maximize2, Hand } from "lucide-react";
import { cn } from "@/lib/utils";
import { Coordinates } from "@/data/locationCoordinates";
import { LocationMarker } from "./LocationMarker";
import { CalibrationOverlay } from "./CalibrationOverlay";
import "react-pdf/dist/Page/AnnotationLayer.css";
import "react-pdf/dist/Page/TextLayer.css";

// Configurar worker de PDF.js
pdfjs.GlobalWorkerOptions.workerSrc = `//unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;

import { MarkerVariant } from "./LocationMarker";

interface PDFViewerProps {
  pdfUrl: string;
  markers: Array<{ coordinates: Coordinates; label?: string; variant: MarkerVariant }>;
  focusMarkerIndex?: number; // Índice del marcador a enfocar
}

export function PDFViewer({ pdfUrl, markers, focusMarkerIndex = 0 }: PDFViewerProps) {
  const [numPages, setNumPages] = useState<number | null>(null);
  const [pageNumber] = useState(1);
  const [zoom, setZoom] = useState(1);
  const [rotation, setRotation] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const pageRef = useRef<HTMLDivElement>(null);
  // Refs a "anclas" invisibles por marcador para hacer scrollIntoView de forma fiable.
  // (Más robusto que calcular offsets con getBoundingClientRect, que puede variar según layout.)
  const markerAnchorRefs = useRef<Array<HTMLDivElement | null>>([]);
  const [containerWidth, setContainerWidth] = useState(800);
  const [pageDimensions, setPageDimensions] = useState({ width: 0, height: 0 });

  // Estado para drag/pan
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [scrollStart, setScrollStart] = useState({ x: 0, y: 0 });

  // Estado para modo calibración
  const [calibrationMode, setCalibrationMode] = useState(false);
  const [clickedCoords, setClickedCoords] = useState<{ x: number; y: number } | null>(null);
  const [selectedZone, setSelectedZone] = useState<string | null>(null);

  // Actualizar ancho del contenedor
  useEffect(() => {
    const updateWidth = () => {
      if (containerRef.current) {
        setContainerWidth(containerRef.current.clientWidth - 32);
      }
    };

    updateWidth();
    window.addEventListener("resize", updateWidth);
    return () => window.removeEventListener("resize", updateWidth);
  }, []);

  const renderWidth = Math.max(320, Math.round(containerWidth * zoom));

  // Actualizar dimensiones de la página cuando cambia
  useEffect(() => {
    const updatePageDimensions = () => {
      if (pageRef.current) {
        const canvas = pageRef.current.querySelector("canvas");
        if (canvas) {
          setPageDimensions({
            width: canvas.offsetWidth,
            height: canvas.offsetHeight,
          });
        }
      }
    };

    const timer = setTimeout(updatePageDimensions, 100);
    return () => clearTimeout(timer);
  }, [renderWidth, rotation, isLoading]);

  const focusedMarker = markers?.[focusMarkerIndex] ?? markers?.[0] ?? null;

  /**
   * CORRECCIÓN 1: Zoom y centrado automático cuando se localiza un producto
   * Se usa un zoom moderado (2.5x) para que el producto sea visible sin scroll excesivo
   * El centrado se ejecuta después de que el zoom termine de renderizar
   */
  useEffect(() => {
    if (!focusedMarker) return;
    if (!containerRef.current) return;

    // CORRECCIÓN: Al encontrar/cambiar el marcador enfocado, aplicamos un zoom automático de 350%.
    // Zoom alto para ver detalles claramente. El scroll se hace en efecto separado.
    setZoom(3.5);
  }, [focusedMarker?.coordinates.x, focusedMarker?.coordinates.y, focusMarkerIndex]);

  /**
   * CORRECCIÓN 2: Centrar viewport en el marcador enfocado
   * Calcula la posición exacta del marcador y hace scroll suave hasta él
   * Se ejecuta después de un delay para asegurar que el zoom esté aplicado
   */
  useEffect(() => {
    if (!focusedMarker) return;
    if (!containerRef.current) return;
    if (pageDimensions.width <= 0 || pageDimensions.height <= 0) return;

    /**
     * CORRECCIÓN: Scroll + enfoque automático
     * En lugar de calcular offsets manualmente (frágil), hacemos scrollIntoView
     * hacia un "anchor" invisible colocado exactamente en la coordenada del marcador.
     * Esto hace que:
     * - Al buscar: se centre automáticamente en Terminado (índice 0)
     * - Al click en badges: se centre en el marcador del tipo seleccionado
     */
    const timer = setTimeout(() => {
      // Retry corto: a veces el overlay de marcadores se monta unos frames después del canvas.
      const tryScroll = (attempt = 0) => {
        const anchor = markerAnchorRefs.current[focusMarkerIndex] ?? null;
        if (anchor) {
          anchor.scrollIntoView({ behavior: "smooth", block: "center", inline: "center" });
          return;
        }
        if (attempt < 12) requestAnimationFrame(() => tryScroll(attempt + 1));
      };

      tryScroll();
    }, 150);

    return () => clearTimeout(timer);
  }, [focusedMarker?.coordinates.x, focusedMarker?.coordinates.y, pageDimensions.width, pageDimensions.height, zoom, focusMarkerIndex]);

  // Handlers para drag/pan
  const handleMouseDown = (e: React.MouseEvent) => {
    // En modo calibración, capturar clic para obtener coordenadas
    if (calibrationMode && pageRef.current) {
      const canvas = pageRef.current.querySelector("canvas");
      if (canvas) {
        const rect = canvas.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        setClickedCoords({ x, y });
        console.log(`Calibración: x=${x.toFixed(1)}%, y=${y.toFixed(1)}%`);
        return; // No iniciar drag
      }
    }

    if (zoom > 1) {
      setIsDragging(true);
      setDragStart({ x: e.clientX, y: e.clientY });
      if (containerRef.current) {
        setScrollStart({
          x: containerRef.current.scrollLeft,
          y: containerRef.current.scrollTop,
        });
      }
      e.preventDefault();
    }
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || !containerRef.current) return;

    const deltaX = e.clientX - dragStart.x;
    const deltaY = e.clientY - dragStart.y;

    containerRef.current.scrollLeft = scrollStart.x - deltaX;
    containerRef.current.scrollTop = scrollStart.y - deltaY;
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleMouseLeave = () => {
    setIsDragging(false);
  };

  const onDocumentLoadSuccess = useCallback(({ numPages }: { numPages: number }) => {
    setNumPages(numPages);
    setIsLoading(false);
    setError(null);
  }, []);

  const onDocumentLoadError = useCallback((error: Error) => {
    console.error("Error loading PDF:", error);
    setError("Error al cargar el plano. Por favor, intente de nuevo.");
    setIsLoading(false);
  }, []);

  const zoomIn = () => setZoom((prev) => Math.min(prev + 0.5, 6));
  const zoomOut = () => setZoom((prev) => Math.max(prev - 0.5, 1));
  const rotate = () => setRotation((prev) => (prev + 90) % 360);
  const resetView = () => {
    setZoom(1);
    setRotation(0);
    if (containerRef.current) {
      containerRef.current.scrollTo({ left: 0, top: 0, behavior: "smooth" });
    }
  };

  return (
    <div className="flex flex-col h-full">
      {/* Overlay de calibración */}
      {false && (
        <CalibrationOverlay
          isActive={calibrationMode}
          onToggle={() => {
            setCalibrationMode(!calibrationMode);
            if (calibrationMode) {
              setClickedCoords(null);
              setSelectedZone(null);
            }
          }}
          clickedCoords={clickedCoords}
          selectedZone={selectedZone}
          onSelectZone={setSelectedZone}
        />
      )}

      {/* Controles */}
      <div className="flex items-center justify-center gap-2 p-3 bg-surface-elevated rounded-t-xl border-b border-border">
        <button
          onClick={zoomOut}
          disabled={zoom <= 1}
          className={cn(
            "p-2 rounded-lg transition-colors",
            "bg-secondary hover:bg-secondary/80",
            "disabled:opacity-50 disabled:cursor-not-allowed"
          )}
          title="Alejar"
        >
          <ZoomOut className="h-5 w-5" />
        </button>

        <span className="px-3 py-1 rounded-lg bg-secondary font-mono text-sm min-w-[4rem] text-center">
          {Math.round(zoom * 100)}%
        </span>

        <button
          onClick={zoomIn}
          disabled={zoom >= 6}
          className={cn(
            "p-2 rounded-lg transition-colors",
            "bg-secondary hover:bg-secondary/80",
            "disabled:opacity-50 disabled:cursor-not-allowed"
          )}
          title="Acercar"
        >
          <ZoomIn className="h-5 w-5" />
        </button>

        <div className="w-px h-6 bg-border mx-2" />

        <button
          onClick={rotate}
          className={cn("p-2 rounded-lg transition-colors", "bg-secondary hover:bg-secondary/80")}
          title="Rotar"
        >
          <RotateCw className="h-5 w-5" />
        </button>

        <button
          onClick={resetView}
          className={cn("p-2 rounded-lg transition-colors", "bg-secondary hover:bg-secondary/80")}
          title="Restablecer vista"
        >
          <Maximize2 className="h-5 w-5" />
        </button>

        {zoom > 1 && (
          <>
            <div className="w-px h-6 bg-border mx-2" />
            <div className="flex items-center gap-1 text-sm text-muted-foreground">
              <Hand className="h-4 w-4" />
              <span className="hidden sm:inline">Arrastra para moverte</span>
            </div>
          </>
        )}

      </div>

      {/* Visor PDF */}
      <div
        ref={containerRef}
        className={cn(
          "flex-1 overflow-auto custom-scrollbar",
          "bg-muted/30 rounded-b-xl",
          "relative",
          zoom > 1 && "cursor-grab",
          isDragging && "cursor-grabbing select-none"
        )}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseLeave}
      >
        {isLoading && (
          <div className="absolute inset-0 flex items-center justify-center bg-background/80 z-10">
            <div className="flex flex-col items-center gap-3">
              <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin" />
              <p className="text-muted-foreground">Cargando plano...</p>
            </div>
          </div>
        )}

        {error && (
          <div className="absolute inset-0 flex items-center justify-center bg-background/80 z-10">
            <div className="text-center p-6">
              <p className="text-destructive mb-4">{error}</p>
              <button
                onClick={() => window.location.reload()}
                className="px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors"
              >
                Reintentar
              </button>
            </div>
          </div>
        )}

        <div className={cn("flex p-4 min-h-full", zoom > 1 ? "justify-start" : "justify-center")}>
          <div ref={pageRef} className="relative inline-block">
            <Document file={pdfUrl} onLoadSuccess={onDocumentLoadSuccess} onLoadError={onDocumentLoadError} loading={null}>
              <Page
                pageNumber={pageNumber}
                scale={1}
                rotate={rotation}
                width={renderWidth}
                renderTextLayer={false}
                renderAnnotationLayer={false}
                className="shadow-xl rounded-lg overflow-hidden"
                onRenderSuccess={() => {
                  if (pageRef.current) {
                    const canvas = pageRef.current.querySelector("canvas");
                    if (canvas) {
                      setPageDimensions({
                        width: canvas.offsetWidth,
                        height: canvas.offsetHeight,
                      });
                      console.log("PDF dimensions:", canvas.offsetWidth, canvas.offsetHeight);
                    }
                  }
                }}
              />
            </Document>

            {/* 
              CORRECCIÓN 3: Capa de overlay para marcadores
              Renderiza marcadores azules (terminado) y rojos (mantenimiento)
              La variante determina el color según el tipo de ubicación
            */}
            {!!markers?.length && !isLoading && pageDimensions.width > 0 && (
              <div
                className="absolute top-0 left-0"
                style={{
                  width: pageDimensions.width,
                  height: pageDimensions.height,
                  zIndex: 100,
                  pointerEvents: "none",
                }}
              >
                {markers.map((m, idx) => {
                  // Asegurar que la variante esté definida correctamente
                  const markerVariant = m.variant === "mantenimiento" ? "mantenimiento" : "terminado";
                  console.log("Rendering marker:", m.label, "variant:", markerVariant, "coords:", m.coordinates);
                  return (
                      <div key={`${m.coordinates.x}-${m.coordinates.y}-${markerVariant}-${idx}`}>
                        {/* Anchor invisible para scrollIntoView */}
                        <div
                          ref={(el) => {
                            markerAnchorRefs.current[idx] = el;
                          }}
                          className="absolute -translate-x-1/2 -translate-y-1/2"
                          style={{
                            left: `${m.coordinates.x}%`,
                            top: `${m.coordinates.y}%`,
                            width: 1,
                            height: 1,
                          }}
                        />
                        <LocationMarker
                          coordinates={m.coordinates}
                          label={m.label}
                          variant={markerVariant}
                          isActive={true}
                        />
                      </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
