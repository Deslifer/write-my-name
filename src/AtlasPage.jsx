import { useMemo, useRef, useState, useCallback, useEffect } from 'react';
import Header from './Header.jsx';
import Footer from './Footer.jsx';
import { Link } from './router.jsx';
import { publicAssetUrl } from './publicAssetUrl.js';
import { EXTERNAL_YEARS, INTERNAL_YEARS, getAtlasView } from './atlasData.js';
import { Info20Icon } from './assets/icons/Info20Icon.jsx';
import { ArrowRight24Icon } from './assets/icons/ArrowRight24Icon.jsx';
import { Close24Icon } from './assets/icons/Close24Icon.jsx';

// Вспомогательные функции для расчета шкалы на основе переданного массива годов
function yearIndexToPercent(index, yearsList) {
  if (yearsList.length <= 1) return 0;
  return (index / (yearsList.length - 1)) * 100;
}

function yearToPercent(year, yearsList) {
  const idx = yearsList.indexOf(year);
  if (idx !== -1) return yearIndexToPercent(idx, yearsList);
  let lo = 0;
  while (lo < yearsList.length - 1 && yearsList[lo + 1] < year) lo++;
  const hi = Math.min(lo + 1, yearsList.length - 1);
  const [y0, y1] = [yearsList[lo], yearsList[hi]];
  const ratio = y1 === y0 ? 0 : (year - y0) / (y1 - y0);
  return (
    yearIndexToPercent(lo, yearsList) +
    ratio * (yearIndexToPercent(hi, yearsList) - yearIndexToPercent(lo, yearsList))
  );
}

function percentToYear(percent, yearsList) {
  if (yearsList.length === 0) return 0;
  if (yearsList.length === 1) return yearsList[0];
  const idx = (percent / 100) * (yearsList.length - 1);
  const lo = Math.max(0, Math.min(yearsList.length - 1, Math.floor(idx)));
  const hi = Math.min(yearsList.length - 1, lo + 1);
  const frac = idx - lo;
  return yearsList[lo] + frac * (yearsList[hi] - yearsList[lo]);
}

function nearestYear(year, yearsList) {
  if (!yearsList || yearsList.length === 0) return year;
  return yearsList.reduce(
    (best, y) => (Math.abs(y - year) < Math.abs(best - year) ? y : best),
    yearsList[0],
  );
}

// Какие годы на шкале подписываются числом — просто список, а не расчёт.
// Раньше подпись получал КАЖДЫЙ год (при 35+ годах сливалось в кашу), потом
// пробовали жадный алгоритм по расстоянию между точками — решили, что явный
// список удобнее: его можно поправить руками в любой момент (добавить/убрать
// конкретный год), не гадая, как на это отреагирует формула. Год, которого
// нет в этом списке, всё равно кликабелен — просто у его засечки нет цифры
// под ней (см. рендер .timeline__major и .timeline__major--unlabeled).
export const LABELED_YEARS = [1760, 1801, 1816, 1832, 1899, 1914, 1930, 1963, 1966, 1992, 2026];

const PlusIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
    <path d="M10 4v12M4 10h12" stroke="#2C2822" strokeWidth="1.6" strokeLinecap="round" />
  </svg>
);
const MinusIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
    <path d="M4 10h12" stroke="#2C2822" strokeWidth="1.6" strokeLinecap="round" />
  </svg>
);

function TerritoryModal({ territory, onClose }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (territory) {
      const id = requestAnimationFrame(() => setOpen(true));
      return () => cancelAnimationFrame(id);
    }
    setOpen(false);
  }, [territory]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  if (!territory) return null;

  return (
    <>
      <div
        className={`territory-modal__backdrop ${open ? 'territory-modal__backdrop--open' : ''}`}
        onClick={onClose}
      />
      <aside
        className={`territory-modal ${open ? 'territory-modal--open' : ''}`}
        role="dialog"
        aria-label={territory.name}>
        <button className="territory-modal__close" onClick={onClose} aria-label="Закрыть">
          <Close24Icon />
        </button>
        {territory.color && (
          <div className="territory-modal__swatch" style={{ background: territory.color }} />
        )}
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
        {territory.info?.doc && (
          <a
            href={publicAssetUrl(territory.info.doc.href)}
            className="territory-modal__doc"
            target="_blank"
            rel="noreferrer">
            <span className="territory-modal__doc-title">{territory.info.doc.title}</span>
            <span className="territory-modal__doc-download">
              <ArrowRight24Icon />
            </span>
          </a>
        )}
      </aside>
    </>
  );
}

function SourcesModal({ open, onClose }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (open) {
      const id = requestAnimationFrame(() => setVisible(true));
      return () => cancelAnimationFrame(id);
    }
    setVisible(false);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <>
      <div
        className={`sources-modal__backdrop ${visible ? 'sources-modal__backdrop--open' : ''}`}
        onClick={onClose}
      />
      <div
        className={`sources-modal ${visible ? 'sources-modal--open' : ''}`}
        role="dialog"
        aria-label="Источники и материалы">
        <button className="sources-modal__close" onClick={onClose} aria-label="Закрыть">
          <Close24Icon />
        </button>
        <h3 className="sources-modal__title">
          Источники и материалы для создания интерактивной карты Сунтарского района
        </h3>
        <ol className="sources-modal__list">
          <li>
            Яковлев, А. Е. Из истории административно-территориального деления улуса / А. Е. Яковлев
            // Сунтарский улус : история, экономика, культура, фольклор / Администрация муницип.
            образования Сунтар. улус (район), Ин-т гуманитар. исслед. АН РС(Я), Ин-т регион.
            экономики АН РС(Я) ; [сост.: к. ист. н. П. П. Петров, д. э. к. Е. Г. Егоров, А. П.
            Герасимов ; гл. ред. д. э. н., проф., акад. АН РС(Я) Е. Г. Егоров]. — Якутск : Бичик,
            2006. — С. [48-59]
          </li>
          <li>
            Яковлев, А. Е. Реформирование административно-территориального деления Якутской АССР как
            один из факторов ускоренного развития республики / А. Е. Яковлев // Материалы I
            научно-практической конференции историков и краеведов Республики Саха (Якутия),
            посвящённой 100-летию Якутской АССР (9–10 апреля 2022 г.) / под ред. А. В. Седалищевой
            [и др.]. – Якутск : СахаСИК, 2023. – С. […]
          </li>
          <li>
            Архивные документы, справки об административно-территориальном делении Сунтарского
            района.
          </li>
        </ol>
      </div>
    </>
  );
}

// --- Приподнятие территории при наведении на легенду (общее для обоих режимов) ---
//
// Имя района на карте всплывает двумя способами: (1) в облачке у курсора,
// когда наводят прямо на карту, (2) лёгким 3D-приподниманием самой фигуры
// (scale + сдвиг вверх + тень), когда наводят на строку в легенде слева —
// курсор в этот момент стоит не на карте, но район и так видно, потому что
// он визуально «всплывает» над остальными.

// Считает объединённый bbox набора реальных SVG-элементов (для внешних
// файлов, где район может состоять из нескольких фрагментов) — нужен как
// общий центр, вокруг которого поднимаются все фрагменты района синхронно.
function getElementsBoundingBox(elements) {
  let minX = Infinity,
    minY = Infinity,
    maxX = -Infinity,
    maxY = -Infinity;
  elements.forEach((el) => {
    try {
      const b = el.getBBox();
      minX = Math.min(minX, b.x);
      minY = Math.min(minY, b.y);
      maxX = Math.max(maxX, b.x + b.width);
      maxY = Math.max(maxY, b.y + b.height);
    } catch {
      // элемент ещё не отрисован — пропускаем
    }
  });
  if (minX === Infinity) return null;
  return { cx: (minX + maxX) / 2, cy: (minY + maxY) / 2, width: maxX - minX, height: maxY - minY };
}

const SVG_NS = 'http://www.w3.org/2000/svg';

// Внешние SVG теперь — это «мастер-файл» со всеми возможными фрагментами
// территорий (один и тот же файл может использоваться для нескольких годов).
// У каждого фрагмента в файле есть свой стабильный id (frag-001, frag-002...),
// никак не привязанный к делению на районы в конкретном году.
//
// Какие фрагменты в этом году образуют один район — описывается в
// atlasData.js через territory.fragments: ['frag-001', 'frag-002', ...].
// Компонент на лету:
//   1) красит перечисленные фрагменты в territory.color;
//   2) помечает их атрибутом data-territory="<id района>", чтобы клик
//      и наведение работали на уровне района, а не отдельного фрагмента.
function ExternalSvgMap({
  url,
  zoom,
  pan,
  noTransition,
  territories,
  hoveredId,
  hoverSource,
  onHoverChange,
  onSelectTerritory,
}) {
  const [svgXml, setSvgXml] = useState('');
  const [loading, setLoading] = useState(true);
  const containerRef = useRef(null);
  const territoryBoxesRef = useRef(new Map()); // territoryId -> { cx, cy }
  const territoryFragmentsRef = useRef(new Map()); // territoryId -> [fragId, ...] — стабильные id из самого SVG-файла
  const viewBoxMinSideRef = useRef(600);
  const highlightRef = useRef(null); // { group, members: [{ el, parent, nextSibling }] } — текущее выделение

  useEffect(() => {
    let active = true;
    setLoading(true);
    fetch(url)
      .then((res) => {
        if (!res.ok) throw new Error(`SVG not found: ${res.status}`);
        return res.text();
      })
      .then((text) => {
        if (active) {
          setSvgXml(text);
          setLoading(false);
        }
      })
      .catch((err) => {
        console.error(err);
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [url]);

  // Красим фрагменты текущего года, группируем их по district id и считаем
  // центр каждого района (нужен только для булавки-маркера при наведении
  // на легенду — постоянных подписей на карте больше нет). Поддерживаются
  // оба паттерна:
  //  1) territory.fragments — новый способ: список id фрагментов
  //     мастер-файла, которые в этом году образуют один район.
  //  2) без fragments — старый способ: файл уже содержит элемент с
  //     id === territory.id (дизайнер сам разметил и покрасил конкретный
  //     год), просто помечаем его для клика/наведения. color в этом
  //     случае можно не указывать — тогда берётся заливка прямо из файла.
  useEffect(() => {
    const root = containerRef.current;
    if (!root || !svgXml) return;
    const svgEl = root.querySelector('svg');
    if (!svgEl) return;

    // Сброс разметки предыдущего года на этом же DOM-дереве
    root.querySelectorAll('[data-territory]').forEach((el) => {
      el.removeAttribute('data-territory');
      el.style.fill = '';
    });

    const viewBox = svgEl.viewBox?.baseVal;
    const viewBoxMinSide =
      viewBox && viewBox.width && viewBox.height ? Math.min(viewBox.width, viewBox.height) : 600;
    viewBoxMinSideRef.current = viewBoxMinSide;

    territoryBoxesRef.current = new Map();
    territoryFragmentsRef.current = new Map();

    territories?.forEach((territory) => {
      const hasFragments = territory.fragments && territory.fragments.length > 0;
      const fragIds = hasFragments ? territory.fragments : [territory.id];

      const matchedEls = [];
      fragIds.forEach((fragId) => {
        const el = root.querySelector(`#${CSS.escape(fragId)}`);
        if (!el) {
          // Для старого паттерна (без fragments) отсутствие элемента —
          // норма для территорий, у которых на этот год просто нет
          // геометрии в файле; предупреждаем только когда fragments
          // заданы явно и явно на них рассчитывали.
          if (hasFragments) {
            console.warn(
              `Атлас: фрагмент "${fragId}" не найден в ${url} (район «${territory.name}»)`,
            );
          }
          return;
        }
        el.setAttribute('data-territory', territory.id);
        // Красим, только если цвет явно задан в конфиге — иначе оставляем
        // заливку, которая уже зашита дизайнером в сам SVG-файл.
        if (territory.color) el.style.fill = territory.color;
        matchedEls.push(el);
      });

      if (matchedEls.length === 0) return;
      territoryFragmentsRef.current.set(territory.id, fragIds);
      const box = getElementsBoundingBox(matchedEls);
      if (box) territoryBoxesRef.current.set(territory.id, box);
    });
  }, [svgXml, territories, url]);

  // Раньше при наведении (на карту ИЛИ на легенду) остальные территории
  // тускнели (opacity), а наведённая оставалась как есть — из-за этого
  // взгляд цеплялся не за выделенную территорию, а за то, что поменялась
  // вся карта. Теперь наоборот: все территории остаются как есть, а
  // выделяется только наведённая — тенью (курсор на карте) или тенью +
  // лёгким приподниманием (наведение через легенду, где курсора на самой
  // фигуре нет, поэтому её можно спокойно сдвинуть, не уводя из-под
  // указателя). Если район состоит из нескольких фрагментов, все они на
  // время наведения оборачиваются в один <g> — тень считается по силуэту
  // ВСЕЙ группы разом, а не по каждому фрагменту отдельно, поэтому стыки
  // между фрагментами одного района не "режут" тень на части.
  useEffect(() => {
    const root = containerRef.current;
    if (!root) return;
    const svgEl = root.querySelector('svg');

    // Защита от «призрачного» сброса содержимого dangerouslySetInnerHTML:
    // в некоторых окружениях (замечено с React 19 + esbuild, не факт что
    // воспроизводится у вас с Vite/React 18, но защититься дёшево) при
    // повторном рендере компонента фрагменты внутри SVG иногда незаметно
    // пересоздаются заново из той же строки — с их исходной заливкой из
    // файла, а не той, что мы проставили в эффекте покраски (он сам не
    // перезапускается, т.к. его зависимости [svgXml, territories, url] не
    // меняются от наведения). Раз уж мы всё равно проходим по всем
    // территориям на каждое изменение hoveredId — заодно на всякий случай
    // переприменяем цвет, это дёшево и полностью убирает симптом «вся
    // карта на секунду бледнеет при наведении».
    if (root) {
      territoryFragmentsRef.current.forEach((fragIds, territoryId) => {
        const territory = territories?.find((t) => t.id === territoryId);
        if (!territory?.color) return;
        fragIds.forEach((fragId) => {
          const el = root.querySelector(`#${CSS.escape(fragId)}`);
          if (el) el.style.fill = territory.color;
        });
      });
    }

    // Возвращаем на место фрагменты, выделенные в прошлый раз
    if (highlightRef.current) {
      const { group, members } = highlightRef.current;
      members.forEach(({ el, parent, nextSibling }) => {
        if (parent) parent.insertBefore(el, nextSibling);
      });
      group.remove();
      highlightRef.current = null;
    }

    if (!hoveredId || !svgEl) return;

    const fragIds = territoryFragmentsRef.current.get(hoveredId);
    if (!fragIds) return;
    const els = fragIds
      .map((fragId) => root.querySelector(`#${CSS.escape(fragId)}`))
      .filter(Boolean);
    if (els.length === 0) return;

    const group = document.createElementNS(SVG_NS, 'g');
    group.setAttribute(
      'class',
      `atlas-map__highlight atlas-map__highlight--${hoverSource === 'legend' ? 'legend' : 'map'}`,
    );
    const members = els.map((el) => ({ el, parent: el.parentNode, nextSibling: el.nextSibling }));
    els.forEach((el) => group.appendChild(el));
    // В конец SVG, чтобы гарантированно рисовалось поверх всех соседей.
    svgEl.appendChild(group);

    if (hoverSource === 'legend') {
      const box = territoryBoxesRef.current.get(hoveredId);
      if (box) {
        const lift = viewBoxMinSideRef.current * 0.012;
        group.style.transform = `translate(${box.cx}px, ${box.cy}px) scale(1.035) translate(${-box.cx}px, ${-box.cy}px) translateY(-${lift}px)`;
      }
    }

    highlightRef.current = { group, members };
  }, [hoveredId, hoverSource, territories]);

  const findTerritoryEl = (target) => target.closest?.('[data-territory]') || null;

  const handleClick = (e) => {
    const el = findTerritoryEl(e.target);
    if (!el) return;
    const territory = territories?.find((t) => t.id === el.getAttribute('data-territory'));
    if (territory?.info) onSelectTerritory(territory);
  };

  const handleMouseMove = (e) => {
    const el = findTerritoryEl(e.target);
    const nextId = el ? el.getAttribute('data-territory') : null;
    if (nextId !== hoveredId) onHoverChange(nextId);
  };

  const handleMouseLeave = () => onHoverChange(null);

  if (loading) {
    return <div className="atlas-map__loading">Загрузка карты...</div>;
  }

  return (
    <div
      ref={containerRef}
      className="atlas-map__svg atlas-map__svg--external"
      style={{
        transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
        transformOrigin: 'center center',
        transition: noTransition ? 'none' : undefined,
        width: '100%',
        height: '100%',
        cursor: hoveredId ? 'pointer' : 'default',
      }}
      onClick={handleClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      dangerouslySetInnerHTML={{ __html: svgXml }}
    />
  );
}

export default function AtlasPage() {
  const [activeMode, setActiveMode] = useState('external');

  // Текущий список годов зависит от выбранного режима
  const currentYears = useMemo(() => {
    return activeMode === 'external' ? EXTERNAL_YEARS : INTERNAL_YEARS;
  }, [activeMode]);

  const [year, setYear] = useState(() => currentYears[0] || 1760);
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  // Пока реально тащим карту, отключаем CSS-transition на transform — иначе
  // сдвиг следует за курсором с задержкой (та же transition, что плавно
  // анимирует зум по клику на +/-, здесь только мешает).
  const [isDragging, setIsDragging] = useState(false);
  const canvasRef = useRef(null);
  const isPanningRef = useRef(false);
  const didPanRef = useRef(false);
  const panPointerStartRef = useRef({ x: 0, y: 0 });
  const panStartRef = useRef({ x: 0, y: 0 });
  const [hoveredId, setHoveredId] = useState(null);
  // Откуда пришло наведение: 'map' — курсор реально на карте (тогда рядом с
  // курсором показываем облачко с названием); 'legend' — курсор на строке
  // легенды слева (тогда вместо облачка на карте выскакивает булавка с
  // названием на месте района, чтобы было видно, где его искать).
  const [hoverSource, setHoverSource] = useState(null);
  const [hoverPos, setHoverPos] = useState({ x: 0, y: 0 });
  const [selected, setSelected] = useState(null);
  const [sourcesOpen, setSourcesOpen] = useState(false);
  const trackRef = useRef(null);
  const dragging = useRef(false);

  // Множество для быстрой проверки — и сразу отфильтровано по реально
  // существующим в этом режиме годам (LABELED_YEARS общий на оба режима,
  // мало ли там окажется год, которого в EXTERNAL_YEARS вообще нет).
  const labeledYears = useMemo(
    () => new Set(LABELED_YEARS.filter((y) => currentYears.includes(y))),
    [currentYears],
  );

  // Переключение режима: если в новом режиме текущего года нет, находим ближайший
  const handleModeChange = (newMode) => {
    if (newMode === activeMode) return;
    setActiveMode(newMode);
    const newYearsList = newMode === 'external' ? EXTERNAL_YEARS : INTERNAL_YEARS;
    if (!newYearsList.includes(year)) {
      setYear(nearestYear(year, newYearsList));
    }
  };

  const view = useMemo(() => getAtlasView(year, activeMode), [year, activeMode]);

  const hoveredTerritory = useMemo(
    () => (hoveredId ? view.territories?.find((t) => t.id === hoveredId) || null : null),
    [hoveredId, view.territories],
  );

  useEffect(() => {
    setSelected(null);
    setHoveredId(null);
    setHoverSource(null);
    setPan({ x: 0, y: 0 });
  }, [year, activeMode]);

  const handleCanvasMouseMove = (e) => setHoverPos({ x: e.clientX, y: e.clientY });

  // Сколько можно сдвинуть карту в каждую сторону при текущем зуме — растёт
  // вместе с зумом (при zoom=1 сдвигать некуда, всё и так помещается) и
  // считается от реального размера видимой области, чтобы карту нельзя было
  // утащить целиком за пределы холста.
  const clampPan = useCallback((p, z) => {
    const canvas = canvasRef.current;
    if (!canvas) return p;
    const rect = canvas.getBoundingClientRect();
    const maxX = Math.max(0, ((z - 1) * rect.width) / 2);
    const maxY = Math.max(0, ((z - 1) * rect.height) / 2);
    return {
      x: Math.min(maxX, Math.max(-maxX, p.x)),
      y: Math.min(maxY, Math.max(-maxY, p.y)),
    };
  }, []);

  const handleZoomIn = () =>
    setZoom((z) => {
      const next = Math.min(2, +(z + 0.15).toFixed(2));
      setPan((p) => clampPan(p, next));
      return next;
    });

  const handleZoomOut = () =>
    setZoom((z) => {
      const next = Math.max(0.6, +(z - 0.15).toFixed(2));
      setPan((p) => clampPan(p, next));
      return next;
    });

  // Перетаскивание карты мышью/тачем, когда она увеличена — те же события
  // указателя, что и у шкалы таймлайна ниже (единый паттерн drag на сайте).
  // Клик по территории (выбор/подсветка) при этом не должен срабатывать,
  // если пользователь на самом деле тащил карту, а не кликал — поэтому
  // события клика на время реального перетаскивания гасятся в capture-фазе.
  const handleMapPointerDown = (e) => {
    isPanningRef.current = true;
    didPanRef.current = false;
    panPointerStartRef.current = { x: e.clientX, y: e.clientY };
    panStartRef.current = pan;
    setIsDragging(true);
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };

  const handleMapPointerMove = (e) => {
    if (!isPanningRef.current) return;
    const dx = e.clientX - panPointerStartRef.current.x;
    const dy = e.clientY - panPointerStartRef.current.y;
    if (!didPanRef.current && Math.hypot(dx, dy) > 4) didPanRef.current = true;
    if (!didPanRef.current) return;
    setPan(clampPan({ x: panStartRef.current.x + dx, y: panStartRef.current.y + dy }, zoom));
  };

  const stopMapPanning = (e) => {
    isPanningRef.current = false;
    setIsDragging(false);
    e?.currentTarget?.releasePointerCapture?.(e.pointerId);
  };

  // Если по факту тащили карту — гасим последующий клик по территории,
  // чтобы перетаскивание не путалось с выбором района.
  const handleMapClickCapture = (e) => {
    if (didPanRef.current) {
      e.stopPropagation();
      didPanRef.current = false;
    }
  };

  // Наведение непосредственно на район карты (в обоих режимах отрисовки).
  const handleMapHover = useCallback((id) => {
    setHoveredId(id);
    setHoverSource(id ? 'map' : null);
  }, []);

  const handleLegendEnter = (id) => {
    setHoveredId(id);
    setHoverSource('legend');
  };
  const handleLegendLeave = () => {
    setHoveredId(null);
    setHoverSource(null);
  };

  const selectYearFromClientX = useCallback(
    (clientX) => {
      const track = trackRef.current;
      if (!track) return;
      const rect = track.getBoundingClientRect();
      const ratio = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
      const rawYear = percentToYear(ratio * 100, currentYears);
      setYear(nearestYear(rawYear, currentYears));
    },
    [currentYears],
  );

  const handlePointerDown = (e) => {
    dragging.current = true;
    // Захватываем указатель на этом элементе — все последующие pointermove
    // будут приходить сюда же, даже если курсор уйдёт за пределы шкалы (а
    // так и бывает: после клика меняется год → меняется высота заголовка/
    // списка территорий над шкалой → сама шкала подскакивает по Y прямо
    // посреди перетаскивания, и без capture драг мог "потерять" курсор).
    e.currentTarget.setPointerCapture?.(e.pointerId);
    selectYearFromClientX(e.clientX);
  };
  const handlePointerMove = (e) => {
    if (dragging.current) selectYearFromClientX(e.clientX);
  };
  const stopDragging = (e) => {
    dragging.current = false;
    e?.currentTarget?.releasePointerCapture?.(e.pointerId);
  };

  return (
    <div className="page">
      <Header theme="onLight" />

      <section className="atlas-page">
        <div className="atlas-page__crumbs bio-breadcrumbs">
          <Link to="/">Главная</Link>
          <span>/</span>
          <span>Интерактивный атлас</span>
        </div>
        <div className="atlas-page__top">
          <div className="atlas-page__title">
            <h1>{view.title}</h1>
            <div className="atlas-page__period-row">
              <p>{view.period}</p>
              {view.summary && (
                <button
                  type="button"
                  className="atlas-page__title-info"
                  onClick={() =>
                    setSelected({
                      name: view.title,
                      info: { summary: view.summary, doc: view.doc },
                    })
                  }>
                  <Info20Icon />
                  <span>Подробнее</span>
                </button>
              )}
            </div>
          </div>
          <div className="atlas-page__toggle">
            <button
              className={`pill-btn ${activeMode === 'external' ? 'pill-btn--active' : ''}`}
              onClick={() => handleModeChange('external')}>
              Внешние границы
            </button>
            <button
              className={`pill-btn ${activeMode === 'internal' ? 'pill-btn--active' : ''}`}
              onClick={() => handleModeChange('internal')}>
              Внутреннее устройство
            </button>
          </div>
          <div className="atlas-page__sources">
            <p>
              Карта носит исключительно ознакомительный характер; масштабы и границы указаны
              приблизительно
            </p>
            <button
              type="button"
              className="atlas-page__sources-btn"
              onClick={() => setSourcesOpen(true)}>
              Открыть источники данных
            </button>
          </div>
        </div>

        <SourcesModal open={sourcesOpen} onClose={() => setSourcesOpen(false)} />

        {view.placeholder && (
          <p className="atlas-page__notice">
            Для {year} года вид «
            {activeMode === 'external' ? 'Внешние границы' : 'Внутреннее устройство'}» ещё не
            оцифрован. Данные подключаются в <code>src/atlasData.js</code>.
          </p>
        )}

        <div className="atlas-map">
          <aside
            className={`atlas-legend ${view.territories?.length > 1 ? '' : 'atlas-legend--hidden'}`}
            aria-label="Легенда карты"
            aria-hidden={view.territories?.length > 1 ? undefined : true}>
            <h2 className="atlas-legend__title">Наслеги</h2>
            <ul className="atlas-legend__list">
              {view.territories?.map((t) => (
                <li key={t.id}>
                  <button
                    type="button"
                    className={`atlas-legend__item ${hoveredId === t.id ? 'atlas-legend__item--active' : ''}`}
                    onMouseEnter={() => handleLegendEnter(t.id)}
                    onMouseLeave={handleLegendLeave}
                    onClick={() => {
                      if (t.info) setSelected(t);
                    }}>
                    <span
                      className="atlas-legend__swatch"
                      style={{ background: t.color || 'var(--color-150)' }}
                    />
                    <span className="atlas-legend__name">{t.name}</span>
                    {t.info?.summary && (
                      <span className="atlas-legend__info-icon" aria-hidden="true">
                        <Info20Icon />
                      </span>
                    )}
                  </button>
                </li>
              ))}
            </ul>
          </aside>

          <div className="atlas-map__stage">
            <div className="atlas-map__zoom">
              <button aria-label="Приблизить" onClick={handleZoomIn}>
                <PlusIcon />
              </button>
              <button aria-label="Отдалить" onClick={handleZoomOut}>
                <MinusIcon />
              </button>
            </div>

            <div
              className={`atlas-map__canvas ${zoom > 1 ? 'atlas-map__canvas--zoomed' : ''}`}
              ref={canvasRef}
              onMouseMove={handleCanvasMouseMove}
              onPointerDown={handleMapPointerDown}
              onPointerMove={handleMapPointerMove}
              onPointerUp={stopMapPanning}
              onPointerLeave={stopMapPanning}
              onClickCapture={handleMapClickCapture}>
              {view.svgUrl ? (
                <ExternalSvgMap
                  url={publicAssetUrl(view.svgUrl)}
                  zoom={zoom}
                  pan={pan}
                  noTransition={isDragging}
                  territories={view.territories}
                  hoveredId={hoveredId}
                  hoverSource={hoverSource}
                  onHoverChange={handleMapHover}
                  onSelectTerritory={setSelected}
                />
              ) : (
                <svg
                  viewBox="0 0 1512 600"
                  className="atlas-map__svg"
                  style={{
                    transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
                    transition: isDragging ? 'none' : undefined,
                  }}>
                  {(view.territories || [])
                    // Наведённую территорию рисуем последней (независимо от
                    // источника наведения), чтобы её тень — а при наведении
                    // через легенду ещё и сама приподнятая фигура — гаранти-
                    // рованно оказывалась поверх соседей: порядок отрисовки
                    // в SVG это порядок в DOM.
                    .slice()
                    .sort((a, b) => {
                      if (!hoveredId) return 0;
                      if (a.id === hoveredId) return 1;
                      if (b.id === hoveredId) return -1;
                      return 0;
                    })
                    .map((t) => (
                      <path
                        key={t.id}
                        d={t.d}
                        fill={t.color}
                        stroke="#82796A"
                        strokeWidth={hoveredId === t.id ? 2 : 1}
                        className={[
                          t.info ? 'atlas-map__territory--clickable' : '',
                          hoveredId === t.id && hoverSource === 'legend'
                            ? 'atlas-map__territory--lifted'
                            : '',
                          hoveredId === t.id && hoverSource === 'map'
                            ? 'atlas-map__territory--map-highlight'
                            : '',
                        ]
                          .filter(Boolean)
                          .join(' ')}
                        onMouseEnter={() => handleMapHover(t.id)}
                        onMouseLeave={() => handleMapHover(null)}
                        onClick={() => {
                          if (t.info) setSelected(t);
                        }}
                      />
                    ))}
                </svg>
              )}
            </div>
          </div>

          {/* Облачко у курсора: только когда навели прямо на район карты */}
          {hoverSource === 'map' && hoveredTerritory && (
            <div
              className="atlas-tooltip"
              style={{ left: hoverPos.x, top: hoverPos.y }}
              role="status">
              {hoveredTerritory.name}
            </div>
          )}
        </div>

        {/* Шкала таймлайна с динамическими годами */}
        <div
          className="timeline"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={stopDragging}
          onPointerLeave={stopDragging}>
          {/* Замеряем именно этот трек, а не внешний .timeline с паддингами —
              все left:X% у меток посчитаны относительно его ширины, а не
              внешнего контейнера. Раньше ref стоял на .timeline (с паддингом
              --edge-pad, обычно 100px+), из-за чего клик "мимо" по краям и
              вообще неточно попадал в год — координаты считались в разных
              системах отсчёта. */}
          <div className="timeline__track" ref={trackRef}>
            {currentYears.map((y) => {
              const hasLabel = labeledYears.has(y);
              return (
                <button
                  key={y}
                  type="button"
                  className={`timeline__major ${y === year ? 'timeline__major--active' : ''} ${hasLabel ? '' : 'timeline__major--unlabeled'}`}
                  style={{ left: `${yearToPercent(y, currentYears)}%` }}
                  aria-label={`${y} год`}
                  onClick={(e) => {
                    e.stopPropagation();
                    setYear(y);
                  }}>
                  {hasLabel && <span className="timeline__year">{y}</span>}
                  <span className="timeline__tick" />
                </button>
              );
            })}
            <div
              className="timeline__handle"
              style={{ left: `${yearToPercent(year, currentYears)}%` }}>
              {/* Текущий год виден всегда, даже если у его засечки нет
                  постоянной подписи — иначе непонятно, куда именно попали.
                  Если это диапазон лет ("1902-1903 гг."), показываем его
                  целиком, а не просто выбранный внутри него год. */}
              {!labeledYears.has(year) && (
                <span className="timeline__handle-year">
                  {view.period?.replace(/\s*г{1,2}\.?\s*$/, '') || year}
                </span>
              )}
            </div>
          </div>
        </div>
      </section>

      <TerritoryModal territory={selected} onClose={() => setSelected(null)} />

      <Footer />
    </div>
  );
}
