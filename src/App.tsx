import { useRef, useState } from "react";
import {
  BackgroundMusic,
  BackgroundMusicHandle,
} from "./components/BackgroundMusic";
import { FlowerTransition } from "./components/FlowerTransition";
import { PageOne } from "./components/PageOne";
import { PageTwo } from "./components/PageTwo";

export default function App() {
  const [pageTwoVisible, setPageTwoVisible] = useState(false);
  const [transitionActive, setTransitionActive] = useState(false);
  const musicRef = useRef<BackgroundMusicHandle>(null);

  const handlePasscodeMatched = () => {
    musicRef.current?.play();
  };
  const handleUnlock = () => setTransitionActive(true);
  const handleCovered = () => setPageTwoVisible(true);
  const handleComplete = () => setTransitionActive(false);
  const handleReturnToStart = () => {
    musicRef.current?.stop();
    setTransitionActive(false);
    setPageTwoVisible(false);
  };

  return (
    <div className="relative min-h-screen w-full overflow-hidden">
      {pageTwoVisible ? (
        <PageTwo onReturnToStart={handleReturnToStart} />
      ) : (
        <PageOne
          onUnlock={handleUnlock}
          onPasscodeMatched={handlePasscodeMatched}
        />
      )}
      {transitionActive && (
        <FlowerTransition
          onCovered={handleCovered}
          onComplete={handleComplete}
        />
      )}
      <BackgroundMusic ref={musicRef} showControls={pageTwoVisible} />
    </div>
  );
}
