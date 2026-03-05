"use client";

import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import RootLayout from "@/components/layouts/RootLayout";
import { Button } from "@/components/ui/button";
import { Leaf, Recycle, Users } from "lucide-react";
import Link from "next/link";
import * as React from "react";

export default function AboutUsPage() {
  return (
    <RootLayout header={<Navbar />} footer={<Footer />}>
      <section className="space-y-12">
        {/* Hero */}
        <div className="mx-auto max-w-3xl space-y-4 px-4 text-center">
          <h1 className="text-4xl font-bold md:text-5xl">Acerca de GreenPay</h1>
          <p className="text-muted-foreground text-sm">
            Somos una plataforma digital que convierte basura en valor.
            GreenPay está aquí para impulsar un cambio hacia estilos de vida más
            ecológicos mediante incentivos digitales reales.
          </p>
        </div>

        {/* Vision, Mission, Values */}
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 px-4 md:grid-cols-3">
          {[
            {
              icon: <Recycle className="h-10 w-10 text-green-600" />,
              title: "Visión",
              desc: "Lograr una sociedad consciente y responsable con la gestión de residuos para un futuro sostenible.",
            },
            {
              icon: <Leaf className="h-10 w-10 text-emerald-500" />,
              title: "Misión",
              desc: "Proporcionar un sistema para intercambiar basura por saldo digital que sea fácil, rápido e integrado con el ecosistema digital local.",
            },
            {
              icon: <Users className="text-primary h-10 w-10" />,
              title: "Nuestros valores",
              desc: "Innovación, sostenibilidad, transparencia y colaboración con comunidades locales y socios comerciales.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="rounded-xl border p-6 text-center shadow-sm transition-all hover:shadow-md"
            >
              <div className="mb-4 flex justify-center">{item.icon}</div>
              <h3 className="mb-2 text-lg font-semibold">{item.title}</h3>
              <p className="text-muted-foreground text-sm">{item.desc}</p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-12 space-y-4 px-4 text-center">
          <h2 className="text-2xl font-bold">Únete a nosotros</h2>
          <p className="text-muted-foreground mx-auto max-w-md text-sm">
            Sé parte del cambio. ¡Con RenovaRed, cada basura tuya tiene valor!
          </p>
          <Button
            size="lg"
            className="relative cursor-pointer bg-[linear-gradient(270deg,var(--chart-1),var(--chart-2),var(--chart-3),var(--chart-4))] bg-[length:200%_200%] shadow transition-all duration-300 hover:shadow-[0_0_10px_4px_rgba(166,255,0,0.4)]"
            asChild
          >
            <Link href="/register">Regístrate ahora</Link>
          </Button>
        </div>
      </section>
    </RootLayout>
  );
}
