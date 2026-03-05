import { db } from "@/lib/db";
import { getUserFromSession } from "@/lib/session";
import { response } from "@/lib/response";
import { APP_ENV } from "@/lib/config";
import { NextRequest } from "next/server";
import { registerSchema } from "@/schemas/auth-schema";
import { validate } from "@/lib/validate";
import bcrypt from "bcryptjs";

export async function GET(request: Request) {
  try {
    const usuario = await getUserFromSession();

    if (!usuario || usuario.role !== "ADMIN") {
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

    let usuarios;
    let total;

    if (q) {
      const keywords = q
        .split(" ")
        .filter(Boolean)
        .map((k) => `%${k}%`);

      const conditions = keywords
        .map((_, i) => `(name ILIKE $${i + 1} OR email ILIKE $${i + 1})`)
        .join(" AND ");

      const values = [...keywords];

      // Query data
      usuarios = await db.$queryRawUnsafe(
        `
        SELECT id, nombre, email, "creadoEn"
        FROM "User"
        WHERE role = 'USUARIO'
        AND ${conditions}
        ORDER BY "creadoEn" DESC
        LIMIT ${limit} OFFSET ${offset}
      `,
        ...values,
      );

      // Query total
      const totalResult = await db.$queryRawUnsafe<{ count: bigint }[]>(
        `
        SELECT COUNT(*) as count
        FROM "User"
        WHERE role = 'USUARIO'
        AND ${conditions}
      `,
        ...values,
      );

      total = Number(totalResult[0].count);
    } else {
      const [usuariosResult, totalResult] = await Promise.all([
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

      usuarios = usuariosResult;
      total = totalResult;
    }

    return response(200, usuarios, {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit) || 1,
    });
  } catch (error) {
    console.error("Error in admin/usuario GET:", error);

    const errorMessage =
      APP_ENV === "development"
        ? `Database error: ${error instanceof Error ? error.message : "Unknown error"}`
        : "Ocurrió un error al obtener los datos del usuario";

    return response(500, errorMessage);
  }
}

export async function POST(req: NextRequest) {
  const sessionUser = await getUserFromSession();

  if (!sessionUser || sessionUser.role !== "ADMIN") {
    return response(401, "Unauthorized");
  }

  try {
    const data = await req.json();

    const validated = await validate(registerSchema, data);
    if (!validated.success) {
      return response(400, validated.error);
    }

    const { name, email, password } = validated.data;

    const isUserExist = await db.usuario.findUnique({
      where: { email: email.toLowerCase() },
    });

    if (isUserExist) return response(400, "El usuario ya está registrado");

    const SALT_ROUNDS = 12;
    const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);

    // Crear cuenta de USUARIO
    const newUser = await db.usuario.create({
      data: {
        nombre: name.trim(),
        email: email.toLowerCase(),
        contrasena: hashedPassword,
        rol: "USUARIO",
        puntos: 0,
      },
      select: {
        id: true,
        nombre: true,
        email: true,
        rol: true,
        creadoEn: true,
      },
    });

    return response(201, newUser);
  } catch (err) {
    console.error(`error : ${(err as Error).message}`);
    return response(500, "Ocurrió un error al crear el usuario");
  }
}
