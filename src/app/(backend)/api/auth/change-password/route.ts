import { NextRequest } from "next/server";
import bcrypt from "bcryptjs";
import { db } from "@/lib/db";
import { response } from "@/lib/response";
import { verifyToken } from "@/lib/jwt";
import { validate } from "@/lib/validate";
import { changePasswordSchema } from "@/schemas/auth-schema";

export async function POST(req: NextRequest) {
  try {
    const token = req.cookies.get("auth_token")?.value;
    if (!token) return response(401, "Unauthorized");

    const session = verifyToken(token);
    if (!session) return response(401, "Unauthorized");

    const data = await req.json();

    const validated = await validate(changePasswordSchema, data);

    if (!validated.success) {
      return response(400, validated.error);
    }

    const { oldPassword, newPassword } = validated.data;

    if (oldPassword === newPassword)
      return response(
        400,
        "La nueva contraseña no puede ser igual a la anterior",
      );

    const user = await db.usuario.findUnique({
      where: { id: session.id },
    });

    if (!user) return response(404, "usuario no encontrado");

    const isMatch = await bcrypt.compare(oldPassword, user.contrasena);
    if (!isMatch) return response(400, "La contraseña antigua es incorrecta");

    const hashed = await bcrypt.hash(newPassword, 12);

    await db.usuario.update({
      where: { id: user.id },
      data: { contrasena: hashed },
    });

    return response(200, "La contraseña se ha actualizado correctamente");
  } catch (err) {
    console.error(err);
    return response(500, "Ocurrió un error en el servidor");
  }
}
