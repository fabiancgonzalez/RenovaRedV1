"use client";

import * as React from "react";
import Footer from "@/components/Footer";
import RootLayout from "@/components/layouts/RootLayout";
import Navbar from "@/components/Navbar";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Usuario } from "@/types";
import { Card } from "@/components/ui/card";
import { EditoperariosDialog } from "@/components/pages/admin/operarios/editOperarios";
import { DeleteoperariosDialog } from "@/components/pages/admin/operarios/deleteOperarios";
import { AddoperariosDialog } from "@/components/pages/admin/operarios/addOperarios";
import Pagination from "@/components/Pagination";
import { Input } from "@/components/ui/input";
import { useSearch } from "@/hooks/useSearch";
import { withSuspense } from "@/hoc/withSuspense";

export default withSuspense(operarios);

function operarios() {
  const {
    data: operarios,
    pagination,
    searchInput,
    handleSearchInputChange,
    handlePageChange,
    refreshData,
  } = useSearch<(Usuario & { createdAt: Date })[]>({
    apiEndpoint: "/api/admin/operarios",
    loadingKey: "admin-operarios",
    debounceMs: 500,
  });

  const handleoperariosUpdate = React.useCallback(() => {
    refreshData();
  }, [refreshData]);

  const handleoperariosDelete = React.useCallback(() => {
    refreshData();
  }, [refreshData]);

  return (
    <RootLayout header={<Navbar />} footer={<Footer />}>
      <section className="space-y-6 px-4 py-6 md:px-8">
        <div>
          <h3 className="text-xl font-semibold md:text-2xl">Lista de operarios</h3>
          <p className="text-muted-foreground text-sm md:text-base">
            Gestiona los datos de los operarios registrados en el sistema. Ve información
            de la cuenta, modifica datos del operario o elimina operarios si es necesario.
          </p>
        </div>

        <Card className="gap-3 p-6 shadow-[0_0_10px_4px_rgba(166,255,0,0.4)]">
          <div className="grid w-full gap-3 md:flex md:justify-between">
            {/* Search Input */}
            <form
              className="flex w-full items-center gap-2"
              onSubmit={(e) => e.preventDefault()}
            >
              <Input
                placeholder="Buscar nombre o correo..."
                value={searchInput}
                onChange={handleSearchInputChange}
                className="w-full max-w-md"
              />
            </form>
            <AddoperariosDialog onSuccess={handleoperariosUpdate} />
          </div>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>ID</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Nombre</TableHead>
                <TableHead>Fecha</TableHead>
                <TableHead>Acciones</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {operarios?.map((user) => (
                <TableRow key={user.id}>
                  <TableCell>
                    <span className="block max-w-20 truncate overflow-hidden text-ellipsis whitespace-nowrap">
                      {user.id}
                    </span>
                  </TableCell>
                  <TableCell>{user.email}</TableCell>
                  <TableCell>{user.nombre}</TableCell>
                  <TableCell>
                    {new Date(user.createdAt).toLocaleString("id-ID", {
                      dateStyle: "medium",
                      timeStyle: "short",
                    })}
                  </TableCell>
                  <TableCell className="space-x-2">
                    <EditoperariosDialog
                      operarios={user}
                      onSuccess={handleoperariosUpdate}
                    />
                    <DeleteoperariosDialog
                      operarios={user}
                      onSuccess={handleoperariosDelete}
                    />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Card>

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
