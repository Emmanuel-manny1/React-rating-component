import "./index.css";
import { Card } from "./Components/Card";
import { ThankYou } from "./Components/ThankYou";
// import { useContext } from "react";
// import { RatingContext, RatingProvider } from "./Components/RatingContext";

function App() {
  return (
    // <RatingProvider>
      <Main />
    // </RatingProvider>
  );
}

function Main() {
  // const {submitted} = useContext(RatingContext);
  return (
    <>
     {/* {submitted ?  */}
      <ThankYou />
       {/* :  */}
      <Card />
      {/* } */}
    </>
  );
}

export default App;
