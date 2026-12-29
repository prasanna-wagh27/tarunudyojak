export function PageHead({ title, intro }: { title: string; intro: string }) {
  return (
    <header className="grid gap-4 pt-10 pb-8 lg:grid-cols-[1.3fr_1fr] lg:items-end lg:gap-16 lg:pt-16 lg:pb-12">
      <h1 className="text-[clamp(2.6rem,6.5vw,5.5rem)]">{title}</h1>
      <p className="max-w-[52ch] text-xl leading-relaxed lg:pb-3">{intro}</p>
    </header>
  );
}
