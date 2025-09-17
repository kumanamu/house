import { Link } from "react-router-dom";
import "./Wolse.css";

function Wolse({ rooms, onReport }) {
  return (
    <div className="wolse-list">
      <h2>월세 매물 리스트</h2>
      <div className="room-grid">
        {rooms.map((room, i) => (
          <div className="room-card" key={i}>
            <Link to={`/detail/${i}`}>
              <img src={room.image} alt={room.title} className="room-img" />
              <h3>{room.title}</h3>
              <p>{room.price.toLocaleString()} 원</p>
            </Link>
            {room.isReported ? (
              <p className="reported">⚠ 허위매물</p>
            ) : (
              <button className="report-btn" onClick={() => onReport(i)}>
                허위매물 신고
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default Wolse;
