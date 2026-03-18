import { useParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import { useSelector } from "react-redux";

function Card() {
  const { cardID } = useParams();

  const city = useSelector((state) =>
    state.cities.value.find((city) => city.id == String(cardID))
  );

  if (!city) {
    return (
      <>
        <Navbar />
        <h1 className="page-title" style={{ color: "red" }}>
          Città non trovata
        </h1>
      </>
    );
  }

  return (
    <>
      <Navbar />

      <div className="detail-container">
        <h1 className="detail-title">{city.name}</h1>

        {city.isVisited ? (
          <span className="status-visited detail-status">✓ visitata</span>
        ) : (
          <span className="status-not-visited detail-status">✗ non visitata</span>
        )}

        <img src={city.imgURL} alt={city.name} className="detail-img" />
      </div>
    </>
  );
}

export default Card;