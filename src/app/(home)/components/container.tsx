export default function Container({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="w-[var(--spark-max-content-width)] mx-auto">{children}</div>
  );
}
