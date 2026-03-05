import { response } from "@/lib/response";
import { NextRequest } from "next/server";
import { verifyToken } from "@/lib/jwt";
import { db } from "@/lib/db";

export async function GET(req: NextRequest) {
  try {
    const token = req.cookies.get("auth_token")?.value;
    if (!token) {
      const res = response(401, "Token invalido");
      res.cookies.delete("auth_token");
      return res;
    }

    const payload = verifyToken(token);
    if (!payload) {
      const res = response(401, "Token invalido");
      res.cookies.delete("auth_token");
      return res;
    }

    const user = await db.usuario.findUnique({
      where: { id: payload.id },
      select: {
        id: true,
        nombre: true,
        email: true,
        puntos: true,
        saldo: true,
        rangoActual: true,
        rangoAnterior: true,
        rol: true,
        creadoEn: true,
      },
    });

    if (!user) {
      const res = response(404, "Usuario no encontrado");
      res.cookies.delete("auth_token");
      return res;
    }

    return response(200, user);
  } catch (err) {
    console.error(`Error getting current user : ${(err as Error).message}`);
    return response(500, "Ocurrió un error en el servidor");
  }
}
