import { db } from "@/lib/db";
import { getUserFromSession } from "@/lib/session";
import { response } from "@/lib/response";
import { APP_ENV } from "@/lib/config";

export async function GET(request: Request) {
  try {
    const sessionUser = await getUserFromSession();

    if (!sessionUser || sessionUser.role !== "ADMIN") {
      return response(401, "No tienes acceso");
    }

    const { searchParams } = new URL(request.url);
    const q = searchParams.get("q")?.trim() || "";
    const page = Math.max(1, parseInt(searchParams.get("page") || "1", 10));
    const limit = Math.min(
      100,
      Math.max(1, parseInt(searchParams.get("limit") || "10", 10)),
    );
    const offset = (page - 1) * limit;

    let users;
    let total;

    if (q) {
      const keywords = q
        .split(" ")
        .filter(Boolean)
        .map((k) => `%${k}%`);

      const conditions = keywords
        .map((_, i) => `(name ILIKE $${i + 1} OR email ILIKE $${i + 1})`)
        .join(" AND ");

      users = await db.$queryRawUnsafe(
        `
        SELECT id, nombre, email, "creadoEn"
        FROM "Usuario"
        WHERE rol = 'USUARIO'
        AND ${conditions}
        ORDER BY "creadoEn" DESC
        LIMIT ${limit} OFFSET ${offset}
      `,
        ...keywords,
      );

      const totalResult = await db.$queryRawUnsafe<{ count: bigint }[]>(
        `
        SELECT COUNT(*) as count
        FROM "Usuario"
        WHERE rol = 'USUARIO'
        AND ${conditions}
      `,
        ...keywords,
      );

      total = Number(totalResult[0].count);
    } else {
      const [userResult, totalResult] = await Promise.all([
        db.usuario.findMany({
          where: { rol: "USUARIO" },
          select: {
            id: true,
            nombre: true,
            email: true,
            creadoEn: true,
          },
          orderBy: { creadoEn: "desc" },
          skip: offset,
          take: limit,
        }),
        db.usuario.count({ where: { rol: "USUARIO" } }),
      ]);

      users = userResult;
      total = totalResult;
    }

    return response(200, users, {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit) || 1,
    });
  } catch (error) {
    console.error("Error in admin/user GET:", error);

    const errorMessage =
      APP_ENV === "development"
        ? `Database error: ${error instanceof Error ? error.message : "Unknown error"}`
        : "Ocurrió un error al obtener los datos del usuario";

    return response(500, errorMessage);
  }
}
