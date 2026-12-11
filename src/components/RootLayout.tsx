import { Outlet } from "@tanstack/react-router";
import { Header, Footer } from "@/components/Navigation";
import { Toaster } from "@/components/ui/sonner";

export function RootLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-background font-sans antialiased text-foreground">
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <Toaster position="top-right" />
    </div>
  );
}
