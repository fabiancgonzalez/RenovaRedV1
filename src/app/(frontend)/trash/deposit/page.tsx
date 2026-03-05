"use client";

import * as React from "react";
import { useForm, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { toast } from "sonner";
import { QRCodeSVG } from "qrcode.react";
import { fetcher } from "@/lib/fetcher";
import { TipoBasura } from "@/generated/prisma";
import { DatosPreparacionBasura } from "@/types";
import { prepareDepositTrashSchema } from "@/schemas/trash-schema";
import RootLayout from "@/components/layouts/RootLayout";
import Footer from "@/components/Footer";
import { formatSeconds } from "@/lib/time";
import SimpleNavbar from "@/components/SimpleNavbar";
import { Download, Plus, Trash } from "lucide-react";
import { cn } from "@/lib/utils";
import { withAuth } from "@/hoc/withAuth";
import { encoder } from "@/lib/encode";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form";

type DepositFormValues = z.infer<typeof prepareDepositTrashSchema>;

const tiposBasura = [
  { value: TipoBasura.PLASTICO, label: "Plástico" },
  { value: TipoBasura.PAPEL, label: "Papel" },
  { value: TipoBasura.METAL, label: "Metal" },
  { value: TipoBasura.ORGANICO, label: "Orgánico" },
  { value: TipoBasura.OTRO, label: "Otro" },
];

export default withAuth(PaginaDepositoBasura, undefined, ["USUARIO"]);

function PaginaDepositoBasura() {
  const [paso, setPaso] = React.useState<1 | 2 | 3>(1);
  const [qrData, setQrData] = React.useState<string | null>(null);
  const [isPending, startTransition] = React.useTransition();
  const [expira, setExpira] = React.useState<number>();
  const [tiempoRestante, setTiempoRestante] = React.useState<number>(0);

  const qrRef = React.useRef<SVGSVGElement>(null);

  React.useEffect(() => {
    if (!expira) return;

    const actualizarTiempo = () => {
      const diff = Math.max(0, Math.floor((expira - Date.now()) / 1000));
      setTiempoRestante(diff);
    };

    actualizarTiempo();
    const timer = setInterval(actualizarTiempo, 1000);

    return () => clearInterval(timer);
  }, [expira]);

  function mostrarCuentaRegresiva(segundos: number) {
    const { minutes, seconds: s } = formatSeconds(segundos, {
      padHours: true,
      alwaysShowDays: false,
    });

    return `${minutes} Minutos ${s} Segundos`;
  }

  const descargarQRCode = () => {
    if (!qrRef.current || !qrData || tiempoRestante <= 0) return;

    try {
      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d");
      const img = new Image();

      canvas.width = 200;
      canvas.height = 200;

      const svgData = new XMLSerializer().serializeToString(qrRef.current);
      const svgBlob = new Blob([svgData], {
        type: "image/svg+xml;charset=utf-8",
      });
      const url = URL.createObjectURL(svgBlob);

      img.onload = () => {
        ctx!.fillStyle = "white";
        ctx!.fillRect(0, 0, canvas.width, canvas.height);
        ctx!.drawImage(img, 0, 0);

        const link = document.createElement("a");
        link.download = `qr-deposito-${new Date().getTime()}.png`;
        link.href = canvas.toDataURL("image/png");
        link.click();

        URL.revokeObjectURL(url);
        toast.success("Código QR descargado con éxito");
      };

      img.onerror = () => {
        toast.error("Error al descargar el código QR");
      };

      img.src = url;
    } catch (error) {
      console.error("Error al descargar QR:", error);
      toast.error("Error al descargar el código QR");
    }
  };

  const form = useForm<DepositFormValues>({
    resolver: zodResolver(prepareDepositTrashSchema),
    defaultValues: {
      trash: [{ trashType: TipoBasura.PLASTICO, weight: 0.01 }],
    },
  });

  const { control, watch } = form;
  const { fields, append, remove } = useFieldArray({ control, name: "trash" });

  const onSubmit = (values: DepositFormValues) => {
    if (paso === 1) {
      setPaso(2);
      return;
    }

    if (paso === 2) {
      startTransition(async () => {
        try {
          const res = await fetcher<DatosPreparacionBasura>({
            url: "/api/trash/prepare",
            method: "post",
            data: values,
            config: { withCredentials: true },
          });

          if (res.datos) {
            setExpira(res.datos.expiraEn);

            const data = {
              p: res.datos.idCarga,
              s: res.datos.firma,
            };

            setQrData(encoder(data));
            toast.success("Código QR creado con éxito");
            setPaso(3);
          }
        } catch (error) {
          console.error("Error al preparar depósito:", error);
          toast.error((error as Error).message || "Ocurrió un error");
        }
      });
    }
  };

  const obtenerPrimerTipoDisponible = (
    tiposUsados: TipoBasura[],
  ): TipoBasura | null => {
    for (const t of tiposBasura) {
      if (!tiposUsados.includes(t.value)) return t.value;
    }
    return null;
  };

  return (
    <RootLayout header={<SimpleNavbar />} footer={<Footer />}>
      <section className="flex min-h-screen w-full items-center justify-center">
        <Card className="mx-auto max-w-2xl min-w-96 space-y-6 overflow-hidden p-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold">Depositar basura</h2>
          </div>

          <Separator />

          {paso === 1 && (
            <Form {...form}>
              <form
                onSubmit={form.handleSubmit(onSubmit)}
                className="space-y-4"
              >
                {fields.map((field, index) => {
                  const tiposSeleccionados = watch("trash").map((t) => t.trashType);
                  const tiposDisponibles = tiposBasura.filter(
                    (t) =>
                      t.value === watch(`trash.${index}.trashType`) ||
                      !tiposSeleccionados.includes(t.value),
                  );

                  return (
                    <div
                      key={field.id}
                      className="flex items-center justify-center gap-3"
                    >
                      <FormField
                        control={control}
                        name={`trash.${index}.trashType`}
                        render={({ field: fieldProps }) => (
                          <FormItem>
                            <FormControl>
                              <Select
                                value={fieldProps.value}
                                onValueChange={fieldProps.onChange}
                              >
                                <SelectTrigger className="w-32 flex-shrink-0">
                                  <SelectValue placeholder="Tipo de basura" />
                                </SelectTrigger>
                                <SelectContent>
                                  {tiposDisponibles.map((t) => (
                                    <SelectItem key={t.value} value={t.value}>
                                      {t.label}
                                    </SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={control}
                        name={`trash.${index}.weight`}
                        render={({ field: fieldProps }) => (
                          <FormItem>
                            <FormControl>
                              <Input
                                type="number"
                                step="0.01"
                                min="0.01"
                                placeholder="Peso (kg)"
                                className="w-full flex-shrink-0"
                                {...fieldProps}
                                onChange={(e) =>
                                  fieldProps.onChange(Number(e.target.value))
                                }
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <div className="w-6 flex-shrink-0">
                        {fields.length > 1 ? (
                          <Button
                            type="button"
                            variant="destructive"
                            onClick={() => remove(index)}
                          >
                            <Trash />
                          </Button>
                        ) : (
                          <div className="invisible">
                            <Button type="button" variant="destructive">
                              <Trash />
                            </Button>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}

                <Button
                  type="button"
                  variant="outline"
                  className="w-32 cursor-pointer"
                  onClick={() => {
                    const tiposUsados: TipoBasura[] = watch("trash").map(
                      (t) => t.trashType,
                    );
                    const nuevoTipo = obtenerPrimerTipoDisponible(tiposUsados);
                    if (nuevoTipo) {
                      append({ trashType: nuevoTipo, weight: 0.01 });
                    } else {
                      toast.error("Ya se agregaron todos los tipos de basura");
                    }
                  }}
                >
                  <Plus /> Agregar
                </Button>

                <Button
                  type="submit"
                  disabled={isPending}
                  className="w-full cursor-pointer bg-[linear-gradient(270deg,var(--chart-1),var(--chart-2),var(--chart-3),var(--chart-4))] bg-[length:200%_200%] shadow transition-all duration-300 hover:shadow-[0_0_10px_4px_rgba(166,255,0,0.4)]"
                >
                  Continuar a confirmación
                </Button>
              </form>
            </Form>
          )}

          {paso === 2 && (
            <div className="space-y-4">
              <h3 className="font-semibold">Confirmar depósito</h3>
              <ul className="space-y-2">
                {watch("trash").map((t, i) => (
                  <li
                    key={i}
                    className="flex justify-between rounded border p-2"
                  >
                    <span>
                      {tiposBasura.find((x) => x.value === t.trashType)?.label}
                    </span>
                    <span>{t.weight} kg</span>
                  </li>
                ))}
              </ul>
              <div className="flex justify-between">
                <Button variant="secondary" onClick={() => setPaso(1)}>
                  Volver
                </Button>
                <Button
                  onClick={form.handleSubmit(onSubmit)}
                  disabled={isPending}
                  className="cursor-pointer bg-[linear-gradient(270deg,var(--chart-1),var(--chart-2),var(--chart-3),var(--chart-4))] bg-[length:200%_200%] shadow transition-all duration-300 hover:shadow-[0_0_10px_4px_rgba(166,255,0,0.4)]"
                >
                  Generar código QR
                </Button>
              </div>
            </div>
          )}

          {paso === 3 && qrData && (
            <div className="space-y-4 text-center">
              <h3 className="font-semibold">Código QR del depósito</h3>

              <div className="border-foreground mx-auto flex h-[200px] w-[200px] items-center justify-center rounded border">
                {tiempoRestante > 0 ? (
                  <QRCodeSVG ref={qrRef} value={qrData} size={200} />
                ) : (
                  <div className="bg-muted-foreground flex h-full w-full items-center justify-center">
                    <span className="text-foreground text-lg font-bold">
                      QR Expirado
                    </span>
                  </div>
                )}
              </div>

              <p className="text-muted-foreground grid text-sm">
                Muestra este código QR al operario.
                <span className="text-xs">
                  {tiempoRestante > 0 ? (
                    <>
                      Expira en{" "}
                      <span className="font-semibold">
                        {mostrarCuentaRegresiva(tiempoRestante)}
                      </span>
                    </>
                  ) : (
                    <span className="font-semibold">El QR ya expiró</span>
                  )}
                </span>
              </p>

              <div className="grid grid-cols-2 gap-x-3">
                {tiempoRestante > 0 && (
                  <Button
                    variant="outline"
                    onClick={descargarQRCode}
                    className="cursor-pointer"
                  >
                    <Download />
                    Descargar QR
                  </Button>
                )}

                <Button
                  className={cn(
                    "cursor-pointer bg-[linear-gradient(270deg,var(--chart-1),var(--chart-2),var(--chart-3),var(--chart-4))] bg-[length:200%_200%] shadow transition-all duration-300 hover:shadow-[0_0_10px_4px_rgba(166,255,0,0.4)]",
                    !(tiempoRestante > 0) && "col-span-2",
                  )}
                  onClick={() => setPaso(1)}
                >
                  Depositar de nuevo
                </Button>
              </div>
            </div>
          )}
        </Card>
      </section>
    </RootLayout>
  );
}