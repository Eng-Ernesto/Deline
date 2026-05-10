import { useState } from "react";
import { UploadCloud, CheckCircle, Image as ImageIcon } from "lucide-react";
import styles from "../page.module.css";
import { createRelease } from "../actions";

export default function UploadScreen({ user, onComplete }) {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    type: "Single",
    releaseDate: new Date().toISOString().split('T')[0],
    trackTitle: "",
    audioFile: { name: "midnight_sessions.wav", size: "47MB" },
    artwork: null
  });

  const handleNext = async () => {
    if (step < 4) {
      setStep(step + 1);
    } else {
      setLoading(true);
      const res = await createRelease(user.artistProfile.id, {
        title: formData.title || "Untitled Release",
        type: formData.type,
        releaseDate: formData.releaseDate,
        trackTitle: formData.trackTitle || formData.title || "Track 1"
      });
      setLoading(false);
      if (res.success) {
        onComplete();
      } else {
        alert("Erro ao criar release. Tenta novamente.");
      }
    }
  };

  return (
    <div className={styles.screen}>
       <div className={styles.pageHeader}>
        <div><h1 className={styles.pageTitle}>Nova Release</h1><div className={styles.pageSub}>Distribuição multi-plataforma</div></div>
      </div>

      <div className={styles.stepper}>
        {[1,2,3,4].map(n=>(
          <div key={n} style={{display:"flex",alignItems:"center",flex:n<4?1:"none"}}>
            <div className={`${styles.stepCircle} ${n<step?styles.stepDone:""} ${n===step?styles.stepActive:""}`} onClick={()=>setStep(n)}>{n<step?"✓":n}</div>
            {n<4&&<div className={styles.stepLine} style={{background:n<step?"var(--green)":n===step?"linear-gradient(90deg,var(--violet-primary),var(--bg-card))":"var(--bg-card)"}}></div>}
          </div>
        ))}
      </div>
      <div className={styles.stepLabels}><span style={{color:step>=1?"var(--violet-light)":""}}>Áudio</span><span style={{color:step>=2?"var(--violet-light)":""}}>Informação</span><span style={{color:step>=3?"var(--violet-light)":""}}>Capa & Assets</span><span style={{color:step>=4?"var(--violet-light)":""}}>Revisão</span></div>
      
      <div className={styles.card} style={{maxWidth:600}}>
        <div className={styles.cardHead}>
           <div><div className={styles.cardTitle}>{["Upload de Áudio","Metadados","Artwork","Confirmar Distribuição"][step-1]}</div></div>
        </div>
        
        {step===1&&(
          <>
            <div className={styles.uploadZone}>
              <div style={{marginBottom:12,display:"flex",justifyContent:"center"}}><UploadCloud size={40} color="var(--violet-light)" /></div>
              <div className="syne" style={{fontSize:16,fontWeight:700,color:"#fff",marginBottom:6}}>Arrasta o áudio aqui</div>
              <div className="mono" style={{fontSize:11,color:"var(--text-muted)"}}>WAV · FLAC · MP3 (Max 150MB)</div>
              <button className={styles.primaryBtn} style={{marginTop:20}}>Procurar Ficheiro</button>
            </div>
            <div className={styles.fileCard}>
              <span style={{color:"var(--green)",display:"flex"}}><CheckCircle size={20}/></span>
              <div style={{flex:1}}><div style={{fontSize:13,color:"#fff"}}>{formData.audioFile.name}</div><div className="mono" style={{fontSize:10,color:"var(--green)"}}>CARREGADO · {formData.audioFile.size}</div></div>
              <button className={styles.ghostBtn}>Mudar</button>
            </div>
          </>
        )}

        {step===2&&(
          <div style={{display:"flex", flexDirection:"column", gap:20}}>
            <div className={styles.authInputGroup}>
              <label className={styles.authLabel}>Título do Lançamento</label>
              <input type="text" className={styles.authInput} placeholder="Ex: Midnight Sessions" value={formData.title} onChange={e=>setFormData({...formData, title:e.target.value})} />
            </div>
            <div style={{display:"grid", gridTemplateColumns:"1fr 1fr", gap:16}}>
              <div className={styles.authInputGroup}>
                <label className={styles.authLabel}>Tipo</label>
                <select className={styles.authInput} value={formData.type} onChange={e=>setFormData({...formData, type:e.target.value})}>
                  <option>Single</option>
                  <option>EP</option>
                  <option>Álbum</option>
                </select>
              </div>
              <div className={styles.authInputGroup}>
                <label className={styles.authLabel}>Data de Lançamento</label>
                <input type="date" className={styles.authInput} value={formData.releaseDate} onChange={e=>setFormData({...formData, releaseDate:e.target.value})} />
              </div>
            </div>
            <div className={styles.authInputGroup}>
              <label className={styles.authLabel}>Título da Faixa Principal</label>
              <input type="text" className={styles.authInput} placeholder="Ex: Midnight (Intro)" value={formData.trackTitle} onChange={e=>setFormData({...formData, trackTitle:e.target.value})} />
            </div>
          </div>
        )}

        {step===3&&(
          <div className={styles.uploadZone} style={{height:250}}>
            <div style={{marginBottom:12,display:"flex",justifyContent:"center"}}><ImageIcon size={40} color="var(--violet-light)" /></div>
            <div className="syne" style={{fontSize:16,fontWeight:700,color:"#fff",marginBottom:6}}>Upload da Capa</div>
            <div className="mono" style={{fontSize:11,color:"var(--text-muted)"}}>3000 × 3000px · RGB · JPG/PNG</div>
            <button className={styles.primaryBtn} style={{marginTop:20}}>Escolher Imagem</button>
          </div>
        )}

        {step===4&&(
          <div style={{display:"flex", flexDirection:"column", gap:12}}>
            {[
              {l:"Áudio", v:formData.audioFile.name},
              {l:"Título", v:formData.title || "Sem título"},
              {l:"Tipo", v:formData.type},
              {l:"Data", v:formData.releaseDate},
              {l:"Faixa", v:formData.trackTitle || "Track 1"}
            ].map((s,i)=>(
              <div key={i} className={styles.checkItem}>
                <div className={styles.stepCircle} style={{width:24, height:24, fontSize:10, background:"var(--green)"}}>✓</div>
                <div><div style={{fontSize:11, color:"var(--text-dim)"}}>{s.l}</div><div style={{fontSize:13, color:"#fff"}}>{s.v}</div></div>
              </div>
            ))}
            <div className={styles.upcCard}><div className={`mono`} style={{fontSize:10,color:"var(--text-muted)",letterSpacing:1,marginBottom:4}}>UPC AUTOMÁTICO</div><div className="mono" style={{fontSize:16,color:"var(--violet-light)"}}>GERADO NA SUBMISSÃO</div></div>
          </div>
        )}

        <div style={{display:"flex",gap:12,marginTop:24}}>
          {step>1&&<button className={styles.ghostBtn} style={{flex:1}} onClick={()=>setStep(step-1)} disabled={loading}>← Voltar</button>}
          <button className={styles.primaryBtn} style={{flex:1}} onClick={handleNext} disabled={loading}>
            {loading ? "A processar..." : step < 4 ? "Continuar →" : "🚀 Distribuir Agora"}
          </button>
        </div>
      </div>
    </div>
  );
}
