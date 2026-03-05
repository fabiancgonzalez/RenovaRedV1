import { Card, CardContent } from "@/components/ui/card";
import { QrCode, ShoppingCart, Trash2 } from "lucide-react";
import * as React from "react";

const steps = [
  {
    icon: <Trash2 className="text-primary h-10 w-10" />,
    title: "Recolecta la Basura",
    desc: "Recolecta la basura según su tipo",
  },
  {
    icon: <QrCode className="text-primary h-10 w-10" />,
    title: "Escanea el QR",
    desc: "Ve al punto RenovaRed, escanea el QR y el saldo se acredita al instante",
  },
  {
    icon: <ShoppingCart className="text-primary h-10 w-10" />,
    title: "Retira o Compra",
    desc: "El saldo puede usarse para compras digitales o retiro en efectivo",
  },
];

export default function ComoFuncionaSeccion() {
  return (
    <section className="space-y-6">
      <div className="flex flex-col items-center justify-center space-y-1 text-center">
        <h1 className="text-4xl font-bold md:text-5xl">¿Cómo Funciona?</h1>
        <p className="text-muted-foreground max-w-md text-sm">
          Sigue estos 3 sencillos pasos para convertir tu basura en saldo digital en RenovaRed.
        </p>
      </div>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {steps.map((step, i) => (
          <Card
            key={i}
            className="hover:border-primary cursor-pointer transition-all duration-300 hover:shadow-[0_0_10px_4px_rgba(166,255,0,0.4)]"
          >
            <CardContent className="flex flex-col items-center text-center">
              {step.icon}
              <h3 className="mt-4 text-lg font-bold">{step.title}</h3>
              <p className="text-muted-foreground mt-2 text-sm">{step.desc}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
