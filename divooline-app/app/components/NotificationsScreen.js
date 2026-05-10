import styles from "../page.module.css";
import { NOTIFICATIONS } from "./constants";

export default function NotificationsScreen() {
  return (
    <div className={styles.screen}>
      <div className={styles.pageHeader}>
        <div><h1 className={styles.pageTitle}>Notificações</h1><div className={styles.pageSub}>Avisos e actualizações</div></div>
        <div className={`${styles.chipActive} ${styles.chip}`}>3 NOVAS</div>
      </div>
      
      <div className={styles.card} style={{maxWidth:700,padding:0}}>
        {NOTIFICATIONS.map((n,i)=>(
          <div key={i} className={`${styles.notifCard} ${n.unread?styles.notifUnread:""}`} style={{margin:0,borderRadius:0,border:"none",borderBottom:"1px solid var(--border-subtle)",animationDelay:`${i*0.05}s`}}>
            <div style={{display:"flex",alignItems:"center",justifyContent:"center",width:32,height:32}}>{n.icon}</div>
            <div style={{flex:1}}>
              <div style={{fontSize:14,fontWeight:600,color:"#fff",marginBottom:4}}>{n.title}</div>
              <div style={{fontSize:13,color:"var(--text-muted)"}}>{n.sub}</div>
              <div className="mono" style={{fontSize:10,color:"var(--text-dim)",marginTop:6}}>{n.time}</div>
            </div>
            {n.unread&&<div className={styles.unreadDot} style={{marginTop:10}}></div>}
          </div>
        ))}
      </div>
    </div>
  );
}
