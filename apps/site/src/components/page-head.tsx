export function PageHead({ title, intro }: { title: string; intro: string }) {
  return (
    <header className="grid gap-3 pt-8 pb-7 lg:grid-cols-[1.3fr_1fr] lg:items-end lg:gap-16 lg:pt-16 lg:pb-12">
      <h1 className="text-[clamp(2.6rem,6.5vw,5.5rem)]">{title}</h1>
      <p className="max-w-[52ch] lg:pb-2 lg:text-xl lg:leading-relaxed">{intro}</p>
    </header>
  );
}
