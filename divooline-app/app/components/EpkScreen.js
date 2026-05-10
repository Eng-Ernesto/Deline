import styles from "../page.module.css";

export default function EpkScreen({ user, releases }) {
  const totalStreams = releases.reduce((acc, r) => acc + (parseInt(String(r.streams).replace(/[^0-9]/g, '')) || 0), 0);
  const artist = user?.artistProfile || { name: "Kelvinho AO", genre: "Afrohouse", bio: "" };

  return (
    <div className={styles.screen}>
      <div className={styles.epkHero}>
        <div style={{position:"absolute",top:20,right:24,fontFamily:"var(--font-mono)",fontSize:11,background:"rgba(0,0,0,.3)",padding:"4px 12px",borderRadius:6,letterSpacing:1,zIndex:2}}>EPK PÚBLICO</div>
      </div>
      <div style={{position:"relative",zIndex:3,padding:"0 40px",marginTop:-32}}>
        <div className={styles.epkAvatar}>{artist.name[0]}</div>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-end",marginTop:20}}>
          <div>
            <h1 className="syne" style={{fontSize:32,fontWeight:800}}>{artist.name}</h1>
            <div className="mono" style={{fontSize:12,color:"var(--text-muted)",letterSpacing:1,marginTop:4}}>LUANDA · {artist.genre?.toUpperCase() || 'ARTISTA'}</div>
          </div>
          <button className={styles.primaryBtn} style={{background:"#fff",color:"#000",boxShadow:"none"}} onClick={() => alert("Link copiado: divooline.com/" + artist.slug)}>🔗 Copiar Link EPK</button>
        </div>
        
        <div className={styles.epkStats}>
          {[
            {v: totalStreams > 0 ? `${totalStreams}K` : "---", l:"STREAMS TOTAIS"},
            {v:releases.length, l:"RELEASES ACTIVAS"},
            {v:"150+", l:"PLATAFORMAS"}
          ].map((s,i)=>(
            <div key={i}>
              <div className="mono" style={{fontSize:20,color:"var(--violet-light)",fontWeight:600}}>{s.v}</div>
              <div className="mono" style={{fontSize:10,color:"var(--text-dim)"}}>{s.l}</div>
            </div>
          ))}
        </div>
        
        <div className={styles.gridRowWide} style={{marginTop:32}}>
          <div className={styles.card}>
             <div className={styles.sectionHead}><span className={styles.sectionTitle}>Biografia</span></div>
             <p style={{fontSize:14,color:"var(--text-secondary)",lineHeight:1.7}}>
               {artist.bio || "DJ e produtor angolano focado em sons contemporâneos. A sua música mistura elementos tradicionais com produção electrónica moderna, criando texturas únicas para as pistas de dança globais."}
             </p>
          </div>
           <div className={styles.card}>
             <div className={styles.sectionHead}><span className={styles.sectionTitle}>Contacto</span></div>
             <div style={{display:"flex",flexDirection:"column",gap:12}}>
               <div><div className="mono" style={{fontSize:10,color:"var(--text-dim)"}}>BOOKING</div><div style={{fontSize:13}}>{user?.email || 'kelvinho@distro.ao'}</div></div>
               <div><div className="mono" style={{fontSize:10,color:"var(--text-dim)"}}>MANAGEMENT</div><div style={{fontSize:13}}>mgmt@divooline.ao</div></div>
               <div style={{display:"flex",gap:12,marginTop:8}}>
                  <div style={{width:32,height:32,borderRadius:"50%",background:"rgba(255,255,255,.05)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:10}}>IG</div>
                  <div style={{width:32,height:32,borderRadius:"50%",background:"rgba(255,255,255,.05)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:10}}>FB</div>
               </div>
             </div>
          </div>
        </div>

        <div style={{marginTop:40, paddingBottom:60}}>
           <div className={styles.sectionHead}><span className={styles.sectionTitle}>Discografia em Destaque</span></div>
           <div style={{display:"grid", gridTemplateColumns:"repeat(auto-fill, minmax(180px, 1fr))", gap:24}}>
             {releases.length > 0 ? releases.map(r => (
               <div key={r.id} className={styles.epkReleaseCard}>
                  <div className={styles.releaseArt} style={{width:"100%", aspectRatio:"1/1", background:r.gradient || "var(--violet-primary)", borderRadius:8, marginBottom:12}}></div>
                  <div style={{fontWeight:600, fontSize:14}}>{r.title}</div>
                  <div className="mono" style={{fontSize:10, color:"var(--text-muted)", marginTop:4}}>{r.type} · {r.releaseDate || r.date}</div>
               </div>
             )) : (
               <div style={{color:"var(--text-dim)", fontSize:13}}>Nenhum lançamento público disponível.</div>
             )}
           </div>
        </div>
      </div>
    </div>
  );
}
