// import { useContext } from "react";
// import { RatingContext } from "./RatingContext";

export const ThankYou = () => {
  // const { rating } = useContext(RatingContext);
  return (
    <div className="card thank-you">
      <img src="/images/illustration-thank-you.svg" />

      <div className="selected">
        {/* <span className="selected-txt">You selected {rating} out of 5</span> */}
      </div>

      <h2>Thank you!</h2>
      <p className="message">
        We appreciate you taking your time to give a rating. If you ever need
        more support, don't hesitate to get in touch!
      </p>
    </div>
  );
};
