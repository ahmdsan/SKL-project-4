import { useState } from 'react'
import HafalanCard from './components/HafalanCard.jsx'

function App() {
  const [hafalanList, setHafalanList] = useState([])
  const [surah, setSurah] = useState('')
  const [target, setTarget] = useState('')

  function tambahHafalan() {
    if (surah.trim() === '' || target === '') return
    const baru = {
      id: Date.now(),
      surah: surah.trim(),
      target: Number(target),
      progress: 0,
    }
    setHafalanList([...hafalanList, baru])
    setSurah('')
    setTarget('')
  }

  function ubahProgress(id, delta) {
    setHafalanList(hafalanList.map(item => {
      if (item.id !== id) return item
      const next = Math.max(0, Math.min(item.target, item.progress + delta))
      return { ...item, progress: next }
    }))
  }

  function resetProgress(id) {
    setHafalanList(hafalanList.map(item =>
      item.id === id ? { ...item, progress: 0 } : item
    ))
  }

  function hapusHafalan(id) {
    setHafalanList(hafalanList.filter(item => item.id !== id))
  }

  const totalSelesai = hafalanList.filter(
    item => item.progress >= item.target
  ).length

  return (
    <div className="app">
      <div className="container">
        <div className="header">
          <h1>📖 Penghitung Hafalan</h1>
          <p className="subtitle">Catat dan pantau progress hafalan Al-Qur&apos;an</p>

          {hafalanList.length > 0 && (
            <div className="stats">
              <span className="stat-badge">
                ✅ {totalSelesai} selesai
              </span>
              <span className="stat-badge">
                📚 {hafalanList.length} total
              </span>
            </div>
          )}
        </div>

        <div className="form">
          <input
            type="text"
            className="input"
            placeholder="Nama Surat (contoh: Al-Mulk)"
            value={surah}
            onChange={e => setSurah(e.target.value)}
          />
          <input
            type="number"
            className="input input-num"
            placeholder="Jumlah Ayat"
            value={target}
            onChange={e => setTarget(e.target.value)}
            min="1"
          />
          <button className="btn-add" onClick={tambahHafalan}>
            + Tambah Hafalan
          </button>
        </div>

        <div className="list">
          {hafalanList.length === 0 ? (
            <p className="empty">Belum ada hafalan. Tambahkan sekarang!</p>
          ) : (
            hafalanList.map(item => (
              <HafalanCard
                key={item.id}
                item={item}
                onProgress={ubahProgress}
                onReset={resetProgress}
                onDelete={hapusHafalan}
              />
            ))
          )}
        </div>
      </div>
    </div>
  )
}

export default App
