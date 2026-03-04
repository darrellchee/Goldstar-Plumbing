import Image from "next/image";
import type { LucideIcon } from "lucide-react";

import type { ServiceItem } from "@/lib/data";

type ServiceCardProps = {
  service: ServiceItem;
  Icon: LucideIcon;
};

export function ServiceCard({ service, Icon }: ServiceCardProps) {
  return (
    <article className="group overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-soft transition duration-300 hover:-translate-y-1.5 hover:shadow-premium">
      <div className="relative h-40 overflow-hidden">
        <Image
          src={service.image}
          alt={service.alt}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 25vw"
          className="object-cover transition duration-500 group-hover:scale-105"
        />
      </div>
      <div className="space-y-4 p-6">
        <div className="inline-flex rounded-2xl bg-slate-100 p-2.5 text-steel">
          <Icon size={20} aria-hidden="true" />
        </div>
        <div>
          <h3 className="text-xl font-semibold text-slate-900">{service.title}</h3>
          <p className="mt-1 text-sm font-medium text-amber">{service.benefit}</p>
        </div>
        <p className="text-sm leading-relaxed text-slate-600">{service.description}</p>
      </div>
    </article>
  );
}
