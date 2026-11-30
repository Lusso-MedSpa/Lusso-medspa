"use client";

import Image from "next/image";
import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { siteConfig } from "@/config/site";
import type { Treatment } from "@/data/treatments";

type Props = {
    treatment: Treatment;
    subcategories?: Treatment[];
    showDetails?: boolean;
};

export default function TreatmentCard({ treatment, subcategories, showDetails = true }: Props) {
    const [open, setOpen] = useState(false);
    const [selected, setSelected] = useState<Treatment>(treatment);
    const dialog = useRef<HTMLDialogElement>(null);
    const details = (item: Treatment) => { setSelected(item); dialog.current?.showModal(); };

    return (
        <motion.article
            whileHover={{ y: -8, scale: 1.015 }}
            transition={{ type: "spring", stiffness: 260, damping: 20 }}
            className="lusso-treatment-card group h-full relative overflow-hidden rounded-3xl border border-stone-200 bg-white shadow-sm"
        >
            <div className="pointer-events-none absolute inset-0 z-10 opacity-0 transition duration-500 group-hover:opacity-100">
                <div className="absolute -left-12 -top-12 h-48 w-48 rounded-full bg-rose-200/40 blur-3xl" />
                <div className="absolute -bottom-12 -right-12 h-48 w-48 rounded-full bg-stone-200/70 blur-3xl" />
            </div>

            <div className={`relative h-64 overflow-hidden ${treatment.image === "/treatments/Injections.jpeg" ? "bg-[#e9c9a1]" : "bg-stone-200"}`}>
                <Image
                    src={treatment.image}
                    alt={treatment.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    style={{
                        objectPosition: treatment.image === "/treatments/Injections.jpeg" ? "center" : ({
                            "botox-treatment": "center 64%",
                            "dysport-treatment": "center 60%",
                            "dermal-fillers": "center 61%",
                            "microneedling-prf": "center 64%",
                            "laser-hair-removal": "center 67%",
                            "co2-fractional-laser": "center 64%",
                        } as Record<string, string>)[treatment.slug] ?? "center",
                    }}
                    className={treatment.image === "/treatments/Injections.jpeg" ? "object-contain" : "object-cover transition-transform duration-700 group-hover:scale-105 group-hover:brightness-105"}
                />
                <div
                    className="absolute inset-0 bg-gradient-to-t from-black/35 via-black/5 to-transparent opacity-0 group-hover:opacity-100"/>
            </div>

            <div className="relative z-20 p-6">
                <p className="text-xs font-medium uppercase tracking-[0.25em] text-rose-500">
                    {treatment.category}
                </p>

                <h3 className="mt-3">
                    <button
                        type="button"
                        className="lusso-treatment-trigger"
                        onClick={() => setOpen((value) => !value)}
                        aria-expanded={open}
                    >
                        <span>{treatment.title}</span>
                        <span aria-hidden="true">{open ? "−" : "+"}</span>
                    </button>
                </h3>

                {open && <div className="lusso-treatment-description">
                    {subcategories ? <div className="space-y-6">{subcategories.map(item => <details key={item.slug} className="space-y-3"><summary className="cursor-pointer font-serif text-xl">{item.title}</summary><div className="relative h-48 overflow-hidden rounded-xl"><Image src={item.image} alt={item.title} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover" style={{objectPosition: "center 62%"}} /></div><p>{item.description}</p><button type="button" className="underline underline-offset-4" onClick={() => details(item)}>View more details</button></details>)}</div> : <><p>{treatment.description}</p>{showDetails && <button type="button" className="mt-4 underline underline-offset-4" onClick={() => details(treatment)}>View more details</button>}</>}
                    {!subcategories && treatment.highlight && <strong>{treatment.highlight}</strong>}
                </div>}
            </div>
            <dialog ref={dialog} className="m-auto w-[min(90vw,36rem)] max-h-[85vh] overflow-auto rounded-2xl bg-[#e8d6c8] p-6 text-stone-900 backdrop:bg-black/50" aria-label="Treatment details">
                <div className="relative h-56 overflow-hidden rounded-xl"><Image src={selected.image} alt={selected.title} fill sizes="90vw" className="object-contain" /></div>
                <h3 className="mt-4 font-serif text-2xl">{selected.title}</h3><p className="mt-3 leading-7">{selected.description}</p>
                <div className="mt-6 flex flex-wrap gap-3">{selected.slug !== "exosome-therapy" && <a href={siteConfig.bookingUrl} target="_blank" rel="noopener noreferrer" className="rounded-full bg-[#765448] px-5 py-3 text-white">Book Appointment</a>}<button type="button" onClick={() => dialog.current?.close()} className="rounded-full border border-[#765448] px-5 py-3">Close</button></div>
            </dialog>
        </motion.article>
    );
}
