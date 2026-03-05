"use client";

import * as React from "react";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import z from "zod";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { loginSchema } from "@/schemas/auth-schema";
import { toast } from "sonner";
import Link from "next/link";
import { Usuario } from "@/types";
import { useRouter } from "next/navigation";
import { fetcher } from "@/lib/fetcher";
import { useAuthActions } from "@/stores/auth-store";

export default function Login() {
  const [isPending, startTransition] = React.useTransition();
  const router = useRouter();
  const { setUser } = useAuthActions();

  const form = useForm<z.infer<typeof loginSchema>>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });

  async function onSubmit(values: z.infer<typeof loginSchema>) {
    startTransition(async () => {
      try {
        const { datos } = await fetcher<Usuario>({
          url: "/api/auth/login",
          method: "post",
          data: values,
          config: { withCredentials: true },
        });

        if (!datos) throw new Error();
        await setUser(datos);

        toast.success("¡Inicio de sesión exitoso! Redirigiendo...");
        if (datos.rol === "ADMIN") {
          router.replace("/admin/dashboard");
          return;
        } else if (datos.rol === "OPERARIOS") {
          router.replace("/operarios/dashboard");
          return;
        } else {
          router.replace("/dashboard");
        }
      } catch (error) {
        console.error("login error:", error);
        toast.error((error as Error).message || "Ocurrió un error");
      }
    });
  }

  return (
    <main className="grid md:grid-cols-2">
      <section className="order-1 md:order-2">
        <Card className="flex h-screen w-full flex-col justify-center rounded-none rounded-t-lg p-8 shadow-lg md:rounded-t-none md:rounded-l-lg md:p-12 lg:p-16">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl font-bold">Iniciar sesión</CardTitle>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form
                onSubmit={form.handleSubmit(onSubmit)}
                className="space-y-3"
              >
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Email</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="you@example.com"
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
                  name="password"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Password</FormLabel>
                      <FormControl>
                        <Input
                          type="password"
                          placeholder="******"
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
                  className="w-full cursor-pointer bg-[linear-gradient(270deg,var(--chart-1),var(--chart-2),var(--chart-3),var(--chart-4))] bg-[length:200%_200%] shadow transition-all duration-300 hover:shadow-[0_0_10px_4px_rgba(166,255,0,0.4)]"
                  disabled={isPending}
                >
                  {isPending ? "Loading..." : "Login"}
                </Button>
              </form>
            </Form>
          </CardContent>
          <CardFooter className="text-muted-foreground flex justify-center gap-x-1 text-sm">
            {"¿No tienes una cuenta?"}
            <Button className="p-0" variant="link" asChild>
              <Link href="/register">Registrarse</Link>
            </Button>
          </CardFooter>
        </Card>
      </section>
      <section className="flex items-center justify-center p-16 md:order-1">
        <div className="max-w-md text-center">
          <h2 className="text-3xl font-bold">Bienvenido de nuevo</h2>
          <p className="text-muted-foreground">
            Introduce tus datos personales para usar todas las funciones del sitio
          </p>
        </div>
      </section>
    </main>
  );
}
