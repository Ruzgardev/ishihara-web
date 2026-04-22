import { useEffect } from "react";
import splashBg from "../assets/splash.png";

type Props = {
  onDone: () => void;
};

const SPLASH_MS = 2800;

export function SplashScreen({ onDone }: Props) {
  useEffect(() => {
    const id = window.setTimeout(onDone, SPLASH_MS);
    return () => window.clearTimeout(id);
  }, [onDone]);

  return (
    <div
      className="splash-screen"
      onClick={onDone}
      role="button"
      tabIndex={0}
      aria-label="Devam"
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onDone();
        }
      }}
    >
      <img className="splash-screen-img" src={splashBg} alt="" />
    </div>
  );
}
