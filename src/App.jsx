import React from "react";
import "./styles/App.css";
import Accordion from "./components/accordion";
import RandomColor from "./components/randomColor";
import StarRating from "./components/starRating";

const App = () => {
  return (
    <div>
      <Accordion />
      <RandomColor />
      <StarRating noOfStars={10} />
    </div>
  );
};

export default App;
