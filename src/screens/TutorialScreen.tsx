import tutorialBg from "../assets/tutorial.png";
import type { TutorialContent } from "../data/gameContent";

type Props = {
  page: TutorialContent;
  onContinue: () => void;
};

export function TutorialScreen({ page, onContinue }: Props) {
  return (
    <div className="flow-screen flow-screen--tutorial">
      <img className="flow-screen-bg" src={tutorialBg} alt="" />
      <div className="tutorial-scene">
        <div className="tutorial-copy-anchor">
          <h2 className="tutorial-title">{page.title}</h2>
          <p className="tutorial-body">{page.body}</p>
        </div>
        <div className="tutorial-actions-anchor">
          <button type="button" className="flow-btn" onClick={onContinue}>
            {page.buttonText}
          </button>
        </div>
      </div>
    </div>
  );
}
