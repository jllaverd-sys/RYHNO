import { Navbar } from "./Navbar";
import { Footer } from "./Footer";

interface LayoutProps {
  children: React.ReactNode;
  onGetStarted?: () => void;
}

export function Layout({ children, onGetStarted }: LayoutProps) {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar onGetStarted={onGetStarted} />
      <main className="flex-1 pt-20">
        {children}
      </main>
      <Footer />
    </div>
  );
}
