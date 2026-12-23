import { useLocation } from "wouter";
import { useActiveLens } from "@/lib/use-active-lens";
import { trackEvent } from "@/lib/ga4";

export default function MobileNav() {
  const [location, setLocation] = useLocation();
  const lens = useActiveLens();

  const go = (id: string) => {
    if (location !== lens.path) {
      setLocation(lens.path);
      setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }), 150);
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    }
  };

  const item =
    "flex-1 min-h-[48px] flex items-center justify-center text-[13px] font-medium text-[#3A2A22] hover:text-[#FE299E] bg-transparent border-none cursor-pointer no-underline text-center";

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 sm:hidden" role="navigation" aria-label="Page navigation" data-testid="nav-mobile-bottom">
      <div className="bg-[#EAE0D0]/95 backdrop-blur-xl border-t border-[#D3C7B5] flex safe-area-bottom">
        <button onClick={() => go("work")} className={item}>Work</button>
        <button onClick={() => go("about")} className={item}>About</button>
        <button onClick={() => go("recommendations")} className={item}>Reviews</button>
        <a href={lens.resume} download={lens.resumeDownloadName} onClick={() => trackEvent("resume_download", { lens: lens.slug, file: lens.resumeDownloadName })} className={item}>Résumé</a>
      </div>
    </div>
  );
}
