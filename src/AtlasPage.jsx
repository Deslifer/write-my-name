import { useMemo, useRef, useState, useCallback, useEffect } from 'react'
import Header from './Header.jsx'
import Footer from './Footer.jsx'
import { YEARS, getAtlasView, getAvailableModes } from './atlasData.js'

function yearIndexToPercent(index) {
  return (index / (YEARS.length - 1)) * 100
}

function yearToPercent(year) {
  const idx = YEARS.indexOf(year)
  if (idx !== -1) return yearIndexToPercent(idx)
  let lo = 0
  while (lo < YEARS.length - 1 && YEARS[lo + 1] < year) lo++
  const hi = Math.min(lo + 1, YEARS.length - 1)
  const [y0, y1] = [YEARS[lo], YEARS[hi]]
  const ratio = y1 === y0 ? 0 : (year - y0) / (y1 - y0)
  return yearIndexToPercent(lo) + ratio * (yearIndexToPercent(hi) - yearIndexToPercent(lo))
}

function percentToYear(percent) {
  const idx = (percent / 100) * (YEARS.length - 1)
  const lo = Math.max(0, Math.min(YEARS.length - 1, Math.floor(idx)))
  const hi = Math.min(YEARS.length - 1, lo + 1)
  const frac = idx - lo
  return YEARS[lo] + frac * (YEARS[hi] - YEARS[lo])
}

function nearestYear(year) {
  return YEARS.reduce((best, y) => (Math.abs(y - year) < Math.abs(best - year) ? y : best), YEARS[0])
}

// decorative minor ticks between major years — purely visual, not clickable
function buildMinorTicks() {
  const ticks = []
  for (let i = 0; i < YEARS.length - 1; i++) {
    const span = YEARS[i + 1] - YEARS[i]
    const count = Math.min(6, Math.max(1, Math.round(span / 10)))
    const p0 = yearIndexToPercent(i)
    const p1 = yearIndexToPercent(i + 1)
    for (let j = 1; j <= count; j++) {
      ticks.push({ key: `${YEARS[i]}-${j}`, percent: p0 + ((p1 - p0) * j) / (count + 1) })
    }
  }
  return ticks
}
const MINOR_TICKS = buildMinorTicks()

const PlusIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
    <path d="M10 4v12M4 10h12" stroke="#2C2822" strokeWidth="1.6" strokeLinecap="round" />
  </svg>
)
const MinusIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
    <path d="M4 10h12" stroke="#2C2822" strokeWidth="1.6" strokeLinecap="round" />
  </svg>
)
const CloseIcon = () => (
  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
    <path d="M4 4l10 10M14 4L4 14" stroke="#2C2822" strokeWidth="1.6" strokeLinecap="round" />
  </svg>
)

function TerritoryModal({ territory, onClose }) {
  // mount/unmount is delayed by `open` so the slide-out transition can play
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (territory) {
      // next tick, so the initial (offscreen) state actually paints first
      const id = requestAnimationFrame(() => setOpen(true))
      return () => cancelAnimationFrame(id)
    }
    setOpen(false)
  }, [territory])

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  if (!territory) return null

  return (
    <>
      <div
        className={`territory-modal__backdrop ${open ? 'territory-modal__backdrop--open' : ''}`}
        onClick={onClose}
      />
      <aside className={`territory-modal ${open ? 'territory-modal--open' : ''}`} role="dialog" aria-label={territory.name}>
        <button className="territory-modal__close" onClick={onClose} aria-label="Закрыть">
          <CloseIcon />
        </button>
        <div className="territory-modal__swatch" style={{ background: territory.color }} />
        <h3 className="territory-modal__title">{territory.name}</h3>
        {territory.info?.summary && (
          <p className="territory-modal__summary">{territory.info.summary}</p>
        )}
        {territory.info?.facts?.length > 0 && (
          <dl className="territory-modal__facts">
            {territory.info.facts.map((f) => (
              <div className="territory-modal__fact" key={f.label}>
                <dt>{f.label}</dt>
                <dd>{f.value}</dd>
              </div>
            ))}
          </dl>
        )}
      </aside>
    </>
  )
}

export default function AtlasPage() {
  const [year, setYear] = useState(1899)
  const [modeOverride, setModeOverride] = useState(null)
  const [zoom, setZoom] = useState(1)
  const [hovered, setHovered] = useState(null)
  const [selected, setSelected] = useState(null)
  const trackRef = useRef(null)
  const dragging = useRef(false)

  const available = useMemo(() => getAvailableModes(year), [year])
  const activeMode = useMemo(() => {
    if (modeOverride) return modeOverride
    if (available.external) return 'external'
    if (available.internal) return 'internal'
    return 'external'
  }, [modeOverride, available])

  const view = useMemo(() => getAtlasView(year, activeMode), [year, activeMode])

  // closing the modal whenever the year/mode changes underneath it
  useEffect(() => { setSelected(null) }, [year, activeMode])

  const selectYearFromClientX = useCallback((clientX) => {
    const track = trackRef.current
    if (!track) return
    const rect = track.getBoundingClientRect()
    const ratio = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width))
    const rawYear = percentToYear(ratio * 100)
    setYear(nearestYear(rawYear))
  }, [])

  const handlePointerDown = (e) => {
    dragging.current = true
    selectYearFromClientX(e.clientX)
  }
  const handlePointerMove = (e) => {
    if (dragging.current) selectYearFromClientX(e.clientX)
  }
  const stopDragging = () => { dragging.current = false }

  return (
    <div className="page">
      <Header theme="onLight" />

      <section className="atlas-page">
        <div className="atlas-page__top">
          <div className="atlas-page__title">
            <h1>{view.title}</h1>
            <p>{view.period}</p>
          </div>
          <div className="atlas-page__toggle">
            <button
              className={`pill-btn ${activeMode === 'external' ? 'pill-btn--active' : ''}`}
              onClick={() => setModeOverride('external')}
            >
              Внешние границы
            </button>
            <button
              className={`pill-btn ${activeMode === 'internal' ? 'pill-btn--active' : ''}`}
              onClick={() => setModeOverride('internal')}
            >
              Внутреннее устройство
            </button>
          </div>
        </div>

        {view.placeholder && (
          <p className="atlas-page__notice">
            Для {year} года вид «{activeMode === 'external' ? 'Внешние границы' : 'Внутреннее устройство'}» ещё не оцифрован. Данные подключаются в <code>src/atlasData.js</code>.
          </p>
        )}

        <div className="atlas-map">
          <div className="atlas-map__zoom">
            <button aria-label="Приблизить" onClick={() => setZoom((z) => Math.min(2, +(z + 0.15).toFixed(2)))}><PlusIcon /></button>
            <button aria-label="Отдалить" onClick={() => setZoom((z) => Math.max(0.6, +(z - 0.15).toFixed(2)))}><MinusIcon /></button>
          </div>

          <div className="atlas-map__canvas">
            <svg viewBox="0 0 1512 600" className="atlas-map__svg" style={{ transform: `scale(${zoom})` }}>
              {view.territories.map((t) => (
                <path
                  key={t.id}
                  d={t.d}
                  fill={t.color}
                  stroke="#82796A"
                  strokeWidth={hovered === t.id ? 2 : 1}
                  opacity={hovered && hovered !== t.id ? 0.75 : 1}
                  className={t.info ? 'atlas-map__territory--clickable' : ''}
                  onMouseEnter={() => setHovered(t.id)}
                  onMouseLeave={() => setHovered(null)}
                  onClick={() => { if (t.info) setSelected(t) }}
                >
                  <title>{t.name}</title>
                </path>
              ))}
              {view.territories.map((t) => {
                const nums = t.d.match(/-?\d+\.?\d*/g)?.map(Number) || []
                const xs = nums.filter((_, i) => i % 2 === 0)
                const ys = nums.filter((_, i) => i % 2 === 1)
                const cx = (Math.min(...xs) + Math.max(...xs)) / 2
                const cy = (Math.min(...ys) + Math.max(...ys)) / 2
                return (
                  <text key={`${t.id}-label`} x={cx} y={cy} className="atlas-map__label" textAnchor="middle">
                    {t.name}
                  </text>
                )
              })}
            </svg>
          </div>
        </div>

        <div
          className="timeline"
          ref={trackRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={stopDragging}
          onPointerLeave={stopDragging}
        >
          <div className="timeline__track">
            {MINOR_TICKS.map((t) => (
              <span key={t.key} className="timeline__minor" style={{ left: `${t.percent}%` }} />
            ))}
            {YEARS.map((y) => (
              <button
                key={y}
                type="button"
                className={`timeline__major ${y === year ? 'timeline__major--active' : ''}`}
                style={{ left: `${yearToPercent(y)}%` }}
                onClick={(e) => { e.stopPropagation(); setYear(y) }}
              >
                <span className="timeline__year">{y}</span>
                <span className="timeline__tick" />
              </button>
            ))}
            <div className="timeline__handle" style={{ left: `${yearToPercent(year)}%` }} />
          </div>
        </div>
      </section>

      <TerritoryModal territory={selected} onClose={() => setSelected(null)} />

      <Footer />
    </div>
  )
}
