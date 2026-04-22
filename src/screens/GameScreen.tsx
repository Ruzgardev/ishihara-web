import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import {
  getLevelContent,
  levelFlowCopy,
  type GameSessionStats,
} from "../data/gameContent";
import type { Level } from "../data/levels";

const POPUP_MS = 1000;
const BASE_NUMBERS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10] as const;

/** Fisher–Yates karıştırma. */
function shuffleNumbers1To10(): number[] {
  const a = [...BASE_NUMBERS];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const t = a[i]!;
    a[i] = a[j]!;
    a[j] = t;
  }
  return a;
}

type Props = {
  levels: Level[];
  onFinish: (stats: GameSessionStats) => void;
};

export function GameScreen({ levels, onFinish }: Props) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [popupText, setPopupText] = useState<string | null>(null);
  const [inputLocked, setInputLocked] = useState(false);

  const timersRef = useRef<ReturnType<typeof setTimeout>[]>([]);
  const lastShuffleKeyRef = useRef<string>("");
  const correctCountRef = useRef(0);

  useEffect(() => {
    correctCountRef.current = 0;
  }, []);

  const level = levels[currentIndex];
  const isLast = currentIndex >= levels.length - 1;
  const content = level ? getLevelContent(level.id) : undefined;

  const [shuffledNumbers, setShuffledNumbers] = useState<number[]>(() =>
    shuffleNumbers1To10(),
  );

  useLayoutEffect(() => {
    const prevKey = lastShuffleKeyRef.current;
    let order = shuffleNumbers1To10();
    let guard = 0;
    while (order.join(",") === prevKey && guard++ < 24) {
      order = shuffleNumbers1To10();
    }
    lastShuffleKeyRef.current = order.join(",");
    setShuffledNumbers(order);
  }, [currentIndex]);

  const clearTimers = useCallback(() => {
    for (const t of timersRef.current) {
      clearTimeout(t);
    }
    timersRef.current = [];
  }, []);

  const pushTimer = useCallback((t: ReturnType<typeof setTimeout>) => {
    timersRef.current.push(t);
  }, []);

  const advanceAfterPopup = useCallback(
    (message: string) => {
      setInputLocked(true);
      setPopupText(message);
      const t = window.setTimeout(() => {
        setPopupText(null);
        setInputLocked(false);
        if (isLast) {
          onFinish({
            correctCount: correctCountRef.current,
            totalLevels: levels.length,
          });
        } else {
          setCurrentIndex((i) => i + 1);
        }
      }, POPUP_MS);
      pushTimer(t);
    },
    [isLast, levels.length, onFinish, pushTimer],
  );

  useEffect(() => {
    setPopupText(null);
    setInputLocked(false);
    clearTimers();
  }, [currentIndex, clearTimers]);

  useEffect(() => () => clearTimers(), [clearTimers]);

  const handlePick = useCallback(
    (value: number) => {
      if (!level || !content || inputLocked || popupText) return;
      if (value === content.answer) {
        correctCountRef.current += 1;
        advanceAfterPopup(content.successText);
      } else {
        advanceAfterPopup(levelFlowCopy.neutralAdvancePopup);
      }
    },
    [advanceAfterPopup, content, inputLocked, level, popupText],
  );

  if (!level || !content) return null;

  return (
    <div className="game-shell">
      {popupText ? (
        <div className="game-popup-backdrop" aria-live="polite">
          <div className="game-popup-card">{popupText}</div>
        </div>
      ) : null}

      <div className="game-scene-region">
        <div className="game-scene-stage">
          <img className="game-image" src={level.image} alt="" />
          <img className="game-mask" src={level.mask} alt="" />
          <div className="question-overlay">
            <p className="question-text-overlay">{content.promptText}</p>
          </div>

          <div className="answers-overlay">
            <div
              key={currentIndex}
              className="answers-grid"
              role="group"
              aria-label="Sayı seç"
            >
              {shuffledNumbers.map((n, i) => (
                <button
                  key={n}
                  type="button"
                  className="answer-btn answer-btn--enter"
                  style={{ animationDelay: `${i * 42}ms` }}
                  disabled={inputLocked || !!popupText}
                  onClick={() => handlePick(n)}
                >
                  {n}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="parent-note-bar">
        <p className="parent-note">{content.parentNote}</p>
      </div>
    </div>
  );
}
