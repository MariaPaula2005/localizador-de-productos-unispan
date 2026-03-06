import { useEffect, useMemo, useState } from "react";
import { pdfjs } from "react-pdf";
import type { Coordinates } from "@/data/locationCoordinates";

export type PdfLabelCoordinatesMap = Record<string, Coordinates>;

pdfjs.GlobalWorkerOptions.workerSrc = `//unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;

function extractLabels(text: string): string[] {
 
  const matches = text.match(/B[TM]\s*-\s*[A-Z]{1,2}\d{0,2}/g);
  if (!matches) return [];
  const normalized = matches
    .map((m) => m.replace(/\s+/g, "").toUpperCase()) // "BM - A2" -> "BM-A2"
    .filter(Boolean);
  return Array.from(new Set(normalized));
}

export function usePdfLabelCoordinates(pdfUrl: string) {
  const [map, setMap] = useState<PdfLabelCoordinatesMap>({});
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function run() {
      try {
        setIsLoading(true);
        setError(null);

        const loadingTask = pdfjs.getDocument(pdfUrl);
        const pdf = await loadingTask.promise;
        const page = await pdf.getPage(1);

        const viewport = page.getViewport({ scale: 1 });
        const content = await page.getTextContent();

        const next: PdfLabelCoordinatesMap = {};

        for (const item of content.items as any[]) {
          const str = (item?.str ?? "").toString();
          if (!str) continue;

          const labels = extractLabels(str);
          if (!labels.length) continue;

          const xPdf = item.transform?.[4];
          const yPdf = item.transform?.[5];
          if (typeof xPdf !== "number" || typeof yPdf !== "number") continue;

          const [xVp, yVp] = viewport.convertToViewportPoint(xPdf, yPdf);

          const coords: Coordinates = {
            x: (xVp / viewport.width) * 100,
            y: (yVp / viewport.height) * 100,
          };

          for (const label of labels) {
            if (!next[label]) next[label] = coords;
          }
        }

        if (!cancelled) setMap(next);
      } catch (e: any) {
        if (!cancelled) setError(e?.message ?? "No se pudieron leer las etiquetas del plano");
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    }

    run();
    return () => {
      cancelled = true;
    };
  }, [pdfUrl]);

  return useMemo(
    () => ({ labelCoordinates: map, isLoading, error }),
    [map, isLoading, error]
  );
}
