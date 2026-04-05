type CTAButtonProps = {
    label: string;
    sublabel?: string;
    href: string;
    fullWidth?: boolean;
    dark?: boolean;
  };
  
  export default function CTAButton({
    label,
    sublabel,
    href,
    fullWidth = false,
    dark = false,
  }: CTAButtonProps) {
    return (
      <div className={fullWidth ? "w-full" : "w-full sm:w-auto"}>
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={[
            "cta-shadow inline-flex min-h-[60px] w-full items-center justify-center rounded-xl px-6 py-4 text-center text-base font-bold transition duration-200 md:text-lg",
            "hover:-translate-y-0.5 hover:opacity-95",
            dark
              ? "bg-[var(--dl-navy)] text-white"
              : "gold-gradient text-[var(--dl-navy)]",
          ].join(" ")}
        >
          {label}
        </a>
        {sublabel ? (
          <p className="mt-3 text-center text-sm text-slate-500">{sublabel}</p>
        ) : null}
      </div>
    );
  }
  