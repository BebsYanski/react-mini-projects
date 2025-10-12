import React from "react";
import "./styles/App.css";
import Accordion from "./components/accordion";
import RandomColor from "./components/randomColor";

const App = () => {
  return (
    <div>
      <Accordion />
      <RandomColor />
    </div>
  );
};

export default App;
