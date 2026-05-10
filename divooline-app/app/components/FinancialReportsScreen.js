import styles from "../page.module.css";

export default function FinancialReportsScreen() {
  return (
    <div className={styles.screen}>
      <div className={styles.pageHeader}>
        <div><h1 className={styles.pageTitle}>Taxes & Reports</h1><div className={styles.pageSub}>Contabilidade e relatórios financeiros</div></div>
        <div className={styles.headerActions}>
          <button className={styles.ghostBtn}>Exportar CSV</button>
          <button className={styles.primaryBtn}>Download Extrato PDF</button>
        </div>
      </div>

      <div className={styles.card} style={{padding:0}}>
         <div className={styles.tableHead} style={{gridTemplateColumns:"1fr 2fr 1fr 1fr 1fr 1fr"}}>
           <div>MÊS</div><div>DESCRIÇÃO</div><div>RECEITAS</div><div>RETENÇÃO (WHT)</div><div>AJUSTES</div><div>LÍQUIDO</div>
         </div>
         {[
           {m:"Mai 2026", d:"Royalties globais Abril", r:"AOA 142,000", w:"-AOA 14,200", a:"AOA 0", l:"AOA 127,800"},
           {m:"Abr 2026", d:"Royalties globais Março", r:"AOA 115,000", w:"-AOA 11,500", a:"-AOA 2,000", l:"AOA 101,500"},
           {m:"Mar 2026", d:"Royalties globais Fevereiro", r:"AOA 98,000", w:"-AOA 9,800", a:"AOA 0", l:"AOA 88,200"},
           {m:"Fev 2026", d:"Royalties globais Janeiro", r:"AOA 105,000", w:"-AOA 10,500", a:"AOA 0", l:"AOA 94,500"},
         ].map((r,i)=>(
           <div key={i} className={styles.tableRow} style={{gridTemplateColumns:"1fr 2fr 1fr 1fr 1fr 1fr"}}>
             <div className="mono" style={{fontWeight:600}}>{r.m}</div>
             <div style={{color:"var(--text-muted)"}}>{r.d}</div>
             <div className="mono" style={{color:"#fff"}}>{r.r}</div>
             <div className="mono" style={{color:"var(--red-light)"}}>{r.w}</div>
             <div className="mono" style={{color:"var(--text-muted)"}}>{r.a}</div>
             <div className="mono" style={{color:"var(--green)", fontWeight:600}}>{r.l}</div>
           </div>
         ))}
      </div>
    </div>
  )
}
