interface DisplayCardsProps {
  handleCardClick: (e: React.MouseEvent<HTMLDivElement>) => void;
  emojis: string[];
}
const DisplayCards = ({ handleCardClick, emojis }: DisplayCardsProps) => {
  return (
    <div className="card-container" onClick={handleCardClick}>
      {emojis.map((el, idx) => {
        return (
          <div
            key={idx}
            className="card cursor-pointer rounded-2xl shadow-lg shadow-indigo-950/10 ring-1 ring-white/60 transition duration-200 hover:-translate-y-1 hover:shadow-xl hover:shadow-indigo-950/20 focus:outline-none"
            data-card-id={idx}
            data-emoji-value={el}
          >
            <div className="card-back rounded-2xl bg-gradient-to-br from-white to-indigo-50 ring-1 ring-inset ring-indigo-100">
              <span className="emoji text-[clamp(2rem,7vw,4.5rem)] drop-shadow-sm">
                {el}
              </span>
            </div>
            <div className="card-front rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-600 shadow-inner ring-1 ring-inset ring-white/20">
              <span className="emoji question-mark text-[clamp(2rem,7vw,4.5rem)] text-white drop-shadow-md">
                ❔
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default DisplayCards;
