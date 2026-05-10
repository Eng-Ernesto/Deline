import { Music, Image as ImageIcon, FolderOpen, FileText } from "lucide-react";
import styles from "../page.module.css";

export default function AssetManagerScreen() {
  return (
    <div className={styles.screen}>
      <div className={styles.pageHeader}>
        <div><h1 className={styles.pageTitle}>Asset Vault</h1><div className={styles.pageSub}>Os teus ficheiros de áudio e artwork</div></div>
        <div className={styles.headerActions}>
          <button className={styles.primaryBtn} onClick={() => alert("Módulo de Upload Real em desenvolvimento.")}>+ Upload Ficheiros</button>
        </div>
      </div>
      <div className={styles.gridRowWide} style={{gridTemplateColumns:"1fr 3fr", height:"calc(100vh - 180px)"}}>
        <div className={styles.card} style={{padding:0, display:"flex", flexDirection:"column"}}>
          <div className={styles.sectionHead} style={{padding:"20px", marginBottom:0}}><span className={styles.sectionTitle}>Pastas</span></div>
          <div style={{flex:1, overflowY:"auto"}}>
            {[
              {icon:<Music size={16}/>, label:"Áudio Master", count:24, active:true},
              {icon:<ImageIcon size={16}/>, label:"Capas de Álbuns", count:12},
              {icon:<ImageIcon size={16}/>, label:"Fotos de Imprensa", count:8},
              {icon:<FolderOpen size={16}/>, label:"Stems", count:4},
              {icon:<FileText size={16}/>, label:"Documentos", count:3}
            ].map((f,i)=>(
              <div key={i} className={`${styles.navItem} ${f.active?styles.navActive:""}`} style={{borderRadius:0, padding:"12px 20px", borderBottom:"1px solid var(--border-subtle)"}}>
                <span className={styles.navIcon}>{f.icon}</span>
                <span style={{flex:1}}>{f.label}</span>
                <span className="mono" style={{fontSize:10, color:"var(--text-dim)"}}>{f.count}</span>
              </div>
            ))}
          </div>
        </div>
        <div className={styles.card} style={{padding:0, display:"flex", flexDirection:"column"}}>
          <div className={styles.filterRow} style={{padding:"20px", borderBottom:"1px solid var(--border-subtle)", marginBottom:0}}>
             <input type="text" placeholder="Pesquisar ficheiros..." className={styles.searchInput} style={{flex:1, padding:"10px 16px", borderRadius:"var(--radius-md)", border:"1px solid var(--border-subtle)", background:"rgba(255,255,255,.05)", color:"#fff", fontFamily:"var(--font-body)"}} />
             <div className={styles.filterRow} style={{marginBottom:0}}>
              {["Recentes","Nome","Tamanho"].map(l=><button key={l} className={styles.chip}>{l}</button>)}
             </div>
          </div>
          <div style={{flex:1, overflowY:"auto", padding:"20px", display:"grid", gridTemplateColumns:"repeat(auto-fill, minmax(180px, 1fr))", gap:"20px", alignContent:"start"}}>
             {[
               {name:"midnight_master_v2.wav", type:"WAV", size:"47.2 MB", date:"Hoje", art:"linear-gradient(135deg,#1a0533,#7C3AED)"},
               {name:"alma_do_povo_final.wav", type:"WAV", size:"52.1 MB", date:"Ontem", art:"linear-gradient(135deg,#0f2027,#2c5364)"},
               {name:"deep_luanda_beat.mp3", type:"MP3", size:"8.4 MB", date:"12 Mai", art:"linear-gradient(135deg,#0d1117,#1f2937)"},
               {name:"midnight_cover.jpg", type:"IMG", size:"4.1 MB", date:"10 Mai", art:"linear-gradient(135deg,#2a0845,#6441A5)"},
               {name:"press_kit_2026.pdf", type:"PDF", size:"12 MB", date:"5 Mai", art:"rgba(255,255,255,.1)"},
             ].map((a,i)=>(
               <div key={i} className={styles.assetCard}>
                 <div className={styles.assetPreview} style={{background:a.art}}>{a.type==="WAV"||a.type==="MP3"?"▶":a.type}</div>
                 <div className={styles.assetInfo}>
                   <div className={styles.assetName}>{a.name}</div>
                   <div className={styles.assetMeta}>{a.size} · {a.date}</div>
                 </div>
               </div>
             ))}
          </div>
        </div>
      </div>
    </div>
  )
}
