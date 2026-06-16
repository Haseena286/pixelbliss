import { Link } from "react-router-dom";


function Home() {
  return (
    <div className="home">

      <h1>📸 PixelBliss</h1>
      <p>Discover Photography</p>

      <Link to="/gallery">
        <button>Enter Gallery</button>
      </Link>

    </div>
  );
}

export default Home;
