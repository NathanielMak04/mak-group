/* ============================================================
   Shared components + bilingual context
   ============================================================ */
const { useState, useEffect, useContext, useMemo } = React;

window.LangContext = React.createContext({ lang: 'en', setLang: () => {} });
window.useTr = () => {
  const { lang, setLang } = useContext(window.LangContext);
  // T(en, zh) -> picks string by language; falls back to en if zh missing
  const T = (en, zh) => (lang === 'zh' && zh != null ? zh : en);
  return { lang, setLang, T };
};

/* ---- simple geometric icons (no complex SVG) ---- */
function Icon({ name, size = 22, stroke = 1.7, color = 'currentColor' }) {
  const c = { width: size, height: size, viewBox: '0 0 24 24', fill: 'none',
    stroke: color, strokeWidth: stroke, strokeLinecap: 'round', strokeLinejoin: 'round' };
  const paths = {
    plane: <><path d="M3 13l18-7-7 18-2.5-7.5L3 13z"/></>,
    home: <><path d="M4 11l8-7 8 7"/><path d="M6 10v9h12v-9"/><path d="M10 19v-5h4v5"/></>,
    coins: <><ellipse cx="9" cy="7" rx="6" ry="3"/><path d="M3 7v5c0 1.7 2.7 3 6 3s6-1.3 6-3"/><ellipse cx="15" cy="14" rx="6" ry="3"/><path d="M9 14v3c0 1.7 2.7 3 6 3s6-1.3 6-3v-3"/></>,
    check: <><path d="M20 6L9 17l-5-5"/></>,
    phone: <><path d="M5 4h4l2 5-3 2a12 12 0 005 5l2-3 5 2v4a2 2 0 01-2 2A17 17 0 013 6a2 2 0 012-2z"/></>,
    chat: <><path d="M4 5h16v11H8l-4 4z"/></>,
    pin: <><path d="M12 21s-7-6-7-11a7 7 0 1114 0c0 5-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/></>,
    doc: <><path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5"/><path d="M10 13h6M10 17h6"/></>,
    shield: <><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/></>,
    calc: <><rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8M8 11h2M12 11h2M16 11h0M8 15h2M12 15h2M16 15h0"/></>,
    star: <><path d="M12 3l2.6 5.6L21 9.3l-4.5 4.2L17.6 20 12 16.8 6.4 20l1.1-6.5L3 9.3l6.4-.7z"/></>,
    users: <><circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-3.3 2.7-5 6-5s6 1.7 6 5"/><path d="M16 6.5a3 3 0 010 5.5M21 20c0-2.6-1.7-4.2-4-4.7"/></>,
    arrow: <><path d="M5 12h14M13 6l6 6-6 6"/></>,
    globe: <><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 2.5 15.4 0 18M12 3c-2.5 2.6-2.5 15.4 0 18"/></>,
    key: <><circle cx="8" cy="14" r="4"/><path d="M11 11l8-8M16 3l3 3M14 5l2 2"/></>,
  };
  return <svg {...c}>{paths[name] || null}</svg>;
}
window.Icon = Icon;

/* ---- logo / wordmark (placeholder brand) ---- */
function Logo({ onClick, light }) {
  const { T } = window.useTr();
  const ink = light ? '#fff' : 'var(--ink)';
  return (
    <a href="#" onClick={(e)=>{e.preventDefault(); onClick && onClick();}}
       style={{ display:'flex', alignItems:'center', gap:12 }}>
      <span style={{ position:'relative', width:38, height:38, flex:'0 0 auto' }}>
        <span style={{ position:'absolute', inset:0, borderRadius:'50% 50% 50% 4px',
          background:'var(--teal)', transform:'rotate(45deg)' }}/>
        <span style={{ position:'absolute', inset:'9px', borderRadius:'50% 50% 50% 2px',
          background:'var(--gold)', transform:'rotate(45deg)', opacity:.92 }}/>
      </span>
      <span style={{ lineHeight:1.05 }}>
        <span style={{ fontFamily:'var(--font-serif)', fontSize:19, fontWeight:600,
          color:ink, display:'block', letterSpacing:'-0.01em' }}>
          {T('Cascadia Family Group', '嘉景家族顾问')}
        </span>
        <span style={{ fontFamily:'var(--font-sans)', fontSize:10.5, fontWeight:600,
          letterSpacing:'0.14em', textTransform:'uppercase',
          color: light ? 'rgba(255,255,255,.7)' : 'var(--ink-faint)' }}>
          {T('Immigration · Mortgages · Real Estate', '移民 · 贷款 · 房地产')}
        </span>
      </span>
    </a>
  );
}
window.Logo = Logo;

/* ---- language toggle ---- */
function LangToggle({ compact }) {
  const { lang, setLang } = window.useTr();
  const opt = (code, label) => (
    <button onClick={()=>setLang(code)}
      style={{ border:'none', background: lang===code ? 'var(--teal)' : 'transparent',
        color: lang===code ? '#fff' : 'var(--ink-soft)', padding:'6px 12px',
        borderRadius:999, fontSize:13.5, fontWeight:700, letterSpacing:'0.02em',
        whiteSpace:'nowrap', transition:'all .18s ease' }}>{label}</button>
  );
  return (
    <div style={{ display:'inline-flex', alignItems:'center', gap:2, padding:3,
      border:'1px solid var(--line)', borderRadius:999, background:'var(--surface)' }}>
      <Icon name="globe" size={15} color="var(--ink-faint)" />
      <span style={{ width:4 }}/>
      {opt('en','EN')}
      {opt('zh','中文')}
    </div>
  );
}
window.LangToggle = LangToggle;

/* ---- header / nav ---- */
function Header({ page, go }) {
  const { T } = window.useTr();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll); onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  const nav = [
    ['mortgages', T('Mortgages','贷款')],
    ['immigration', T('Immigration','移民')],
    ['realestate', T('Real Estate','房地产')],
    ['team', T('Our Team','团队')],
    ['resources', T('Resources','资源')],
    ['areas', T('Areas','服务地区')],
  ];
  return (
    <header style={{ position:'sticky', top:0, zIndex:50,
      background: scrolled ? 'oklch(0.985 0.008 80 / 0.86)' : 'transparent',
      backdropFilter: scrolled ? 'saturate(140%) blur(12px)' : 'none',
      borderBottom: scrolled ? '1px solid var(--line)' : '1px solid transparent',
      transition:'all .25s ease' }}>
      <div className="wrap" style={{ display:'flex', alignItems:'center', justifyContent:'space-between', height:74, gap:18 }}>
        <Logo onClick={()=>go('home')} />
        <nav style={{ display:'flex', alignItems:'center', gap:4 }} className="desktop-nav">
          {nav.map(([id, label]) => (
            <button key={id} onClick={()=>go(id)}
              style={{ border:'none', background:'transparent', padding:'8px 13px',
                fontSize:15, fontWeight: page===id ? 700 : 500,
                color: page===id ? 'var(--teal-deep)' : 'var(--ink-soft)',
                borderRadius:8, transition:'color .15s ease' }}
              onMouseEnter={e=>e.currentTarget.style.color='var(--teal-deep)'}
              onMouseLeave={e=>e.currentTarget.style.color = page===id ? 'var(--teal-deep)':'var(--ink-soft)'}>
              {label}
            </button>
          ))}
        </nav>
        <div style={{ display:'flex', alignItems:'center', gap:12 }}>
          <LangToggle />
          <button className="btn btn-primary desktop-nav" onClick={()=>go('contact')}>
            {T('Book a free call','预约免费咨询')}
          </button>
          <button className="mobile-only" onClick={()=>setOpen(!open)}
            style={{ border:'1px solid var(--line)', background:'var(--surface)', width:42, height:42, borderRadius:10, display:'none', alignItems:'center', justifyContent:'center' }}>
            <div style={{ width:18 }}>
              <span style={{ display:'block', height:2, background:'var(--ink)', margin:'3px 0', borderRadius:2 }}/>
              <span style={{ display:'block', height:2, background:'var(--ink)', margin:'3px 0', borderRadius:2 }}/>
              <span style={{ display:'block', height:2, background:'var(--ink)', margin:'3px 0', borderRadius:2 }}/>
            </div>
          </button>
        </div>
      </div>
      {open && (
        <div className="mobile-only" style={{ borderTop:'1px solid var(--line)', background:'var(--surface)', padding:'12px 0' }}>
          <div className="wrap" style={{ display:'flex', flexDirection:'column', gap:2 }}>
            {nav.concat([['contact', T('Book a free call','预约免费咨询')]]).map(([id,label])=>(
              <button key={id} onClick={()=>{go(id); setOpen(false);}}
                style={{ textAlign:'left', border:'none', background:'transparent', padding:'12px 6px', fontSize:16, fontWeight:600, color:'var(--ink)' }}>{label}</button>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
window.Header = Header;

/* ---- sticky contact bar (mobile-first conversion) ---- */
function ContactBar({ go }) {
  const { T } = window.useTr();
  return (
    <div className="contact-bar" style={{ position:'fixed', bottom:0, left:0, right:0, zIndex:40,
      background:'oklch(0.255 0.018 215 / 0.96)', backdropFilter:'blur(10px)',
      borderTop:'1px solid oklch(1 0 0 / 0.08)', padding:'10px 0' }}>
      <div className="wrap" style={{ display:'flex', alignItems:'center', justifyContent:'space-between', gap:12 }}>
        <span style={{ color:'rgba(255,255,255,.82)', fontSize:14.5, fontWeight:500 }}>
          {T('Free 15-min consultation — in English, 普通话 or 粤语','免费15分钟咨询 — 国语、粤语、英语')}
        </span>
        <div style={{ display:'flex', gap:9 }}>
          <a className="cb-icon" href="#" onClick={e=>e.preventDefault()} aria-label="WhatsApp"
             style={{ display:'flex', alignItems:'center', gap:7, color:'#fff', background:'oklch(0.55 0.12 150)', padding:'9px 15px', borderRadius:999, fontSize:14, fontWeight:600 }}>
            <Icon name="chat" size={16} /> <span className="cb-label">WhatsApp / 微信</span>
          </a>
          <button className="btn btn-gold" onClick={()=>go('contact')} style={{ padding:'9px 18px', fontSize:14 }}>
            {T('Book now','立即预约')}
          </button>
        </div>
      </div>
    </div>
  );
}
window.ContactBar = ContactBar;

/* ---- footer ---- */
function Footer({ go }) {
  const { T } = window.useTr();
  const col = (title, links) => (
    <div>
      <div style={{ fontSize:12.5, fontWeight:700, letterSpacing:'0.12em', textTransform:'uppercase', color:'rgba(255,255,255,.5)', marginBottom:16 }}>{title}</div>
      <div style={{ display:'flex', flexDirection:'column', gap:11 }}>
        {links.map(([label, id]) => (
          <button key={label} onClick={()=>id&&go(id)} style={{ textAlign:'left', border:'none', background:'transparent', color:'rgba(255,255,255,.78)', fontSize:14.5, padding:0 }}
            onMouseEnter={e=>e.currentTarget.style.color='#fff'} onMouseLeave={e=>e.currentTarget.style.color='rgba(255,255,255,.78)'}>{label}</button>
        ))}
      </div>
    </div>
  );
  return (
    <footer style={{ background:'var(--ink)', color:'#fff', paddingBottom:84 }}>
      <div className="wrap" style={{ padding:'72px 28px 40px' }}>
        <div className="footer-grid" style={{ display:'grid', gridTemplateColumns:'1.6fr 1fr 1fr 1fr', gap:40 }}>
          <div>
            <Logo light onClick={()=>go('home')} />
            <p style={{ color:'rgba(255,255,255,.66)', fontSize:14.5, marginTop:18, maxWidth:300 }}>
              {T('One trusted family team helping newcomers and locals settle, finance, and own across the Lower Mainland.',
                 '一支值得信赖的家族团队，助力新移民与本地居民在大温地区安家、贷款、置业。')}
            </p>
          </div>
          {col(T('Services','服务'), [[T('Mortgages','贷款'),'mortgages'],[T('Immigration','移民'),'immigration'],[T('Real Estate','房地产'),'realestate'],[T('Mortgage Calculator','贷款计算器'),'mortgages']])}
          {col(T('Company','关于'), [[T('Our Team','团队'),'team'],[T('Resources','资源'),'resources'],[T('Areas We Serve','服务地区'),'areas'],[T('Book a Call','预约咨询'),'contact']])}
          {col(T('Contact','联系'), [['（604) 000-0000',null],['hello@cascadiagroup.ca',null],['WeChat: cascadia_yvr',null],[T('Surrey · Burnaby · Richmond','素里 · 本拿比 · 列治文'),'areas']])}
        </div>
        <div style={{ borderTop:'1px solid rgba(255,255,255,.12)', marginTop:48, paddingTop:24, display:'flex', flexWrap:'wrap', justifyContent:'space-between', gap:12, color:'rgba(255,255,255,.5)', fontSize:13 }}>
          <span>© 2026 Cascadia Family Group · {T('Placeholder brand — add your name','占位品牌名 — 待替换')}</span>
          <span>{T('Mortgage Lic. #BCFSA-0000 · RCIC #R000000 · Real Estate — [Brokerage]','贷款牌照 #BCFSA-0000 · 移民顾问 RCIC #R000000 · 地产经纪 — [经纪行]')}</span>
        </div>
      </div>
    </footer>
  );
}
window.Footer = Footer;

/* ---- mortgage payment calculator ---- */
function Calculator() {
  const { T, lang } = window.useTr();
  const [price, setPrice] = useState(900000);
  const [downPct, setDownPct] = useState(20);
  const [rate, setRate] = useState(4.79);
  const [years, setYears] = useState(25);

  const fmt = (n) => new Intl.NumberFormat(lang==='zh'?'zh-CN':'en-CA', { style:'currency', currency:'CAD', maximumFractionDigits:0 }).format(Math.round(n));
  const down = price * downPct/100;
  const principal = price - down;
  const r = rate/100/12;
  const n = years*12;
  const monthly = r === 0 ? principal/n : principal * r / (1 - Math.pow(1+r, -n));

  const Field = ({ label, children, hint }) => (
    <label style={{ display:'block' }}>
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'baseline', marginBottom:9 }}>
        <span style={{ fontSize:14, fontWeight:600, color:'var(--ink-soft)' }}>{label}</span>
        <span style={{ fontSize:15, fontWeight:700, color:'var(--teal-deep)' }}>{hint}</span>
      </div>
      {children}
    </label>
  );
  const slider = (val, set, min, max, step) => (
    <input type="range" min={min} max={max} step={step} value={val} onChange={e=>set(+e.target.value)}
      style={{ width:'100%', accentColor:'var(--teal)' }} />
  );

  return (
    <div className="card calc-grid" style={{ padding:0, overflow:'hidden', display:'grid', gridTemplateColumns:'1.15fr 0.85fr' }}>
      <div style={{ padding:'34px 34px' }}>
        <div className="eyebrow" style={{ marginBottom:14 }}>{T('Mortgage Calculator','贷款计算器')}</div>
        <h3 style={{ fontSize:25, marginBottom:24 }}>{T('Estimate your monthly payment','估算每月还款')}</h3>
        <div style={{ display:'flex', flexDirection:'column', gap:22 }}>
          <Field label={T('Home price','房屋价格')} hint={fmt(price)}>{slider(price, setPrice, 300000, 3000000, 10000)}</Field>
          <Field label={T('Down payment','首付')} hint={`${downPct}% · ${fmt(down)}`}>{slider(downPct, setDownPct, 5, 50, 1)}</Field>
          <Field label={T('Interest rate','利率')} hint={`${rate.toFixed(2)}%`}>{slider(rate, setRate, 1, 9, 0.01)}</Field>
          <Field label={T('Amortization','摊还年限')} hint={`${years} ${T('yrs','年')}`}>{slider(years, setYears, 5, 30, 1)}</Field>
        </div>
      </div>
      <div style={{ background:'var(--teal-ink)', color:'#fff', padding:'34px 32px', display:'flex', flexDirection:'column', justifyContent:'center' }}>
        <span style={{ fontSize:13.5, fontWeight:600, letterSpacing:'0.04em', color:'rgba(255,255,255,.66)' }}>{T('Estimated monthly payment','预计每月还款')}</span>
        <div style={{ fontFamily:'var(--font-serif)', fontSize:46, fontWeight:500, margin:'6px 0 4px', letterSpacing:'-0.02em' }}>{fmt(monthly)}</div>
        <span style={{ fontSize:13, color:'rgba(255,255,255,.55)' }}>{T('principal & interest / month','本金及利息 / 月')}</span>
        <div style={{ height:1, background:'rgba(255,255,255,.14)', margin:'22px 0' }}/>
        <div style={{ display:'flex', flexDirection:'column', gap:12, fontSize:14 }}>
          <Row label={T('Loan amount','贷款金额')} val={fmt(principal)} />
          <Row label={T('Down payment','首付金额')} val={fmt(down)} />
          <Row label={T('Total interest','利息总额')} val={fmt(monthly*n - principal)} />
        </div>
        <p style={{ fontSize:11.5, color:'rgba(255,255,255,.45)', marginTop:20, lineHeight:1.5 }}>
          {T('Estimate only. Insurance, taxes & fees not included. Book a call for a real quote.',
             '仅供参考，未含保险、税费等。预约咨询获取准确报价。')}
        </p>
      </div>
    </div>
  );
}
function Row({ label, val }) {
  return <div style={{ display:'flex', justifyContent:'space-between' }}>
    <span style={{ color:'rgba(255,255,255,.66)' }}>{label}</span><span style={{ fontWeight:600 }}>{val}</span>
  </div>;
}
window.Calculator = Calculator;

/* ---- testimonials ---- */
function Testimonials() {
  const { T } = window.useTr();
  const items = [
    { q: T('They handled my work-permit-to-PR transition and got me pre-approved the same year. One team, zero stress.',
           '他们帮我从工签过渡到永居，同年还办好了贷款预批。一个团队，全程省心。'),
      n: T('Wei L. · Burnaby','李伟 · 本拿比'), r: T('New PR · First home','新永居 · 首套房') },
    { q: T('As a first-time buyer in Surrey, I needed everything explained in plain language. They did — in Mandarin and English.',
           '作为素里的首次购房者，我需要有人把一切讲清楚。他们用国语和英语做到了。'),
      n: T('Jasmine T. · Surrey','陈静 · 素里'), r: T('First-time buyer','首次购房') },
    { q: T('We sold our Richmond condo and bought a townhouse the same month. The family team made it seamless.',
           '我们当月卖掉列治文的公寓又买了联排别墅，家族团队让整个过程无缝衔接。'),
      n: T('The Wong Family · Richmond','黄先生一家 · 列治文'), r: T('Sell + buy','换房') },
  ];
  return (
    <div className="t-grid" style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:22 }}>
      {items.map((it,i)=>(
        <div key={i} className="card" style={{ padding:'28px 26px', display:'flex', flexDirection:'column', gap:16 }}>
          <div style={{ display:'flex', gap:3 }}>
            {[0,1,2,3,4].map(s=><Icon key={s} name="star" size={16} color="var(--gold)" />)}
          </div>
          <p style={{ fontFamily:'var(--font-serif)', fontSize:18, lineHeight:1.5, color:'var(--ink)' }}>“{it.q}”</p>
          <div style={{ marginTop:'auto', paddingTop:8 }}>
            <div style={{ fontWeight:700, fontSize:14.5 }}>{it.n}</div>
            <div style={{ fontSize:13, color:'var(--ink-faint)' }}>{it.r}</div>
          </div>
        </div>
      ))}
    </div>
  );
}
window.Testimonials = Testimonials;

/* ---- section heading helper ---- */
function SectionHead({ eyebrow, title, sub, center, light }) {
  return (
    <div style={{ maxWidth: center ? 720 : 760, margin: center ? '0 auto' : 0, textAlign: center ? 'center':'left' }}>
      {eyebrow && <div className="eyebrow" style={{ justifyContent: center?'center':'flex-start', marginBottom:16, color: light?'var(--gold)':'var(--teal)' }}>{eyebrow}</div>}
      <h2 style={{ fontSize:'clamp(28px, 3.4vw, 42px)', color: light?'#fff':'var(--ink)' }}>{title}</h2>
      {sub && <p className="muted" style={{ fontSize:18, marginTop:16, color: light?'rgba(255,255,255,.7)':'var(--ink-soft)' }}>{sub}</p>}
    </div>
  );
}
window.SectionHead = SectionHead;
