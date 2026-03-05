import { AdminAnalyticData } from "@/types";

export const MOCK_ADMIN_DASHBOARD_DATA: AdminAnalyticData = {
 totalUsuarios: 150,
  totalOperarios: 10,
  totalTransacciones: 65,
  totalBasura: [
    { tipo: "PLASTICO", total: 120 },
    { tipo: "PAPEL", total: 90 },
    { tipo: "METAL", total: 30 },
    { tipo: "ORGANICO", total: 50 },
    { tipo: "OTRO", total: 80 },
  ],
  transaccionesPorMes: [
    { mes: 8, anio: 2024, cantidad: 120 },
    { mes: 9, anio: 2024, cantidad: 140 },
    { mes: 10, anio: 2024, cantidad: 135 },
    { mes: 11, anio: 2024, cantidad: 160 },
    { mes: 12, anio: 2024, cantidad: 180 },
    { mes: 1, anio: 2025, cantidad: 200 },
    { mes: 2, anio: 2025, cantidad: 190 },
    { mes: 3, anio: 2025, cantidad: 220 },
    { mes: 4, anio: 2025, cantidad: 250 },
    { mes: 5, anio: 2025, cantidad: 270 },
    { mes: 6, anio: 2025, cantidad: 260 },
    { mes: 7, anio: 2025, cantidad: 300 },
    { mes: 8, anio: 2025, cantidad: 290 },
    { mes: 9, anio: 2025, cantidad: 420 },
    { mes: 10, anio: 2025, cantidad: 320 },
    { mes: 11, anio: 2025, cantidad: 390 },
  ],
  estadoTransacciones: {
    aprobadas: 42,
    rechazadas: 8,
  },
};
