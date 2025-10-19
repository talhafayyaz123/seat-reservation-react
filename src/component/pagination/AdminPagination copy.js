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
      <nav>
        <ul className="pagination mb-0">
          <li
            className={`page-item ${currentPage === 1 ? "disabled" : ""}`}
            onClick={() => currentPage > 1 && onPageChange(currentPage - 1)}
          >
            <button className="page-link">Prev</button>
          </li>

          {pageNumbers.map((page) => (
            <li
              key={page}
              className={`page-item ${page === currentPage ? "active" : ""}`}
              onClick={() => onPageChange(page)}
            >
              <button className="page-link">{page}</button>
            </li>
          ))}

          <li
            className={`page-item ${
              currentPage === totalPages ? "disabled" : ""
            }`}
            onClick={() =>
              currentPage < totalPages && onPageChange(currentPage + 1)
            }
          >
            <button className="page-link">Next</button>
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
