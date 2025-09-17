import "./RoomModal.css";

function RoomModal({ room, onClose }) {
  if (!room) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>
        <h2>{room.title}</h2>
        <p>{room.content}</p>
        <p className="price">{room.price.toLocaleString()} 원</p>
        <img src={room.image} alt={room.title} />
        <div className="modal-footer">
          <button className="close-btn" onClick={onClose}>
            닫기
          </button>
        </div>
      </div>
    </div>
  );
}

export default RoomModal;
