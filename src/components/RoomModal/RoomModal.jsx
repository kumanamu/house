import "./RoomModal.css";

function RoomModal({ room, onClose }) {
  if (!room) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="modal-box"
        onClick={(e) => e.stopPropagation()}
      >
        {room.reported && (
          <div className="reported-banner">
            ⚠ 이 매물은 허위매물로 신고되었습니다
          </div>
        )}
        <h2>{room.title}</h2>
        <p>{room.content}</p>
        <p className="price">{room.price.toLocaleString()} 원</p>
        <img src={room.image} alt={room.title} />
        <button onClick={onClose}>닫기</button>
      </div>
    </div>
  );
}

export default RoomModal;
