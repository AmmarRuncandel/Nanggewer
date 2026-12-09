interface PageHeaderProps {
  title: string;
  description: string;
}

export function PageHeader({ title, description }: PageHeaderProps) {
  return (
    <section className="pt-28 sm:pt-32 pb-12 border-b border-white/10 bg-gradient-to-b from-primary/25 to-transparent">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white">
          {title}
        </h1>
        <p className="mt-3 text-muted max-w-2xl text-sm sm:text-base leading-relaxed">
          {description}
        </p>
      </div>
    </section>
  );
}
