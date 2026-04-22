import startBg from "../assets/start.png";
import { startContent } from "../data/gameContent";

type Props = {
  onStart: () => void;
};

export function StartScreen({ onStart }: Props) {
  return (
    <div className="flow-screen flow-screen--start">
      <img className="flow-screen-bg" src={startBg} alt="" />
      <div className="start-center-anchor">
        <div className="start-hero">
          <h1 className="start-title">{startContent.title}</h1>
          <p className="start-subtitle">{startContent.subtitle}</p>
        </div>
        <button type="button" className="flow-btn" onClick={onStart}>
          {startContent.buttonText}
        </button>
      </div>
    </div>
  );
}
