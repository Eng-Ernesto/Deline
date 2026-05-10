import styles from "../page.module.css";

export default function SplitsScreen({ onNavigate }) {
  return (
    <div className={styles.screen}>
      <div className={styles.pageHeader}>
        <div style={{display:"flex",alignItems:"center",gap:16}}>
          <button className={styles.backBtn} onClick={()=>onNavigate("wallet")} style={{background:"rgba(255,255,255,.05)",border:"1px solid var(--border-subtle)",borderRadius:"6px",width:36,height:36,color:"#fff",cursor:"pointer"}}>←</button>
          <div><h1 className={styles.pageTitle}>Gerir Splits</h1><div className={styles.pageSub}>Divisão automática de royalties</div></div>
        </div>
      </div>
      
      <div className={styles.card} style={{maxWidth:700}}>
         <div className="mono" style={{fontSize:11,color:"var(--text-muted)",letterSpacing:1,marginBottom:8}}>RELEASE SELECCIONADA</div>
         <div className="syne" style={{fontSize:20,fontWeight:700,marginBottom:24}}>Midnight Sessions EP</div>
         
         <div style={{marginBottom:32}}>
           {[
             {name:"Kelvinho AO",role:"Artista Principal",pct:60,color:"var(--violet-primary)",email:"kelvinho@distro.ao"},
             {name:"Paulo Beat",role:"Produtor",pct:25,color:"#3B82F6",email:"paulo.beat@gmail.com"},
             {name:"Maria Lyrics",role:"Compositora",pct:15,color:"var(--green)",email:"maria.l@hotmail.com"}
           ].map((c,i)=>(
            <div key={i} className={styles.splitRow} style={{animationDelay:`${i*0.08}s`}}>
              <div className={styles.splitAvatar} style={{background:c.color}}>{c.name[0]}</div>
              <div style={{flex:1}}>
                <div style={{fontSize:14,fontWeight:600}}>{c.name}</div>
                <div style={{display:"flex",gap:12,marginTop:4}}>
                  <span className="mono" style={{fontSize:11,color:"var(--violet-light)"}}>{c.role}</span>
                  <span className="mono" style={{fontSize:11,color:"var(--text-dim)"}}>{c.email}</span>
                </div>
              </div>
              <div className="mono" style={{fontSize:24,fontWeight:600,color:"#fff"}}>{c.pct}%</div>
            </div>
          ))}
         </div>
         
         <div style={{display:"flex",alignItems:"center",gap:16}}>
            <div className={styles.progressBar} style={{flex:1,marginTop:0,height:8}}>
              <div className={styles.progressFill} style={{width:"100%"}}></div>
            </div>
            <div className="mono" style={{fontSize:12,color:"var(--green)"}}>100% Alocado</div>
         </div>
         
         <div style={{marginTop:24,display:"flex",gap:12}}>
           <button className={styles.dashedBtn} style={{marginTop:0}}>+ Adicionar Colaborador</button>
           <button className={styles.primaryBtn}>Guardar Alterações</button>
         </div>
      </div>
    </div>
  );
}
