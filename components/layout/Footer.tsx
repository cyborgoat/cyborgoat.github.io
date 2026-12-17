import {profile, rssPath, x21labsUrl} from "@/data/site";
import {ArrowUpRight, Rss} from "lucide-react";

export default function Footer() {
    return (
        <footer className="border-t border-rule">
            <div className="site-shell flex flex-wrap items-center justify-between gap-x-6 gap-y-2 py-6">
                <p className="meta-text">&copy; {new Date().getFullYear()} {profile.name}</p>
                <div className="flex flex-wrap items-center gap-x-6">
                    <a className="text-link" href={x21labsUrl}>x21labs <ArrowUpRight aria-hidden="true"/></a>
                    <a className="text-link" href={profile.github}>GitHub <ArrowUpRight aria-hidden="true"/></a>
                    <a className="text-link" href={profile.linkedin}>LinkedIn <ArrowUpRight aria-hidden="true"/></a>
                    <a className="text-link" href={rssPath} type="application/rss+xml">Personal RSS <Rss aria-hidden="true"/></a>
                </div>
            </div>
        </footer>
    );
}
