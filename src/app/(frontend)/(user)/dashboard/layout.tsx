import React from "react";

export const metadata = {
  title: "Dashboard | RENOVARED",
  description:
    "Monitorea tu saldo, historial de transacciones y progreso de intercambio de basura.",
  alternates: {
    canonical: `${process.env.APP_URL}/dashboard`,
  },
};

export default function Layout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
