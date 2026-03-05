import React from "react";

export const metadata = {
  title: "Depositar basura | GreenPay",
  description:
    "Deposita tu basura en GreenPay y conviértela en saldo digital. Únete al movimiento de cuidado del medio ambiente y obtén sus beneficios.",
  alternates: {
    canonical: `${process.env.APP_URL}/trash/desosit`,
  },
  openGraph: {
    title: "Depositar basura | GreenPay",
    description:
      "Deposita basura fácilmente a través de GreenPay. Apoya un ambiente limpio mientras obtienes saldo digital.",
    url: `${process.env.APP_URL}/trash/desosit`,
    siteName: "GreenPay",
    type: "website",
  },
};

export default function Layout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
