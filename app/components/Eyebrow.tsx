export default function Eyebrow({
  children,
  className,
  dark = false,
}: {
  children: React.ReactNode;
  className?: string;
  dark?: boolean;
}) {
  return (
    <div
      className={`flex items-center gap-3 text-[11px] tracking-[0.32em] uppercase ${
        dark ? "text-[#7f7f7f]" : "text-muted"
      } ${className ?? ""}`}
    >
      <span>{children}</span>
    </div>
  );
}
