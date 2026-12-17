export default function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="section-bar text-xl font-bold text-ink md:text-2xl">
      {children}
    </h2>
  );
}
