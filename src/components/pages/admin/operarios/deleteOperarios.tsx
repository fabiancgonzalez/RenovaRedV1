"use client";

import * as React from "react";
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { Usuario } from "@/types";
import { fetcher } from "@/lib/fetcher";

interface DeleteoperariosDialogProps {
  operarios: Usuario;
  onSuccess: () => void;
}

export function DeleteoperariosDialog({
  operarios,
  onSuccess,
}: DeleteoperariosDialogProps) {
  const [open, setOpen] = React.useState(false);
  const [isPending, startTransition] = React.useTransition();

  const handleDelete = async () => {
    startTransition(async () => {
      try {
        await fetcher({
          url: `/api/admin/operarios/${operarios.id}`,
          method: "delete",
          config: { withCredentials: true },
        });

        toast.success(`El operario "${operarios.nombre}" eliminado exitosamente`);
        onSuccess();
      } catch (error) {
        console.error("Delete operarios error:", error);
        toast.error((error as Error).message || "Ocurrió un error");
      } finally {
        setOpen(false);
      }
    });
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="cursor-pointer" variant="destructive" size="sm">
          Eliminar
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Eliminar operario</DialogTitle>
        </DialogHeader>
        <p className="text-sm">
          ¿Estás seguro de que quieres eliminar al operario{" "}
          <strong>{operarios.nombre}</strong>? Esta acción no se puede deshacer.
        </p>
        <div className="mt-4 flex justify-end gap-2">
          <Button
            type="button"
            variant="ghost"
            onClick={() => setOpen(false)}
            disabled={isPending}
            className="cursor-pointer"
          >
            Cancelar
          </Button>
          <Button
            type="button"
            variant="destructive"
            onClick={handleDelete}
            disabled={isPending}
            className="cursor-pointer"
          >
            {isPending ? "Eliminando..." : "Eliminar"}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
