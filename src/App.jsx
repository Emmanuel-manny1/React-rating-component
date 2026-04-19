import "./index.css";
import { Card } from "./Components/Card";
import { ThankYou } from "./Components/ThankYou";
import { RatingContext, RatingProvider } from "./Components/RatingContext";
import { useContext } from "react";

function App() {
  // use the Provider in the main.js to wrap the App
  // useContext should not be used with the context provider in the same page
  const { submitted } = useContext(RatingContext); // useContext

  console.log(submitted);

  return <>{submitted ? <ThankYou /> : <Card />}</>;
}

export default App;
