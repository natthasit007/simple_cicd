import { useState } from 'react'
import { createRoot } from 'react-dom/client'
import './style.css'

const stops = [
  { id: 'P1', name: 'ประตูมหาวิทยาลัย', x: 17, y: 29 },
  { id: 'P3', name: 'โรงอาหาร', x: 31, y: 67 },
  { id: 'P4', name: 'อาคารเรียนรวม', x: 43, y: 47 },
  { id: 'P8', name: 'หอประชุม', x: 65, y: 34 },
  { id: 'P9', name: 'หอพักนักศึกษา', x: 72, y: 67 },
  { id: 'P14', name: 'สนามกีฬา', x: 51, y: 78 }
]

const trams = [
  { id: 'T1', driver: 'รถรางสายเหนือ', occupied: 9, eta: 5, x: 35, y: 34 },
  { id: 'T2', driver: 'รถรางสายใต้', occupied: 15, eta: 3, x: 67, y: 60 },
  { id: 'T3', driver: 'รถรางสายกลาง', occupied: 8, eta: 2, x: 53, y: 44 },
  { id: 'T4', driver: 'รถรางสำรอง', occupied: 3, eta: 8, x: 29, y: 53 }
]

function TramGlyph() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M7 3h10a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3h-1l2 2h-2l-2-2h-4l-2 2H6l2-2H7a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3Zm-1 5v6h12V8H6Zm2-3a1 1 0 1 0 0 2 1 1 0 0 0 0-2Zm8 0a1 1 0 1 0 0 2 1 1 0 0 0 0-2ZM8 16a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3Zm8 0a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3Z" />
    </svg>
  )
}

function App() {
  const [activeTab, setActiveTab] = useState('ride')
  const [pickup, setPickup] = useState('P4')
  const [destination, setDestination] = useState('')
  const [selectedTram, setSelectedTram] = useState('T3')
  const [bookingMessage, setBookingMessage] = useState('')
  const [zoom, setZoom] = useState(1)

  const pickupStop = stops.find((stop) => stop.id === pickup)
  const nearestTram = [...trams].sort((a, b) => a.eta - b.eta)[0]

  function requestRide() {
    if (!destination) {
      setBookingMessage('เลือกจุดหมายปลายทางก่อนเรียกรถ')
      return
    }

    const destinationStop = stops.find((stop) => stop.id === destination)
    setBookingMessage(`ส่งคำขอรถรางจาก ${pickupStop.id} ไป ${destinationStop.id} แล้ว (โหมดทดลอง)`)
  }

  return (
    <main className="tram-app">
      <section className="map-panel" aria-label="แผนผังเส้นทางรถราง">
        <div className="map-world" style={{ transform: `scale(${zoom})` }}>
          <svg
            className="map-art"
            viewBox="0 0 1200 800"
            preserveAspectRatio="xMidYMid slice"
            role="img"
            aria-label="แผนผังจำลองถนนและเส้นทางรถรางในมหาวิทยาลัย"
          >
            <rect width="1200" height="800" fill="#eaf0e6" />
            <path
              d="M720-60 670 95 755 175 690 280 775 355 690 455 770 550 695 650 755 860"
              fill="none"
              stroke="#b8dce2"
              strokeWidth="58"
            />
            <path
              d="M-50 180C165 110 275 235 430 185S715 105 865 180 1065 235 1260 150M-50 555c180-65 290-5 430-65s245-120 405-45 270 70 465-10M195-40c-15 160 85 245 45 390s-5 275 80 500M980-30c-80 175-15 285 40 395s40 265-10 470"
              fill="none"
              stroke="#d4d9d4"
              strokeWidth="42"
              strokeLinecap="round"
            />
            <path
              d="M-50 180C165 110 275 235 430 185S715 105 865 180 1065 235 1260 150M-50 555c180-65 290-5 430-65s245-120 405-45 270 70 465-10M195-40c-15 160 85 245 45 390s-5 275 80 500M980-30c-80 175-15 285 40 395s40 265-10 470"
              fill="none"
              stroke="#fff"
              strokeWidth="32"
              strokeLinecap="round"
            />
            <path
              d="M10 430 205 360 360 420 510 330 655 390 800 305 970 350 1130 255M130 700 245 600 405 650 535 560 690 625 850 530 1060 590M430 30 395 170 470 270 425 390 500 510 460 750"
              fill="none"
              stroke="#fff"
              strokeWidth="18"
              strokeLinecap="round"
            />
            <path
              d="M155 255 290 215 370 280 335 365 195 385ZM540 115 640 100 665 190 575 225ZM855 425 970 390 1035 465 980 530 865 510ZM280 470 370 440 420 500 385 570 275 550ZM720 675 820 625 875 695 835 770 735 745Z"
              fill="#dbe8d5"
              stroke="#c8d8c3"
              strokeWidth="4"
            />
            <path
              d="M183 315 320 266 432 350 460 455 570 490 660 415 780 442 865 360 968 390 1030 500 910 590 780 566 700 660 566 610 468 690 378 600 270 638 213 518 155 450Z"
              fill="none"
              stroke="#fff"
              strokeWidth="15"
              strokeLinejoin="round"
            />
            <path
              d="M183 315 320 266 432 350 460 455 570 490 660 415 780 442 865 360 968 390 1030 500 910 590 780 566 700 660 566 610 468 690 378 600 270 638 213 518 155 450Z"
              fill="none"
              stroke="#4285f4"
              strokeWidth="8"
              strokeLinejoin="round"
              strokeLinecap="round"
            />
            <text x="455" y="280" className="map-label map-label-campus">
              NPRU CAMPUS
            </text>
            <text x="830" y="230" className="map-label">
              ถนนมหาวิทยาลัย
            </text>
            <text x="205" y="735" className="map-label">
              แผนผังจำลอง
            </text>
          </svg>

          {stops.map((stop) => (
            <button
              className={`stop-marker ${pickup === stop.id ? 'is-selected' : ''}`}
              key={stop.id}
              onClick={() => {
                setPickup(stop.id)
                setBookingMessage('')
              }}
              style={{ left: `${stop.x}%`, top: `${stop.y}%` }}
              title={`${stop.id} ${stop.name}`}
              type="button"
            >
              {stop.id}
            </button>
          ))}

          {trams.map((tram) => (
            <button
              aria-label={`${tram.id} ผู้โดยสาร ${tram.occupied} คน`}
              className={`tram-marker ${tram.occupied === 15 ? 'is-full' : ''} ${
                selectedTram === tram.id ? 'is-current' : ''
              }`}
              key={tram.id}
              onClick={() => setSelectedTram(tram.id)}
              style={{ left: `${tram.x}%`, top: `${tram.y}%` }}
              title={`${tram.id} · ${tram.occupied}/15 คน`}
              type="button"
            >
              <TramGlyph />
              <span>{tram.occupied}</span>
            </button>
          ))}
        </div>

        <div className="map-zoom" aria-label="ควบคุมการซูมแผนผัง">
          <button
            aria-label="ขยายแผนผัง"
            disabled={zoom >= 1.25}
            onClick={() => setZoom((value) => Math.min(1.25, value + 0.1))}
            type="button"
          >
            +
          </button>
          <button
            aria-label="ย่อแผนผัง"
            disabled={zoom <= 0.9}
            onClick={() => setZoom((value) => Math.max(0.9, value - 0.1))}
            type="button"
          >
            −
          </button>
        </div>

        <div className="map-legend">
          <span>
            <i className="legend-dot legend-available" /> ยังมีที่นั่ง
          </span>
          <span>
            <i className="legend-dot legend-full" /> รถเต็ม
          </span>
          <span>
            <i className="legend-line" /> เส้นทางรถราง
          </span>
        </div>
      </section>

      <header className="topbar">
        <a className="brand" href="#dashboard" aria-label="NPRU Smart Tram หน้าหลัก">
          <span className="brand-icon">
            <TramGlyph />
          </span>
          <span>
            <strong>NPRU Smart Tram 2027</strong>
            <small>ระบบติดตามรถรางมหาวิทยาลัย</small>
          </span>
        </a>
        <div className="topbar-status">
          <span className="demo-pill">
            <i /> DEMO · ข้อมูลตัวอย่าง
          </span>
          <span className="tram-count">
            <TramGlyph /> รถวิ่งอยู่ {trams.length} คัน
          </span>
        </div>
      </header>

      <aside className="control-panel" id="dashboard">
        <div className="panel-heading">
          <div>
            <p className="eyebrow">NPRU CAMPUS TRANSIT</p>
            <h1>เดินทางในมหาวิทยาลัย</h1>
            <p className="panel-subtitle">เลือกป้าย ดูรถใกล้คุณ และวางแผนการเดินทาง</p>
          </div>
          <span className="panel-live">
            <i /> จำลอง
          </span>
        </div>

        <div className="tabs" role="tablist" aria-label="เมนูรถราง">
          <button
            aria-selected={activeTab === 'ride'}
            className={activeTab === 'ride' ? 'active' : ''}
            onClick={() => setActiveTab('ride')}
            role="tab"
            type="button"
          >
            เรียกรถราง
          </button>
          <button
            aria-selected={activeTab === 'trams'}
            className={activeTab === 'trams' ? 'active' : ''}
            onClick={() => setActiveTab('trams')}
            role="tab"
            type="button"
          >
            รถที่ให้บริการ <span>{trams.length}</span>
          </button>
          <button
            aria-selected={activeTab === 'stops'}
            className={activeTab === 'stops' ? 'active' : ''}
            onClick={() => setActiveTab('stops')}
            role="tab"
            type="button"
          >
            จุดจอด <span>{stops.length}</span>
          </button>
        </div>

        <div className="panel-content">
          {activeTab === 'ride' && (
            <section aria-label="เรียกรถราง">
              <label className="field-label" htmlFor="pickup">
                จุดรับผู้โดยสาร
              </label>
              <select
                id="pickup"
                onChange={(event) => {
                  setPickup(event.target.value)
                  setBookingMessage('')
                }}
                value={pickup}
              >
                {stops.map((stop) => (
                  <option key={stop.id} value={stop.id}>
                    {stop.id} · {stop.name}
                  </option>
                ))}
              </select>

              <label className="field-label destination-label" htmlFor="destination">
                จุดหมายปลายทาง
              </label>
              <select
                id="destination"
                onChange={(event) => {
                  setDestination(event.target.value)
                  setBookingMessage('')
                }}
                value={destination}
              >
                <option value="">เลือกจุดหมายปลายทาง</option>
                {stops
                  .filter((stop) => stop.id !== pickup)
                  .map((stop) => (
                    <option key={stop.id} value={stop.id}>
                      {stop.id} · {stop.name}
                    </option>
                  ))}
              </select>

              <div className="nearest-card">
                <span className="nearest-icon">
                  <TramGlyph />
                </span>
                <span className="nearest-copy">
                  <small>รถใกล้ป้าย {pickup} ที่สุด</small>
                  <strong>
                    {nearestTram.id} · ประมาณ {nearestTram.eta} นาที
                  </strong>
                </span>
                <span className="seat-pill">{nearestTram.occupied}/15 ที่นั่ง</span>
              </div>

              <button className="request-button" onClick={requestRide} type="button">
                <TramGlyph />
                เรียกรถจาก {pickup}
              </button>
              {bookingMessage && (
                <p className="feedback-message" role="status">
                  {bookingMessage}
                </p>
              )}
              <p className="demo-note">
                การเรียกรถเป็นตัวอย่างการทำงาน ยังไม่ได้เชื่อมต่อรถจริงหรือระบบ GPS
              </p>
            </section>
          )}

          {activeTab === 'trams' && (
            <section aria-label="รถรางที่ให้บริการ">
              <div className="section-title">
                <div>
                  <h2>รถรางในระบบ</h2>
                  <p>เลือกคันรถเพื่อดูตำแหน่งบนแผนผัง</p>
                </div>
                <span className="total-pill">{trams.length} คัน</span>
              </div>
              <div className="item-list">
                {trams.map((tram) => (
                  <TramCard
                    key={tram.id}
                    onClick={() => setSelectedTram(tram.id)}
                    selected={selectedTram === tram.id}
                    tram={tram}
                  />
                ))}
              </div>
            </section>
          )}

          {activeTab === 'stops' && (
            <section aria-label="จุดจอดรถราง">
              <div className="section-title">
                <div>
                  <h2>จุดจอดรถราง</h2>
                  <p>เลือกจุดจอดเพื่อกำหนดจุดรับ</p>
                </div>
                <span className="total-pill">{stops.length} จุด</span>
              </div>
              <div className="item-list">
                {stops.map((stop) => (
                  <button
                    className={`stop-row ${pickup === stop.id ? 'selected' : ''}`}
                    key={stop.id}
                    onClick={() => {
                      setPickup(stop.id)
                      setDestination('')
                      setBookingMessage('')
                    }}
                    type="button"
                  >
                    <span className="stop-code">{stop.id}</span>
                    <span className="stop-name">
                      {stop.name}
                      <small>สายหลัก · เปิดให้บริการ</small>
                    </span>
                    <span className="chevron">›</span>
                  </button>
                ))}
              </div>
            </section>
          )}

          {activeTab !== 'ride' && (
            <div className="list-footnote">
              <span className="status-dot" />
              ข้อมูลรถและจุดจอดในหน้านี้เป็นข้อมูลตัวอย่าง
            </div>
          )}
        </div>

        <footer className="panel-footer">
          <span className="footer-mark">
            <TramGlyph />
          </span>
          <span>ระบบรถรางอัจฉริยะ · มหาวิทยาลัยราชภัฏนครปฐม</span>
        </footer>
      </aside>
    </main>
  )
}

function TramCard({ tram, selected, onClick }) {
  const full = tram.occupied === 15

  return (
    <button className={`tram-card ${selected ? 'selected' : ''}`} onClick={onClick} type="button">
      <span className={`tram-card-icon ${full ? 'full' : ''}`}>
        <TramGlyph />
      </span>
      <span className="tram-card-main">
        <span className="tram-card-title">
          <strong>{tram.id}</strong>
          <span>{tram.driver}</span>
        </span>
        <span className="tram-card-meta">
          <span>{tram.occupied}/15 คน</span>
          <span>ถึงป้ายใน {tram.eta} นาที</span>
        </span>
        <span className="capacity-track">
          <i className={full ? 'full' : ''} style={{ width: `${(tram.occupied / 15) * 100}%` }} />
        </span>
      </span>
      <span className={`availability ${full ? 'full' : ''}`}>{full ? 'เต็ม' : 'ว่าง'}</span>
    </button>
  )
}

createRoot(document.getElementById('root')).render(<App />)
