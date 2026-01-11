import { useNavigate } from "react-router-dom";

function Slots() {
  const navigate = useNavigate();

  // TEMP mock data (later comes from backend)
  const slots = [
    { id: "1A", type: "Car", status: "Available" },
    { id: "2A", type: "Car", status: "Occupied" },
    { id: "3B", type: "Bike", status: "Available" }
  ];
  const total_slots = slots.length;

  // TEMP mock data for occupied/available slots (later from backend)
  const parkingslots_occupied =1;
  const parkingslots_available = total_slots - parkingslots_occupied;



  return (
    <div>

      <h4 style={{ color: "#00c5c5" }}>Slots Summary</h4>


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

      
      <h4 style={{ color: "#00c5c5" }}>Parking Slots </h4>


      {/* Search & Filter (placeholder) */}
      <div className="d-flex gap-2 my-3">
        <input className="form-control" placeholder="Search by slot ID" aria-label="Search slot ID" />
        <button className="btn btn-primary" type="button" aria-label="Search">
          <i className="bi bi-search"></i>
        </button>
        <select className="form-select w-25" aria-label="Filter by status">
          <option>Filter by status</option>
          <option>All</option>
          <option>Available</option>
          <option>Occupied</option>
        </select>
      </div>

      <div>
        {/* Table */}
        <table className="table table-hover">
          <thead className="table-light">
            <tr>
              <th>#</th>
              <th>Slot ID</th>
              <th>Type</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {slots.map((slot, index) => (
              <tr
                key={slot.id}
                style={{ cursor: "pointer" }}
                onClick={() => navigate(`/slots/${slot.id}`)}
              >
                <td>{index + 1}</td>
                <td style={{ color: "#00c5c5" }}>{slot.id}</td>
                <td>{slot.type}</td>
                <td>{slot.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {/* Pagination */}
      <div className="d-flex justify-content-center mt-4">
        {(() => {
          const totalPages = 10;
          const currentPage = 1;

          const getPageNumbers = () => {
            const pages = [];
            if (totalPages <= 7) {
              for (let i = 1; i <= totalPages; i++) pages.push(i);
            } else {
              if (currentPage <= 3) {
                pages.push(1, 2, 3, '...', totalPages);
              } else if (currentPage >= totalPages - 2) {
                pages.push(1, '...', totalPages - 2, totalPages - 1, totalPages);
              } else {
                pages.push(1, '...', currentPage - 1, currentPage, currentPage + 1, '...', totalPages);
              }
            }
            return pages;
          };

          const buttonStyle = {
            minWidth: '40px',
            height: '40px',
            border: '1px solid #dee2e6',
            backgroundColor: '#fff',
            borderRadius: '8px',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transition: 'all 0.2s ease',
            fontWeight: '500',
            color: '#333',
          };

          const activeStyle = {
            ...buttonStyle,
            backgroundColor: '#00c5c5',
            color: '#fff',
            border: '1px solid #00c5c5',
          };

          const disabledStyle = {
            ...buttonStyle,
            cursor: 'not-allowed',
            opacity: 0.5,
            backgroundColor: '#f8f9fa',
          };

          const ellipsisStyle = {
            ...buttonStyle,
            border: 'none',
            cursor: 'default',
            backgroundColor: 'transparent',
          };

          return (
            <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
              <button
                style={currentPage === 1 ? disabledStyle : buttonStyle}
                disabled={currentPage === 1}
                onMouseEnter={(e) => currentPage !== 1 && (e.target.style.backgroundColor = '#f0f0f0')}
                onMouseLeave={(e) => currentPage !== 1 && (e.target.style.backgroundColor = '#fff')}
              >
                ‹
              </button>

              {getPageNumbers().map((page, index) => (
                page === '...' ? (
                  <span key={`ellipsis-${index}`} style={ellipsisStyle}>…</span>
                ) : (
                  <button
                    key={page}
                    style={page === currentPage ? activeStyle : buttonStyle}
                    onMouseEnter={(e) => page !== currentPage && (e.target.style.backgroundColor = '#f0f0f0')}
                    onMouseLeave={(e) => page !== currentPage && (e.target.style.backgroundColor = '#fff')}
                  >
                    {page}
                  </button>
                )
              ))}

              <button
                style={currentPage === totalPages ? disabledStyle : buttonStyle}
                disabled={currentPage === totalPages}
                onMouseEnter={(e) => currentPage !== totalPages && (e.target.style.backgroundColor = '#f0f0f0')}
                onMouseLeave={(e) => currentPage !== totalPages && (e.target.style.backgroundColor = '#fff')}
              >
                ›
              </button>
            </div>
          );
        })()}
      </div>


    </div>
  );
}

export default Slots;
