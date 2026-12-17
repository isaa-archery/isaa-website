// The title band at the top of every inner page: a big display H1, a one-line
// intro, and an optional slot beneath (the club jump row, for instance).

export function PageHeader({ title, intro, children }: { title: string; intro?: React.ReactNode; children?: React.ReactNode }) {
  return (
    <div className="container-site pt-10 pb-4 md:pt-16 md:pb-6">
      <h1>{title}</h1>
      {intro ? <p className="mt-5 max-w-[60ch] text-[18px] leading-snug text-ink md:text-[20px]">{intro}</p> : null}
      {children}
    </div>
  );
}
