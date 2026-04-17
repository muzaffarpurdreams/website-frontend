import { Facebook, Instagram, Youtube } from "lucide-react";

const socialLinks = [
  { icon: Facebook, url: "https://www.facebook.com/DREAMSFURNITUREMUZAFFARPUR", label: "Facebook" },
  { icon: Instagram, url: "https://www.instagram.com/dreamsfurnituremuzaffarpur", label: "Instagram" },
  { icon: Youtube, url: "https://www.youtube.com/@dreamsfurnituremuzaffarpur", label: "YouTube" }
];

const FloatingSocialBar = () => {
  return (
    <div className="fixed right-0 top-1/2 -translate-y-1/2 z-40 flex flex-col gap-3 p-2 md:p-3 bg-card/60 backdrop-blur-xl border border-glass-border border-r-0 rounded-l-2xl shadow-[0_8px_32px_hsl(0_0%_0%_/0.3),_inset_0_1px_0_hsl(var(--glass-highlight))] animate-in fade-in slide-in-from-right-8 duration-1000">
      {socialLinks.map(({ icon: Icon, url, label }) => (
        <a
          key={url}
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={label}
          className="w-9 h-9 md:w-11 md:h-11 rounded-xl flex items-center justify-center text-muted-foreground hover:text-primary transition-all duration-300 hover:scale-110 bg-primary-foreground/50 hover:bg-primary-foreground hover:shadow-[var(--glow-gold)]"
        >
          <Icon size={20} className="w-4 h-4 md:w-5 md:h-5" />
        </a>
      ))}
    </div>
  );
};

export default FloatingSocialBar;
