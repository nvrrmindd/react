import { PAGE_SIZES } from '../constants'

export default function Pagination({ page, totalPages, pageSize, onChange }) {
  return (
    <div className="pagination">
      <button className="btn ghost" disabled={page <= 1} onClick={() => onChange({ page: page - 1 })}>
        ← Prev
      </button>
      <span>
        Page {page} of {totalPages}
      </span>
      <button className="btn ghost" disabled={page >= totalPages} onClick={() => onChange({ page: page + 1 })}>
        Next →
      </button>
      <label className="page-size">
        <span className="small muted">Per page</span>
        <select className="input" value={pageSize} onChange={(e) => onChange({ pageSize: e.target.value })}>
          {PAGE_SIZES.map((size) => (
            <option key={size} value={size}>
              {size}
            </option>
          ))}
        </select>
      </label>
    </div>
  )
}
