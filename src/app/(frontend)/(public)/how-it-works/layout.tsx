import React from "react";

export const metadata = {
  title: "Cómo funciona | RenovaRed",
  description:
    "Aprende cómo RenovaRed convierte tu basura en saldo digital con un sistema transparente y eficiente.",
  alternates: {
    canonical: `${process.env.APP_URL}/how-it-works`,
  },
  openGraph: {
    title: "Cómo funciona | RenovaRed",
    description:
      "Explora los pasos para cambiar basura por saldo digital con RenovaRed.",
    url: `${process.env.APP_URL}/how-it-works`,
    siteName: "RenovaRed",
    type: "article",
  },
};

export default function Layout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
