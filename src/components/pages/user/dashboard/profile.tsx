"use client";

import * as React from "react";
import Image from "next/image";
import {
  ChevronDown,
  ChevronUp,
  Clock,
  CreditCard,
  Eye,
  EyeOff,
  Info,
  Minus,
  Trophy,
  Upload,
} from "lucide-react";

import { Avatar, AvatarImage } from "@/components/ui/avatar";
import { Card } from "@/components/ui/card";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import EditProfileDialog from "./profileEdit";
import ChangePasswordDialog from "./changePassword";

import { useFetch } from "@/hooks/useFetch";
import { DatosUsuario } from "@/types";
import { formatOrdinalNumber } from "@/lib/utils";
import { useAppActions, useIsBalanceVisible } from "@/stores/app-store";
import Link from "next/link";

export default function ProfileSection() {
  const { data: user, fetch: refetchUser } = useFetch<DatosUsuario>({
    url: "/api/users/me",
    fetcherParams: {
      method: "get",
      config: {
        withCredentials: true,
      },
    },
    immediate: true,
  });

  const isBalanceVisible = useIsBalanceVisible();
  const { toggleBalanceVisibility } = useAppActions();

  return (
    <section>
      <Card className="w-full max-w-none gap-0 overflow-hidden p-0">
        <div className="w-full">
          <Image
            src="/banner.png"
            alt="banner"
            width={960}
            height={200}
            priority
            className="h-32 w-full object-cover sm:h-40 md:h-48"
          />
        </div>

        {/* profile */}
        <div className="space-y-4 px-4 py-6 sm:px-8 md:px-12 md:py-8 lg:space-y-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:justify-between">
            {/* user info */}
            <div className="flex flex-col gap-4 lg:flex-row lg:gap-x-6">
              <div className="relative w-fit -translate-y-8 sm:-translate-y-12 md:-translate-y-16">
                <Avatar className="h-20 w-20 sm:h-24 sm:w-24 md:h-32 md:w-32">
                  <AvatarImage src="/avatar.png" alt="User Avatar" />
                </Avatar>
              </div>

              <div className="-mt-8 space-y-1 sm:-mt-12 md:-mt-16 lg:mt-0">
                <div>
                  <div className="flex max-w-full items-center gap-3">
                    <h2 className="text-primary line-clamp-2 max-w-[12rem] text-xl font-semibold sm:max-w-[16rem] sm:text-2xl">
                      {user?.nombre}
                    </h2>
                    <div className="bg-muted-foreground h-6 w-px" />
                    <p className="text-muted-foreground whitespace-nowrap">
                      {user?.puntos ?? "-"} pts
                    </p>
                  </div>
                  <p className="text-muted-foreground text-sm">
                    {user?.email ?? "-"}
                  </p>
                </div>

                <div>
                  <p className="flex items-center gap-x-1">
                    Balance actual
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Info className="h-4 w-4" />
                      </TooltipTrigger>
                      <TooltipContent className="max-w-48 text-center">
                        <p>cantidad de saldo acumulado</p>
                      </TooltipContent>
                    </Tooltip>
                  </p>
                  <div className="relative flex items-center gap-2">
                    <span
                      className={`text-muted-foreground block overflow-hidden text-sm text-ellipsis whitespace-nowrap transition-all duration-300`}
                      style={{
                        maxWidth: isBalanceVisible ? "8rem" : "4rem",
                      }}
                    >
                      {isBalanceVisible
                        ? user?.saldo != null
                          ? new Intl.NumberFormat("id-ID", {
                              style: "currency",
                              currency: "IDR",
                            }).format(Number(user.saldo))
                          : "0"
                        : "******"}
                    </span>

                    <button
                      type="button"
                      aria-label={
                        isBalanceVisible
                          ? "Ocultar saldo"
                          : "Mostrar saldo"
                      }
                      onClick={toggleBalanceVisibility}
                      className="text-muted-foreground hover:text-primary flex-shrink-0 transition-colors duration-200"
                    >
                      {isBalanceVisible ? (
                        <EyeOff size={14} />
                      ) : (
                        <Eye size={14} />
                      )}
                    </button>
                  </div>
                </div>
                <div>
                  <p className="flex items-center gap-x-1">
                    Tu posición
                    <Trophy className="h-4 w-4" />
                  </p>
                  <div className="text-muted-foreground flex items-center gap-x-1 text-sm">
                    {user?.rangoActual
                      ? formatOrdinalNumber(user.rangoActual)
                      : "-"}
                    <Tooltip>
                      <TooltipTrigger asChild>
                        {typeof user?.rangoActual === "number" &&
                        typeof user?.rangoAnterior === "number" ? (
                          user.rangoActual < user.rangoAnterior ? (
                            <ChevronUp className="text-primary h-4 w-4" />
                          ) : user.rangoActual > user.rangoAnterior ? (
                            <ChevronDown className="text-destructive h-4 w-4" />
                          ) : (
                            <Minus className="text-muted-foreground h-4 w-4" />
                          )
                        ) : (
                          <Info className="text-muted-foreground h-4 w-4" />
                        )}
                      </TooltipTrigger>
                      <TooltipContent className="max-w-48 text-center">
                        <p>
                          {typeof user?.rangoActual === "number" &&
                          typeof user?.rangoAnterior === "number"
                            ? user.rangoActual < user.rangoAnterior
                              ? "Tu posición sube"
                              : user.rangoActual > user.rangoAnterior
                                ? "Tu posición baja"
                                : "Tu posición no cambió"
                            : "Datos de clasificación no disponibles"}
                        </p>
                      </TooltipContent>
                    </Tooltip>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex w-full gap-3 sm:w-auto">
              {user && (
                <>
                  <ChangePasswordDialog />
                  <EditProfileDialog user={user} onSuccess={refetchUser} />
                </>
              )}
            </div>
          </div>

          {/* content */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <Link href="/trash/deposit" passHref>
              <Card className="hover:border-primary flex h-full cursor-pointer flex-col items-center justify-center gap-2 p-6 transition-all duration-300 hover:shadow-[0_0_10px_4px_rgba(166,255,0,0.4)]">
                <Upload className="text-primary h-12 w-12" />
                <h3 className="text-primary text-center text-lg font-semibold">
                  Depositar basura
                </h3>
                <p className="text-muted-foreground text-center text-sm">
                  Introduce los datos de basura de los ciudadanos para verificar
                </p>
              </Card>
            </Link>

            <Link href="/trash/history" passHref>
              <Card className="hover:border-primary flex h-full cursor-pointer flex-col items-center justify-center gap-2 p-6 transition-all duration-300 hover:shadow-[0_0_10px_4px_rgba(166,255,0,0.4)]">
                <Clock className="text-primary h-12 w-12" />
                <h3 className="text-primary text-center text-lg font-semibold">
                  Historial de depósitos
                </h3>
                <p className="text-muted-foreground text-center text-sm">
                  Ver el historial de verificación y depósitos de basura
                </p>
              </Card>
            </Link>

            <Link href="/balance/history" passHref>
              <Card className="hover:border-primary flex h-full cursor-pointer flex-col items-center justify-center gap-2 p-6 transition-all duration-300 hover:shadow-[0_0_10px_4px_rgba(166,255,0,0.4)]">
                <Clock className="text-primary h-12 w-12" />
                <h3 className="text-primary text-center text-lg font-semibold">
                  Historial de transacciones de saldo
                </h3>
                <p className="text-muted-foreground text-center text-sm">
                  Ver historial de transacciones de saldo del usuario
                </p>
              </Card>
            </Link>
            <Link href="/withdraw" passHref>
              <Card className="hover:border-primary flex h-full cursor-pointer flex-col items-center justify-center gap-2 p-6 transition-all duration-300 hover:shadow-[0_0_10px_4px_rgba(166,255,0,0.4)]">
                <CreditCard className="text-primary h-12 w-12" />
                <h3 className="text-primary text-center text-lg font-semibold">
                  Withdraw
                </h3>
                <p className="text-muted-foreground text-center text-sm">
                  Procesar retiros de saldo del usuario
                </p>
              </Card>
            </Link>
          </div>
        </div>
      </Card>
    </section>
  );
}
