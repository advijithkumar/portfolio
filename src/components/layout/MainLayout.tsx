import { GlobalHeader } from "./GlobalHeader";
import { GlobalFooter } from "./GlobalFooter";
import { SocialRail } from "./SocialRail";
import { HeaderActions } from "@/components/navigation/HeaderActions";
import { BackgroundAnimation } from "@/components/common/BackgroundAnimation";

interface MainLayoutProps {
  children: React.ReactNode;
}

export function MainLayout({ children }: MainLayoutProps) {
  return (
    <div className="relative flex min-h-screen flex-col overflow-x-hidden">
      <BackgroundAnimation />
      <GlobalHeader />

      {/* <HeaderActions /> */}

      <div className="flex flex-1">
        <main className="min-w-0 flex-1">
          {children}
        </main>

        <SocialRail />
      </div>

      <GlobalFooter />
    </div>
  );
}