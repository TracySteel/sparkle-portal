import { Fragment, useEffect, useMemo, useRef, useState } from "react";
import { FEATURED, FILM, SECTIONS, hostOf } from "./sites.js";
import "./hub.css";

const FILTERS = [
  { id: "all", label: "Everything", icon: "✨", mood: "pastel" },
  ...SECTIONS.map(({ id, label, icon, mood }) => ({ id, label, icon, mood })),
];

const FLOATIES = ["💖", "🐰", "🪱", "✨", "🩵", "💛", "🐱", "🦦", "🌀", "🦀"];

const NIMBUS = [
  { mood: "happy", emoji: "😊", line: "purrrrrr" },
  { mood: "majestic", emoji: "👑", line: "I am above this." },
  { mood: "sassy", emoji: "💅", line: "talk to the paw." },
  { mood: "cuddles", emoji: "🧡", line: "come here, warm thing." },
  { mood: "mischief", emoji: "😼", line: "I regret nothing." },
  { mood: "purrlease", emoji: "🐾", line: "you're still talking?" },
  { mood: "really", emoji: "😑", line: "really. REALLY." },
  { mood: "awww", emoji: "🥹", line: "okay fine, I love you." },
  { mood: "mood", emoji: "🌧️", line: "don't look at me." },
];

// external worlds open in their own tab, so the portal stays open behind them
const NEW_TAB = { target: "_blank", rel: "noopener noreferrer" };

const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

function readHash() {
  const h = window.location.hash.replace("#", "");
  return FILTERS.some((f) => f.id === h) ? h : "all";
}

// a card's `badge` can carry an `until` date; after it, the badge quietly disappears
const badgeLive = (b) => b && (!b.until || Date.now() < Date.parse(b.until));

function Card({ item, picture = false }) {
  const pic = picture && item.image;
  const status = item.locked
    ? "🔒 private"
    : item.soon
      ? "🌱 coming soon"
      : badgeLive(item.badge)
        ? item.badge.text
        : null;
  const main = (
    <>
      <div className="card-blob" aria-hidden="true">{item.icon}</div>
      <div className="card-body">
        <h3 className="card-title">
          {item.soon ? (
            item.label
          ) : (
            <a className="card-link" href={item.url} {...NEW_TAB}>{item.label}</a>
          )}
        </h3>
        <p className="card-blurb">{item.blurb}</p>
        <div className="card-foot">
          <span className="card-host">{hostOf(item.url)}</span>
          {status && (
            <span className={`card-badge${item.locked || item.soon ? "" : " is-hot"}`}>{status}</span>
          )}
        </div>
        {(item.race || item.extras) && (
          <div className="card-extras">
            {item.race && (
              <a className="chip-link" href={item.race} {...NEW_TAB}>race a friend 🏁</a>
            )}
            {item.extras?.map((x) => (
              <a key={x.url} className="chip-link" href={x.url} {...NEW_TAB}>{x.label}</a>
            ))}
          </div>
        )}
      </div>
    </>
  );
  return (
    <article
      className={`card${item.soon ? " card-soon" : ""}${pic ? " card-pic" : ""}`}
      style={{ "--c": item.color }}
    >
      {pic ? (
        <>
          <div className="card-shot" aria-hidden="true">
            <img src={item.image} alt="" width="640" height="336" loading="lazy" decoding="async" />
          </div>
          <div className="card-main">{main}</div>
        </>
      ) : (
        main
      )}
    </article>
  );
}

function Featured() {
  return (
    <section className="featured" aria-labelledby="featured-title">
      <div className="featured-art" aria-hidden="true">
        <span className="f-cheese">🧀</span>
        <span className="f-a">🐰</span>
        <span className="f-b">🐱</span>
        <span className="f-c">✨</span>
        <span className="f-d">💛</span>
      </div>
      <div className="featured-text">
        <div className="featured-kicker">✦ featured burrow ✦</div>
        <h2 id="featured-title" className="featured-title">{FEATURED.label}</h2>
        <p className="featured-blurb">{FEATURED.blurb} 💛</p>
        <div className="featured-actions">
          <a className="btn-main" href={FEATURED.url} {...NEW_TAB}>visit the burrow →</a>
          {FEATURED.extras.map((x) => (
            <a key={x.url} className="btn-soft" href={x.url} {...NEW_TAB}>{x.label}</a>
          ))}
        </div>
      </div>
    </section>
  );
}

const SEASONS = [
  { id: "all", label: "All", icon: "🍄" },
  { id: "spring", label: "Spring", icon: "🌸" },
  { id: "summer", label: "Summer", icon: "☀️" },
  { id: "autumn", label: "Autumn", icon: "🍂" },
  { id: "spooky", label: "Spooky", icon: "🎃" },
  { id: "winter", label: "Winter", icon: "❄️" },
];

// the colouring gallery: its season buttons change the picture here, and the link opens that season
function Showcase({ item }) {
  const [season, setSeason] = useState("all");
  const [seen, setSeen] = useState(["all"]); // a season's picture only loads once it's asked for
  const [shown, setShown] = useState("all"); // ...and only fades in once it's ready
  const want = useRef("all");
  const show = (id) => {
    want.current = id;
    setSeason(id);
    const im = new Image();
    im.src = `/colourinjen/${id}.webp`;
    im.decode().then(() => {
      setSeen((v) => (v.includes(id) ? v : [...v, id]));
      requestAnimationFrame(() => requestAnimationFrame(() => want.current === id && setShown(id)));
    }, () => {});
  };
  const url = season === "all" ? item.url : `${item.url}/?season=${season}`;
  return (
    <div className="show">
      <a className="show-wood" href={url} {...NEW_TAB} aria-label="Visit the Colourinjen gallery">
        {seen.map((id) => (
          <img
            key={id}
            src={`/colourinjen/${id}.webp`}
            alt=""
            width="1600"
            height="600"
            loading="lazy"
            decoding="async"
            className={id === shown ? "is-on" : ""}
          />
        ))}
      </a>
      <div className="show-foot">
        <p>pick a season and the whole wood changes. look out for a shy squirrel and a sploshy frog.</p>
        <div className="show-seasons" role="group" aria-label="Change the season">
          {SEASONS.map((x) => (
            <button key={x.id} aria-pressed={season === x.id} onClick={() => show(x.id)}>
              <span aria-hidden="true">{x.icon}</span> {x.label}
            </button>
          ))}
        </div>
        <a className="btn-main show-go" href={url} {...NEW_TAB}>wander in →</a>
      </div>
    </div>
  );
}

// the film: just a poster until someone presses play, so YouTube isn't loaded (or told) before that
function Film({ theme }) {
  const [playing, setPlaying] = useState(false);
  const player = useRef(null);
  useEffect(() => { if (playing) player.current?.focus(); }, [playing]);
  return (
    <section
      id="the-kettles-on"
      className={`section mood-pastel${theme === "neon" ? " band" : ""}`}
    >
      <div className="section-head">
        <h2><span aria-hidden="true">{FILM.icon}</span> {FILM.label}</h2>
        <p>{FILM.blurb}</p>
      </div>
      <div className="film">
        <div className="film-screen">
          {playing ? (
            <iframe
              ref={player}
              src={`https://www.youtube-nocookie.com/embed/${FILM.youtube}?autoplay=1&rel=0&playsinline=1`}
              title={`${FILM.label} (film)`}
              allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          ) : (
            <button className="film-play" onClick={() => setPlaying(true)} aria-label={`Play ${FILM.label}, ${FILM.length}`}>
              <img src={FILM.poster} alt="" width="1280" height="720" loading="lazy" decoding="async" />
              <span className="film-pill" aria-hidden="true">▶ put the kettle on <small>{FILM.length}</small></span>
            </button>
          )}
        </div>
        <div className="film-foot">
          <p>{FILM.about}</p>
          <a className="film-link" href={`https://youtu.be/${FILM.youtube}`} {...NEW_TAB}>watch on YouTube ↗</a>
        </div>
      </div>
    </section>
  );
}

function Nimbus() {
  const [m, setM] = useState(() => pick(NIMBUS));
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setOpen(true), 2500);
    return () => clearTimeout(t);
  }, []);
  return (
    <button
      className="nimbus"
      onClick={() => { setM(pick(NIMBUS.filter((n) => n !== m))); setOpen(true); }}
      aria-label={`Nimbus is ${m.mood}. Tap to change his mood.`}
    >
      {open && (
        <span className="nimbus-bubble" key={m.mood}>
          <span className="nimbus-mood">nimbus is {m.mood}</span>
          <span className="nimbus-line">“{m.line}”</span>
        </span>
      )}
      <span className="nimbus-cat" aria-hidden="true">
        <span className="ear ear-l" /><span className="ear ear-r" />
        <span className="nimbus-face">{m.emoji}</span>
      </span>
    </button>
  );
}

function MiniSpiral() {
  let d = "";
  for (let i = 0; i <= 120; i++) {
    const t = i / 120, a = t * 6 * Math.PI, r = t * 44;
    d += `${i ? " L" : "M"} ${50 + r * Math.cos(a)} ${50 + r * Math.sin(a)}`;
  }
  return (
    <svg viewBox="0 0 100 100" className="mini-spiral" aria-hidden="true">
      <path d={d} fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

export default function Hub() {
  const [filter, setFilter] = useState(readHash);
  const [query, setQuery] = useState("");

  useEffect(() => {
    const onHash = () => setFilter(readHash());
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  const choose = (id) => {
    setFilter(id);
    history.replaceState(null, "", id === "all" ? window.location.pathname : `#${id}`);
  };

  const theme = FILTERS.find((f) => f.id === filter)?.mood ?? "pastel";

  useEffect(() => {
    const bg = theme === "neon" ? "#070a1a" : "#fff5fa";
    document.body.style.background = bg;
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", bg);
  }, [theme]);

  const q = query.trim().toLowerCase();
  const sections = useMemo(() => {
    return SECTIONS
      .filter((s) => q || filter === "all" || s.id === filter)
      .map((s) => ({
        ...s,
        items: q
          ? s.items.filter((i) => `${i.label} ${i.blurb} ${i.url}`.toLowerCase().includes(q))
          : s.items,
      }))
      .filter((s) => s.items.length);
  }, [filter, q]);

  const filmFound = q && `${FILM.label} ${FILM.blurb} ${FILM.about} ${FILM.words}`.toLowerCase().includes(q);

  const total = new Set(SECTIONS.flatMap((s) => s.items.map((i) => i.id))).size; // some worlds live in two sections

  return (
    <div className="hub" data-theme={theme}>
      <div className="bg bg-pastel" aria-hidden="true" />
      <div className="bg bg-neon" aria-hidden="true" />
      <div className="floaties" aria-hidden="true">
        {FLOATIES.map((e, i) => (
          <span key={i} style={{ "--i": i, top: `${8 + ((i * 37) % 80)}%` }}>{e}</span>
        ))}
      </div>

      <div className="wrap">
        <header className="top">
          <h1 className="logo">
            shimmer<span>girl</span>sparkle<span>butt</span>
          </h1>
          <p className="tagline">
            everything we've made, all in one little burrow · {total} worlds and counting
          </p>
        </header>

        {filter === "all" && !q && <Featured />}

        <nav className="filters" aria-label="Filter the worlds">
          <div className="chips" role="tablist">
            {FILTERS.map((f) => (
              <button
                key={f.id}
                role="tab"
                aria-selected={filter === f.id}
                className={`chip${filter === f.id ? " is-on" : ""}`}
                onClick={() => choose(f.id)}
              >
                <span aria-hidden="true">{f.icon}</span> {f.label}
              </button>
            ))}
          </div>
          <label className="search">
            <span aria-hidden="true">🔍</span>
            <input
              type="search"
              placeholder="find a world…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Search all worlds"
            />
          </label>
        </nav>

        {sections.map((s) => (
          <Fragment key={s.id}>
          <section
            id={s.id}
            className={`section mood-${s.mood}${s.mood !== theme ? " band" : ""}`}
          >
            <div className="section-head">
              <h2>
                <span aria-hidden="true">{s.icon}</span> {s.label}
              </h2>
              <p>{s.blurb}</p>
            </div>
            {s.showcase && !q ? <Showcase item={s.items[0]} /> : <div className="grid">
              {s.items
                .filter((i) => !(filter === "all" && !q && i.id === "tgc"))
                .map((i) => <Card key={i.id} item={i} picture={s.pictures} />)}
            </div>}
          </section>
          {s.id === "cosy" && filter === "all" && !q && <Film theme={theme} />}
          </Fragment>
        ))}

        {filmFound && <Film theme={theme} />}

        {!sections.length && !filmFound && (
          <p className="empty">nothing called “{query}” yet… but something is growing 🌱</p>
        )}

        <footer className="foot">
          <a className="og-link" href="/og">
            <MiniSpiral />
            <span>
              <strong>visit the OG spirals</strong>
              <small>the original portal, kept safe in the archive</small>
            </span>
          </a>
          <p className="kettle">the door is always open · the kettle is always on</p>
        </footer>
      </div>

      <Nimbus />
    </div>
  );
}
