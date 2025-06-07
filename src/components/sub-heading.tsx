export default function Subheading({ children }: { children: React.ReactNode }) {
  return (
    <h1 className="scroll-m-20 text-2xl font-bold tracking-tight text-balance my-4">
      {children}
    </h1>
  );
}
