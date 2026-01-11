import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

function BillDetails() {
  const { billId } = useParams();
  const navigate = useNavigate();
  const [bill, setBill] = useState(null);

  useEffect(() => {
    setBill({
      bill_id: billId,
      parking_id: 6,
      amount: 120.0,
      duration_hours: 3.25,
      payment_status: "PAID",
      date_record: "2025-11-06",
    });
  }, [billId]);

  if (!bill) return <p>Loading...</p>;

  return (
    <div className="p-4">
      <button
        className="btn mb-3"
        style={{
          backgroundColor: "#333333",
          color: "#ffffff",
        }}
        onClick={() => navigate(-1)}
      >
        ← Back
      </button>

      <h3 style={{ color: "#333333", fontWeight: "600" }}>
        Bill Details
      </h3>

      <div
        className="card mt-4"
        style={{
          border: "2px solid #00c5c5",
          borderRadius: "10px",
        }}
      >
        <div className="card-body" style={{ color: "#000000" }}>
          <p><strong>Bill ID:</strong> {bill.bill_id}</p>
          <p><strong>Parking ID:</strong> {bill.parking_id}</p>
          <p><strong>Amount:</strong> ₹{bill.amount}</p>
          <p><strong>Duration:</strong> {bill.duration_hours} hours</p>
          <p>
            <strong>Payment Status:</strong>{" "}
            <span
              className="badge"
              style={{
                backgroundColor:
                  bill.payment_status === "PAID"
                    ? "#00c5c5"
                    : "#333333",
                color: "#ffffff",
              }}
            >
              {bill.payment_status}
            </span>
          </p>
          <p><strong>Date:</strong> {bill.date_record}</p>
        </div>
      </div>
    </div>
  );
}

export default BillDetails;
