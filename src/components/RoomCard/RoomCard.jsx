// src/components/RoomCard/RoomCard.jsx
import { Link } from "react-router-dom";
import "./RoomCard.css";

function RoomCard({ room }) {
  return (
    <Link to={`/detail/${room.id}`} className="room-card">
      <img src={room.image} alt={room.title} />
      <h4>{room.title}</h4>
      <p>{room.price.toLocaleString()} 원</p>
    </Link>
  );
}

export default RoomCard;
