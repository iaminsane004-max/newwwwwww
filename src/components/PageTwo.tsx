import { useEffect } from "react";
import { FinalSection } from "./FinalSection";
import { HeroSection } from "./HeroSection";
import { LetterSection } from "./LetterSection";

export function PageTwo({
  onReturnToStart,
}: {
  onReturnToStart: () => void;
}) {
  useEffect(() => {
    document.body.classList.add("page-two-active");
    return () => {
      document.body.classList.remove("page-two-active");
    };
  }, []);

  return (
    <div className="relative w-full" style={{ backgroundColor: "#550000" }}>
      <HeroSection />
      <LetterSection />
      <FinalSection onReturnToStart={onReturnToStart} />
    </div>
  );
}
