import { Reveal } from "@/components/ui/Reveal";

export function PageHeader({ eyebrow, title, italic, children }: { eyebrow: string; title: string; italic?: string; children?: React.ReactNode }) {
  return (
    <header className="shell pb-12 pt-32 md:pb-16 md:pt-44">
      <Reveal>
        <p className="eyebrow text-sand-500">{eyebrow}</p>
        <h1 className="mt-5 font-serif text-[clamp(2.8rem,6vw,5.4rem)] leading-[0.98] text-n-900">
          {title} {italic && <span className="italic text-n-500">{italic}</span>}
        </h1>
        {children && <div className="mt-6 max-w-2xl text-lg leading-relaxed text-n-600">{children}</div>}
      </Reveal>
    </header>
  );
}
