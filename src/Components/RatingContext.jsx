import { createContext, useState } from "react";
export const RatingContext = createContext();

export function RatingProvider({ children }) {
  const [rating, setRating] = useState(null);
  const [submitted, setSubmitted] = useState(false);

  return (
    <RatingContext.Provider
      value={{ rating, setRating, submitted, setSubmitted }}
    >
      {children}
    </RatingContext.Provider>
  );
}
