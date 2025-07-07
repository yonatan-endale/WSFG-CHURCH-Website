export function SectionWrapper({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <section className={`py-16 ${className || ""}`}>
      <div className="container mx-auto px-4">{children}</div>
    </section>
  );
}
