/* ============================================================
   Home page — the "one team, full journey" showcase
   ============================================================ */
function HomePage({ go }) {
  const { T } = window.useTr();
  const { Icon, SectionHead, Calculator, Testimonials } = window;

  const journey = [
    { icon:'plane', step:'01', t:T('Immigrate','移民登陆'),
      d:T('PR, work & study permits, family sponsorship — guided by a licensed RCIC.','永居、工签学签、家庭团聚 — 持牌移民顾问全程指导。'),
      tag:T('Immigration','移民'), pg:'immigration' },
    { icon:'coins', step:'02', t:T('Get financed','获得贷款'),
      d:T('Pre-approval and the best rates from 30+ lenders — newcomer programs welcome.','贷款预批，30+放款机构最优利率 — 支持新移民专案。'),
      tag:T('Mortgages','贷款'), pg:'mortgages' },
    { icon:'home', step:'03', t:T('Own your home','安家置业'),
      d:T('Find and buy the right home across the Lower Mainland with a local agent.','本地经纪助您在大温地区找到并购入理想居所。'),
      tag:T('Real Estate','房地产'), pg:'realestate' },
  ];

  return (
    <main>
      {/* ===== HERO ===== */}
      <section style={{ position:'relative', overflow:'hidden', paddingTop:48 }}>
        <div className="wrap hero-grid" style={{ display:'grid', gridTemplateColumns:'1.05fr 0.95fr', gap:54, alignItems:'center', padding:'40px 28px 80px' }}>
          <div className="rise">
            <div style={{ display:'inline-flex', alignItems:'center', gap:9, padding:'7px 14px', background:'var(--teal-wash)', border:'1px solid var(--line)', borderRadius:999, fontSize:13.5, fontWeight:600, color:'var(--teal-deep)', marginBottom:24 }}>
              <span style={{ width:7, height:7, borderRadius:99, background:'var(--gold-deep)' }}/>
              {T('Serving the Lower Mainland, BC','服务于卑诗省大温地区')}
            </div>
            <h1 style={{ fontSize:'clamp(36px, 5vw, 60px)', lineHeight:1.05 }}>
              {T('Land in Canada. Get financed. ', '登陆加拿大，办好贷款，')}
              <span style={{ color:'var(--teal)' }}>{T('Own your home.','安家置业。')}</span>
            </h1>
            <p style={{ fontSize:19.5, color:'var(--ink-soft)', marginTop:22, maxWidth:520 }}>
              {T('One trusted family team for immigration, mortgages, and real estate — guiding newcomers and locals every step, in 普通话, 粤语 & English.',
                 '一支值得信赖的家族团队，集移民、贷款、房地产于一体，用国语、粤语和英语，陪伴新移民与本地居民走好每一步。')}
            </p>
            <div style={{ display:'flex', gap:13, marginTop:32, flexWrap:'wrap' }}>
              <button className="btn btn-primary btn-lg" onClick={()=>go('contact')}>{T('Book a free consultation','预约免费咨询')} <Icon name="arrow" size={18}/></button>
              <button className="btn btn-ghost btn-lg" onClick={()=>go('mortgages')}>{T('Try the calculator','试用贷款计算器')}</button>
            </div>
            <div style={{ display:'flex', gap:30, marginTop:42, flexWrap:'wrap' }}>
              {[[T('Families helped','服务家庭'),'500+'],[T('Lenders','合作机构'),'30+'],[T('Languages','服务语言'),'3'],[T('Google rating','谷歌评分'),'4.9★']].map(([l,v])=>(
                <div key={l}>
                  <div style={{ fontFamily:'var(--font-serif)', fontSize:30, fontWeight:500, color:'var(--ink)' }}>{v}</div>
                  <div style={{ fontSize:13.5, color:'var(--ink-faint)', fontWeight:500 }}>{l}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="rise" style={{ position:'relative', animationDelay:'.08s' }}>
            <div className="ph" style={{ aspectRatio:'4/5', borderRadius:'var(--radius-lg)', boxShadow:'var(--shadow-lg)' }}>
              <span>{T('Family team portrait','家族团队合影')}</span>
            </div>
            <div className="card float-card" style={{ position:'absolute', bottom:-22, left:-26, padding:'16px 20px', display:'flex', alignItems:'center', gap:14, boxShadow:'var(--shadow-lg)' }}>
              <span style={{ width:42, height:42, borderRadius:12, background:'var(--teal-wash)', display:'flex', alignItems:'center', justifyContent:'center' }}><Icon name="shield" size={22} color="var(--teal)"/></span>
              <div>
                <div style={{ fontWeight:700, fontSize:14.5 }}>{T('Licensed & regulated','持牌合规')}</div>
                <div style={{ fontSize:12.5, color:'var(--ink-faint)' }}>{T('BCFSA · RCIC · Real Estate','BCFSA · RCIC · 地产')}</div>
              </div>
            </div>
            <div className="card float-card" style={{ position:'absolute', top:-18, right:-20, padding:'14px 18px', boxShadow:'var(--shadow-lg)' }}>
              <div style={{ fontSize:12.5, color:'var(--ink-faint)', fontWeight:600 }}>普通话 · 粤语 · English</div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== TRUST STRIP ===== */}
      <section style={{ borderTop:'1px solid var(--line)', borderBottom:'1px solid var(--line)', background:'var(--bg-2)' }}>
        <div className="wrap trust-strip" style={{ display:'flex', alignItems:'center', justifyContent:'space-between', padding:'22px 28px', gap:20, flexWrap:'wrap' }}>
          <span style={{ fontSize:13, fontWeight:700, letterSpacing:'0.12em', textTransform:'uppercase', color:'var(--ink-faint)' }}>{T('Trusted partners & lenders','合作机构与放款方')}</span>
          <div style={{ display:'flex', gap:32, flexWrap:'wrap', alignItems:'center' }}>
            {['RBC','Scotiabank','TD','First National','MCAP','CMHC'].map(n=>(
              <span key={n} style={{ fontFamily:'var(--font-serif)', fontSize:19, fontWeight:600, color:'var(--ink-faint)', opacity:.75 }}>{n}</span>
            ))}
          </div>
        </div>
      </section>

      {/* ===== JOURNEY ===== */}
      <section className="section">
        <div className="wrap">
          <SectionHead center eyebrow={T('Why one team','为什么选择一站式团队')}
            title={T('Your whole journey, under one roof','您的整个旅程，一站式服务')}
            sub={T('Most people juggle three separate professionals. We connect immigration, financing, and your home into one seamless path — so nothing falls through the cracks.',
                   '大多数人需要分别奔波于三位专业人士。我们将移民、贷款与置业连成一条无缝路径 — 让每个环节都不掉链子。')} />
          <div className="journey-grid" style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:22, marginTop:54, position:'relative' }}>
            {journey.map((j,i)=>(
              <div key={i} className="card journey-card" onClick={()=>go(j.pg)}
                style={{ padding:'32px 28px', cursor:'pointer', transition:'transform .2s ease, box-shadow .2s ease', position:'relative' }}
                onMouseEnter={e=>{e.currentTarget.style.transform='translateY(-5px)';e.currentTarget.style.boxShadow='var(--shadow-lg)';}}
                onMouseLeave={e=>{e.currentTarget.style.transform='none';e.currentTarget.style.boxShadow='var(--shadow-sm)';}}>
                <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:22 }}>
                  <span style={{ width:54, height:54, borderRadius:16, background:'var(--teal-wash)', display:'flex', alignItems:'center', justifyContent:'center' }}>
                    <Icon name={j.icon} size={26} color="var(--teal)" />
                  </span>
                  <span style={{ fontFamily:'var(--font-serif)', fontSize:34, color:'var(--line)', fontWeight:500 }}>{j.step}</span>
                </div>
                <span className="eyebrow" style={{ marginBottom:10 }}>{j.tag}</span>
                <h3 style={{ fontSize:23, marginBottom:10 }}>{j.t}</h3>
                <p className="muted" style={{ fontSize:15.5, marginBottom:18 }}>{j.d}</p>
                <span className="tlink">{T('Learn more','了解更多')} <Icon name="arrow" size={15}/></span>
                {i<2 && <div className="journey-arrow" style={{ position:'absolute', right:-25, top:'46%', zIndex:2, color:'var(--gold)' }}><Icon name="arrow" size={26} color="var(--gold-deep)"/></div>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== NEWCOMER FOCUS (bilingual highlight) ===== */}
      <section className="section-sm">
        <div className="wrap">
          <div className="newcomer-band" style={{ background:'var(--teal-ink)', borderRadius:'var(--radius-lg)', overflow:'hidden', display:'grid', gridTemplateColumns:'1.1fr 0.9fr', color:'#fff' }}>
            <div style={{ padding:'56px 52px' }}>
              <div className="eyebrow" style={{ color:'var(--gold)', marginBottom:18 }}>{T('Built for newcomers','为新移民打造')}</div>
              <h2 style={{ color:'#fff', fontSize:'clamp(26px,3vw,36px)' }}>{T('New to Canada? We speak your language — literally.','初来加拿大？我们懂你的语言 — 真正的母语服务。')}</h2>
              <p style={{ color:'rgba(255,255,255,.74)', fontSize:17, marginTop:18, maxWidth:460 }}>
                {T('From your first work permit to the keys to your first home, we guide you in 普通话 and 粤语, explain Canadian credit and lending in plain terms, and connect you with newcomer mortgage programs.',
                   '从第一份工签到第一套房的钥匙，我们用国语和粤语全程指导，用最易懂的方式讲解加拿大信用与贷款，并为您对接新移民贷款专案。')}
              </p>
              <div style={{ display:'flex', flexDirection:'column', gap:13, marginTop:28 }}>
                {[T('New-to-Canada mortgage programs (limited credit history OK)','新移民贷款专案（信用记录有限也可申请）'),
                  T('PR, work permit & study permit pathways','永居、工签、学签全方位路径'),
                  T('Documents and appointments in your language','母语文件与预约服务')].map((x,i)=>(
                  <div key={i} style={{ display:'flex', gap:12, alignItems:'flex-start' }}>
                    <span style={{ flex:'0 0 auto', width:24, height:24, borderRadius:99, background:'var(--gold)', display:'flex', alignItems:'center', justifyContent:'center', marginTop:1 }}><Icon name="check" size={14} color="#fff" stroke={2.4}/></span>
                    <span style={{ fontSize:15.5, color:'rgba(255,255,255,.92)' }}>{x}</span>
                  </div>
                ))}
              </div>
              <button className="btn btn-gold btn-lg" style={{ marginTop:32 }} onClick={()=>go('immigration')}>{T('See immigration services','查看移民服务')} <Icon name="arrow" size={17}/></button>
            </div>
            <div className="ph" style={{ borderRadius:0, border:'none', background:'oklch(0.35 0.05 198)', backgroundImage:'repeating-linear-gradient(135deg, oklch(1 0 0 / 0.05) 0 12px, transparent 12px 24px)' }}>
              <span style={{ background:'var(--teal-ink)', color:'rgba(255,255,255,.85)', borderColor:'rgba(255,255,255,.2)' }}>{T('Newcomer family / new home','新移民家庭 / 新居')}</span>
            </div>
          </div>
        </div>
      </section>

      {/* ===== CALCULATOR ===== */}
      <section className="section" style={{ background:'var(--bg-2)', borderTop:'1px solid var(--line)', borderBottom:'1px solid var(--line)' }}>
        <div className="wrap calc-wrap" style={{ display:'grid', gridTemplateColumns:'0.8fr 1.2fr', gap:48, alignItems:'center' }}>
          <SectionHead eyebrow={T('Free tool','免费工具')}
            title={T('How much home can you afford?','您能负担多少房贷？')}
            sub={T('Move the sliders for an instant payment estimate, then book a call for a real, rate-locked quote tailored to your situation.',
                   '拖动滑块即可即时估算还款，随后预约咨询，获取为您量身定制的锁定利率报价。')} />
          <Calculator />
        </div>
      </section>

      {/* ===== TESTIMONIALS ===== */}
      <section className="section">
        <div className="wrap">
          <SectionHead center eyebrow={T('Client stories','客户评价')} title={T('Families who put down roots with us','与我们一起扎根的家庭')} />
          <div style={{ marginTop:48 }}><Testimonials /></div>
        </div>
      </section>

      {/* ===== AREAS preview ===== */}
      <section className="section-sm">
        <div className="wrap">
          <div className="card" style={{ padding:'44px 44px', display:'flex', justifyContent:'space-between', alignItems:'center', gap:30, flexWrap:'wrap' }}>
            <div>
              <div className="eyebrow" style={{ marginBottom:14 }}><Icon name="pin" size={15} color="var(--teal)"/> {T('Areas we serve','服务地区')}</div>
              <h3 style={{ fontSize:26, marginBottom:8 }}>{T('Local experts across the Lower Mainland','深耕大温地区的本地专家')}</h3>
              <div style={{ display:'flex', gap:9, flexWrap:'wrap', marginTop:16 }}>
                {[T('Surrey 素里'),T('Burnaby 本拿比'),T('Richmond 列治文'),T('Vancouver 温哥华'),T('Coquitlam 高贵林'),T('Langley 兰里')].map(c=>(
                  <span key={c} style={{ padding:'8px 15px', background:'var(--teal-wash)', borderRadius:999, fontSize:14, fontWeight:600, color:'var(--teal-deep)' }}>{c}</span>
                ))}
              </div>
            </div>
            <button className="btn btn-primary btn-lg" onClick={()=>go('areas')}>{T('Explore your city','探索您的城市')} <Icon name="arrow" size={17}/></button>
          </div>
        </div>
      </section>

      {/* ===== FINAL CTA ===== */}
      <CTASection go={go} />
    </main>
  );
}
window.HomePage = HomePage;

/* ---- reusable final CTA ---- */
function CTASection({ go }) {
  const { T } = window.useTr();
  const { Icon } = window;
  return (
    <section className="section">
      <div className="wrap">
        <div style={{ background:'var(--ink)', borderRadius:'var(--radius-lg)', padding:'64px 52px', textAlign:'center', color:'#fff', position:'relative', overflow:'hidden' }}>
          <div style={{ position:'absolute', top:-60, right:-60, width:220, height:220, borderRadius:'50%', background:'oklch(0.5 0.075 195 / 0.25)' }}/>
          <div style={{ position:'absolute', bottom:-70, left:-40, width:180, height:180, borderRadius:'50%', background:'oklch(0.58 0.08 65 / 0.18)' }}/>
          <div style={{ position:'relative' }}>
            <h2 style={{ color:'#fff', fontSize:'clamp(28px,3.6vw,44px)', maxWidth:620, margin:'0 auto' }}>{T('Let’s map out your path to a Canadian home.','让我们一起规划您的加拿大安家之路。')}</h2>
            <p style={{ color:'rgba(255,255,255,.72)', fontSize:18, marginTop:18, maxWidth:520, marginInline:'auto' }}>{T('Free 15-minute consultation. No obligation. In the language you’re most comfortable with.','免费15分钟咨询，无任何义务，用您最舒适的语言交流。')}</p>
            <div style={{ display:'flex', gap:13, justifyContent:'center', marginTop:32, flexWrap:'wrap' }}>
              <button className="btn btn-gold btn-lg" onClick={()=>go('contact')}>{T('Book a free call','预约免费咨询')} <Icon name="arrow" size={17}/></button>
              <button className="btn btn-lg" style={{ background:'rgba(255,255,255,.12)', color:'#fff' }} onClick={()=>go('team')}>{T('Meet the team','认识团队')}</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
window.CTASection = CTASection;
