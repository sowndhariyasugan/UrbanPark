import React from "react";
import { useNavigate } from "react-router-dom";

function ParkingSpace() {
  const navigate = useNavigate();

  // Generate slot labels
  const rowA = Array.from({ length: 50 }, (_, i) => `${i + 1}A`);
  const rowB = Array.from({ length: 70 }, (_, i) => `${i + 1}B`);
  const total_slots = rowA.length + rowB.length;

  // TEMP mock data for occupied/available slots (later from backend)
  const parkingslots_occupied = 65;
  const parkingslots_available = total_slots - parkingslots_occupied;

  const slotStyle = {
    border: "1px solid #000000",
    borderRadius: "8px",
    height: "120px",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    color: "#00c5c5",
    fontWeight: "600",
    cursor: "pointer", // 👈 makes it feel clickable
    transition: "all 0.2s ease",
    position: "relative",
  };

  const handleSlotClick = (slotId) => {
    navigate(`/slots/${slotId}`);
  };

  const renderSlot = (slot) => (
    <div
      key={slot}
      style={slotStyle}
      onClick={() => handleSlotClick(slot)}
      onMouseEnter={(e) => {
        e.currentTarget.style.backgroundColor = "#e6ffff";
        e.currentTarget.style.border = "2px solid #00c5c5";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.backgroundColor = "transparent";
        e.currentTarget.style.border = "1px solid #000000";
      }}
      title="View slot details"   // 👈 hover hint
    >
      {slot}
    </div>
  );

  return (
    <div className="p-3">
       <h4 className="mb-3" style={{ color: "#00c5c5" }}>
          Parking Stats
        </h4>
      {/* Stats Container */}
      <div className="d-flex mb-4" style={{ gap: "16px" }}>

        {/* Total Slots */}
        <div
          style={{
            flex: 1,
            padding: "20px",
            borderRadius: "8px",
            backgroundColor: "#fff",
            boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
          }}
        >
          <h3 style={{ margin: 0, fontSize: "2rem", fontWeight: "400" }}>
            <span style={{ color: "#999" }}>{total_slots}</span>
          </h3>
          <p style={{ margin: "8px 0 0", color: "#666", fontSize: "0.9rem" }}>
            Total Parking Lots
          </p>
        </div>

        {/* Occupied Slots */}
        <div
          style={{
            flex: 1,
            padding: "20px",
            borderRadius: "8px",
            backgroundColor: "#fff",
            boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
          }}
        >
          <h3 style={{ margin: 0, fontSize: "2rem", fontWeight: "400" }}>
            <span style={{ color: "#e74c3c" }}>{parkingslots_occupied}</span>
            <span style={{ color: "#999" }}> / {total_slots}</span>
          </h3>
          <p style={{ margin: "8px 0 0", color: "#666", fontSize: "0.9rem" }}>
            Parking Lots Occupied
          </p>
        </div>

        {/* Available Slots */}
        <div
          style={{
            flex: 1,
            padding: "20px",
            borderRadius: "8px",
            backgroundColor: "#fff",
            boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
          }}
        >
          <h3 style={{ margin: 0, fontSize: "2rem", fontWeight: "400" }}>
            <span style={{ color: "#27ae60" }}>{parkingslots_available}</span>
            <span style={{ color: "#999" }}> / {total_slots}</span>
          </h3>
          <p style={{ margin: "8px 0 0", color: "#666", fontSize: "0.9rem" }}>
            Parking Lots Available
          </p>
        </div>
      </div>
      <div>
        <h4 className="mb-3" style={{ color: "#00c5c5" }}>
          Parking Occupancy
        </h4>

        <div className="mb-4">
          <div
            className="d-grid"
            style={{ gridTemplateColumns: "repeat(20, 1fr)", gap: "8px" }}
          >
            {rowA.map(renderSlot)}
          </div>
        </div>

        <div
          className="d-grid"
          style={{ gridTemplateColumns: "repeat(10, 1fr)", gap: "8px" }}
        >
          {rowB.map(renderSlot)}
        </div>
      </div>

    </div>
  );
}

export default ParkingSpace;
