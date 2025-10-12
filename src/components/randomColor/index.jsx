import React, { useEffect } from "react";

const RandomColor = () => {
  const [typeOfColor, setTypeOfColor] = React.useState("hex");
  const [color, setColor] = React.useState("#000000");

  useEffect(() => {
    if (typeOfColor === "rgb") generateRgbColor();
    else generateHexColor();
  }, [typeOfColor]);

  // Function to generate a random RGB color
  const generateRgbColor = () => {
    const r = Math.floor(Math.random() * 256);
    const g = Math.floor(Math.random() * 256);
    const b = Math.floor(Math.random() * 256);
    const randomColor = `rgb(${r}, ${g}, ${b})`;
    setColor(randomColor);
    console.log(randomColor);
  };

  // Function to generate a random HEX color
  const generateHexColor = () => {
    const randomColor = `#${Math.floor(Math.random() * 16777215).toString(16)}`;
    setColor(randomColor);
    console.log(randomColor);
  };
  return (
    <section
      style={{ width: "100vw", height: "100vh", backgroundColor: color }}
      className="container"
    >
      <div>
        <h1>Random Color Generator</h1>
        <button onClick={() => setTypeOfColor("hex")}>
          Generate HEX Color
        </button>
        <button onClick={() => setTypeOfColor("rgb")}>
          Generate RGB Color
        </button>
        <button
          onClick={typeOfColor === "hex" ? generateHexColor : generateRgbColor}
        >
          Generate Random Color
        </button>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            color: "#fff",
            fontSize: "2rem",
            marginTop: "1em",
          }}
        >
          <h3>{typeOfColor === "rgb" ? "RGB Color" : "HEX Color"}</h3>
          <h1>{color}</h1>
        </div>
      </div>
    </section>
  );
};

export default RandomColor;
