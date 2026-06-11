/* ============================================================
   App root — language state + simple routing
   ============================================================ */
function App() {
  const [lang, setLangState] = useState(() => localStorage.getItem('cfg_lang') || 'en');
  const [page, setPage] = useState(() => localStorage.getItem('cfg_page') || 'home');

  const setLang = (l) => { setLangState(l); localStorage.setItem('cfg_lang', l); };
  const go = (p) => {
    setPage(p);
    localStorage.setItem('cfg_page', p);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  useEffect(() => {
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
    document.body.classList.toggle('lang-zh', lang === 'zh');
  }, [lang]);

  const pages = {
    home: window.HomePage,
    mortgages: window.MortgagesPage,
    immigration: window.ImmigrationPage,
    realestate: window.RealEstatePage,
    team: window.TeamPage,
    resources: window.ResourcesPage,
    areas: window.AreasPage,
    contact: window.ContactPage,
  };
  const Page = pages[page] || window.HomePage;

  return (
    <window.LangContext.Provider value={{ lang, setLang }}>
      <window.Header page={page} go={go} />
      <div key={page + lang} className="rise">
        <Page go={go} />
      </div>
      <window.Footer go={go} />
      <window.ContactBar go={go} />
    </window.LangContext.Provider>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
