// Sistema de coordenadas para ubicaciones en el plano BT
// Las coordenadas están en porcentaje (0-100) relativo al tamaño del PDF
// Estas son coordenadas de respaldo - las primarias se extraen dinámicamente del PDF

export interface Coordinates {
  x: number; // Porcentaje horizontal 
  y: number; // Porcentaje vertical
}

export const locationCoordinates: Record<string, Coordinates> = {
  // ===== ZONAS BM (Mantenimiento) =====

  "BM-A1": { x: 52.6, y: 23.5 },
  "BM-A2": { x: 56.4, y: 23.5 },
  "BM-A3": { x: 57.7, y: 23.2 },
  "BM-A4": { x: 59.2, y: 23.1 },

  "BT-AP1": { x: 59.8, y: 88.8 },
  "BT-AP2": { x: 58.5, y: 88.9 },
  "BT-AP3": { x: 57.0, y: 88.9 },
  "BT-AP4": { x: 55.4, y: 89.0 },
  "BT-AP5": { x: 54.1, y: 89.1 },
  "BT-AP6": { x: 52.4, y: 89.2 },
  "BT-AP7": { x: 50.5, y: 89.3 },
  "BM-A5": { x: 60.6, y: 23.3 },
  "BM-A6": { x: 62.0, y: 23.0 },
  "BM-A7": { x: 63.1, y: 23.0 },
  "BM-A8": { x: 64.5, y: 22.8 },

  "BM-B1": { x: 68.8, y: 19.0 },
  "BM-B2": { x: 70.1, y: 19.0 },
  "BM-B3": { x: 71.7, y: 18.9 },
  "BM-B4": { x: 72.9, y: 18.8 },
  "BM-B5": { x: 74.1, y: 18.7 },
  "BM-B6": { x: 75.3, y: 18.6 },
  "BM-B7": { x: 76.1, y: 18.6 },
  "BM-B8": { x: 77.0, y: 18.6 },
  "BM-B9": { x: 77.9, y: 18.5 },
  "BM-B10": { x: 78.6, y: 18.4 },
  "BM-B11": { x: 79.4, y: 18.5 },
  "BM-B12": { x: 80.2, y: 18.4 },
  "BM-B13": { x: 81.1, y: 18.3 },
  "BM-B14": { x: 81.9, y: 18.2 },
  "BM-B15": { x: 82.5, y: 18.2 },
  "BM-B16": { x: 82.7, y: 17.7 },
  "BM-B17": { x: 82.6, y: 17.2 },

  "BM-C": { x: 28.6, y: 14.4 },
  "BM-E": { x: 29.1, y: 19.7 },
  "BM-F": { x: 29.1, y: 22.1 },
  "BM-G": { x: 29.3, y: 24.5 },

  "BM-H1": { x: 62.7, y: 11.4 },
  "BM-H2": { x: 62.7, y: 12.0 },
  "BM-H3": { x: 63.0, y: 13.2 },
  "BM-H4": { x: 63.1, y: 13.7 },
  "BM-H5": { x: 63.2, y: 14.3 },
  "BM-H6": { x: 63.2, y: 14.9 },
  "BM-H7": { x: 63.2, y: 15.5 },
  "BM-H8": { x: 63.3, y: 16.1 },
  "BM-H9": { x: 67.6, y: 11.3 },
  "BM-H10": { x: 67.9, y: 12.2 },
  "BM-H11": { x: 66.3, y: 13.0 },
  "BM-H12": { x: 67.0, y: 13.7 },
  "BM-H13": { x: 68.1, y: 14.4 },
  "BM-H14": { x: 68.1, y: 15.3 },
  "BM-H15": { x: 83.9, y: 14.1 },
  "BM-H16": { x: 82.3, y: 14.2 },
  "BM-H17": { x: 80.5, y: 14.2 },
  "BM-H18": { x: 79.7, y: 14.6 },
  "BM-H19": { x: 78.8, y: 14.6 },
  "BM-H20": { x: 75.1, y: 14.8 },
  "BM-H21": { x: 73.4, y: 15.0 },
  "BM-H22": { x: 71.7, y: 15.1 },


  "BM-I1": { x: 85.8, y: 35.0 },
  "BM-I2": { x: 72.9, y: 30.9 },
  "BM-I3": { x: 76.7, y: 30.7 },
  "BM-I4": { x: 79.0, y: 30.5 },
  "BM-I5": { x: 81.0, y: 30.5 },

  "BM-K1": { x: 81.4, y: 28.4 },
  "BM-K2": { x: 83.7, y: 28.2 },

  // ===== ZONAS BT (Terminado) =====

  "BT-A1": { x: 44.8, y: 86.1 },
  "BT-A2": { x: 44.9, y: 87.0 },
  "BT-A3": { x: 45.1, y: 88.0 },
  "BT-A4": { x: 45.2, y: 88.9 },

 
  "BT-T1": { x: 37.9, y: 70.1 },
  "BT-T2": { x: 38.0, y: 70.9 },
  "BT-T3": { x: 38.0, y: 72.9 },
  "BT-T4": { x: 38.3, y: 75.9 },
  "BT-T5": { x: 38.4, y: 77.6 },
  "BT-T6": { x: 38.4, y: 77.7 },
  "BT-T7": { x: 38.7, y: 79.4 },
  "BT-T8": { x: 38.7, y: 80.1 },


  "BT-D": { x: 28.9, y: 17.5 },

  "BT-AE1": { x: 20.0, y: 97.8 },
  "BT-AE2": { x: 20.0, y: 95.2 },
  "BT-AE3": { x: 19.6, y: 92.5 },
  "BT-AE4": { x: 19.6, y: 91.6 },
  "BT-AE5": { x: 19.3, y: 91.0 },
  "BT-AE6": { x: 19.4, y: 90.3 },
  "BT-AE7": { x: 19.0, y: 89.8 },
  "BT-AE8": { x: 19.0, y: 89.1 },
  "BT-AE9": { x: 19.2, y: 88.1 },

  "BT-M1": { x: 50.5, y: 87.2 },
  "BT-M2": { x: 51.4, y: 87.1 },
  "BT-M3": { x: 52.2, y: 87.1 },
  "BT-M4": { x: 50.2, y: 82.2 },
  "BT-N1": { x: 54.3, y: 87.0 },
  "BT-N2": { x: 55.4, y: 86.9 },
  "BT-N3": { x: 53.7, y: 82.0 },
  "BT-N4": { x: 53.3, y: 87.0 },
  "BT-O1": { x: 57.7, y: 86.8 },
  "BT-O2": { x: 58.9, y: 86.8 },
  "BT-O3": { x: 56.1, y: 81.9 },
  "BT-O4": { x: 57.0, y: 82.0 },
  "BT-O5": { x: 58.7, y: 81.8 },
  "BT-P1": { x: 61.2, y: 86.7 },
  "BT-P2": { x: 62.4, y: 86.6 },
  "BT-P3": { x: 59.6, y: 82.0 },
  "BT-P4": { x: 60.5, y: 81.7 },
  "BT-P5": { x: 62.1, y: 81.6 },
  "BT-Q1": { x: 64.5, y: 86.5 },
  "BT-Q2": { x: 65.8, y: 86.4 },
  "BT-Q3": { x: 65.1, y: 81.5 },
  "BT-Q4": { x: 63.8, y: 81.7 },
  "BT-Q5": { x: 64.9, y: 81.4 },
  "BT-R1": { x: 66.7, y: 81.4 },
  "BT-R2": { x: 68.5, y: 81.4 },
  "BT-S1": { x: 70.2, y: 81.3 },
  "BT-S2": { x: 71.9, y: 81.2 },
  "BT-I1": { x: 61.0, y: 88.7 },
  "BT-I2": { x: 61.8, y: 88.6 },
  "BT-I3": { x: 66.3, y: 88.4 },
  "BT-J1": { x: 64.4, y: 88.6 },
  "BT-J2": { x: 65.2, y: 88.5 },
  "BT-J3": { x: 66.3, y: 88.4 },
  "BT-K1": { x: 68.2, y: 88.4 },
  "BT-K2": { x: 69.5, y: 88.3 },
  "BT-K3": { x: 68.0, y: 91.4 },
  "BT-K4": { x: 68.9, y: 91.3 },
  "BT-K5": { x: 70.0, y: 91.3 },
  "BT-L1": { x: 71.1, y: 88.2 },
  "BT-L2": { x: 72.1, y: 88.2 },
  "BT-L3": { x: 73.1, y: 88.1 },
  "BT-L4": { x: 71.9, y: 91.2 },
  "BT-L5": { x: 73.5, y: 91.1 },
  "BT-D1": { x: 58.4, y: 94.0 },
  "BT-D2": { x: 59.3, y: 93.9 },
  "BT-D3": { x: 60.4, y: 93.9 },
  "BT-E1": { x: 61.8, y: 93.8 },
  "BT-E2": { x: 62.7, y: 93.7 },
  "BT-E3": { x: 63.8, y: 93.7 },
  "BT-F1": { x: 65.3, y: 93.6 },
  "BT-F2": { x: 66.1, y: 93.6 },
  "BT-F3": { x: 67.2, y: 93.5 },
  "BT-G1": { x: 68.6, y: 93.5 },
  "BT-G2": { x: 69.5, y: 93.4 },
  "BT-G3": { x: 70.6, y: 93.4 },
  "BT-H1": { x: 72.0, y: 93.4 },
  "BT-H2": { x: 72.9, y: 93.3 },
  "BT-H3": { x: 73.9, y: 93.3 },

  "BT-AI": { x: 59.3, y: 68.9 },
  "BT-AJ": { x: 62.7, y: 68.7 },
  "BT-AK": { x: 66.1, y: 68.6 },


  "BT-AL1": { x: 49.2, y: 75.5 },
  "BT-AL2": { x: 52.6, y: 75.4 },
  "BT-AL3": { x: 53.9, y: 75.3 },
  "BT-AL4": { x: 55.1, y: 75.3 },
  "BT-AL5": { x: 57.3, y: 79.7 },
  "BT-AL6": { x: 57.1, y: 78.2 },
  "BT-AL7": { x: 56.8, y: 75.6 },
  "BT-AL8": { x: 60.0, y: 78.7 },
  "BT-AL9": { x: 59.9, y: 76.7 },
  "BT-AL10": { x: 59.9, y: 75.1 },
  "BT-AL11": { x: 62.2, y: 79.2 },
  "BT-AL12": { x: 61.8, y: 78.1 },
  "BT-AL13": { x: 61.7, y: 77.1 },
  "BT-AL14": { x: 61.9, y: 76.6 },
  "BT-AL15": { x: 61.9, y: 75.9 },
  "BT-AL16": { x: 61.8, y: 75.3 },
  "BT-AL17": { x: 65.0, y: 79.4 },
  "BT-AL18": { x: 64.9, y: 78.2 },
  "BT-AL19": { x: 64.8, y: 77.7 },
  "BT-AL20": { x: 64.7, y: 77.1 },
  "BT-AL21": { x: 64.6, y: 76.6 },
  "BT-AL22": { x: 64.5, y: 75.5 },
  "BT-AL23": { x: 66.6, y: 79.3 },
  "BT-AL24": { x: 66.4, y: 78.1 },
  "BT-AL25": { x: 66.4, y: 77.6 },

  "BT-AM1": { x: 73.7, y: 37.4 },
  "BT-AM2": { x: 76.7, y: 37.3 },
  "BT-AM3": { x: 81.2, y: 36.9 },
  "BT-AM4": { x: 71.0, y: 36.5 },
  "BT-AM5": { x: 71.1, y: 37.0 },

  "BT-U1": { x: 31.5, y: 70.6 },
  "BT-U2": { x: 31.8, y: 73.9 },
  "BT-U3": { x: 31.9, y: 74.6 },
  "BT-U4": { x: 31.8, y: 75.1 },
  "BT-U5": { x: 32.0, y: 76.2 },
  "BT-U6": { x: 32.0, y: 77.4 },
  "BT-U7": { x: 32.2, y: 78.5 },
  "BT-U8": { x: 32.4, y: 80.4 },
  "BT-U9": { x: 32.6, y: 82.9 },

  "BT-V1": { x: 26.9, y: 71.7 },
  "BT-V2": { x: 27.1, y: 73.8 },
  "BT-V3": { x: 27.1, y: 75.0 },
  "BT-V4": { x: 27.3, y: 76.9 },
  "BT-V5": { x: 27.6, y: 79.5 },
  "BT-V6": { x: 27.9, y: 82.9 },

  "BT-X1": { x: 22.1, y: 70.9 },
  "BT-X2": { x: 22.2, y: 71.5 },
  "BT-X3": { x: 22.3, y: 73.8 },
  "BT-X4": { x: 22.5, y: 76.4 },
  "BT-X5": { x: 22.8, y: 79.0 },
  "BT-X6": { x: 22.8, y: 79.8 },
  "BT-X7": { x: 22.9, y: 80.4 },
  "BT-X8": { x: 23.0, y: 81.0 },
  "BT-X9": { x: 23.1, y: 82.4 },
  "BT-X10": { x: 23.2, y: 83.7 },

  "BT-Y1": { x: 18.5, y: 85.0 },
  "BT-Y2": { x: 18.6, y: 84.4 },
  "BT-Y3": { x: 18.5, y: 83.5 },
  "BT-Y4": { x: 18.4, y: 82.3 },
  "BT-Y5": { x: 18.1, y: 81.3 },
  "BT-Y6": { x: 18.1, y: 80.1 },
  "BT-Y7": { x: 18.1, y: 78.9 },
  "BT-Y8": { x: 18.0, y: 77.7 },
  "BT-Y9": { x: 17.8, y: 75.3 },
  "BT-Y10": { x: 17.5, y: 74.0 },
  "BT-Y11": { x: 17.4, y: 71.6 },
  "BT-Y12": { x: 17.4, y: 71.0 },

  "A9": { x: 65.8, y: 18.4 },
  "A10": { x: 65.9, y: 19.4 },
  "A11": { x: 66.2, y: 20.4 },
  "A12": { x: 66.2, y: 21.6 },
  
  "S": { x: 12, y: 71 },
  "S1": { x: 12, y: 71 },
  "S2": { x: 16, y: 71 },

  "AL": { x: 8, y: 80 },
  
  // ===== COLUMNA CENTRAL (Zonas I-R) =====
 
  "I": { x: 35, y: 30 },
  "I1": { x: 35, y: 30 },
  "I2": { x: 39, y: 30 },
  "I3": { x: 43, y: 30 },
  
  "J": { x: 35, y: 37 },
  "J1": { x: 35, y: 37 },
  "J2": { x: 39, y: 37 },
  "J3": { x: 43, y: 37 },
  
  "K": { x: 35, y: 44 },
  "K1": { x: 35, y: 44 },
  "K2": { x: 39, y: 44 },
  "K3": { x: 43, y: 44 },
  "K4": { x: 47, y: 44 },
  "K5": { x: 51, y: 44 },
  
  "L": { x: 35, y: 51 },
  "L1": { x: 35, y: 51 },
  "L2": { x: 39, y: 51 },
  "L3": { x: 43, y: 51 },
  "L4": { x: 47, y: 51 },
  "L5": { x: 51, y: 51 },
  
  "M": { x: 35, y: 58 },
  "M1": { x: 35, y: 58 },
  "M2": { x: 39, y: 58 },
  "M3": { x: 43, y: 58 },
  
  "N": { x: 35, y: 65 },
  "N1": { x: 35, y: 65 },
  "N2": { x: 39, y: 65 },
  
  "O": { x: 35, y: 72 },
  "O1": { x: 35, y: 72 },
  "O2": { x: 39, y: 72 },
  
  "P": { x: 50, y: 65 },
  "P1": { x: 50, y: 65 },
  "P2": { x: 54, y: 65 },
  
  "Q": { x: 50, y: 72 },
  "Q1": { x: 50, y: 72 },
  "Q2": { x: 54, y: 72 },
  
  "R": { x: 50, y: 79 },
  "R1": { x: 50, y: 79 },
  "R2": { x: 54, y: 79 },
  
  // ===== ZONA DE RACKS (Centro-derecho) =====
  
  
  "AD": { x: 55, y: 20 },
  
  "AC": { x: 62, y: 20 },
  
  "AB": { x: 69, y: 20 },
  
  "AA": { x: 76, y: 20 },
  
  // ===== COLUMNA DERECHA (Zonas T-Z) =====
  
  "T": { x: 65, y: 75 },
  "T1": { x: 60, y: 75 },
  "T2": { x: 64, y: 75 },
  "T3": { x: 68, y: 75 },
  "T4": { x: 60, y: 80 },
  "T5": { x: 64, y: 80 },
  "T6": { x: 68, y: 80 },
  "T7": { x: 72, y: 80 },
  
  "U": { x: 75, y: 50 },
  "U1": { x: 75, y: 50 },
  "U2": { x: 79, y: 50 },
  "U3": { x: 83, y: 50 },
  
  "X": { x: 75, y: 40 },
  "X1": { x: 75, y: 40 },
  
  "Y": { x: 75, y: 35 },
  "Y1": { x: 75, y: 35 },
  
  "Z": { x: 12.1, y: 72.9 },
  "Z1": { x: 12.1, y: 72.9 },
  "Z2": { x: 12.3, y: 74.7 },
  "Z3": { x: 12.4, y: 75.5 },
  "Z4": { x: 14.0, y: 77.9 },
  "Z5": { x: 12.9, y: 80.4 },
  "Z6": { x: 12.9, y: 81.9 },
  "Z7": { x: 13.3, y: 84.2 },
  "Z8": { x: 13.4, y: 85.3 },
  "Z9": { x: 13.5, y: 86.6 },
  "Z10": { x: 13.5, y: 87.7 },
  "Z11": { x: 13.8, y: 90.1 },
  "Z12": { x: 14.1, y: 94.6 },
  "Z13": { x: 14.3, y: 96.7 },
  "Z14": { x: 14.5, y: 97.4 },
  "Z15": { x: 14.5, y: 97.9 },
  "Z16": { x: 14.6, y: 98.5 },
   
   //RACKS 1-32 
   "RACK 1": { x: 35.0, y: 92.5 },
   "RACK 2": { x: 33.6, y: 92.5 },
   "RACK 3": { x: 32.0, y: 92.5 },
   "RACK 4": { x: 31.2, y: 92.5 },
   "RACK 5": { x: 29.8, y: 92.7 },
   "RACK 6": { x: 28.4, y: 92.7 },
   "RACK 7": { x: 27.7, y: 92.8 },
   "RACK 8": { x: 26.1, y: 92.8 },
   "RACK 9": { x: 24.8, y: 92.9 },
   "RACK 10": { x: 24.1, y: 93.0 },
   "RACK 11": { x: 22.5, y: 92.9 },
   "RACK 12": { x: 21.1, y: 93.2 },
   "RACK 13": { x: 48.7, y: 70.9 },
   "RACK 14": { x: 50.3, y: 70.9 },
   "RACK 15": { x: 51.6, y: 70.9 },
   "RACK 16": { x: 52.5, y: 71.4 },
   "RACK 17": { x: 44.6, y: 78.1 },
   "RACK 18": { x: 89.7, y: 49.6 },
   "RACK 19": { x: 75.3, y: 20.7 },
   "RACK 20": { x: 75.5, y: 21.2 },
   "RACK 21": { x: 75.8, y: 23.3 },
   "RACK 22": { x: 75.6, y: 23.8 },
   "RACK 23": { x: 78.6, y: 41.0 },
   "RACK 24": { x: 75.0, y: 27.7 },
   "RACK 25": { x: 58.4, y: 71.0 },
   "RACK 26": { x: 53.6, y: 71.4 },
   "RACK 27": { x: 54.8, y: 71.3 },
   "RACK 28": { x: 55.7, y: 71.2 },
   "RACK 29": { x: 57.0, y: 71.2 },
   "RACK 30": { x: 78.0, y: 34.1 },
   "RACK 31": { x: 76.5, y: 25.7 },
   "RACK 32": { x: 74.2, y: 26.4 },
};

// Obtener las coordenadas de una ubicación
export function getCoordinatesForLocation(ubicacion: string): Coordinates | null {
  if (!ubicacion || ubicacion === "N/A") return null;
  
  const raw = ubicacion.trim();
  const firstZone = raw.split(",")[0].trim();
  
  // 1) Intentar con el nombre completo (ej: "BM-A1", "BT-AL3")
  let fullKey = firstZone.replace(/[:\s]/g, "").toUpperCase();
  fullKey = fullKey.replace(/^(B[TM])\s*-\s*/, "$1-");
  
  if (locationCoordinates[fullKey]) {
    return locationCoordinates[fullKey];
  }
  
  // 2) Si contiene RACK, buscar directamente
  if (fullKey.includes("RACK")) {
    const rackMatch = fullKey.match(/RACK\s*(\d+)/i);
    if (rackMatch) {
      const rackKey = `RACK ${rackMatch[1]}`;
      if (locationCoordinates[rackKey]) return locationCoordinates[rackKey];
    }
  }
  
  // 3) Fallback: quitar prefijo BT-/BM- y buscar sin prefijo
  const stripped = fullKey.replace(/^B[TM]-/i, "");
  if (locationCoordinates[stripped]) {
    return locationCoordinates[stripped];
  }
  
  // 4) Solo letra base 
  const letterOnly = stripped.replace(/[0-9]/g, "");
  if (letterOnly && locationCoordinates[letterOnly]) {
    return locationCoordinates[letterOnly];
  }
  
  return null;
}

// Múltiples coordenadas de una ubicación con múltiples zonas
export function getAllCoordinatesForLocation(ubicacion: string): Coordinates[] {
  if (!ubicacion || ubicacion === "N/A") return [];
  
  const zones = ubicacion.split(",").map(z => z.trim());
  const coords: Coordinates[] = [];
  
  for (const zone of zones) {
    const coord = getCoordinatesForLocation(zone);
    if (coord && !coords.some(c => c.x === coord.x && c.y === coord.y)) {
      coords.push(coord);
    }
  }
  
  return coords;
}
