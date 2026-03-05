import { TipoBasura } from "@/generated/prisma";

// El código QR solo es válido 10 minutos
export const QR_CODE_EXPIRATION = 600_000; // 10 minutes

// Puntos por kg para cada tipo de basura (ajustado al precio medio del mercado)
export const POINTS_PER_KG: Record<TipoBasura, number> = {
  PLASTICO: 10, // Plástico de valor medio
  PAPEL: 5, // Papel alrededor de la mitad del valor del plástico
  METAL: 25, // El metal tiene un valor muy alto
  ORGANICO: 2, // Orgánico de bajo valor
  OTRO: 1, // Otros difíciles de reciclar
};

// Conversion rate: 1 point = Rp 50
export const POINTS_TO_RUPIAH = 50;

// Peso mínimo (kg) por transacción
export const MIN_WEIGHT = 0.1;

// Peso máximo (kg) por transacción
export const MAX_WEIGHT = 20;
