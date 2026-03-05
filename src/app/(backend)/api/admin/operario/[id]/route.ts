import { NextRequest } from "next/server";
import { db } from "@/lib/db";
import { response } from "@/lib/response";
import { getUserFromSession } from "@/lib/session";
import { validate } from "@/lib/validate";
import { operariosUpdateSchema } from "@/schemas/admin-schema";

export async function GET(
  _: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) 
{

  const sessionUser = await getUserFromSession();

  if (!sessionUser || sessionUser.role !== "ADMIN") {
      return response(401, "No autorizado");
  }

  try {
    const { id } = await params;

    const operario = await db.usuario.findFirst({
      where: {
        id,
        rol: "OPERARIO",
      },
      select: {
        id: true,
        nombre: true,
        email: true,
        rol: true,
      },
    });

    if (!operario) {
      return response(404, "Operario no encontrado");
    }

    return response(200, operario);
  } catch (error) {
    console.error("Error fetching operario:", error);
    return response(500, "Ocurrió un error al obtener los datos del operario");
  }
}

export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const sessionUser = await getUserFromSession();

  if (!sessionUser || sessionUser.role !== "ADMIN") {
    return response(401, "No autorizado");
  }

  try {
    const { id } = await params;
    const data = await req.json();

    const validated = await validate(operariosUpdateSchema, data);

    if (!validated.success) {
      return response(400, validated.error);
    }

    const updated = await db.usuario.update({
      where: { id },
      data: validated.data,
      select: {
        id: true,
        nombre: true,
        email: true,
      },
    });

    return response(200, updated);
  } catch (error) {
    console.error("Error updating operario:", error);

    return response(500, "Error al actualizar los datos del operario");
  }
}

export async function DELETE(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const sessionUser = await getUserFromSession();

  if (!sessionUser || sessionUser.role !== "ADMIN") {
    return response(401, "No autorizado");
  }

  try {
    const { id } = await params;

    const user = await db.usuario.findUnique({ where: { id } });

    if (!user) {
      return response(404, "Operario no encontrado");
    }

    if (user.rol !== "OPERARIO") {
      return response(403, "Solo usuarios con rol: OPERARIO pueden ser eliminados");
    }

    await db.usuario.delete({ where: { id } });

    return response(200, "Operario eliminado con éxito");
  } catch (error) {
    console.error("Error deleting operario:", error);

    return response(500, "Ocurrió un error al eliminar el operario");
  }
}
