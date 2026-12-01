import React, { useEffect, useState, type FormEvent } from "react";
import { shuffleArray } from "./lib/shuffleArray";
import { easyEmojiData, hardEmojiData, mediumEmojiData } from "./data";
import StartScreen from "./Components/StartScreen";
import GameOver from "./Components/GameOver";
import DisplayCards from "./Components/DisplayCards";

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
let emojis: string[];
let counter: number = 0;
const App = () => {
  const [startScreen, setStartScreen] = useState(true);
  const [isGameOver, setIsGameOver] = useState(false);
  const [firstCard, setFirstCard] = useState<SelectCardType>(initCardState);
  const [secondCard, setSecondCard] = useState<SelectCardType>(initCardState);
  function handleForm(e: FormEvent) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget as HTMLFormElement);
    const difficulty = formData.get("difficulty");
    console.log({ difficulty });

    switch (difficulty) {
      case "easy":
        emojis = easyEmojiData;
        break;
      case "medium":
        emojis = mediumEmojiData;
        break;
      case "hard":
        emojis = hardEmojiData;
        break;
      default:
        console.log("default");
        return;
    }
    shuffleArray(emojis);
    setIsGameOver(false);
    setStartScreen(false);
  }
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
      counter++;
      firstCard.element?.classList.add("matched-card");
      secondCard.element?.classList.add("matched-card");
      firstCard.element?.classList.remove("selected-card");
      secondCard.element?.classList.remove("selected-card");
      setFirstCard(() => initCardState);
      setSecondCard(() => initCardState);
      setTimeout(() => {
        if (counter * 2 == emojis.length) setIsGameOver(true);
      }, 1000);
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
  if (startScreen) {
    return <StartScreen handleForm={handleForm} />;
  }
  if (isGameOver) {
    return <GameOver setStartScreen={setStartScreen} />;
  }
  return <DisplayCards handleCardClick={handleCardClick} emojis={emojis} />;
};

export default App;
