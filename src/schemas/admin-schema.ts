import z from "zod";

export const UserUpdateSchema = z.object({
  name: z.string().min(1, "El nombre no puede estar vacío").optional(),
  email: z.email("Correo electrónico no válido").optional(),
});

export const operariosUpdateSchema = z.object({
  name: z.string().min(1, "El nombre no puede estar vacío").optional(),
  email: z.email("Correo electrónico no válido").optional(),
});
