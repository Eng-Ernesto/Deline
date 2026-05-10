import { useState } from "react";
import { Music } from "lucide-react";
import styles from "../page.module.css";
import Badge from "./Badge";

export default function ReleasesScreen({ onNavigate, releases }) {
  const [filter, setFilter] = useState("all");
  const displayReleases = releases && releases.length > 0 ? releases : [];
  const filtered = filter === "all" ? displayReleases : displayReleases.filter(r => r.status === filter);

  return (
    <div className={styles.screen}>
      <div className={styles.pageHeader}>
        <div><h1 className={styles.pageTitle}>Catálogo</h1><div className={styles.pageSub}>Gere as tuas músicas</div></div>
        <div className={styles.headerActions}>
          <div className={styles.filterRow} style={{ marginBottom: 0 }}>
            {[["all", "Todos"], ["live", "Live"], ["pending", "Pending"], ["draft", "Draft"]].map(([k, l]) => (
              <button key={k} className={`${styles.chip} ${filter === k ? styles.chipActive : ""}`} onClick={() => setFilter(k)}>{l}</button>
            ))}
          </div>
          <button className={styles.addBtn} onClick={() => onNavigate("upload")}>+ Nova Release</button>
        </div>
      </div>
      
      <div className={styles.card} style={{ padding: 0 }}>
        <div className={styles.tableHead}>
          <div>TÍTULO</div><div>TIPO</div><div>DATA</div><div>STREAMS</div><div>STATUS</div>
        </div>
        {filtered.length === 0 ? (
          <div style={{ padding: "60px", textAlign: "center", color: "var(--text-dim)", display: "flex", flexDirection: "column", alignItems: "center" }}>
            <Music size={48} style={{ opacity: 0.2, marginBottom: 16 }} />
            <div style={{ fontSize: 16, color: "#fff", marginBottom: 8 }}>Catálogo Vazio</div>
            <div style={{ fontSize: 13, marginBottom: 20, maxWidth: 300 }}>Ainda não tens músicas lançadas. Faz o teu primeiro upload e espalha a tua arte pelo mundo.</div>
            <button className={styles.primaryBtn} onClick={() => onNavigate("upload")}>+ Fazer Upload</button>
          </div>
        ) : (
          filtered.map(r => (
            <div key={r.id} className={`${styles.tableRow} ${styles.tableRowGlow}`} style={{ "--hover-glow": r.gradient || "var(--violet-primary)" }} onClick={() => onNavigate("detail")}>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div className={styles.releaseArt} style={{ width: 40, height: 40, background: r.gradient || "var(--violet-primary)", borderRadius: 4 }}></div>
                <div style={{ fontWeight: 600 }}>{r.title}</div>
              </div>
              <div style={{ color: "var(--text-muted)" }}>{r.type}</div>
              <div style={{ color: "var(--text-muted)" }}>{r.date}</div>
              <div>{r.streams || 0}</div>
              <div><Badge status={r.status}/></div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
