import Image from "next/image";
import Link from "next/link";
import {ArrowDown, ArrowRight} from "lucide-react";
import {profile, role} from "@/data/site";

export default function Hero() {
    return (
        <section id="intro" aria-labelledby="intro-title"
                 className="grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-4 py-9 sm:py-12 lg:py-14">
            <div className="min-w-0">
                <h1 id="intro-title" className="headline text-[clamp(2rem,9.5vw,3rem)] sm:text-[clamp(2.5rem,6vw,4.75rem)]">
                    {profile.name}
                </h1>
                <p className="mt-1 text-base font-medium text-balance sm:text-lg">
                    {role}
                    <span className="meta-text mt-1 block sm:mt-0 sm:ml-4 sm:inline">@cyborgoat</span>
                </p>
            </div>
            <Image src={profile.portrait} alt={profile.name} width={460} height={460} preload
                   className="size-20 rounded-full object-cover sm:row-span-2 sm:size-36 lg:size-44"/>
            <div className="col-span-2 sm:col-span-1">
                <p className="max-w-[60ch] text-[1.0625rem] leading-[1.65] text-muted-foreground md:text-lg">
                    I learn by building things and write to find the gaps in my understanding.
                    I lead a team working on language models and AI agents. What excites me most is how AI can help people think for themselves and act on their ideas.
                </p>
                <div className="mt-3 flex flex-wrap gap-x-6">
                    <Link href="/blog" className="text-link">Writing <ArrowRight aria-hidden="true"/></Link>
                    <a href="#projects" className="text-link">Selected projects <ArrowDown aria-hidden="true"/></a>
                </div>
            </div>
        </section>
    );
}
