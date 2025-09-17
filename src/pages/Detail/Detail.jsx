import { useParams, useNavigate } from "react-router-dom";
import "./Detail.css";

function Detail({ rooms }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const room = rooms[id];

  if (!room) return <p>매물을 찾을 수 없습니다.</p>;

  return (
    <div className="detail-page">
      <h2>{room.title}</h2>
      {room.isReported && <p className="reported">⚠ 이 매물은 허위신고 되었습니다.</p>}
      <p>{room.content}</p>
      <p className="price">가격: {room.price.toLocaleString()} 원</p>
      <img src={room.image} alt={room.title} className="detail-img" />
      <button className="close-btn" onClick={() => navigate(-1)}>닫기</button>
    </div>
  );
}

export default Detail;
