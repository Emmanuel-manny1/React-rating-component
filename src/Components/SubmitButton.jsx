// import { useContext } from "react";
// import { RatingContext } from "./RatingContext";

export const SubmitButton = () => {
  // const { setSubmitted } = useContext(RatingContext);
  const handleSubmit = () => {
    // setSubmitted(true);
  };

  return (
    <button onClick={handleSubmit} className="submit-btn">
      Submit
    </button>
  );
};
