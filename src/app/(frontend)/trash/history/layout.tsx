import React from "react";

export const metadata = {
  title: "Historial de depósitos de basura | GreenPay",
  description:
    "Ve el historial de tus depósitos de basura en GreenPay. Monitorea la cantidad de basura depositada y el saldo digital obtenido.",
  alternates: {
    canonical: `${process.env.APP_URL}/trash/history`,
  },
  openGraph: {
    title: "Historial de depósitos de basura | GreenPay",
    description:
      "Monitorea el historial de tus depósitos de basura en GreenPay. Consulta la basura total y el saldo digital acumulado.",
    url: `${process.env.APP_URL}/trash/history`,
    siteName: "GreenPay",
    type: "website",
  },
};

export default function Layout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
