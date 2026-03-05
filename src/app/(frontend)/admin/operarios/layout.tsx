import React from "react";

export const metadata = {
  title: "Gestión de Operarios | RENOVARED Admin",
  description: "Gestiona las cuentas y tareas de los operarios de campo de RENOVARED.",
  alternates: {
    canonical: `${process.env.APP_URL}/admin/operarios`,
  },
};

export default function Layout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
