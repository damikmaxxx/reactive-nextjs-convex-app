import { Navbar } from "@/components/web/navbar";

export default function SharedLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="max-w-7xl mx-auto w-full px-4 md:px-6 lg:px-8 py-4">
        {children}
      </main>
    </div>
  );
}