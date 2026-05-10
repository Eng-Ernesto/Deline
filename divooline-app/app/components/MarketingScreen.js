import styles from "../page.module.css";
import Badge from "./Badge";

export default function MarketingScreen() {
  return (
    <div className={styles.screen}>
      <div className={styles.pageHeader}>
        <div><h1 className={styles.pageTitle}>Marketing & Pre-Saves</h1><div className={styles.pageSub}>Promove os teus lançamentos</div></div>
        <div className={styles.headerActions}>
          <button className={styles.primaryBtn} onClick={() => alert("Criação de Campanhas disponível em breve.")}>+ Criar Campanha</button>
        </div>
      </div>
      
      <div className={styles.gridRowWide}>
        <div className={styles.card}>
           <div className={styles.cardHead}>
            <div><div className={styles.cardTitle}>Campanhas Activas</div></div>
          </div>
          {[
            {title:"Midnight Sessions - Pre-Save", status:"Activa", clicks:"4.2K", conv:"68%", link:"dvl.to/midnight"},
            {title:"Alma do Meu Povo - Smart Link", status:"Activa", clicks:"1.1K", conv:"45%", link:"dvl.to/alma"},
          ].map((c,i)=>(
            <div key={i} className={styles.tableRow} style={{gridTemplateColumns:"2fr 1fr 1fr 1fr", padding:"16px", background:"var(--bg-elevated)", borderRadius:"var(--radius-md)", marginBottom:"12px"}}>
              <div>
                <div style={{fontWeight:600}}>{c.title}</div>
                <div className="mono" style={{fontSize:11, color:"var(--violet-light)", marginTop:4}}>{c.link}</div>
              </div>
              <div><Badge status="live"/></div>
              <div><div className="mono" style={{fontSize:16, fontWeight:600}}>{c.clicks}</div><div className="mono" style={{fontSize:10, color:"var(--text-dim)"}}>CLIQUES</div></div>
              <div><div className="mono" style={{fontSize:16, fontWeight:600, color:"var(--green)"}}>{c.conv}</div><div className="mono" style={{fontSize:10, color:"var(--text-dim)"}}>CONVERSÃO</div></div>
            </div>
          ))}
        </div>

        <div className={styles.card}>
           <div className={styles.cardHead}>
            <div><div className={styles.cardTitle}>Origem de Tráfego</div></div>
          </div>
          {[
            {name:"Instagram", val:"45%"},
            {name:"TikTok", val:"30%"},
            {name:"X (Twitter)", val:"15%"},
            {name:"Direct", val:"10%"},
          ].map(p=>(
            <div key={p.name} className={styles.platformRow}>
              <span className={styles.platformName} style={{width:"100px"}}>{p.name}</span>
              <div className={styles.platformBarWrap}><div className={styles.platformBar} style={{width:p.val, background:"var(--green)"}}></div></div>
              <span className={styles.platformVal}>{p.val}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
