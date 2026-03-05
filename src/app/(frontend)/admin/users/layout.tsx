import React from "react";

export const metadata = {
  title: "Gestión de Usuarios | GreenPay Admin",
  description: "Administra las cuentas y tareas de los usuarios de  RenovaRed.",
  alternates: {
    canonical: `${process.env.APP_URL}/admin/users`,
  },
};

export default function Layout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
