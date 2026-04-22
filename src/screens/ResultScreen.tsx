import sonucBg from "../assets/sonuc.png";
import {
  formatResultParentClosingNote,
  resultContent,
  type GameSessionStats,
} from "../data/gameContent";

type Props = {
  session: GameSessionStats;
  onRestart: () => void;
};

export function ResultScreen({ session, onRestart }: Props) {
  return (
    <div className="flow-screen flow-screen--result">
      <img className="flow-screen-bg" src={sonucBg} alt="" />
      <div className="result-overlay">
        <div className="result-main-card">
          <h1 className="result-title">{resultContent.childClosingLine}</h1>
          <button type="button" className="flow-btn" onClick={onRestart}>
            {resultContent.restartButtonText}
          </button>
        </div>
      </div>
      <div className="result-parent-note-bar">
        <p className="result-parent-note">
          {formatResultParentClosingNote(session)}
        </p>
      </div>
    </div>
  );
}
