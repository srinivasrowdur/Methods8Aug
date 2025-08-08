const { useMemo, useEffect, useState } = React;

function IconSearch(props) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
      <path d="M21 21l-4.35-4.35" stroke="#9aa4b2" strokeWidth="2" strokeLinecap="round" />
      <circle cx="11" cy="11" r="7" stroke="#9aa4b2" strokeWidth="2" />
    </svg>
  );
}

function IconArrow() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M5 12h14M13 5l7 7-7 7" stroke="#3b82f6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function TopNav() {
  return (
    <div className="container nav">
      <div className="brand">
        <div className="brand-badge" aria-hidden>PA</div>
        <span>Methodology Library</span>
      </div>
      <div className="top-search" role="button" tabIndex={0} aria-label="Search">
        <span>Search</span>
        <IconSearch />
      </div>
    </div>
  );
}

function Hero() {
  const [query, setQuery] = useState("");

  const submitSearch = () => {
    const q = query.trim();
    const next = q ? `#/search?q=${encodeURIComponent(q)}` : '#/search';
    window.location.hash = next;
  };

  return (
    <div className="container">
      <section className="hero">
        <div className="eyebrow">Digital &amp; Data</div>
        <h1>Methodology Library</h1>
        <p>
          Welcome to the Methodology Library, the home of the methods we use across Digital &amp; Data at PA.
          The library contains the frameworks, methodologies, tools and templates we use to deliver brilliant work for clients.
          You’ll find detailed descriptions, walkthroughs, 'how to' guides and handy tips from experts across the stream.
        </p>
        <div className="searchbar">
          <label className="sr-only" htmlFor="home-query">Search for a method, framework or capability</label>
          <input id="home-query" placeholder="Search for a method, framework or capability..." value={query} onChange={(e)=>setQuery(e.target.value)} onKeyDown={(e)=>{ if(e.key==='Enter'){ submitSearch(); } }} />
          <span className="icon" aria-hidden onClick={submitSearch} style={{cursor:'pointer'}}>
            <IconSearch />
          </span>
        </div>
      </section>
    </div>
  );
}

function Tag({ tone = "blue", children }) {
  return <span className={`tag ${tone}`}>{children}</span>;
}

function MethodCard({ item }) {
  return (
    <a className="card" href={`#/method/${item.id}`} style={{ display: 'block', textDecoration: 'none', color: 'inherit' }}>
      <div className="tags">
        {item.tags.map((t, idx) => (
          <Tag key={`${t}-${idx}`} tone={t.tone}>{t.label}</Tag>
        ))}
      </div>
      <h3>{item.title}</h3>
      <p>{item.summary}</p>
      <div className="arrow" aria-hidden>
        <IconArrow />
      </div>
    </a>
  );
}

function FeaturedMethods() {
  const items = useMemo(() => window.METHODS_DATA, []);
  return (
    <div className="container">
      <h2 className="section-title">Featured methods</h2>
      <div className="grid">
        {items.map((item) => (
          <MethodCard key={item.id} item={item} />)
        )}
      </div>
    </div>
  );
}

function App() {
  const [hash, setHash] = useState(window.location.hash);

  useEffect(() => {
    const onHash = () => setHash(window.location.hash || "");
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  const isSearch = hash.startsWith('#/search');
  const isMethod = hash.startsWith('#/method/');

  return (
    <>
      <TopNav />
      {isMethod ? (
        <MethodPage currentHash={hash} />
      ) : isSearch ? (
        <SearchResultsPage currentHash={hash} />
      ) : (
        <>
          <Hero />
          <FeaturedMethods />
        </>
      )}
    </>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);

// ---------------- Search Results Page ----------------

function Breadcrumb() {
  return (
    <div className="container" style={{marginTop: 8}}>
      <a className="breadcrumb" href="#/" onClick={(e)=>{ e.preventDefault(); window.location.hash=''; }}>
        <span aria-hidden>←</span> Back to Home
      </a>
    </div>
  );
}

function SearchHero({ initialQuery, onSubmit }) {
  const [query, setQuery] = useState(initialQuery ?? "");

  useEffect(()=>{ setQuery(initialQuery ?? ""); }, [initialQuery]);

  const handleSubmit = () => onSubmit(query);

  return (
    <div className="container">
      <section className="hero">
        <div className="eyebrow">Methodology Library</div>
        <h1>Search Results</h1>
        <div className="searchbar">
          <label className="sr-only" htmlFor="results-query">Enter search term</label>
          <input id="results-query" placeholder="Entered search term" value={query} onChange={(e)=>setQuery(e.target.value)} onKeyDown={(e)=>{ if(e.key==='Enter'){ handleSubmit(); } }} />
          <span className="icon" aria-hidden onClick={handleSubmit} style={{cursor:'pointer'}}>
            <IconSearch />
          </span>
        </div>
      </section>
    </div>
  );
}

const CAPABILITIES = [
  'Digital Strategy & Experience',
  'Architecture, Engineering & DevOps',
  'Digital Trust & Cyber Security',
  'Data Science',
  'Artificial Intelligence',
];

function FiltersSidebar({ selected, onToggle }) {
  return (
    <aside className="sidebar">
      <div className="filters-title">Filters</div>

      <details open className="filter-group">
        <summary>Capabilities</summary>
        <div className="checkboxes">
          {CAPABILITIES.map((cap)=> (
            <label key={cap} className="checkbox">
              <input type="checkbox" checked={selected.includes(cap)} onChange={()=> onToggle(cap)} />
              <span>{cap}</span>
            </label>
          ))}
        </div>
      </details>

      <details className="filter-group">
        <summary>Communities</summary>
        <div className="muted">Coming soon</div>
      </details>
    </aside>
  );
}

function ResultCard({ item }) {
  return (
    <a className="card result-card" href={`#/method/${item.id}`} style={{ display: 'block', textDecoration: 'none', color: 'inherit' }}>
      <div className="tags">
        {item.tags.map((t, idx) => (
          <Tag key={`${t.label}-${idx}`} tone={t.tone}>{t.label}</Tag>
        ))}
      </div>
      <h3>{item.title}</h3>
      <p>{item.summary}</p>
      <div className="arrow" aria-hidden>
        <IconArrow />
      </div>
    </a>
  );
}

function parseHashQuery(hash) {
  try {
    const idx = hash.indexOf('?');
    if (idx === -1) return {};
    const qs = new URLSearchParams(hash.slice(idx+1));
    const params = {};
    qs.forEach((v,k)=>{ params[k] = v; });
    return params;
  } catch {
    return {};
  }
}

function SearchResultsPage({ currentHash }) {
  const params = parseHashQuery(currentHash);
  const initialQuery = params.q ? decodeURIComponent(params.q) : "";
  const [selectedCaps, setSelectedCaps] = useState([CAPABILITIES[0]]);

  const items = useMemo(() => {
    const q = initialQuery.trim().toLowerCase();
    return window.METHODS_DATA.filter(item => {
      const matchesQuery = q ? (item.title.toLowerCase().includes(q) || item.summary.toLowerCase().includes(q)) : true;
      const matchesCap = selectedCaps.length ? selectedCaps.includes(item.capability) : true;
      return matchesQuery && matchesCap;
    });
  }, [initialQuery, selectedCaps]);

  const onToggle = (cap) => {
    setSelectedCaps(prev => prev.includes(cap) ? prev.filter(c=>c!==cap) : [...prev, cap]);
  };

  const onSubmit = (q) => {
    const next = q.trim() ? `#/search?q=${encodeURIComponent(q.trim())}` : '#/search';
    window.location.hash = next;
  };

  return (
    <>
      <Breadcrumb />
      <SearchHero initialQuery={initialQuery} onSubmit={onSubmit} />

      <div className="container layout">
        <FiltersSidebar selected={selectedCaps} onToggle={onToggle} />
        <main className="content">
          <div className="results-meta">{items.length} results</div>
          <div className="results-list">
            {items.map((it)=> (
              <ResultCard key={it.id} item={it} />
            ))}
          </div>
        </main>
      </div>
    </>
  );
}

// ---------------- Method Detail Page ----------------

function MethodPage({ currentHash }) {
  const id = currentHash.replace('#/method/', '');
  const data = (window.METHOD_DETAILS && window.METHOD_DETAILS[id]) || window.METHOD_DETAILS?.m1 || {};
  const onBack = () => { window.history.back(); };

  return (
    <>
      <div className="container" style={{ marginTop: 8 }}>
        <button className="breadcrumb btn-link" onClick={onBack}><span aria-hidden>←</span> Back to results</button>
      </div>

      <div className="container">
        <section className="panel method-hero">
          <div className="eyebrow">Methodology</div>
          <h1>{data.title}</h1>
          <div className="tags" style={{ marginTop: 8 }}>
            {(data.tags || []).map((t, idx) => <Tag key={`${t.label}-${idx}`} tone={t.tone}>{t.label}</Tag>)}
          </div>
          <p style={{ marginTop: 8 }}>{data.overview}</p>

          <div className="meta-grid">
            {(data.meta || []).map((m, i) => (
              <div key={i} className="meta-card">
                <div className="meta-title">{m.label}</div>
                <div className="meta-value">{m.value}</div>
              </div>
            ))}
          </div>
        </section>
      </div>

      <div className="container method-layout">
        <aside className="toc">
          <div className="toc-title">Contents</div>
          <ol>
            <li><a href="#overview">Overview</a></li>
            <li><a href="#approach">Approach</a></li>
            <li><a href="#outputs">Outputs</a></li>
            <li><a href="#tips">Pro tips</a></li>
            <li><a href="#experts">PA experts</a></li>
          </ol>
        </aside>

        <main className="method-content">
          <section id="overview" className="section">
            <h2>Overview</h2>
            <p>{data.longOverview}</p>
          </section>

          <section id="approach" className="section">
            <h2>Approach</h2>
            {(data.steps || []).map((s, idx) => (
              <div key={idx} className="step">
                <h3><span className="num-badge">{idx + 1}</span> {s.title}</h3>
                <p>{s.body}</p>
                {s.image && <img className="step-img" src={s.image} alt="illustration" />}
                {s.resources && (
                  <div className="resource-grid">
                    {s.resources.map((r, i) => (
                      <div key={i} className="resource">
                        <div className="title">{r.title}</div>
                        <div className="muted">{r.caption}</div>
                      </div>
                    ))}
                  </div>
                )}
                {s.table && (
                  <table className="table">
                    <thead>
                      <tr>{s.table.headers.map((h,i)=>(<th key={i}>{h}</th>))}</tr>
                    </thead>
                    <tbody>
                      {s.table.rows.map((row,i)=>(
                        <tr key={i}>{row.map((cell,j)=>(<td key={j}>{cell}</td>))}</tr>
                      ))}
                    </tbody>
                  </table>
                )}
                {s.gallery && (
                  <div className="gallery">
                    {s.gallery.map((g, i)=>(<img key={i} src={g} alt="" />))}
                  </div>
                )}
                {s.code && (
                  <pre className="code"><code>{s.code}</code></pre>
                )}
              </div>
            ))}
          </section>

          <section id="outputs" className="section">
            <h2>Outputs</h2>
            <div className="panel">
              <p>{data.outputs}</p>
              {data.outputImage && <img className="step-img" src={data.outputImage} alt="outputs" />}
            </div>
          </section>

          <section id="tips" className="section">
            <h2>Pro tips</h2>
            <div className="panel">
              <ul className="tips">
                {(data.tips || []).map((t, i) => <li key={i}>{t}</li>)}
              </ul>
            </div>
          </section>

          <section id="experts" className="section">
            <h2>PA experts</h2>
            <div className="experts">
              {(data.experts || []).map((e, i) => (
                <div key={i} className="expert-card">
                  <img className="avatar" src={`https://i.pravatar.cc/80?img=${(i + 10) % 70}`} alt="" />
                  <div className="expert-info">
                    <div className="name">{e.name}</div>
                    <div className="role">{e.role}</div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </main>
      </div>
    </>
  );
}

