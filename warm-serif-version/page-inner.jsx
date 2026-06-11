/* ============================================================
   Inner pages: services, team, resources, areas, contact
   ============================================================ */

/* ---- reusable page hero ---- */
function PageHero({ eyebrow, title, sub, imgLabel }) {
  const { Icon } = window;
  return (
    <section style={{ background:'var(--bg-2)', borderBottom:'1px solid var(--line)' }}>
      <div className="wrap pagehero-grid" style={{ display:'grid', gridTemplateColumns:'1fr 0.7fr', gap:48, alignItems:'center', padding:'68px 28px 64px' }}>
        <div className="rise">
          <div className="eyebrow" style={{ marginBottom:16 }}>{eyebrow}</div>
          <h1 style={{ fontSize:'clamp(32px,4.4vw,52px)' }}>{title}</h1>
          <p style={{ fontSize:19, color:'var(--ink-soft)', marginTop:18, maxWidth:540 }}>{sub}</p>
        </div>
        <div className="ph rise pagehero-img" style={{ aspectRatio:'1/1', animationDelay:'.06s' }}><span>{imgLabel}</span></div>
      </div>
    </section>
  );
}

/* ---- service list block ---- */
function ServiceList({ items }) {
  const { Icon } = window;
  return (
    <div className="svc-grid" style={{ display:'grid', gridTemplateColumns:'repeat(2,1fr)', gap:18 }}>
      {items.map((it,i)=>(
        <div key={i} className="card" style={{ padding:'26px 26px', display:'flex', gap:18 }}>
          <span style={{ flex:'0 0 auto', width:48, height:48, borderRadius:13, background:'var(--teal-wash)', display:'flex', alignItems:'center', justifyContent:'center' }}>
            <Icon name={it.icon} size={23} color="var(--teal)" />
          </span>
          <div>
            <h4 style={{ fontSize:18, marginBottom:6 }}>{it.t}</h4>
            <p className="muted" style={{ fontSize:14.5 }}>{it.d}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

/* ---- cross-sell banner (the lead-sharing mechanic) ---- */
function CrossSell({ go, icon, text, cta, pg }) {
  const { Icon } = window;
  return (
    <div className="card" style={{ padding:'28px 30px', display:'flex', alignItems:'center', gap:22, background:'var(--gold-wash)', borderColor:'oklch(0.88 0.04 78)', flexWrap:'wrap' }}>
      <span style={{ flex:'0 0 auto', width:50, height:50, borderRadius:14, background:'#fff', display:'flex', alignItems:'center', justifyContent:'center', border:'1px solid var(--line)' }}><Icon name={icon} size={24} color="var(--gold-deep)"/></span>
      <p style={{ flex:1, minWidth:220, fontSize:16.5, fontFamily:'var(--font-serif)', color:'var(--ink)' }}>{text}</p>
      <button className="btn btn-gold" onClick={()=>go(pg)}>{cta} <Icon name="arrow" size={16}/></button>
    </div>
  );
}

/* ================= MORTGAGES ================= */
function MortgagesPage({ go }) {
  const { T } = window.useTr();
  const { SectionHead, Calculator, CTASection } = window;
  const items = [
    { icon:'home', t:T('Purchase & pre-approval','购房与预批'), d:T('Lock your rate early and shop with confidence. Both of our brokers can help.','提前锁定利率，安心选房。两位经纪均可协助。') },
    { icon:'coins', t:T('Refinance','再融资'), d:T('Tap equity, consolidate debt, or fund a renovation at a better rate.','释放房屋净值、整合债务或以更优利率装修。') },
    { icon:'doc', t:T('Renewals & switches','续约与转贷'), d:T('Don’t auto-renew. We shop 30+ lenders so you don’t overpay.','别自动续约。我们比价30+机构，让您不多花一分钱。') },
    { icon:'globe', t:T('New-to-Canada programs','新移民专案'), d:T('Mortgages designed for limited Canadian credit history.','为加拿大信用记录有限者量身打造的贷款方案。') },
    { icon:'key', t:T('Self-employed & investors','自雇与投资者'), d:T('Stated-income and rental-property solutions across the Lower Mainland.','大温地区自雇收入证明与出租物业方案。') },
    { icon:'shield', t:T('Insurance & protection','保险与保障'), d:T('Mortgage and life protection so your family is covered.','贷款及人寿保障，为家庭撑起保护伞。') },
  ];
  return (
    <main>
      <PageHero eyebrow={T('Mortgages','贷款服务')}
        title={T('The right mortgage, from people who shop for you.','为您比价的贷款专家，找到最合适的方案。')}
        sub={T('Both members of our family are licensed mortgage professionals. We compare 30+ lenders to find your best rate — purchase, refinance, or renewal.',
               '我们家族的两位成员均为持牌贷款专家。我们比价30+放款机构，为您找到最优利率 — 购房、再融资或续约。')}
        imgLabel={T('Couple reviewing mortgage','夫妇查看贷款方案')} />
      <section className="section">
        <div className="wrap">
          <SectionHead eyebrow={T('What we offer','服务内容')} title={T('Mortgage solutions for every stage','覆盖各阶段的贷款方案')} />
          <div style={{ marginTop:40 }}><ServiceList items={items} /></div>
          <div style={{ marginTop:30 }}>
            <CrossSell go={go} icon="plane"
              text={T('Still working on your status? Our in-house immigration consultant can align your PR timeline with your mortgage plan.',
                      '身份还在办理中？我们的内部移民顾问可让您的永居时间线与贷款计划无缝衔接。')}
              cta={T('Immigration help','移民协助')} pg="immigration" />
          </div>
        </div>
      </section>
      <section className="section" style={{ background:'var(--bg-2)', borderTop:'1px solid var(--line)', borderBottom:'1px solid var(--line)' }}>
        <div className="wrap"><Calculator /></div>
      </section>
      <CTASection go={go} />
    </main>
  );
}
window.MortgagesPage = MortgagesPage;

/* ================= IMMIGRATION ================= */
function ImmigrationPage({ go }) {
  const { T } = window.useTr();
  const { SectionHead, CTASection, Icon } = window;
  const items = [
    { icon:'shield', t:T('Permanent Residence','永久居民'), d:T('Express Entry, PNP, and BC PNP strategy and full application support.','快速通道、省提名及卑诗省提名的策略与全程申请支持。') },
    { icon:'doc', t:T('Work permits','工作签证'), d:T('LMIA, closed & open permits, post-graduation work permits.','LMIA、封闭与开放工签、毕业后工签。') },
    { icon:'globe', t:T('Study permits','学习签证'), d:T('Student visas and pathways from study to PR.','留学签证及从留学到永居的路径规划。') },
    { icon:'users', t:T('Family sponsorship','家庭团聚'), d:T('Spousal, parent & grandparent sponsorship done right.','配偶、父母及祖父母团聚移民，专业办理。') },
    { icon:'key', t:T('Citizenship','入籍'), d:T('Citizenship applications and test preparation.','入籍申请与考试准备。') },
    { icon:'check', t:T('Status reviews','身份评估'), d:T('A free assessment of your best route to staying in Canada.','免费评估您留在加拿大的最佳路径。') },
  ];
  return (
    <main>
      <PageHero eyebrow={T('Immigration · RCIC','移民服务 · 持牌顾问')}
        title={T('Your path to staying in Canada — guided in your language.','您留在加拿大的路径 — 母语全程指导。')}
        sub={T('Work with a Regulated Canadian Immigration Consultant (RCIC) who explains every step in 普通话, 粤语 or English. Honest assessments, realistic timelines.',
               '与持牌加拿大移民顾问（RCIC）合作，用国语、粤语或英语讲解每一步。诚实评估，务实时间线。')}
        imgLabel={T('Newcomer at airport','新移民抵达机场')} />
      <section className="section">
        <div className="wrap">
          <SectionHead eyebrow={T('Immigration services','移民服务')} title={T('From first permit to citizenship','从首份签证到入籍')} />
          <div style={{ marginTop:40 }}><ServiceList items={items} /></div>
          <div style={{ marginTop:30 }}>
            <CrossSell go={go} icon="coins"
              text={T('Got your PR or work permit sorted? Get pre-approved for a mortgage with newcomer programs — same trusted family.',
                      '永居或工签已搞定？通过新移民专案办理贷款预批 — 同一支信赖的家族团队。')}
              cta={T('Get pre-approved','办理预批')} pg="mortgages" />
          </div>
        </div>
      </section>
      <CTASection go={go} />
    </main>
  );
}
window.ImmigrationPage = ImmigrationPage;

/* ================= REAL ESTATE ================= */
function RealEstatePage({ go }) {
  const { T } = window.useTr();
  const { SectionHead, CTASection } = window;
  const items = [
    { icon:'home', t:T('Buying','购房'), d:T('Find the right home with a local who knows every Lower Mainland pocket.','本地经纪熟悉大温每个社区，助您找到理想居所。') },
    { icon:'coins', t:T('Selling','售房'), d:T('Strategic pricing, staging and marketing to sell for more.','策略定价、布置与营销，卖出更高价。') },
    { icon:'key', t:T('First-time buyers','首次购房'), d:T('Step-by-step guidance, plus the financing under one roof.','手把手指导，贷款融资一站式搞定。') },
    { icon:'pin', t:T('Neighbourhood guides','社区指南'), d:T('Schools, transit, and value — matched to your family’s needs.','学校、交通与升值潜力 — 匹配家庭需求。') },
  ];
  return (
    <main>
      <PageHero eyebrow={T('Real Estate','房地产服务')}
        title={T('Buy or sell with a local who has your back.','本地经纪，全程为您把关买卖。')}
        sub={T('A licensed real estate agent and mortgage broker in one — so your offer is financed, fast, and competitive across the Lower Mainland.',
               '集持牌地产经纪与贷款经纪于一身 — 让您的报价融资到位、快速且具竞争力，畅行大温地区。')}
        imgLabel={T('Lower Mainland home','大温地区住宅')} />
      <section className="section">
        <div className="wrap">
          <SectionHead eyebrow={T('What we do','服务内容')} title={T('Real estate, fully connected to your financing','房地产服务，与融资无缝衔接')} />
          <div style={{ marginTop:40 }}><ServiceList items={items} /></div>
          <div style={{ marginTop:36 }}>
            <div className="ph" style={{ aspectRatio:'21/7' }}><span>{T('Featured listings carousel','精选房源轮播')}</span></div>
          </div>
          <div style={{ marginTop:30 }}>
            <CrossSell go={go} icon="calc"
              text={T('Not sure what you can afford? Use the calculator or get pre-approved before you start touring homes.',
                      '不确定预算？看房前先用计算器估算，或办理贷款预批。')}
              cta={T('Open calculator','打开计算器')} pg="mortgages" />
          </div>
        </div>
      </section>
      <CTASection go={go} />
    </main>
  );
}
window.RealEstatePage = RealEstatePage;

/* ================= TEAM ================= */
function TeamPage({ go }) {
  const { T } = window.useTr();
  const { SectionHead, CTASection, Icon, CTASection: _ } = window;
  const people = [
    { name:T('[ Family Member A ]','［ 家族成员 A ］'),
      role:T('Mortgage Agent & RCIC Immigration Consultant','贷款代理 & 持牌移民顾问'),
      lic:T('BCFSA #0000 · RCIC #R000000','BCFSA #0000 · RCIC #R000000'),
      bio:T('Helps newcomers navigate immigration and finance their first Canadian home — fluent in 普通话, 粤语 & English.',
            '帮助新移民处理移民事务并为首套加拿大住房融资 — 国语、粤语、英语流利。'),
      tags:[T('Immigration','移民'),T('Mortgages','贷款')] },
    { name:T('[ Family Member B ]','［ 家族成员 B ］'),
      role:T('Mortgage Broker & Real Estate Agent','贷款经纪 & 房地产经纪'),
      lic:T('BCFSA #0000 · Real Estate — [Brokerage]','BCFSA #0000 · 地产经纪 — [经纪行]'),
      bio:T('Local market expert who finances and finds homes across the Lower Mainland, from Surrey to Vancouver.',
            '本地市场专家，在素里至温哥华的大温地区融资并寻找房源。'),
      tags:[T('Mortgages','贷款'),T('Real Estate','房地产')] },
  ];
  return (
    <main>
      <PageHero eyebrow={T('Our Team','我们的团队')}
        title={T('One family. Two licensed experts. Every base covered.','一个家族，两位持牌专家，全方位覆盖。')}
        sub={T('We’re a family that built our careers helping people like us settle and thrive in the Lower Mainland. When you work with one of us, you get both.',
               '我们是一个家族，毕生致力于帮助像我们一样的人在大温地区安家立业。与我们其中一位合作，即可同时获得两人的专业支持。')}
        imgLabel={T('Family team candid','家族团队生活照')} />
      <section className="section">
        <div className="wrap team-grid" style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:30 }}>
          {people.map((p,i)=>(
            <div key={i} className="card" style={{ overflow:'hidden' }}>
              <div className="ph" style={{ aspectRatio:'3/2', borderRadius:0, borderLeft:'none', borderRight:'none', borderTop:'none' }}><span>{T('Headshot','个人照片')}</span></div>
              <div style={{ padding:'28px 28px' }}>
                <div style={{ display:'flex', gap:8, marginBottom:14 }}>
                  {p.tags.map(t=><span key={t} style={{ padding:'5px 12px', background:'var(--teal-wash)', borderRadius:999, fontSize:12.5, fontWeight:700, color:'var(--teal-deep)' }}>{t}</span>)}
                </div>
                <h3 style={{ fontSize:24 }}>{p.name}</h3>
                <div style={{ color:'var(--teal-deep)', fontWeight:600, fontSize:15.5, marginTop:5 }}>{p.role}</div>
                <div style={{ color:'var(--ink-faint)', fontSize:13, marginTop:4, fontFamily:'var(--font-sans)' }}>{p.lic}</div>
                <p className="muted" style={{ fontSize:15.5, marginTop:16 }}>{p.bio}</p>
                <button className="btn btn-ghost" style={{ marginTop:20 }} onClick={()=>go('contact')}>{T('Book with them','向TA预约')} <Icon name="arrow" size={15}/></button>
              </div>
            </div>
          ))}
        </div>
      </section>
      <section className="section-sm">
        <div className="wrap">
          <div className="values-grid" style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:22 }}>
            {[[ 'shield', T('Licensed & accountable','持牌且负责'), T('Regulated by BCFSA and CICC. Your file is handled to professional standards.','受BCFSA与CICC监管，按专业标准处理您的案件。')],
              ['globe', T('Truly bilingual','真正双语'), T('Every document, call and meeting available in 普通话, 粤语 or English.','所有文件、通话与会议均可用国语、粤语或英语。')],
              ['users', T('One team, fewer handoffs','一站团队，减少周转'), T('No bouncing between strangers — your family’s journey stays with us.','无需在陌生人之间辗转 — 您家庭的旅程由我们一手负责。')]
            ].map(([ic,t,d])=>(
              <div key={t} className="card" style={{ padding:'28px 26px' }}>
                <span style={{ width:48, height:48, borderRadius:13, background:'var(--gold-wash)', display:'flex', alignItems:'center', justifyContent:'center', marginBottom:16 }}><Icon name={ic} size={23} color="var(--gold-deep)"/></span>
                <h4 style={{ fontSize:18, marginBottom:8 }}>{t}</h4>
                <p className="muted" style={{ fontSize:14.5 }}>{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <CTASection go={go} />
    </main>
  );
}
window.TeamPage = TeamPage;

/* ================= RESOURCES ================= */
function ResourcesPage({ go }) {
  const { T } = window.useTr();
  const { SectionHead, CTASection, Icon } = window;
  const posts = [
    { cat:T('Newcomer guide','新移民指南'), t:T('How to get a mortgage as a new permanent resident in BC','卑诗省新永居如何申请贷款'), r:T('8 min read','8 分钟') },
    { cat:T('First-time buyer','首次购房'), t:T('First-time home buyer programs & rebates in BC (2026)','2026年卑诗省首次购房补贴与计划'), r:T('6 min read','6 分钟') },
    { cat:T('Immigration','移民'), t:T('Express Entry vs. BC PNP: which path is right for you?','快速通道 vs. 卑诗省提名：哪条路更适合你？'), r:T('10 min read','10 分钟') },
    { cat:T('Mortgage','贷款'), t:T('Renewal season: why you shouldn’t just sign with your bank','续约季：为何不该直接续签银行合同'), r:T('5 min read','5 分钟') },
    { cat:T('Market','市场'), t:T('Lower Mainland market update — spring 2026','大温地区市场动态 — 2026春季'), r:T('4 min read','4 分钟') },
    { cat:T('Newcomer guide','新移民指南'), t:T('Building Canadian credit from scratch: a newcomer checklist','从零建立加拿大信用：新移民清单'), r:T('7 min read','7 分钟') },
  ];
  return (
    <main>
      <PageHero eyebrow={T('Resources','资源中心')}
        title={T('Guides that answer the questions everyone’s afraid to ask.','解答人人想问却不敢问的问题。')}
        sub={T('Plain-language guides on immigration, mortgages, and buying in the Lower Mainland — written for newcomers and first-timers, in both languages.',
               '关于移民、贷款与大温地区购房的通俗指南 — 为新移民与首次购房者撰写，中英双语。')}
        imgLabel={T('Resources / reading','资源 / 阅读')} />
      <section className="section">
        <div className="wrap">
          <div style={{ display:'flex', gap:10, flexWrap:'wrap', marginBottom:34 }}>
            {[T('All','全部'),T('Newcomer','新移民'),T('Mortgages','贷款'),T('Immigration','移民'),T('Real Estate','房地产'),T('Market','市场')].map((c,i)=>(
              <span key={c} style={{ padding:'9px 17px', borderRadius:999, fontSize:14, fontWeight:600, cursor:'pointer',
                background: i===0?'var(--teal)':'var(--surface)', color: i===0?'#fff':'var(--ink-soft)', border:'1px solid var(--line)' }}>{c}</span>
            ))}
          </div>
          <div className="res-grid" style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:24 }}>
            {posts.map((p,i)=>(
              <a key={i} href="#" onClick={e=>e.preventDefault()} className="card res-card" style={{ overflow:'hidden', display:'block', transition:'transform .2s ease, box-shadow .2s ease' }}
                 onMouseEnter={e=>{e.currentTarget.style.transform='translateY(-4px)';e.currentTarget.style.boxShadow='var(--shadow-lg)';}}
                 onMouseLeave={e=>{e.currentTarget.style.transform='none';e.currentTarget.style.boxShadow='var(--shadow-sm)';}}>
                <div className="ph" style={{ aspectRatio:'16/9', borderRadius:0, border:'none', borderBottom:'1px solid var(--line)' }}><span>{p.cat}</span></div>
                <div style={{ padding:'22px 22px' }}>
                  <span className="eyebrow" style={{ marginBottom:12 }}>{p.cat}</span>
                  <h4 style={{ fontSize:19, lineHeight:1.25, marginBottom:14 }}>{p.t}</h4>
                  <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center' }}>
                    <span style={{ fontSize:13, color:'var(--ink-faint)' }}>{p.r}</span>
                    <span className="tlink">{T('Read','阅读')} <Icon name="arrow" size={14}/></span>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>
      <CTASection go={go} />
    </main>
  );
}
window.ResourcesPage = ResourcesPage;

/* ================= AREAS ================= */
function AreasPage({ go }) {
  const { T } = window.useTr();
  const { SectionHead, CTASection, Icon } = window;
  const cities = [
    [T('Surrey','素里'), T('Fast-growing, newcomer-friendly, great value.','增长迅速，对新移民友好，性价比高。')],
    [T('Burnaby','本拿比'), T('Central, transit-rich, strong rental demand.','地处核心，交通便利，租赁需求旺盛。')],
    [T('Richmond','列治文'), T('Vibrant community, top schools, condos & houses.','社区活跃，名校云集，公寓与独立屋俱全。')],
    [T('Vancouver','温哥华'), T('Premium urban living and investment.','优质都市生活与投资首选。')],
    [T('Coquitlam','高贵林'), T('Family neighbourhoods and new developments.','宜居家庭社区与全新楼盘。')],
    [T('Langley','兰里'), T('Space, value and growing fast.','空间充裕，价值洼地，发展迅速。')],
    [T('New Westminster','新西敏'), T('Historic, central, riverfront living.','历史悠久，地处核心，临江而居。')],
    [T('North Shore','北岸'), T('Nature, schools, and prestige.','自然环境、优质学校与高端社区。')],
  ];
  return (
    <main>
      <PageHero eyebrow={T('Areas We Serve','服务地区')}
        title={T('Lower Mainland locals — block by block.','深耕大温地区 — 熟悉每一个街区。')}
        sub={T('We live and work where you’re buying. Pick your city for local market insight, school notes, and homes that fit your family.',
               '我们就生活和工作在您要置业的地方。选择您的城市，获取本地市场洞察、学区资讯与适合家庭的房源。')}
        imgLabel={T('Lower Mainland map','大温地区地图')} />
      <section className="section">
        <div className="wrap">
          <div className="areas-grid" style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:20 }}>
            {cities.map(([c,d])=>(
              <div key={c} className="card area-card" onClick={()=>go('contact')} style={{ padding:'24px 22px', cursor:'pointer', transition:'transform .18s ease, box-shadow .18s ease' }}
                onMouseEnter={e=>{e.currentTarget.style.transform='translateY(-4px)';e.currentTarget.style.boxShadow='var(--shadow-md)';}}
                onMouseLeave={e=>{e.currentTarget.style.transform='none';e.currentTarget.style.boxShadow='var(--shadow-sm)';}}>
                <span style={{ width:42, height:42, borderRadius:11, background:'var(--teal-wash)', display:'flex', alignItems:'center', justifyContent:'center', marginBottom:16 }}><Icon name="pin" size={20} color="var(--teal)"/></span>
                <h4 style={{ fontSize:19, marginBottom:8 }}>{c}</h4>
                <p className="muted" style={{ fontSize:14 }}>{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <CTASection go={go} />
    </main>
  );
}
window.AreasPage = AreasPage;

/* ================= CONTACT ================= */
function ContactPage({ go }) {
  const { T, lang } = window.useTr();
  const { Icon } = window;
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name:'', email:'', service:T('Mortgage','贷款'), lang:T('Mandarin 普通话','普通话'), msg:'' });
  const set = (k)=>(e)=>setForm({ ...form, [k]: e.target.value });
  const field = { width:'100%', padding:'13px 15px', borderRadius:10, border:'1px solid var(--line)', background:'var(--surface)', fontFamily:'var(--font-sans)', fontSize:15.5, color:'var(--ink)' };
  const label = { fontSize:13.5, fontWeight:600, color:'var(--ink-soft)', marginBottom:7, display:'block' };

  return (
    <main>
      <PageHero eyebrow={T('Book a free consultation','预约免费咨询')}
        title={T('Tell us where you are. We’ll map the path.','告诉我们您的现状，我们为您规划路径。')}
        sub={T('Free 15-minute call, no obligation — in 普通话, 粤语 or English. Whether you’re landing, financing, or buying, start here.',
               '免费15分钟通话，无任何义务 — 国语、粤语或英语。无论您正在登陆、融资还是购房，从这里开始。')}
        imgLabel={T('Consultation','咨询洽谈')} />
      <section className="section">
        <div className="wrap contact-grid" style={{ display:'grid', gridTemplateColumns:'1fr 0.8fr', gap:48, alignItems:'start' }}>
          <div className="card" style={{ padding:'36px 36px' }}>
            {sent ? (
              <div style={{ textAlign:'center', padding:'40px 10px' }}>
                <span style={{ width:64, height:64, borderRadius:99, background:'var(--teal-wash)', display:'inline-flex', alignItems:'center', justifyContent:'center', marginBottom:20 }}><Icon name="check" size={32} color="var(--teal)" stroke={2.2}/></span>
                <h3 style={{ fontSize:25, marginBottom:10 }}>{T('Thank you — we’ll be in touch!','感谢您 — 我们会尽快联系！')}</h3>
                <p className="muted" style={{ fontSize:16, maxWidth:380, margin:'0 auto' }}>{T('A member of our family team will reach out within one business day to schedule your free call.','我们家族团队的成员将在一个工作日内与您联系，安排免费通话。')}</p>
                <button className="btn btn-ghost" style={{ marginTop:24 }} onClick={()=>setSent(false)}>{T('Send another','再发一条')}</button>
              </div>
            ) : (
              <form onSubmit={(e)=>{e.preventDefault(); setSent(true);}}>
                <h3 style={{ fontSize:23, marginBottom:6 }}>{T('Request your free call','申请免费通话')}</h3>
                <p className="muted" style={{ fontSize:15, marginBottom:24 }}>{T('We typically reply within one business day.','我们通常在一个工作日内回复。')}</p>
                <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:16 }}>
                  <div><label style={label}>{T('Your name','您的姓名')}</label><input required style={field} value={form.name} onChange={set('name')} placeholder={T('Jane Doe','张小姐')}/></div>
                  <div><label style={label}>{T('Email or phone','邮箱或电话')}</label><input required style={field} value={form.email} onChange={set('email')} placeholder={T('you@email.com','you@email.com')}/></div>
                  <div><label style={label}>{T('I need help with','我需要协助的是')}</label>
                    <select style={field} value={form.service} onChange={set('service')}>
                      {[T('Mortgage','贷款'),T('Immigration','移民'),T('Real Estate','房地产'),T('All three','三项全部'),T('Not sure yet','还不确定')].map(o=><option key={o}>{o}</option>)}
                    </select>
                  </div>
                  <div><label style={label}>{T('Preferred language','偏好语言')}</label>
                    <select style={field} value={form.lang} onChange={set('lang')}>
                      {[T('Mandarin 普通话','普通话'),T('Cantonese 粤语','粤语'),T('English','英语')].map(o=><option key={o}>{o}</option>)}
                    </select>
                  </div>
                </div>
                <div style={{ marginTop:16 }}><label style={label}>{T('Tell us a little about your situation','简单介绍您的情况')}</label>
                  <textarea style={{ ...field, minHeight:110, resize:'vertical' }} value={form.msg} onChange={set('msg')} placeholder={T('e.g. New PR, looking to buy our first home in Surrey…','例如：新永居，想在素里购买首套房…')}/></div>
                <button type="submit" className="btn btn-primary btn-lg" style={{ marginTop:22, width:'100%' }}>{T('Request free consultation','申请免费咨询')} <Icon name="arrow" size={17}/></button>
                <p style={{ fontSize:12, color:'var(--ink-faint)', marginTop:14, textAlign:'center' }}>{T('This is a prototype — the form doesn’t send real messages yet.','这是原型 — 表单暂不会发送真实信息。')}</p>
              </form>
            )}
          </div>
          <div style={{ display:'flex', flexDirection:'column', gap:16 }}>
            {[['phone',T('Call or text','电话或短信'),'(604) 000-0000'],
              ['chat',T('WhatsApp / WeChat','WhatsApp / 微信'),'cascadia_yvr'],
              ['doc',T('Email','邮箱'),'hello@cascadiagroup.ca'],
              ['pin',T('Serving','服务地区'),T('Surrey · Burnaby · Richmond · Vancouver','素里 · 本拿比 · 列治文 · 温哥华')]].map(([ic,t,v])=>(
              <div key={t} className="card" style={{ padding:'20px 22px', display:'flex', gap:16, alignItems:'center' }}>
                <span style={{ flex:'0 0 auto', width:46, height:46, borderRadius:12, background:'var(--teal-wash)', display:'flex', alignItems:'center', justifyContent:'center' }}><Icon name={ic} size={21} color="var(--teal)"/></span>
                <div><div style={{ fontSize:13, color:'var(--ink-faint)', fontWeight:600 }}>{t}</div><div style={{ fontSize:16, fontWeight:600, color:'var(--ink)' }}>{v}</div></div>
              </div>
            ))}
            <div className="card" style={{ padding:'22px', background:'var(--gold-wash)', borderColor:'oklch(0.88 0.04 78)' }}>
              <div style={{ fontWeight:700, fontSize:15.5, marginBottom:6 }}>{T('Office hours','营业时间')}</div>
              <p className="muted" style={{ fontSize:14.5 }}>{T('Mon–Sat, 9am–7pm · Evenings & weekends by appointment','周一至周六 9:00–19:00 · 晚间及周末可预约')}</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
window.ContactPage = ContactPage;
