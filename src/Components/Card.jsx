import { RatingCard } from "./RatingCard";
import { SubmitButton } from "./SubmitButton";

export const Card = () => {
  return (
    <div className="card">
      <div className="icon">
        <img src="/images/icon-star.svg" />
      </div>
      <h2>How did we do?</h2>
      <p>
        Please let us know how we did with your support request. All feedback is
        appreciated to help us improve our offering!
      </p>
      <RatingCard />
      <SubmitButton />
    </div>
  );
};
