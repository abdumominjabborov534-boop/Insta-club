import { useEffect, useState } from "react";
import { Camera, Compass, Heart, Home, MessageCircle, Plus, ShieldCheck, UserRound } from "lucide-react";
import { hasSupabaseConfig } from "./lib/supabase";
import { prepareTelegramApp, telegramInitData, telegramUser } from "./lib/telegram";

type Tab = "home" | "search" | "create" | "messages" | "profile";

export default function App() {
  const [tab, setTab] = useState<Tab>("home");
  const [notice, setNotice] = useState("Telegram orqali kirish tekshirilmoqda...");
  const [isTelegram, setIsTelegram] = useState(false);

  useEffect(() => {
    prepareTelegramApp();
    const insideTelegram = Boolean(telegramInitData);
    setIsTelegram(insideTelegram);
    if (!insideTelegram) {
      setNotice("Bu platforma Telegram Mini App ichida ochilganda foydalanuvchini taniydi.");
    } else if (!hasSupabaseConfig) {
      setNotice("Telegram aniqlandi. Supabase sozlamalari hali kiritilmagan.");
    } else {
      setNotice("Telegram aniqlandi. Server tomondagi xavfsiz tekshiruv keyingi bosqichda ulanadi.");
    }
  }, []);

  const name = telegramUser?.first_name || "Mehmon";
  const username = telegramUser?.username ? `@${telegramUser.username}` : "Telegram foydalanuvchisi";

  return (
    <main className="app-shell">
      <header className="topbar">
        <div className="brand-mark">IC</div>
        <div className="brand-copy"><strong>INSTA CLUB</strong><span>Birgalikda • Ijod • Muloqot</span></div>
        <button className="icon-button" aria-label="Kamera"><Camera size={20}/></button>
      </header>

      <section className="welcome">
        <div className="eyebrow"><span className="live-dot"/> TELEGRAM MINI APP</div>
        <h1>Salom, {name}!</h1>
        <p className="muted">INSTA CLUB’ga xush kelibsan.</p>
        <div className="status-card">
          <div className="status-icon"><ShieldCheck size={20}/></div>
          <div><b>{isTelegram ? "Telegram muhiti aniqlandi" : "Telegram orqali ochish kerak"}</b><p>{notice}</p></div>
        </div>
        {isTelegram && <div className="user-chip"><div className="avatar">{name.slice(0,1).toUpperCase()}</div><div><b>{name}</b><span>{username}</span></div></div>}
        {!hasSupabaseConfig && <p className="setup-note">Hozircha bu boshlang‘ich ko‘rinish. Baza kalitlari va server tekshiruvi keyingi bosqichda sozlanadi.</p>}
      </section>

      <section className="stories-section">
        <div className="section-heading"><h2>Hikoyalar</h2><span>Yaqinda</span></div>
        <div className="stories">
          <div className="story add-story"><div><Plus size={23}/></div><span>Hikoya qo‘shish</span></div>
          {["Do‘stlar","Ijod","Yangilik","Sayohat"].map((x,i)=><div className="story" key={x}><div className={`story-ring ring-${i}`}><span>{["D","I","Y","S"][i]}</span></div><span>{x}</span></div>)}
        </div>
      </section>

      <section className="feed">
        <div className="section-heading"><h2>Yangiliklar</h2><span>Hozircha bo‘sh</span></div>
        <div className="empty-post">
          <div className="empty-art"><Heart size={30}/></div>
          <h3>Birinchi postni kutyapmiz</h3>
          <p>Do‘stlaringning suratlari, videolari va fikrlari shu yerda ko‘rinadi.</p>
          <button className="primary-button" onClick={() => setTab("create")}>Birinchi postni yaratish</button>
        </div>
      </section>

      <nav className="bottom-nav">
        <NavButton active={tab==="home"} label="Bosh sahifa" onClick={()=>setTab("home")}><Home/></NavButton>
        <NavButton active={tab==="search"} label="Qidiruv" onClick={()=>setTab("search")}><Compass/></NavButton>
        <NavButton active={tab==="create"} label="Yaratish" onClick={()=>setTab("create")}><Plus/></NavButton>
        <NavButton active={tab==="messages"} label="Xabarlar" onClick={()=>setTab("messages")}><MessageCircle/></NavButton>
        <NavButton active={tab==="profile"} label="Profil" onClick={()=>setTab("profile")}><UserRound/></NavButton>
      </nav>
    </main>
  );
}

function NavButton({active,label,onClick,children}:{active:boolean;label:string;onClick:()=>void;children:React.ReactNode}) {
  return <button className={`nav-button ${active?"active":""}`} onClick={onClick}>{children}<span>{label}</span></button>;
}