import { z } from "zod";
import {TipoBasura, Estado } from "@/generated/prisma";

export const prepareDepositTrashSchema = z.object({
  trash: z.array(
    z.object({
      trashType: z.enum(TipoBasura, "Tipo de basura no válido"),
      weight: z
        .number("El peso debe ser un número")
        .positive("El peso debe ser mayor a 0"),
    }),
  ),
});

export const verifyDepositTrashSchema = z.object({
  payloadId: z
    .string()
    .min(10, "El ID de carga debe tener 10 caracteres")
    .max(10, "El ID de carga debe tener 10 caracteres"),
  signature: z.string().min(10, "La firma mínima 10 caracteres"),
});

export const submitDepositTrashSchema = z.object({
  payloadId: z.string().min(10, "ID mínimo 10 caracteres"),
  userId: z.string().min(1, "El ID de usuario es obligatorio"),
  trash: z
    .array(
      z.object({
        trashType: z.enum(TipoBasura, "Tipo de basura no válido"),
        weight: z
          .number("El peso debe ser un número")
          .positive("El peso debe ser mayor a 0"),
      }),
    )
    .min(1, "Se requiere al menos un dato de basura"),
  signature: z.string().min(10, "La firma mínima 10 caracteres"),
  status: z.enum(Estado, "Estado de la transacción no válido"),
});
