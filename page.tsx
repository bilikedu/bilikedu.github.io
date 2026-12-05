import Link from "next/link";
const items=[["/flowchart","Blok-sxem redaktoru","Alqoritmi qur və işə sal"],["/python","Python redaktoru","Brauzerdə kod yaz və icra et"]];
export default function Home(){return(<><h1>Salam! Bu gün nə öyrənirik?</h1><p style={{color:"var(--mu)"}}>İnformatika laboratoriyası: alqoritm qur, Python yaz, nəticəni dərhal gör.</p><div className="grid">{items.map(([h,t,d])=>(<Link key={h} href={h} className="card"><h3>{t}</h3><p>{d}</p></Link>))}</div></>)}
