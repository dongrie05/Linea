import { HomePage } from "@/components/site/home";
import { FAQ_ITEMS } from "@/lib/site";
import { siteUrl } from "@/lib/site-url";

/** As perguntas frequentes só aparecem na página inicial, por isso o schema FAQPage fica só aqui. */
const faqData = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": `${siteUrl}/#faq`,
  mainEntity: FAQ_ITEMS.map(([question, answer]) => ({
    "@type": "Question",
    name: question,
    acceptedAnswer: {
      "@type": "Answer",
      text: answer,
    },
  })),
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqData) }}
      />
      <HomePage />
    </>
  );
}
