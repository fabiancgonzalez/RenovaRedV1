import { db } from "@/lib/db";
import { getUserFromSession } from "@/lib/session";
import { response } from "@/lib/response";
import { NextRequest } from "next/server";

export async function GET(req: NextRequest) {
  try {
    const user = await getUserFromSession();

    const searchParams = req.nextUrl.searchParams;
    const page = Number(searchParams.get("page") ?? "1");
    const limit = 50;
    const offset = (page - 1) * limit;

    const total = await db.usuario.count({
      where: { rol: "USUARIO", rangoActual: { not: null } },
    });

    const totalPages = Math.ceil(total / limit);

    const leaderboard = await db.usuario.findMany({
      where: { rol: "USUARIO", rangoActual: { not: null } },
      orderBy: { rangoActual: "asc" },
      skip: offset,
      take: limit,
      select: {
        id: true,
        nombre: true,
        puntos: true,
       rangoActual: true,
      },
    });

    let me = undefined;

    if (user && user.rol=== "USUARIO") {
      const currentUser = await db.usuario.findUnique({
        where: { id: user.id },
        select: {
          id: true,
          nombre: true,
          puntos: true,
          rangoActual: true,
        },
      });

      me = currentUser || undefined;
    }

    return response(
      200,
      {
        users: leaderboard,
        me,
      },
      {
        limit,
        page,
        total,
        totalPages,
      },
    );
  } catch (err) {
    console.error("Leaderboard error:", err);
    return response(500, "Ocurrió un error al cargar el ranking");
  }
}
