import React from "react";

export const metadata = {
  title: "Panel de agentes | GreenPay",
  description:
    "Panel exclusivo de agentes de GreenPay para verificar depósitos de basura, monitorear historial de transacciones y procesar retiros de saldo.",
  alternates: {
    canonical: `${process.env.APP_URL}/operarios/dashboard`,
  },
  openGraph: {
    title: "Panel de agentes | GreenPay",
    description:
      "Gestiona y verifica depósitos de basura eficientemente a través del panel de agentes de GreenPay. Monitorea el historial de transacciones y procesa retiros de saldo.",
    url: `${process.env.APP_URL}/operarios/dashboard`,
    siteName: "GreenPay",
    type: "website",
  },
};

export default function Layout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
