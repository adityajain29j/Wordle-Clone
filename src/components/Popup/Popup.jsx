import React, { useState } from "react";
import "./Popup.css";
import CloseIcon from "../../icons/CloseIcon";
import { STATUS } from "../../utils/utils";

const getEmojiGrid = (boardStatus) => {
  const map = {
    green: "🟩",
    yellow: "🟨",
    gray: "⬛",
  };

  return boardStatus
    .map((row) =>
      Object.values(row)
        .map((v) => map[v])
        .join("")
    )
    .join("\n");
};


const Popup = ({
  trigger,
  setTrigger,
  winStatus,
  wordOfTheDay,
  noOfGuess,
  takeMoreGuess,
  boardStatus,
}) => {
  const [color, setColor] = useState("black");

  const [shouldShowAnswer, setShouldShowAnswer] = useState(false);

  const emojiGrid = getEmojiGrid(boardStatus);

  const takeMoreGuessHandler = () => {
    setTrigger(false);
    setShouldShowAnswer(true);
    takeMoreGuess();
  };

  const copyToClipBoardHandler = async () => {
    
    // const emojiGrid = getEmojiGrid(guesses);
    // const shareText = `Wordle Clone #42\n${guesses.length}/6\n\n${emojiGrid}`;

    try {
      await navigator.share({emojiGrid});
      console.log("Copied results to clipboard! 🟩");
    } catch (err) {
      console.error("Failed to copy:", err);
    }
  };


  return trigger ? (
    <div className="popup-window">
      <div className="content-window">
        <div className="close-row">
          <div
            className="close-btn"
            onClick={() => {
              setColor("black");
              setTrigger(false);
            }}
            onMouseEnter={() => setColor("red")}
            onMouseLeave={() => setColor("black")}
          >
            <CloseIcon size="24px" color={color} />
          </div>
        </div>
        <div className="win-status"> {winStatus} </div>
        <div className="summary">
          {(winStatus === STATUS.WIN || shouldShowAnswer) && (
            <div className="display-answer">
              <div className="answer-text">The word set was:</div>
              <div className="answer">{wordOfTheDay}</div>
              {winStatus === STATUS.WIN && (
                <div>
                  <pre className="board-status">
                    {emojiGrid}
                  </pre>
                  <button className="copy-clipboard" onClick={copyToClipBoardHandler}>
                    Copy to clipboard!
                  </button>
                  <div className="guesses">
                    Turns took to guess: {noOfGuess}
                  </div>
                </div>
              )}
            </div>
          )}
          {winStatus !== STATUS.WIN && !shouldShowAnswer && (
            <div className="btn-cta">
              <div>Your chances are over</div>
              <div className="btn-more-guesses" onClick={takeMoreGuessHandler}>
                Get 5 more guesses
              </div>
              <div
                className="btn-show-answer"
                onClick={() => setShouldShowAnswer(true)}
              >
                Show answer
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  ) : (
    ""
  );
};

export default Popup;
