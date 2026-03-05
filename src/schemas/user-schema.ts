import { z } from "zod";

export const updateUserSchema = z
  .object({
    name: z
      .string()
      .transform((val) => (val.trim() === "" ? undefined : val.trim()))
      .optional()
      .refine((val) => !val || val.length >= 2, {
        message: "Nombre mínimo 2 caracteres",
      })
      .refine((val) => !val || val.length <= 50, {
        message: "Nombre máximo 50 caracteres",
      }),

    email: z
      .string()
      .transform((val) => (val.trim() === "" ? undefined : val.trim()))
      .optional()
      .refine((val) => !val || z.email().safeParse(val).success, {
        message: "Formato de correo electrónico no válido",
      }),
  })
  .refine((data) => data.name !== undefined || data.email !== undefined, {
    message: "Complete al menos uno: Nombre o correo electrónico",
    path: ["name"],
  });
