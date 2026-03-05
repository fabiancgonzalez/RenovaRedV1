import React from "react";

export const metadata = {
title: "Sobre Nosotros | RenovaRed",
  description:
    "Conoce RenovaRed: la plataforma digital que empodera a la comunidad en la gestión de residuos y apoya la economía verde.",
  alternates: {
    canonical: `${process.env.APP_URL}/about`,
  },
  openGraph: {
    title: "Sobre Nosotros | RenovaRed",
    description:
      "Conoce al equipo detrás de RenovaRed y nuestra misión de lograr un ambiente más limpio y sostenible.",
    url: `${process.env.APP_URL}/about`,
    siteName: "RenovaRed",
    type: "profile",
  },
};

export default function Layout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
