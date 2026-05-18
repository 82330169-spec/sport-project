import barcelona from "../images/barcelona.jpg";
import madrid from "../images/madrid.jpg";
import manunited from "../images/manunited.jpg";
import bayern from "../images/bayern.jpg";

function Teams() {
  return (
    <div>

      <h1>Famous Football Teams</h1>

      <div>

        <h2>Barcelona</h2>

        <p>
          Barcelona is the best club in Spain.
        </p>

        <img src={barcelona} alt="Barcelona" width="300" />

      </div>

      <div>

        <h2>Real Madrid</h2>

        <p>
          Real Madrid has won many European championships.
        </p>

        <img src={madrid} alt="Real Madrid" width="300" />

      </div>

      <div>

        <h2>Manchester United</h2>

        <p>
          Manchester United is one of the biggest clubs in England.
        </p>

        <img src={manunited} alt="Manchester United" width="300" />

      </div>

      <div>

        <h2>Bayern Munich</h2>

        <p>
          Bayern Munich is one of the strongest clubs in Germany.
        </p>

        <img src={bayern} alt="Bayern Munich" width="300" />

      </div>

    </div>
  );
}

export default Teams;