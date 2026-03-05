import { db } from "@/lib/db";
import { getUserFromSession } from "@/lib/session";
import { response } from "@/lib/response";
import { Rol, Estado, EstadoRetiro } from "@/generated/prisma/client";
import { convertBigInt } from "@/lib/utils";

export async function GET() {
  try {
    const usuario = await getUserFromSession();
    if (!usuario || usuario.rol !== Rol.ADMIN) {
      return response(401, "No tienes acceso");
    }

const [
  totalUser,
  totalOperarios,
 totalTransacciones,
  totalBasuraGrupoEstado,
  transaccionesPorMes,
  estadoRetiro,
] = await Promise.all([
  db.usuario.count({ where: { rol: Rol.USUARIO } }),
  db.usuario.count({ where: { rol: Rol.OPERARIO } }),
  db.depositoBasura.count(),
  db.depositoBasura.groupBy({
    by: ["estado"],
    _count: { _all: true },
  }),
  db.itemDepositoBasura.groupBy({
    by: ["tipoBasura"],
    where: { deposito: { estado: Estado.APROBADO } },
    _sum: { peso: true },
  }) as any,
    
  db.$queryRaw<{ mes: number; año: number; suma: number }[]>`
    SELECT 
      EXTRACT(MONTH FROM "creadoEn") AS mes,
      EXTRACT(YEAR FROM "creadoEn") AS año,
      COUNT(*) AS suma
    FROM "DepositoBasura"
    GROUP BY mes, año
    ORDER BY año ASC, mes ASC;
  `,
]);

     const estadoTransacciones = {
      aprobadas: 0,
      rechazadas: 0,
    };

    for (const grupo of totalBasuraGrupoEstado) {
      if (grupo.estado === Estado.APROBADO) {
        estadoTransacciones.aprobadas = grupo._count._all;
      } else if (grupo.estado === Estado.RECHAZADO) {
        estadoTransacciones.rechazadas = grupo._count._all;
      }
    }

    const totalBasura = transaccionesPorMes.map((item: { tipoBasura: string; _sum: { peso: number | null } }) => ({
      tipo: item.tipoBasura,
      total: item._sum.peso ?? 0,
    }));

    return response(
      200,
      convertBigInt({
        totalUsuarios: totalUser,
        totalOperarios,
        totalTransacciones,
        totalBasura,
        transaccionesPorMes,
        estadoTransacciones,
      }),
    );
  } catch (err) {
    console.error("Error GET /admin/analytics:", err);
    return response(500, "Error al cargar estadísticas");
  }
}
