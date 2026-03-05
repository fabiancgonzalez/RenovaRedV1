"use client";

import * as React from "react";
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { User } from "@/types";
import { fetcher } from "@/lib/fetcher";

interface DeleteUserDialogProps {
  user: User;
  onSuccess: () => void;
}

export function DeleteUserDialog({ user, onSuccess }: DeleteUserDialogProps) {
  const [open, setOpen] = React.useState(false);
  const [isPending, startTransition] = React.useTransition();

  const handleDelete = async () => {
    startTransition(async () => {
      try {
        await fetcher({
          url: `/api/admin/users/${user.id}`,
          method: "delete",
          config: { withCredentials: true },
        });

        onSuccess();
        toast.success(`Usuario "${user.name}" eliminado exitosamente`);
      } catch (error) {
        console.error("delete User error:", error);
        toast.error((error as Error).message || "Ocurrió un error");
      } finally {
        setOpen(false);
      }
    });
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button
          className="cursor-pointer"
          variant="destructive"
          size="sm"
          onClick={() => setOpen(true)}
        >
          Eliminar
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Eliminar usuario</DialogTitle>
        </DialogHeader>
        <p className="text-sm">
          ¿Estás seguro de que quieres eliminar al usuario {" "}
          <strong>{user.name}</strong>? Esta acción no se puede deshacer.
        </p>
        <DialogFooter className="mt-4">
          <Button
            className="cursor-pointer"
            variant="ghost"
            onClick={() => setOpen(false)}
            disabled={isPending}
          >
            Cancelar
          </Button>
          <Button
            className="cursor-pointer"
            variant="destructive"
            onClick={handleDelete}
            disabled={isPending}
          >
            {isPending ? "Eliminando..." : "Eliminar"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
