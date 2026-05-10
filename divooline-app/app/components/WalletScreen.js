import { ArrowRight, ArrowLeft } from "lucide-react";
import styles from "../page.module.css";
import { TRANSACTIONS, PLATFORMS } from "./constants";

export default function WalletScreen({ onNavigate }) {
  return (
    <div className={styles.screen}>
      <div className={styles.pageHeader}>
        <div><h1 className={styles.pageTitle}>Wallet & Splits</h1><div className={styles.pageSub}>Gere as tuas receitas</div></div>
        <div className={styles.headerActions}>
           <button className={styles.ghostBtn} onClick={()=>onNavigate("splits")}>Gerir Splits</button>
        </div>
      </div>

      <div className={styles.walletBanner} style={{background:"linear-gradient(135deg,#0a1929,#102a43 50%,#0f172a)",borderColor:"rgba(16,185,129,.2)"}}>
        <div className={styles.walletGlow} style={{background:"radial-gradient(circle,rgba(16,185,129,.22),transparent 70%)"}}></div>
        <div className={styles.walletTop}>
          <div>
            <div className={styles.walletLabel}>SALDO DISPONÍVEL</div>
            <div className={styles.walletBalance}>AOA 127,500</div>
            <div className={styles.walletDelta} style={{color:"var(--text-muted)"}}>Próximo pagamento automático a 15 de Junho</div>
          </div>
          <div style={{display:"flex",gap:12}}>
            <button className={styles.ghostBtn}>Histórico PDF</button>
            <button className={styles.primaryBtn} style={{background:"var(--green)",boxShadow:"0 4px 20px rgba(16,185,129,.3)"}}>↑ Levantar</button>
          </div>
        </div>
      </div>

      <div className={styles.gridRow}>
        <div className={styles.card}>
           <div className={styles.cardHead}>
            <div><div className={styles.cardTitle}>Transacções Recentes</div></div>
          </div>
          {TRANSACTIONS.map((tx,i)=>(
            <div key={i} className={styles.txRow}>
              <div className={styles.txIcon} style={{background:tx.type==="in"?"var(--green-dim)":"var(--red-dim)"}}>{tx.type==="in"?<ArrowRight size={16} color="var(--green)"/>:<ArrowLeft size={16} color="var(--red)"/>}</div>
              <div style={{flex:1}}><div style={{fontSize:13,color:"#fff"}}>{tx.title}</div><div className="mono" style={{fontSize:10,color:"var(--text-dim)"}}>{tx.date}</div></div>
              <div className={styles.txAmount} style={{color:tx.type==="in"?"var(--green)":"var(--text-primary)"}}>{tx.amount}</div>
            </div>
          ))}
        </div>
        
        <div className={styles.card}>
           <div className={styles.cardHead}>
            <div><div className={styles.cardTitle}>Receitas por Plataforma (Mês)</div></div>
          </div>
          {PLATFORMS.slice(0,4).map(p=>(
            <div key={p.name} className={styles.platformRow}>
              <span className={styles.platformName}>{p.name}</span>
              <div className={styles.platformBarWrap} style={{background:"transparent"}}><div className="mono" style={{fontSize:13,fontWeight:500,color:"#fff"}}>{p.revenue}</div></div>
              <span className={styles.platformVal} style={{width:"auto"}}>{p.val} streams</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
