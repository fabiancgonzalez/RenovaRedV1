import React from "react";

export const metadata = {
  title: "Verificación de basura | GreenPay",
  description:
    "Verifica los depósitos de basura de los ciudadanos rápida y exactamente mediante la función de escaneo de código QR en GreenPay.",
  alternates: {
    canonical: `${process.env.APP_URL}/trash/verify`,
  },
  openGraph: {
    title: "Verificación de basura | GreenPay",
    description:
      "Usa la función de escaneo de código QR para validar depósitos de basura en tiempo real en GreenPay. Apoya el movimiento de ambiente limpio.",
    url: `${process.env.APP_URL}/trash/verify`,
    siteName: "GreenPay",
    type: "website",
  },
};

export default function Layout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
