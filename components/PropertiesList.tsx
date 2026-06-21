"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Funnel, Bed, Bathtub, Ruler, MapPin } from "@phosphor-icons/react/dist/ssr";
import { properties } from "@/lib/properties";
import { ShareButton } from "@/components/ShareButton";

interface FilterDict {
  location: string;
  propertyType: string;
  priceRange: string;
  locationOptions: readonly string[];
  typeOptions: readonly string[];
  priceOptions: readonly string[];
  refine: string;
}

interface Dict {
  heading: string;
  description: string;
  scheduleViewing: string;
  filter: FilterDict;
}

export function PropertiesList({ t }: { t: Dict }) {
  const [location, setLocation] = useState(t.filter.locationOptions[0]);
  const [type, setType] = useState(t.filter.typeOptions[0]);
  const [price, setPrice] = useState(t.filter.priceOptions[0]);
  const [filtered, setFiltered] = useState(properties);

  function refine() {
    let result = [...properties];

    if (location && location !== t.filter.locationOptions[0]) {
      result = result.filter((p) =>
        p.location.toLowerCase().includes(location.toLowerCase().split(" ")[0]),
      );
    }

    if (type && type !== t.filter.typeOptions[0]) {
      if (type.toLowerCase().includes("villa")) {
        result = result.filter((p) => p.title.toLowerCase().includes("villa"));
      } else if (type.toLowerCase().includes("penthouse")) {
        result = result.filter((p) => p.title.toLowerCase().includes("atrium"));
      } else if (type.toLowerCase().includes("garden")) {
        result = result.filter((p) => !p.title.toLowerCase().includes("villa"));
      }
    }

    if (price && price !== t.filter.priceOptions[0]) {
      if (price.includes("20M")) {
        result = result.filter((p) => {
          const num = parseInt(p.price.replace(/[KES,\s]/g, ""));
          return !isNaN(num) && num < 20000000;
        });
      } else if (price.includes("40M+")) {
        result = result.filter((p) => {
          const num = parseInt(p.price.replace(/[KES,\s]/g, ""));
          return !isNaN(num) && num >= 40000000;
        });
      } else if (price.includes("40M")) {
        result = result.filter((p) => {
          const num = parseInt(p.price.replace(/[KES,\s]/g, ""));
          return !isNaN(num) && num >= 20000000 && num < 40000000;
        });
      }
    }

    setFiltered(result);
  }

  return (
    <>
      <section className="container-main pt-xl pb-lg text-center">
        <h1 className="font-h1 text-3xl md:text-4xl lg:text-h1 text-primary mb-md">{t.heading}</h1>
        <p className="text-base md:text-body-lg font-body-lg text-on-surface-variant max-w-2xl mx-auto">
          {t.description}
        </p>
      </section>

      <section className="container-main mb-xl">
        <div className="bg-surface-container-low p-6 rounded-xl shadow-sm flex flex-wrap gap-4 items-end justify-center border-b border-secondary/20">
          <FilterSelect
            label={t.filter.location}
            value={location}
            onChange={setLocation}
            options={t.filter.locationOptions}
          />
          <FilterSelect
            label={t.filter.propertyType}
            value={type}
            onChange={setType}
            options={t.filter.typeOptions}
          />
          <FilterSelect
            label={t.filter.priceRange}
            value={price}
            onChange={setPrice}
            options={t.filter.priceOptions}
          />
          <button
            onClick={refine}
            className="bg-primary text-on-primary px-8 py-3 rounded-xl font-bold flex items-center gap-2 hover:opacity-90 transition-all active:scale-95"
          >
            <Funnel size={20} />
            {t.filter.refine}
          </button>
        </div>
      </section>

      {filtered.length === 0 ? (
        <section className="container-main mb-xl text-center py-xl">
          <p className="text-on-surface-variant text-body-lg">
            No properties match your current filters. Try adjusting your criteria.
          </p>
        </section>
      ) : (
        <section className="container-main mb-xl">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-lg">
            {filtered.map((property) => (
              <article
                key={property.title}
                className="bg-surface-container-lowest shadow-[0_4px_20px_rgba(212,119,60,0.08)] group hover:-translate-y-1 transition-transform duration-300 overflow-hidden arched-frame rounded-b-xl flex flex-col"
              >
                <Link href={`/properties/${property.slug}`} className="block no-underline flex-1">
                  <div className="relative h-80 overflow-hidden arched-frame">
                    <Image
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      src={property.image}
                      alt={property.title}
                      width={600}
                      height={500}
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-h3 text-h3 text-on-surface">
                        {property.title}
                      </h3>
                      <span className="bg-secondary-fixed text-on-secondary-fixed px-3 py-1 rounded-lg font-bold text-sm shrink-0">
                        {property.price}
                      </span>
                    </div>
                    <p className="text-on-surface-variant mb-6 flex items-center gap-1 text-sm">
                      <MapPin size={14} className="text-secondary" />
                      {property.location}
                    </p>
                    <div className="flex flex-wrap items-center gap-x-5 gap-y-1 mb-8 text-on-surface-variant text-sm py-3">
                      <span className="flex items-center gap-1">
                        <Bed size={16} />
                        {property.beds} Beds
                      </span>
                      <span className="flex items-center gap-1">
                        <Bathtub size={16} />
                        {property.baths > 0
                          ? `${property.baths} Baths`
                          : property.title === "Coastal Sanctuary" || property.title === "Pwani Sanctuary"
                            ? "Pool"
                            : "Penthouse"}
                      </span>
                      <span className="flex items-center gap-1">
                        <Ruler size={16} />
                        {property.sqft} sqft
                      </span>
                    </div>
                  </div>
                </Link>
                <div className="px-6 pb-6 flex gap-2 rounded-b-xl">
                  <a
                    href={`/contact?subject=Schedule+Viewing&message=${encodeURIComponent("I'd like to schedule a viewing for " + property.title + ".")}`}
                    className="flex-1 bg-primary text-on-primary py-3 rounded-xl font-bold hover:opacity-90 transition-all text-center no-underline"
                  >
                    {t.scheduleViewing}
                  </a>
                  <ShareButton title={property.title} url={`/properties/${property.slug}`} />
                </div>
              </article>
            ))}
          </div>
        </section>
      )}
    </>
  );
}

function FilterSelect({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: readonly string[];
}) {
  return (
    <div className="flex flex-col gap-2 flex-1 min-w-[200px]">
      <label className="font-label-caps text-label-caps text-secondary uppercase">
        {label}
      </label>
      <select
        className="w-full bg-surface-bright border-0 border-b border-secondary/30 focus:border-secondary focus:ring-0 font-body-md py-3 px-0 transition-all"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      >
        {options.map((opt) => (
          <option key={opt} value={opt}>{opt}</option>
        ))}
      </select>
    </div>
  );
}
