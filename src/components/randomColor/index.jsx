import React from "react";

const RandomColor = () => {
  const [typeOfColor, setTypeOfColor] = React.useState("hex");
  const [color, setColor] = React.useState("#000000");

  // Function to generate a random HEX color
  const generateHexColor = () => {
    const randomColor = `#${Math.floor(Math.random() * 16777215).toString(16)}`;
    console.log(randomColor);
  };
  return (
    <section
      style={{ width: "100vw", height: "100vh", backgroundColor: color }}
      className="container"
    >
      <div>
        <h1>Random Color Generator</h1>
        <button>Generate HEX Color</button>
        <button>Generate RGB Color</button>
        <button>Generate Random Color</button>
      </div>
    </section>
  );
};

export default RandomColor;
