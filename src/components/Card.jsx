export const Card = ({ card, onClick }) => {
   return (
      <div
         // check if card is flibbed, if so, apply class name
         className={`card ${card.isFlipped ? "flipped" : ""} ${card.isMatched ? "matched" : ""
            }`}
         onClick={() => onClick(card)}
      >
         <div className="card-front">?</div>
         <div className="card-back">{card.value}</div>
      </div>
   )
}
