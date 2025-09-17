import RoomCard from "../RoomCard/RoomCard";
import "./RoomList.css";

function RoomList({ rooms, onSelectRoom }) {
  return (
    <div className="room-list">
      {rooms.map((room) => (
        <div key={room.id} onClick={() => onSelectRoom(room)}>
          <RoomCard room={room} />
        </div>
      ))}
    </div>
  );
}

export default RoomList;
