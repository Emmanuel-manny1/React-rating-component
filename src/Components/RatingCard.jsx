// import { useContext } from "react";
// import { RatingContext } from "./RatingContext";

export const RatingCard = () => {
  // const { rating, setRating } = useContext(RatingContext);
  const numbers = [1, 2, 3, 4, 5];

  // const handleRating = (num) => {
  //   setRating(num);
  // };

  return (
    <div className="rating-container">
      {numbers.map((num) => (
        <button
          key={num}
          onClick={() => {
            // handleRating(num);
            console.log("selected:", num);
          }}
          // style={{ background: rating === num ? "orange" : "grey" }}
        >
          {num}
        </button>
      ))}
    </div>
  );
};
