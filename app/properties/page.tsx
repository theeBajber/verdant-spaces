import { getLocale } from "@/lib/locale";
import { getDictionary } from "@/lib/translations";
import { PropertiesList } from "@/components/PropertiesList";

export default async function PropertiesPage() {
  const locale = await getLocale();
  const dict = getDictionary(locale);
  const t = dict.properties;

  return <PropertiesList t={t} />;
}
