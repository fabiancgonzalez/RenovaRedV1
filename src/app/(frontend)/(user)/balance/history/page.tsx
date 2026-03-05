"use client";

import Footer from "@/components/Footer";
import RootLayout from "@/components/layouts/RootLayout";
import Pagination from "@/components/Pagination";
import SimpleNavbar from "@/components/SimpleNavbar";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { withSuspense } from "@/hoc/withSuspense";
import { usePagination } from "@/hooks/usePagination";
import { HistorialSaldo } from "@/types";
import * as React from "react";

export default withSuspense(BalanceHistoryPage);

function BalanceHistoryPage() {
  const { data, pagination, handlePageChange } =
    usePagination<HistorialSaldo[]>({
      apiEndpoint: "/api/balance/history",
    });

  return (
    <RootLayout
      header={<SimpleNavbar backTo="/dashboard" />}
      footer={<Footer />}
    >
      <section className="grid space-y-6">
        <div>
          <h3 className="text-2xl font-semibold">Historial de saldo</h3>
          <p className="text-muted-foreground text-sm">
            Todas tus transacciones de saldo están registradas aquí, incluyendo incrementos y
            decrementos de saldo.
          </p>
        </div>

        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>ID</TableHead>
                <TableHead>Cantidad</TableHead>
                <TableHead>Razón</TableHead>
                <TableHead>Tipo de referencia</TableHead>
                <TableHead>Ref ID</TableHead>
                <TableHead>Fecha</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {Array.isArray(data) && data.length > 0 ? (
                data.map((tx) => (
                  <TableRow key={tx.id}>
                    <TableCell>
                      <span className="block max-w-20 truncate overflow-hidden text-ellipsis whitespace-nowrap">
                        {tx.id}
                      </span>
                    </TableCell>
                    <TableCell
                      className={
                        Number(tx.monto) > 0
                          ? "text-primary"
                          : "text-destructive"
                      }
                    >
                      {Number(tx.monto) > 0 ? "+" : ""}
                      {Number(tx.monto).toLocaleString("id-ID")}
                    </TableCell>
                    <TableCell>{tx.motivo}</TableCell>
                    <TableCell>
                      <Badge variant="secondary">{tx.tipoReferencia }</Badge>
                    </TableCell>
                    <TableCell>{tx.idReferencia ?? "-"}</TableCell>
                    <TableCell>
                      {new Date(tx.creadoEn).toLocaleString("id-ID")}
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell
                    colSpan={6}
                    className="text-muted-foreground p-6 text-center"
                  >
                    No hay historial de saldo
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>

        <div className="flex items-center justify-center">
          <Pagination
            currentPage={pagination?.pagina || 1}
            totalPages={pagination?.totalPaginas || 1}
            onPageChange={handlePageChange}
          />
        </div>
      </section>
    </RootLayout>
  );
}
