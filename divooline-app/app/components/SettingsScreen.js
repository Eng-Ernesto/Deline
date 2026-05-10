import styles from "../page.module.css";

export default function SettingsScreen({ onLogout, user }) {
  const sections = [
    { title:"CONTA & IDENTIDADE", items:[{l:"Informação Pessoal",v:user?.artistProfile?.name || "Kelvinho AO"},{l:"Plano Actual",v:(user?.plan || "Divooline Pro").toUpperCase()},{l:"Email de Acesso",v:user?.email || "kelvinho@distro.ao"}] },
    { title:"PREFERÊNCIAS DE DISTRIBUIÇÃO", items:[{l:"Plataformas por Omissão",v:"Todas (150+)"},{l:"Tempo de Entrega",v:"Padrão (7-14 dias)"}] },
    { title:"FATURAÇÃO", items:[{l:"Método de Levantamento",v:"IBAN (AO06...)"},{l:"Moeda Principal",v:"AOA"}] },
  ];
  
  return (
    <div className={styles.screen}>
      <div className={styles.pageHeader}>
        <div><h1 className={styles.pageTitle}>Definições</h1><div className={styles.pageSub}>Configurações da conta</div></div>
      </div>
      
      <div className={styles.gridRowWide}>
        <div>
          {sections.map((s,si)=>(
            <div key={si} className={styles.card} style={{marginBottom:16,padding:"10px 20px"}}>
              <div className={styles.settingsLabel}>{s.title}</div>
              {s.items.map((item,ii)=>(
                <div key={ii} className={styles.settingsRow} style={{background:"transparent",border:"none",padding:"12px 0",borderBottom:ii!==s.items.length-1?"1px solid var(--border-subtle)":"none"}}>
                   <span style={{color:"var(--text-secondary)"}}>{item.l}</span>
                   <span style={{color:"#fff",fontWeight:500}}>{item.v}</span>
                </div>
              ))}
            </div>
          ))}
          <div className={styles.card} style={{padding:"14px 20px",cursor:"pointer",borderColor:"var(--red-dim)"}} onClick={onLogout}>
            <div style={{color:"var(--red)",fontWeight:600,textAlign:"center"}}>Terminar Sessão</div>
          </div>
        </div>
        
        <div>
           <div className={styles.card} style={{textAlign:"center",padding:"32px 20px"}}>
              <div style={{width:80,height:80,borderRadius:"50%",background:"linear-gradient(135deg,var(--violet-primary),var(--violet-light))",margin:"0 auto 16px",display:"flex",alignItems:"center",justifyContent:"center",fontFamily:"var(--font-display)",fontSize:32,fontWeight:800}}>
                {user?.artistProfile?.name?.[0] || 'K'}
              </div>
              <div className="syne" style={{fontSize:20,fontWeight:700}}>{user?.artistProfile?.name || 'Artista'}</div>
              <div className="mono" style={{fontSize:12,color:"var(--text-muted)",marginTop:6}}>ID: DVL-849201</div>
              <button className={styles.ghostBtn} style={{marginTop:24,width:"100%"}}>Editar Perfil</button>
           </div>
        </div>
      </div>
    </div>
  );
}
