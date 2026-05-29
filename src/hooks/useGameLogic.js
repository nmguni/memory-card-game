import { useEffect, useState } from "react";

export const useGameLogic = (cardValues) => {
   const [cards, setCards] = useState([]);
   const [flippedCards, setFlippedCards] = useState([])
   // keep track of matched cards 
   const [matchedCards, setMatchedCards] = useState([])
   const [score, setScore] = useState(0);
   const [moves, setMoves] = useState(0);
   const [isLocked, setIsLocked] = useState(false)


   // shuffle the cards 
   const shuffleArray = (array) => {
      // create copy
      const shuffled = [...array];
      // loop over items
      for (let i = shuffled.length - 1; i > 0; i--) {
         // generate a random position in new possition in array
         const j = Math.floor(Math.random() * (i + 1));
         [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
      }
      return shuffled;
   };


   const initializeGame = () => {
      // shuffle the cards 
      const shuffled = shuffleArray(cardValues)

      // change shuffled to cardValuse to unshulffle when testing

      const finalCards = shuffled.map((value, index) => (
         {
            id: index,
            value,
            isFlipped: false,
            isMatched: false,
         }));

      setCards(finalCards)
      setMoves(0)
      setScore(0)
      setMatchedCards([])
      setFlippedCards([])

   };

   useEffect(() => {
      initializeGame();
   }, [])


   const handleCardClick = (card) => {
      // dont allow alicking if card is already flipped or matched 
      if (card.isFlipped || card.isMatched || isLocked || flippedCards.length === 2) {
         return;
      }

      // updated card flipped state 
      const newCards = cards.map((c) => {
         if (c.id == card.id) {
            // change object inside of card to true
            return { ...c, isFlipped: true }
         } else {
            return c;
         }
      });

      setCards(newCards);

      // is a card a match. keep track of the last flipped card
      const newFlippedCars = [...flippedCards, card.id]
      setFlippedCards(newFlippedCars)

      // check for match if 2 cards are flipped
      if (flippedCards.length === 1) {
         setIsLocked(true)
         // get first card. flipped cards is a list of two ids
         const firstCard = cards[flippedCards[0]]

         // check if the emojis match
         if (firstCard.value === card.value) {

            setTimeout(() => {
               // IDS od cards that where matched 
               setMatchedCards((prev) => [...prev, firstCard.id, card.id]);
               setScore((prev) => prev + 1)
               // // updated card flipped state 
               setCards((prev) => prev.map((c) => {
                  if (c.id == card.id || c.id === firstCard.id) {
                     // change object inside of card to true
                     return { ...c, isMatched: true }
                  } else {
                     return c;
                  }
               }))
               setFlippedCards([])
               setIsLocked(false)
            }, 500)
         } else {

            setTimeout(() => {
               // flib back card 1, card
               const flippedBackCard = newCards.map((c) => {
                  if (newFlippedCars.includes(c.id) || card.id === card.id) {
                     return { ...c, isFlipped: false };
                  } else {
                     return c
                  }
               });
               setCards(flippedBackCard)

               setIsLocked(false)
               setFlippedCards([])
            }, 1000)
         }

         setMoves((prev) => prev + 1)
      }
   };

   const isGameComplete = matchedCards.length == cardValues.length;
   return {
      cards,
      score,
      moves,
      isGameComplete,
      initializeGame,
      handleCardClick,
   };

}
