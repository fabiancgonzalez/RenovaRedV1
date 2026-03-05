import React from "react";

export const metadata = {
  title: "Enviar depósito de basura | GreenPay",
  description:
    "Los agentes pueden introducir y enviar depósitos de basura de los ciudadanos fácilmente a través de la página Enviar depósito de basura de GreenPay.",
  alternates: {
    canonical: `${process.env.APP_URL}/trash/submit`,
  },
  openGraph: {
    title: "Enviar depósito de basura | GreenPay",
    description:
      "Facilita a los agentes registrar y gestionar los depósitos de basura de los ciudadanos con la función de enviar depósito práctica de GreenPay.",
    url: `${process.env.APP_URL}/trash/submit`,
    siteName: "GreenPay",
    type: "website",
  },
};

export default function Layout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
