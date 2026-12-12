import type { Metadata } from "next";
import { buildMetadata } from "@/lib/metadata";
import { serviceSchema, faqSchema, JsonLd } from "@/lib/schema";
import { antiShatterFaqs } from "@/lib/antiShatterFaqs";
import AntiShatterFilmPage from "./AntiShatterFilmPage";

export const dynamic = 'force-dynamic'

const DESCRIPTION = 'Professional anti-shatter and safety window film for villas, offices & commercial buildings in Dubai & Sharjah.';

export async function generateMetadata(): Promise<Metadata> {
  return buildMetadata('/services/anti-shatter-film-safety-film', {
    title: 'Anti-Shatter Film & Safety Film Dubai | Smart Auto UAE',
    description: DESCRIPTION,
  })
}

export default function Page() {
  return (
    <>
      <JsonLd data={serviceSchema({
        name: 'Anti-Shatter Film & Safety Film',
        description: DESCRIPTION,
        url: 'https://www.smartautouae.ae/services/anti-shatter-film-safety-film',
      })} />
      <JsonLd data={faqSchema(antiShatterFaqs)} />
      <AntiShatterFilmPage />
    </>
  )
}
