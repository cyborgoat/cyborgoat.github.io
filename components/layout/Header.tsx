"use client";

import {profile, weeklyFrontierUrl} from "@/data/site";
import Link from "next/link";
import {usePathname} from "next/navigation";
import {ArrowUpRight, Menu} from "lucide-react";
import {Button} from "@/components/ui/button";
import {Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger} from "@/components/ui/sheet";
import {ThemeToggleButton} from "@/components/theme-toggle-button";

const links = [
    {href: "/project", label: "Projects"},
    {href: "/blog", label: "Writing"},
    {href: weeklyFrontierUrl, label: "Weekly Frontier"},
];

function Navigation({mobile = false}: {mobile?: boolean}) {
    const path = usePathname();
    return (
        <nav aria-label="Main navigation" className={mobile ? "mt-5 grid gap-2" : "hidden items-center gap-7 md:flex"}>
            {links.map(({href, label}) => {
                const current = path === href || path.startsWith(href + "/");
                const link = (
                    <Link key={href} href={href} aria-current={current ? "page" : undefined}
                          className="inline-flex min-h-11 items-center gap-1 font-medium underline-offset-[6px] hover:text-brand aria-[current=page]:text-brand aria-[current=page]:underline md:text-sm">
                        {label}
                        {href === weeklyFrontierUrl && <ArrowUpRight className="size-4" aria-hidden="true"/>}
                    </Link>
                );
                return mobile ? <SheetClose key={href} asChild>{link}</SheetClose> : link;
            })}
        </nav>
    );
}

export default function Header() {
    return (
        <header className="sticky top-0 z-50 border-b border-rule bg-background">
            <a className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-10 focus:bg-background focus:p-3" href="#main-content">Skip to content</a>
            <div className="site-shell flex h-16 items-center">
                <Link href="/" className="mr-auto inline-flex min-h-11 items-center pt-1 font-serif text-[clamp(1.125rem,5.5vw,1.4rem)] font-semibold tracking-tight">
                    {profile.name}
                </Link>
                <Navigation/>
                <div className="md:ml-4"><ThemeToggleButton/></div>
                <div className="-mr-2 md:hidden">
                    <Sheet>
                        <SheetTrigger asChild>
                            <Button variant="ghost" size="icon" aria-label="Open menu"><Menu className="size-5"/></Button>
                        </SheetTrigger>
                        <SheetContent aria-describedby={undefined}>
                            <SheetTitle className="meta-text">Menu</SheetTitle>
                            <Navigation mobile/>
                        </SheetContent>
                    </Sheet>
                </div>
            </div>
        </header>
    );
}
