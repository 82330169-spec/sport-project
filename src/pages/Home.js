import football from "../images/football.jpg";

function Home() {
  return (
    <div>

      <h1>Welcome to Sport World</h1>

      <img src={football} alt="Football" width="500" />

      <p>
        This website provides information about famous football players
        and teams around the world.
      </p>

    </div>
  );
}

export default Home;