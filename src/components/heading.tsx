export default function Heading({ children }: { children: React.ReactNode }) {
  return (
    <h1 className="scroll-m-20 text-4xl font-extrabold tracking-tight text-balance mb-4">
      {children}
    </h1>
  );
}
