import { GlobalHeader } from "./GlobalHeader";
import { GlobalFooter } from "./GlobalFooter";
import { SocialRail } from "./SocialRail";
import { BackgroundAnimation } from "@/components/common/BackgroundAnimation";
import { InteractiveBackground3D } from "@/components/canvas/InteractiveBackground3D";
import { GlobalBackgroundPenguins } from "@/components/canvas/GlobalBackgroundPenguins";
import { CustomCursor } from "@/components/common/CustomCursor";

interface MainLayoutProps {
  children: React.ReactNode;
}

export function MainLayout({ children }: MainLayoutProps) {
  return (
    <div className="relative flex min-h-screen flex-col overflow-x-hidden selection:bg-[#FE7F2D] selection:text-black">
      <CustomCursor />
      <InteractiveBackground3D />
      <GlobalBackgroundPenguins />
      <BackgroundAnimation />
      
      <GlobalHeader />

      <div className="flex flex-1">
        <main className="min-w-0 flex-1 relative z-10">
          {children}
        </main>

        <SocialRail />
      </div>

      <GlobalFooter />
    </div>
  );
}