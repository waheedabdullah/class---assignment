import { useState } from "react";
import "./card.css"

function Card() {

const [card1, setCard1] = useState("red");
const [card2, setCard2] = useState("green");
const [card3, setCard3] = useState("blue");

  return (
    <div className="container">

      <div className="card-section">

        <div
          className="card"
          style={{ backgroundColor: card1 }}
        >
          Card 1
        </div>

        <button onClick={() => setCard1("purple")}>
          Change Color.
        </button>

      </div>


      <div className="card-section">

        <div
          className="card"
          style={{ backgroundColor: card2 }}
        >
          Card 2
        </div>

        <button onClick={() => setCard2("orange")}>
          Change Color.
        </button>

      </div>


      <div className="card-section">

        <div
          className="card"
          style={{ backgroundColor: card3 }}
        >
          Card 3
        </div>

        <button onClick={() => setCard3("pink")}>
          Change Color.
        </button>

      </div>

    </div>
  );
}

export default Card;

