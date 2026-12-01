import React, { useEffect, useState } from "react";
let emojis = ["🥳", "🥳", "💐", "💐", "😍", "😍"];
interface SelectCardType {
  id: number;
  value: string | undefined;
  element: HTMLDivElement | null;
}
const initCardState: SelectCardType = {
  id: -1,
  value: "",
  element: null,
};
const App = () => {
  const [firstCard, setFirstCard] = useState<SelectCardType>(initCardState);
  const [secondCard, setSecondCard] = useState<SelectCardType>(initCardState);
  
  useEffect(() => {
    if (secondCard.value == "") return;
    if (firstCard.value != secondCard.value) {
      setTimeout(() => {
        firstCard.element?.classList.remove("selected-card");
        secondCard.element?.classList.remove("selected-card");
        setFirstCard(() => initCardState);
        setSecondCard(() => initCardState);
      }, 1000);
    } else {
      firstCard.element?.classList.add("matched-card");
      secondCard.element?.classList.add("matched-card");
      firstCard.element?.classList.remove("selected-card");
      secondCard.element?.classList.remove("selected-card");
      setFirstCard(() => initCardState);
      setSecondCard(() => initCardState);
    }
  }, [secondCard]);
  function handleCardClick(event: React.MouseEvent<HTMLDivElement>) {
    if (firstCard.id != -1 && secondCard.id != -1) return;

    const cardElement = (event.target as HTMLElement).closest<HTMLDivElement>(
      ".card",
    );
    if (!cardElement) return;

    const cardId = Number(cardElement.dataset.cardId);
    if (cardId == firstCard.id || cardId == secondCard.id) return;

    cardElement.classList.add("selected-card");
    const emojiValue = cardElement.dataset.emojiValue;
    if (firstCard.id == -1)
      setFirstCard({
        id: cardId,
        value: emojiValue,
        element: cardElement,
      });
    else if (secondCard.id == -1) {
      setSecondCard(() => ({
        id: cardId,
        value: emojiValue,
        element: cardElement,
      }));
    }
  }
  return (
    <div className="card-container" onClick={handleCardClick}>
      {emojis.map((el, idx) => {
        return (
          <div
            key={idx}
            className="card"
            data-card-id={idx}
            data-emoji-value={el}
          >
            <div className="card-back">
              <span className="emoji">{el}</span>
            </div>
            <div className="card-front">
              <span className="emoji question-mark">❔</span>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default App;
