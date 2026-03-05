"use client";

import {
  Dialog,
  DialogContent,
  DialogTrigger,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Usuario} from "@/types";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import * as React from "react";
import { z } from "zod";
import { operariosUpdateSchema } from "@/schemas/admin-schema";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { fetcher } from "@/lib/fetcher";

interface EditoperariosDialogProps {
  operarios: Usuario;
  onSuccess: () => void;
}

export function EditoperariosDialog({
  operarios,
  onSuccess,
}: EditoperariosDialogProps) {
  const [isPending, startTransition] = React.useTransition();
  const form = useForm<z.infer<typeof operariosUpdateSchema>>({
    defaultValues: {
      name: operarios.nombre,
      email: operarios.email,
    },
  });

  const [open, setOpen] = React.useState(false);

  const onSubmit = async (values: z.infer<typeof operariosUpdateSchema>) => {
    startTransition(async () => {
      try {
        await fetcher<Usuario>({
          url: `/api/admin/operarios/${operarios.id}`,
          method: "put",
          data: values,
          config: { withCredentials: true },
        });

        onSuccess();
        toast.success(`Datos del operario "${values.name}" guardados correctamente`);
        setOpen(false);
      } catch (error) {
        console.error("editar operarios error:", error);
        toast.error((error as Error).message || "Ocurrió un error");
      }
    });
  };

  React.useEffect(() => {
    if (open) {
      form.reset({
        name: operarios.nombre,
        email: operarios.email,
      });
    }
  }, [open, operarios, form]);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="cursor-pointer" variant="secondary">
          Edit
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Edit operarios</DialogTitle>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-3">
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email</FormLabel>
                  <FormControl>
                    <Input
                      type="email"
                      placeholder="tu@example.com"
                      className="focus-visible:ring-primary"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Nombre</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="your name"
                      className="focus-visible:ring-primary"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <Button
              type="submit"
              className="w-full cursor-pointer"
              disabled={isPending}
            >
              {isPending ? "Cargando..." : "Guardar Cambios"}
            </Button>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
