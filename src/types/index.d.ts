import { BalanceRefType, Role, Status, TrashType } from "@/generated/prisma";
import { Decimal } from "@/generated/prisma/runtime/library";

export interface Paginacion {
  pagina: number;
  limite: number;
  total: number;
  totalPaginas: number;
}

export interface ApiResponse<T = unknown> {
  exito: boolean;
  mensaje: string;
  datos?: T | null;
  paginacion?: Paginacion;
  error?: unknown;
}

export interface Usuario {
  id: string;
  email: string;
  nombre: string;
  rol: Role;
}

export interface DatosUsuario {
  nombre: string;
  id: string;
  email: string;
  puntos: number;
  saldo: string;
  rangoActual: number | null;
  rangoAnterior: number | null;
  rol: Role;
  creadoEn: Date;
}

// ======================== interface rutas tabla de clasificación ========================
export interface DatosClasificacion {
  usuarios: {
    nombre: string;
    id: string;
    puntos: number;
    rangoActual: number | null;
  }[];
  yo:
    | {
        nombre: string;
        id: string;
        puntos: number;
        rangoActual: number | null;
      }
    | undefined;
}

export interface AdminAnalyticData {
  totalUsuarios: number;
  totalOperarios: number;
  totalTransacciones: number;
  totalBasura: {
    tipo: TrashType;
    total: number;
  }[];
  transaccionesPorMes: {
    mes: number;
    anio: number;
    cantidad: number;
  }[];
  estadoTransacciones: {
    aprobadas: number;
    rechazadas: number;
  };
}

export interface DatosUsuarioAdmin {
  id: string;
  email: string;
  nombre: string;
  creadoEn: Date;
}

// ======================== interface rutas de Basura ========================
export interface DatosPreparacionBasura {
  idCarga: string;
  firma: string;
  expiraEn: number;
}

export interface ItemBasura {
  tipoBasura: TrashType;
  peso: number;
  puntos: number;
}

interface HistorialBasura {
  estado: Status;
  firma: string;
  id: string;
  creadoEn: Date;
  usuario: {
    nombre: string;
    id: string;
  };
  operario: {
    nombre: string;
    id: string;
  } | null;
  items: ItemBasura[];
}

export type DatosHistorialBasura = HistorialBasura[];

export interface DatosEnvioBasura {
  id: string;
  estado: Status;
  creadoEn: Date;
  firma: string;
  operario: {
    nombre: string;
    id: string;
  } | null;
  items: {
    tipoBasura: TrashType;
    peso: number;
    id: string;
    puntos: number;
    idDepositoBasura: string;
  }[];
  totalPuntos: number;
  totalPeso: number;
}

export interface CargaBasura {
  usuario: {
    id: string;
    nombre: string;
  };
  basura: {
    tipoBasura: TrashType;
    peso: number;
  }[];
  timestamp: number;
  expiraEn: number;
}

export interface DatosVerificacionBasura {
  carga: {
    usuario: {
      id: string;
      nombre: string;
    };
    basura: {
      tipoBasura: TrashType;
      peso: number;
    }[];
    timestamp: number;
    expiraEn: number;
    idCarga: string;
  };
  firma: string;
}

// saldo
interface HistorialSaldo {
  id: string;
  creadoEn: Date;
  monto: Decimal;
  motivo: string;
  tipoReferencia: BalanceRefType;
  idReferencia: string | null;
}

export type DatosHistorialSaldo = HistorialSaldo[];