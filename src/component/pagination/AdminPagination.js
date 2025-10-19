const AdminPagination = ({
  totalPages,
  currentPage,
  limit,
  onPageChange,
  onLimitChange,
}) => {
  //   if (totalPages <= 1) return null;

  const pageNumbers = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <div className="d-flex align-items-center justify-content-between">
      <nav className="d-flex justify-content-center my-4">
        <ul className="pagination pretty mb-0">
          {/* Left Arrow */}
          <li
            className={`page-item arrow ${currentPage === 1 ? "disabled" : ""}`}
            onClick={() => currentPage > 1 && onPageChange(currentPage - 1)}
          >
            <span
              className="page-link cursor-pointer"
              aria-label="Previous"
              style={{ cursor: "pointer" }}
            >
              &laquo;
            </span>
          </li>

          {/* page numbers */}
          {pageNumbers.map((page) => (
            <li
              key={page}
              className={`page-item ${page === currentPage ? "active" : ""}`}
              onClick={() => onPageChange(page)}
            >
              <span
                className="page-link cursor-pointer"
                style={{ cursor: "pointer" }}
              >
                {page}
              </span>
            </li>
          ))}

          {/* Right Arrow */}
          <li
            className={`page-item arrow ${
              currentPage === totalPages ? "disabled" : ""
            }`}
            onClick={() =>
              currentPage < totalPages && onPageChange(currentPage + 1)
            }
          >
            <span
              className="page-link cursor-pointer"
              aria-label="Next"
              style={{ cursor: "pointer" }}
            >
              &raquo;
            </span>
          </li>
        </ul>
      </nav>

      <select
        className="form-select ms-3"
        value={limit}
        onChange={(e) => onLimitChange(parseInt(e.target.value))}
        style={{ width: "auto" }}
      >
        {[10, 20, 50, 100].map((val) => (
          <option key={val} value={val}>
            {val} per page
          </option>
        ))}
      </select>
    </div>
  );
};

export default AdminPagination;
