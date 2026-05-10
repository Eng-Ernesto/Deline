import { Music, Disc, Globe, Users, FolderOpen, ArrowRight, ArrowLeft } from "lucide-react";
import styles from "../page.module.css";
import Badge from "./Badge";
import { TRANSACTIONS } from "./constants";

export default function DashboardScreen({ onNavigate, user, releases }) {
  const displayReleases = releases && releases.length > 0 ? releases : [];
  
  return (
    <div className={styles.screen}>
      <div className={styles.pageHeader}>
        <div>
          <h1 className={styles.pageTitle}>Olá, {user?.artistProfile?.name || 'Artista'} 👋</h1>
          <div className={styles.pageSub}>Dashboard · Resumo da Conta</div>
        </div>
        <div className={styles.headerActions}>
          <button className={styles.ghostBtn} onClick={() => onNavigate("upload")}>+ Nova Release</button>
        </div>
      </div>
      
      <div className={styles.walletBanner}>
        <div className={styles.walletGlow}></div>
        <div className={styles.walletGlow2}></div>
        <div className={styles.walletGlow3}></div>
        <div className={styles.walletTop}>
          <div>
            <div className={styles.walletLabel}>SALDO DISPONÍVEL</div>
            <div className={styles.walletBalance}>AOA 127,500</div>
            <div className={styles.walletDelta}>↑ +AOA 24,000 este mês</div>
          </div>
          <button className={styles.primaryBtn}>↑ Levantar Fundos</button>
        </div>
      </div>

      <div className={styles.statsGrid}>
        {[
          { icon: <Music size={20}/>, val: "128K", label: "STREAMS TOTAIS", delta: "↑ 12%" },
          { icon: <Disc size={20}/>, val: "12", label: "RELEASES", delta: "3 live" },
          { icon: <Globe size={20}/>, val: "6", label: "PLATAFORMAS", delta: "activas" },
          { icon: <Users size={20}/>, val: "3", label: "SPLITS", delta: "activos" }
        ].map((s, i) => (
          <div key={i} className={styles.statCard} style={{ animationDelay: `${i * 0.05}s` }}>
            <div className={styles.statTop}>
              <span className={styles.statIcon}>{s.icon}</span>
              <span className={styles.statDelta} style={{ color: i === 0 ? "var(--green)" : "var(--text-dim)" }}>{s.delta}</span>
            </div>
            <span className={styles.statVal}>{s.val}</span>
            <span className={styles.statLabel}>{s.label}</span>
          </div>
        ))}
      </div>

      <div className={styles.gridRow}>
        <div className={styles.card}>
          <div className={styles.cardHead}>
            <div>
              <div className={styles.cardTitle}>Lançamentos Recentes</div>
              <div className={styles.cardSub}>O teu catálogo activo</div>
            </div>
            <button className={styles.linkBtn} onClick={() => onNavigate("releases")}>Ver todos →</button>
          </div>
          {displayReleases.length === 0 ? (
            <div style={{ padding: "40px", textAlign: "center", color: "var(--text-dim)", display: "flex", flexDirection: "column", alignItems: "center" }}>
              <FolderOpen size={48} style={{ opacity: 0.2, marginBottom: 16 }} />
              <div style={{ fontSize: 16, color: "#fff", marginBottom: 8 }}>Nenhum lançamento ativo.</div>
              <div style={{ fontSize: 13, marginBottom: 20, maxWidth: 250 }}>O teu catálogo está vazio. Começa a tua jornada distribuindo a primeira faixa.</div>
              <button className={styles.primaryBtn} onClick={() => onNavigate("upload")}>+ Fazer Upload</button>
            </div>
          ) : (
            displayReleases.slice(0, 3).map(r => (
              <div key={r.id} className={styles.releaseRow} onClick={() => onNavigate("detail")}>
                <div className={styles.releaseArt} style={{ background: r.gradient || "var(--violet-primary)" }}></div>
                <div className={styles.releaseBody}>
                  <div className={styles.releaseTitle}>{r.title}</div>
                  <div className={styles.releaseMeta}>{r.type} · {r.tracks?.length || 0} faixas</div>
                </div>
                <div className={styles.releaseRight}><Badge status={r.status}/></div>
              </div>
            ))
          )}
        </div>
        
        <div className={styles.card}>
          <div className={styles.cardHead}>
            <div>
              <div className={styles.cardTitle}>Transacções</div>
              <div className={styles.cardSub}>Movimentos recentes</div>
            </div>
            <button className={styles.linkBtn} onClick={() => onNavigate("wallet")}>Ver wallet →</button>
          </div>
          {TRANSACTIONS.map((tx, i) => (
            <div key={i} className={styles.txRow}>
              <div className={styles.txIcon} style={{ background: tx.type === "in" ? "var(--green-dim)" : "var(--red-dim)" }}>
                {tx.type === "in" ? <ArrowRight size={16} color="var(--green)"/> : <ArrowLeft size={16} color="var(--red)"/>}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13, color: "#fff" }}>{tx.title}</div>
                <div className="mono" style={{ fontSize: 10, color: "var(--text-dim)" }}>{tx.date}</div>
              </div>
              <div className={styles.txAmount} style={{ color: tx.type === "in" ? "var(--green)" : "var(--text-primary)" }}>{tx.amount}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
