import { db } from "@/lib/db";
import { verifyToken } from "@/lib/jwt";
import { response } from "@/lib/response";
import { NextRequest } from "next/server";
import { validate } from "@/lib/validate";
import { updateUserSchema } from "@/schemas/user-schema";

export async function PUT(req: NextRequest) {
  try {
    const token = req.cookies.get("auth_token")?.value;
    if (!token) return response(401, "Unauthorized");

    const session = verifyToken(token);
    if (!session) return response(401, "Token inválido");

    const data = await req.json();

    console.log(data);

    const validated = await validate(updateUserSchema, data);
    if (!validated.success) {
      return response(400, validated.error);
    }

    const { name, email } = validated.data;

    // Check if email is being updated and if it already exists for another user
    if (email) {
      const isEmailExist = await db.usuario.count({
        where: {
          email,
          NOT: { id: session.id },
        },
      });

      if (isEmailExist) return response(400, "El correo electrónico ya está registrado");
    }

    await db.usuario.update({
      where: { id: session.id },
      data: {
        ...(name && { name }),
        ...(email && { email }),
      },
    });

    return response(200, "Perfil usuario actualizado");
  } catch (err) {
    console.error(`Error updating user : ${(err as Error).message}`);
    return response(500, "Server error");
  }
}
