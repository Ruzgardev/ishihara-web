import { useState } from "react";
import { levels } from "./data/levels";
import {
  tutorialPages,
  type GameSessionStats,
} from "./data/gameContent";
import { GameScreen } from "./screens/GameScreen";
import { ResultScreen } from "./screens/ResultScreen";
import { SplashScreen } from "./screens/SplashScreen";
import { StartScreen } from "./screens/StartScreen";
import { TutorialScreen } from "./screens/TutorialScreen";

type Screen = "splash" | "start" | "tutorial" | "game" | "result";

export default function App() {
  const [screen, setScreen] = useState<Screen>("splash");
  const [tutorialIndex, setTutorialIndex] = useState(0);
  const [lastSession, setLastSession] = useState<GameSessionStats | null>(null);

  return (
    <div className="app-root">
      <div className="app-viewport">
        <div className="app-rotatable-surface">
          {screen === "splash" && (
            <SplashScreen onDone={() => setScreen("start")} />
          )}
          {screen === "start" && (
            <StartScreen
              onStart={() => {
                setTutorialIndex(0);
                setScreen("tutorial");
              }}
            />
          )}
          {screen === "tutorial" && (
            <TutorialScreen
              page={tutorialPages[tutorialIndex]!}
              onContinue={() => {
                if (tutorialIndex < tutorialPages.length - 1) {
                  setTutorialIndex((i) => i + 1);
                } else {
                  setTutorialIndex(0);
                  setScreen("game");
                }
              }}
            />
          )}
          {screen === "game" && (
            <GameScreen
              levels={levels}
              onFinish={(stats) => {
                setLastSession(stats);
                setScreen("result");
              }}
            />
          )}
          {screen === "result" && (
            <ResultScreen
              session={
                lastSession ?? {
                  correctCount: 0,
                  totalLevels: levels.length,
                }
              }
              onRestart={() => {
                setLastSession(null);
                setScreen("start");
              }}
            />
          )}
        </div>
      </div>
    </div>
  );
}
