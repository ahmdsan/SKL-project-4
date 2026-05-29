function HafalanCard({ item, onProgress, onReset, onDelete }) {
  const percent = item.target > 0
    ? Math.round((item.progress / item.target) * 100)
    : 0

  let status, statusClass
  if (item.progress === 0) {
    status = 'Belum Mulai'
    statusClass = 'status-belum'
  } else if (item.progress >= item.target) {
    status = 'Selesai ✅'
    statusClass = 'status-selesai'
  } else {
    status = 'Sedang Menghafal'
    statusClass = 'status-proses'
  }

  return (
    <div className="card">
      <div className="card-top">
        <div>
          <h3 className="card-surah">{item.surah}</h3>
          <p className="card-target">Target: {item.target} ayat</p>
        </div>
        <span className={`status ${statusClass}`}>{status}</span>
      </div>

      <div className="progress-bar">
        <div className="progress-fill" style={{ width: `${percent}%` }} />
      </div>

      <p className="progress-text">
        {item.progress} / {item.target} ayat ({percent}%)
      </p>

      <div className="card-actions">
        <button
          className="btn btn-minus"
          onClick={() => onProgress(item.id, -1)}
          disabled={item.progress === 0}
        >
          ➖
        </button>

        <button
          className="btn btn-plus"
          onClick={() => onProgress(item.id, 1)}
          disabled={item.progress >= item.target}
        >
          ➕
        </button>

        <button className="btn btn-reset" onClick={() => onReset(item.id)}>
          🔄 Reset
        </button>

        <button className="btn btn-hapus" onClick={() => onDelete(item.id)}>
          🗑️ Hapus
        </button>
      </div>
    </div>
  )
}

export default HafalanCard
