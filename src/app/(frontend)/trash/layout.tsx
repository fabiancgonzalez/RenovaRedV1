import React from "react";

export const metadata = {
  title: "Menú de depósito de basura | RENOVARED",
  description:
    "Accede a varias funciones de depósito de basura en RENOVARED. Elige el tipo de basura, mira precios y comienza a convertir basura en saldo digital.",
  alternates: {
    canonical: `${process.env.APP_URL}/trash`,
  },
  openGraph: {
    title: "Menú de depósito de basura | RENOVARED",
    description:
      "Encuentra todas las funciones de depósito de basura en RENOVARED. Apoya un ambiente limpio mientras obtienes saldo digital.",
    url: `${process.env.APP_URL}/trash`,
    siteName: "RENOVARED",
    type: "website",
  },
};

export default function Layout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
