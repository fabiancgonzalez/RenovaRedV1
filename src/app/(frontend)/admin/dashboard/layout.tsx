import React from "react";

export const metadata = {
  title: "Admin Panel | RENOVARED",
  description:
    "Panel de control para la gestión de usuarios, operarios y datos de transacciones de RENOVARED.",
  alternates: {
    canonical: `${process.env.APP_URL}/admin`,
  },
};

export default function Layout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
