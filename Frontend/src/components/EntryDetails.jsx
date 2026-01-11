import { useParams } from "react-router-dom";

function EntryDetails() {
  const { entryId } = useParams();

  // TEMP mock (later fetch by entryId)
  const entry = {
    id: entryId,
    slotId: "2",
    vehicleModel: "Maruti Swift",
    vehicleNumber: "TN10CD5678",
    vehicleColor: "Blue",
    driverName: "Riya Sharma",
    driverEmail: "riya@example.com",
    startTime: "2025-11-06 09:15",
    endTime: "2025-11-06 11:45",
    status: "COMPLETED",
    payment: "PAID",
    amount: 120.0
  };

  return (
    <div>
      <h4 style={{ color: "#00c5c5" }}>
        Entry Details — #{entry.id}
      </h4>

      <div className="card mt-3">
        <div className="card-body">
          <p><strong>Slot ID:</strong> {entry.slotId}</p>
          <p><strong>Vehicle:</strong> {entry.vehicleModel}</p>
          <p><strong>Vehicle No:</strong> {entry.vehicleNumber}</p>
          <p><strong>Color:</strong> {entry.vehicleColor}</p>
          <p><strong>Driver:</strong> {entry.driverName}</p>
          <p><strong>Email:</strong> {entry.driverEmail}</p>
          <p><strong>Start Time:</strong> {entry.startTime}</p>
          <p><strong>End Time:</strong> {entry.endTime}</p>
          <p><strong>Status:</strong> {entry.status}</p>
          <p><strong>Payment:</strong> {entry.payment}</p>
          <p><strong>Total Amount:</strong> ₹{entry.amount}</p>
        </div>
      </div>
    </div>
  );
}

export default EntryDetails;
