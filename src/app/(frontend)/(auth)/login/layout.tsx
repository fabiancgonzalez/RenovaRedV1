import React from "react";

export const metadata = {
  title: "Iniciar sesión | GreenPay",
  description: "Inicia sesión en tu cuenta de GreenPay para comenzar a cambiar basura.",
  alternates: {
    canonical: `${process.env.APP_URL}/login`,
  },
};

export default function Layout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
