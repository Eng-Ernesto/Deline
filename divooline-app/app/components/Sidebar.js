import { LogOut } from "lucide-react";
import styles from "../page.module.css";
import { SIDEBAR_NAV, SIDEBAR_SECONDARY } from "./constants";

export default function Sidebar({ activeNav, onNavigate, user, onLogout }) {
  return (
    <div className={styles.sidebar}>
      <div className={styles.logo}>
        <div className={styles.logoMark}>D</div>
        <div className={styles.logoText}>Divooline</div>
      </div>
      
      <div className={styles.navSection}>
        <div className={styles.navLabel}>PLATAFORMA</div>
        {SIDEBAR_NAV.map(n => (
          <button 
            key={n.id} 
            className={`${styles.navItem} ${activeNav === n.id ? styles.navActive : ""}`} 
            onClick={() => onNavigate(n.id)}
          >
            <span className={styles.navIcon}>{n.icon}</span>
            <span>{n.label}</span>
          </button>
        ))}
      </div>
      
      <div className={styles.navSection} style={{ marginTop: 20 }}>
         <div className={styles.navLabel}>CONTA & FERRAMENTAS</div>
         {SIDEBAR_SECONDARY.map(n => (
          <button 
            key={n.id} 
            className={`${styles.navItem} ${activeNav === n.id ? styles.navActive : ""}`} 
            onClick={() => onNavigate(n.id)}
          >
            <span className={styles.navIcon}>{n.icon}</span>
            <span>{n.label}</span>
            {n.badge && <span className={styles.navBadge}>{n.badge}</span>}
          </button>
        ))}
      </div>
      
       <div className={styles.sidebarBottom}>
        <div className={styles.profileRow} onClick={() => onNavigate("settings")}>
          <div className={styles.profileAvatar}>{user?.artistProfile?.name?.[0] || 'K'}</div>
          <div className={styles.profileInfo}>
            <div className={styles.profileName}>{user?.artistProfile?.name || 'Artista'}</div>
            <div className={styles.profilePlan}>{(user?.plan || 'PRO PLAN').toUpperCase()}</div>
          </div>
        </div>
        <button className={styles.logoutBtn} onClick={onLogout}>
          <LogOut size={14} />
          <span>Terminar Sessão</span>
        </button>
      </div>
    </div>
  );
}
