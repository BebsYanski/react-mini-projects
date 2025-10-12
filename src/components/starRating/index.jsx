import React, { useState } from "react";
import { BiStar } from "react-icons/bi";
import "./style.css";
import { FaStar } from "react-icons/fa6";

const StarRating = ({ noOfStars = 5 }) => {
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);

  function handleClick(currentIndex) {
    setRating(currentIndex);
  }
  function handleMouseEnter(currentIndex) {
    setHover(currentIndex);
  }
  function handleMouseLeave() {
    setHover(rating);
  }

  console.log([...Array(noOfStars)]);
  return (
    <section>
      <div className="star-rating">
        <h1>Star Rating</h1>
        <div className="stars">
          {[...Array(noOfStars)].map((_, idx) => {
            idx += 1;
            return (
              <FaStar
                className={idx <= (hover || rating) ? "active" : "inactive"}
                key={idx}
                size={60}
                onClick={() => handleClick(idx)}
                onMouseMove={() => handleMouseEnter(idx)}
                onMouseLeave={() => handleMouseLeave()}
              />
            );
          })}
        </div>
        <div className="rate">
          <h2>Rating: </h2>
          <span style={{ color: "blue", fontSize: "3rem" }}>{rating}</span>
        </div>
      </div>
    </section>
  );
};

export default StarRating;
