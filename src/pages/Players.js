import messi from "../images/messi.jpg";
import ronaldo from "../images/ronaldo.jpg";

function Players() {
  return (
    <div>

      <h1>Famous Players</h1>

      <div>

        <h2>Lionel Messi</h2>

        <p>
          Messi is one of the greatest football players in history. He is the Goat.
        </p>

        <img src={messi} alt="Messi" width="300" />

      </div>

      <div>

        <h2>Cristiano Ronaldo</h2>

        <p>
          Ronaldo is known for his amazing goals and skills.
        </p>

        <img src={ronaldo} alt="Ronaldo" width="300" />

      </div>

    </div>
  );
}

export default Players;