import z from "zod";

export const registerSchema = z
  .object({
    name: z
      .string()
      .min(2, "Nombre mínimo 2 caracteres")
      .max(50, "Nombre máximo 50 caracteres"),
    email: z.email("Formato de correo electrónico no válido"),
    password: z
      .string()
      .min(6, "Contraseña mínima 6 caracteres")
      .max(100, "Contraseña demasiado larga"),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "La confirmación de contraseña no coincide",
  });

export const loginSchema = z.object({
  email: z.email("Formato de correo electrónico no válido"),
  password: z.string().min(1, "La contraseña no puede estar vacía"),
});

export const changePasswordSchema = z
  .object({
    oldPassword: z.string().min(6, "La contraseña antigua es obligatoria"),
    newPassword: z.string().min(6, "Nueva contraseña mínimo 6 caracteres"),
    confirmNewPassword: z.string(),
  })
  .refine((data) => data.newPassword === data.confirmNewPassword, {
    message: "La confirmación de la nueva contraseña no coincide",
    path: ["confirmNewPassword"],
  });
