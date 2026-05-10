import { Play } from "lucide-react";
import styles from "../page.module.css";
import Badge from "./Badge";

export default function DetailScreen({ onNavigate }) {
  return (
    <div className={styles.screen}>
       <div className={styles.pageHeader}>
        <button className={styles.ghostBtn} onClick={()=>onNavigate("releases")}>← Voltar ao Catálogo</button>
      </div>
      
      <div className={styles.detailHero}>
         <div className={styles.detailMeta}>
           <div className="mono" style={{fontSize:11,color:"rgba(255,255,255,.5)",letterSpacing:1,marginBottom:4}}>EP · 6 FAIXAS · UP 0 12345 67890 1</div>
           <div style={{display:"flex",alignItems:"center",gap:16}}>
             <h1 className="syne" style={{fontSize:36,fontWeight:800}}>Midnight Sessions</h1>
             <Badge status="live"/>
           </div>
         </div>
      </div>
      
      <div className={styles.gridRowWide}>
        <div>
           <div className={styles.sectionHead}><span className={styles.sectionTitle}>Tracklist</span></div>
           <div className={styles.card} style={{padding:0}}>
              {[
                {n:"01 — Intro",d:"2:34",s:"45K",active:true},
                {n:"02 — Midnight",d:"3:52",s:"62K",active:false},
                {n:"03 — Deep Luanda",d:"4:10",s:"21K",active:false},
                {n:"04 — Saudade",d:"3:28",s:"18K",active:false},
                {n:"05 — Outro",d:"1:55",s:"9K",active:false}
              ].map((t,i)=>(
                <div key={i} className={styles.tableRow} style={{gridTemplateColumns:"3fr 1fr 1fr",padding:"14px 20px"}}>
                  <div style={{display:"flex",alignItems:"center",gap:12}}>
                    <div className={`${styles.playBtn} ${t.active?styles.playBtnActive:""}`}><Play size={12} fill="currentColor"/></div>
                    <div style={{fontWeight:500, color:t.active?"var(--violet-light)":"#fff"}}>{t.n}</div>
                  </div>
                  <div className="mono" style={{fontSize:12,color:"var(--text-dim)"}}>{t.d}</div>
                  <div className="mono" style={{fontSize:12,color:"var(--text-muted)",textAlign:"right"}}>{t.s} STREAMS</div>
                </div>
              ))}
           </div>
        </div>
        
        <div style={{display:"flex",flexDirection:"column",gap:24}}>
           <div className={styles.card}>
              <div className={styles.sectionHead}><span className={styles.sectionTitle}>Distribuição</span></div>
              <div style={{display:"flex",flexDirection:"column",gap:16}}>
                {["Spotify","Apple Music","Deezer","Tidal"].map(p=>(
                  <div key={p} style={{display:"flex",alignItems:"center",justifyContent:"space-between"}}>
                    <div style={{fontSize:13,color:"#fff"}}>{p}</div>
                    <div className="mono" style={{fontSize:10,color:"var(--green)",fontWeight:600}}>LIVE</div>
                  </div>
                ))}
              </div>
           </div>
           <button className={styles.primaryBtn} style={{width:"100%"}}>Promover Lançamento</button>
           <button className={styles.ghostBtn} style={{width:"100%",color:"var(--red)"}}>Takedown Request</button>
        </div>
      </div>
    </div>
  );
}
