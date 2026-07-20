import { Breadcrumbs } from "@/components/ui/misc";

/** Standard inner-page header with breadcrumbs, label, title, and description. */
export function PageHeader({ label, title, description, breadcrumbs }: {
  label?: string;
  title: string;
  description?: string;
  breadcrumbs?: { label: string; href?: string }[];
}) {
  return (
    <div className="border-b border-jet/10">
      <div className="container-mrkn py-14 sm:py-20">
        {breadcrumbs && <Breadcrumbs items={breadcrumbs} className="mb-8" />}
        {label && <p className="micro-label mb-4 text-stone">{label}</p>}
        <h1 className="heading-xl max-w-3xl">{title}</h1>
        {description && <p className="mt-6 max-w-xl text-base leading-relaxed text-stone">{description}</p>}
      </div>
    </div>
  );
}
