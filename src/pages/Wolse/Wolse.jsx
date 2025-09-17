import { useState } from "react";
import RoomList from "../../components/RoomList/RoomList";
import RoomModal from "../../components/RoomModal/RoomModal";
import "./Wolse.css";

function Wolse({ rooms }) {
  const [selectedRoom, setSelectedRoom] = useState(null);

  return (
    <div className="wolse">
      <h1>월세 매물 리스트</h1>
      <RoomList rooms={rooms} onSelectRoom={setSelectedRoom} />
      
      {/* 모달 팝업 */}
      {selectedRoom && (
        <RoomModal
          room={selectedRoom}
          onClose={() => setSelectedRoom(null)}
        />
      )}
    </div>
  );
}

export default Wolse;
