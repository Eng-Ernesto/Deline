import styles from "../page.module.css";

export default function SupportScreen() {
  return (
    <div className={styles.screen}>
      <div className={styles.pageHeader}>
        <div><h1 className={styles.pageTitle}>Helpdesk</h1><div className={styles.pageSub}>Apoio ao artista e suporte técnico</div></div>
        <div className={styles.headerActions}>
          <button className={styles.primaryBtn} onClick={() => alert("Sistema de Tickets será activado na próxima versão.")}>+ Abrir Ticket</button>
        </div>
      </div>
      
      <div className={styles.gridRowWide} style={{height:"calc(100vh - 180px)"}}>
        <div className={styles.card} style={{padding:0, display:"flex", flexDirection:"column"}}>
           <div className={styles.sectionHead} style={{padding:"20px", marginBottom:0, borderBottom:"1px solid var(--border-subtle)"}}><span className={styles.sectionTitle}>Meus Tickets</span></div>
           <div style={{flex:1, overflowY:"auto"}}>
             {[
               {id:"#TK-8492", title:"Alteração de metadata - Midnight Sessions", status:"Aberto", date:"Hoje, 10:23", active:true},
               {id:"#TK-8411", title:"Dúvida sobre retenção de imposto", status:"Fechado", date:"2 Mai 2026", active:false},
               {id:"#TK-8302", title:"Takedown Request - Pista 4", status:"Fechado", date:"15 Abr 2026", active:false},
             ].map((t,i)=>(
               <div key={i} className={`${styles.ticketRow} ${t.active?styles.ticketActive:""}`}>
                 <div style={{display:"flex", justifyContent:"space-between", marginBottom:6}}>
                   <span className="mono" style={{fontSize:11, color:t.active?"var(--violet-light)":"var(--text-dim)"}}>{t.id}</span>
                   <span className="mono" style={{fontSize:10, color:t.status==="Aberto"?"var(--green)":"var(--text-dim)"}}>{t.status}</span>
                 </div>
                 <div style={{fontSize:13, fontWeight:600, color:t.active?"#fff":"var(--text-secondary)", marginBottom:4}}>{t.title}</div>
                 <div className="mono" style={{fontSize:10, color:"var(--text-dim)"}}>{t.date}</div>
               </div>
             ))}
           </div>
        </div>
        <div className={styles.card} style={{padding:0, display:"flex", flexDirection:"column", background:"rgba(0,0,0,.2)"}}>
           <div className={styles.sectionHead} style={{padding:"20px", marginBottom:0, borderBottom:"1px solid var(--border-subtle)", background:"rgba(255,255,255,.02)"}}>
             <div>
               <div className={styles.sectionTitle}>Alteração de metadata - Midnight Sessions</div>
               <div className="mono" style={{fontSize:11, color:"var(--text-muted)", marginTop:4}}>Ticket #TK-8492 · Suporte Nível 1</div>
             </div>
           </div>
           <div style={{flex:1, overflowY:"auto", padding:"20px", display:"flex", flexDirection:"column", gap:"20px"}}>
              <div className={styles.chatMessage}>
                <div className={styles.chatAvatar}>K</div>
                <div className={styles.chatBubble}>
                  <div style={{fontSize:13, lineHeight:1.5}}>Olá equipa. Reparei que na faixa 2 do Midnight Sessions o nome do produtor ficou com um erro ortográfico. Seria possível corrigirem para "Paulo Beat" em vez de "Paulo Bet"? Obrigado!</div>
                  <div className="mono" style={{fontSize:10, color:"var(--text-dim)", marginTop:8}}>Kelvinho AO · Hoje, 10:23</div>
                </div>
              </div>
              <div className={`${styles.chatMessage} ${styles.chatSupport}`}>
                <div className={styles.chatAvatar} style={{background:"var(--violet-primary)"}}>D</div>
                <div className={`${styles.chatBubble} ${styles.chatBubbleSupport}`}>
                  <div style={{fontSize:13, lineHeight:1.5}}>Olá Kelvinho! Já submetemos a atualização de metadados para as lojas. A alteração deve refletir-se no Spotify e Apple Music nas próximas 24 a 48 horas. Mais alguma coisa em que possamos ajudar?</div>
                  <div className="mono" style={{fontSize:10, color:"rgba(255,255,255,.5)", marginTop:8}}>Equipa Divooline · Hoje, 10:45</div>
                </div>
              </div>
           </div>
           <div style={{padding:"16px", borderTop:"1px solid var(--border-subtle)", background:"rgba(255,255,255,.02)", display:"flex", gap:"10px"}}>
             <input type="text" placeholder="Escreve uma resposta..." className={styles.searchInput} style={{flex:1, padding:"12px 16px", borderRadius:"var(--radius-md)", border:"1px solid var(--border-subtle)", background:"rgba(0,0,0,.3)", color:"#fff", fontFamily:"var(--font-body)"}} />
             <button className={styles.primaryBtn} style={{padding:"12px 24px"}}>Enviar</button>
           </div>
        </div>
      </div>
    </div>
  )
}
