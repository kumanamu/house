import { useParams, useNavigate } from "react-router-dom";
import "./Detail.css";

function Detail({ rooms }) {
  const { id } = useParams();
  const navigate = useNavigate();

  const room = rooms.find((item) => item.id === parseInt(id));

  if (!room) {
    return <div>존재하지 않는 매물입니다.</div>;
  }

  return (
    <div className="detail">
      <h2>{room.title}</h2>
      <p>{room.content}</p>
      <p>가격: {room.price.toLocaleString()} 원</p>
      <img src={room.image} alt={room.title} className="detail-img" />

      <div className="detail-footer">
        <button className="close-btn" onClick={() => navigate(-1)}>닫기</button>
      </div>
    </div>
  );
}

export default Detail;
