import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Bills() {

  // TEMP mock data (later from backend)
  const bills = [
    { id: 1, entryId: 1, duration:3.25, amount: 100, status: "PAID" },
    { id: 2, entryId: 2, duration:2, amount: 150, status: "PENDING" },
    { id: 3, entryId: 3, duration:1.5, amount: 200, status: "PAID" }, 
  ];
  const total_bills = bills.length;
  const paid_bills = bills.filter(b => b.status === "PAID").length;
  const pending_bills = bills.filter(b => b.status === "PENDING").length;
  

  return (
    <>
     <h4 style={{ color: "#00c5c5" }}>Bills Summary</h4>

     {/* Stats Container */}
      <div className="d-flex mb-4" style={{ gap: "16px" }}>

        {/* Total Bills */}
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
            <span style={{ color: "#999" }}>{total_bills}</span>
          </h3>
          <p style={{ margin: "8px 0 0", color: "#666", fontSize: "0.9rem" }}>
            Total Parking Bills
          </p>
        </div>

        {/* Paid Bills */}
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
            <span style={{ color: "#e74c3c" }}>{paid_bills}</span>
            <span style={{ color: "#999" }}> / {total_bills}</span>
          </h3>
          <p style={{ margin: "8px 0 0", color: "#666", fontSize: "0.9rem" }}>
            Paid Parking Bills
          </p>
        </div>

        {/* Pending Bills */}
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
            <span style={{ color: "#27ae60" }}>{pending_bills}</span>
            <span style={{ color: "#999" }}> / {total_bills}</span>
          </h3>
          <p style={{ margin: "8px 0 0", color: "#666", fontSize: "0.9rem" }}>
            Pending Parking Bills
          </p>
        </div>

      </div>

      
     <h4 style={{ color: "#00c5c5" }}>Parking Bills</h4>

      <div>
        {/* Search & Filter */}
      <div className="d-flex gap-2 my-3">
        <input
          className="form-control"
          placeholder="Search Id / EntryId"
        />
         <button className="btn btn-primary" type="button" aria-label="Search">
          <i className="bi bi-search"></i>
        </button>
        <select className="form-select w-25">
          <option>Filter by Status</option>
          <option>PAID</option>
          <option>PENDING</option>
        </select>
      </div>
      </div>

      <div>
        {/* Bills Table */}
      <table className="table table-hover">
        <thead className="table-light">
          <tr>
            <th>#</th>
            <th>Entry</th>
            <th>Duration</th>
            <th>Amount</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {bills.map((e, index) => (
            <tr
              key={e.id}
              style={{ cursor: "pointer" }}
              onClick={() => navigate(`/entries/${e.id}`)}
            >
              <td>{e.id}</td>
              <td>{e.entryId}</td>
              <td>{e.duration}</td>
              <td>{e.amount}</td>
              <td>{e.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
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

    </>
  );
}

export default Bills;
