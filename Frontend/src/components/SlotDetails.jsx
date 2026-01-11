import { useParams } from "react-router-dom";

function SlotDetails() {
  const { slotId } = useParams();

  return (
    <div>
      <h4 style={{ color: "#00c5c5" }}>Slot Details</h4>

      <div className="card mt-3">
        <div className="card-body">
          <h5>Slot ID: {slotId}</h5>
          <p>Status: Available</p>
          <p>Vehicle: —</p>
        </div>
      </div>
    </div>
  );
}

export default SlotDetails;
