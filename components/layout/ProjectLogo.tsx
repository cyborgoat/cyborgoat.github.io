"use client";

import Image from "next/image";
import type {CatalogProject} from "@/data/projects";

export default function ProjectLogo({logo}: {logo: NonNullable<CatalogProject["logo"]>}) {
    const imageClass = logo.cropWordmark
        ? "absolute top-1/2 -left-[7px] h-auto w-[11.25rem] max-w-none -translate-y-1/2"
        : "size-full object-contain";

    return (
        <span aria-hidden="true" className="relative block size-10 overflow-hidden">
            {[logo.url, logo.darkUrl].map((src, index) => src && (
                <Image key={src} src={src} alt="" width={logo.cropWordmark ? 180 : 40} height={logo.cropWordmark ? 60 : 40}
                       onError={event => { event.currentTarget.style.visibility = "hidden"; }}
                       className={`${imageClass} ${logo.darkUrl ? index ? "hidden dark:block" : "dark:hidden" : ""}`}/>
            ))}
        </span>
    );
}
