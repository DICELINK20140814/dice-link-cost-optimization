type StickyCTAProps = {
  href: string;
};

export default function StickyCTA({ href }: StickyCTAProps) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-slate-200 bg-white/95 p-3 backdrop-blur md:p-4">
      <div className="mx-auto flex max-w-6xl items-center justify-center">
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="gold-gradient cta-shadow inline-flex min-h-[52px] w-full max-w-xl items-center justify-center rounded-xl px-5 py-3 text-center text-sm font-bold text-[var(--dl-navy)] transition duration-200 hover:-translate-y-0.5 hover:opacity-95 md:text-base"
        >
          あなたの会社の利益損失額を今すぐ算出する
        </a>
      </div>
    </div>
  );
}
