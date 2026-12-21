import type { Metadata } from "next";
import { siteUrl } from "@/lib/site-url";

const formularioUrl = `${siteUrl}/formulario/`;

export const metadata: Metadata = {
  title: { absolute: "Pedir o Atendedor de Chamadas com IA | Linea" },
  description:
    "Peça o período experimental do atendedor de chamadas com IA da Linea. Atende no número que a empresa já usa, em português de Portugal.",
  keywords: [
    "atendedor de chamadas",
    "atendedor de chamadas IA",
    "automatizar reservas por telefone",
    "atendimento telefónico automático",
    "contacto Linea",
  ].join(", "),
  // O formulário é um passo de conversão, não uma página de pesquisa.
  // Fica fora do índice e do sitemap; as páginas de clínicas é que ranqueiam.
  robots: { index: false, follow: true },
  alternates: {
    canonical: formularioUrl,
  },
  openGraph: {
    title: "Pedir Atendedor de Chamadas IA | Linea",
    description:
      "Peça o atendedor de chamadas com IA. Automatize reservas por telefone. Portugal.",
    url: formularioUrl,
    type: "website",
    images: [
      {
        url: `${siteUrl}/og-image.jpg`,
        width: 1200,
        height: 630,
        alt: "Linea - Atendedor de chamadas com IA",
      },
    ],
  },
};

export default function FormularioLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
