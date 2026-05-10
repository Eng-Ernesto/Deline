import { useState } from "react";
import { Music } from "lucide-react";
import styles from "../page.module.css";

export default function LoginScreen({ onLogin, loading }) {
  const [isLogin, setIsLogin] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    if (e) e.preventDefault();
    // Por agora, como estamos a usar login social como principal:
    alert(`${isLogin ? "Login" : "Registro"} via Email/Senha será activado após configuração SMTP. Por favor, usa o Google para testar a plataforma.`);
  };

  return (
    <div className={styles.authWrapper}>
      <div className={styles.authCard}>
        <div className={styles.authLeft}>
          <div>
            <div style={{display:"flex", alignItems:"center", gap:10, marginBottom:40}}>
              <div style={{width:32,height:32,background:"var(--violet-primary)",borderRadius:8,display:"flex",alignItems:"center",justifyContent:"center"}}><Music size={18} color="#fff"/></div>
              <div className="syne" style={{fontWeight:800,fontSize:18,color:"#fff",letterSpacing:"-0.5px"}}>DIVOOLINE</div>
            </div>
          </div>
          <div>
            <div style={{fontSize:13, fontWeight:600, color:"var(--violet-light)", marginBottom:10}}>Independência & Controlo</div>
            <h1 className="syne" style={{fontSize:36, fontWeight:700, color:"#fff", lineHeight:1.1, letterSpacing:"-1px"}}>Acede ao teu hub pessoal para distribuição e royalties.</h1>
          </div>
        </div>
        <div className={styles.authRight}>
          <h2 className="syne" style={{fontSize:24, fontWeight:700, color:"#fff", marginBottom:8}}>
            {isLogin ? "Bem-vindo de volta" : "Criar uma conta"}
          </h2>
          <p style={{fontSize:13, color:"var(--text-dim)", marginBottom:30}}>
            {isLogin ? "Entra na tua conta para gerir os teus lançamentos." : "Lança as tuas faixas e controla os teus splits de forma autónoma."}
          </p>
          
          <form onSubmit={handleSubmit}>
            <div className={styles.authInputGroup}>
              <label className={styles.authLabel}>O teu email</label>
              <input 
                type="email" 
                placeholder="artista@divooline.com" 
                className={styles.authInput} 
                value={email} 
                onChange={e=>setEmail(e.target.value)} 
                required
              />
            </div>
            <div className={styles.authInputGroup}>
              <label className={styles.authLabel}>Palavra-passe</label>
              <input 
                type="password" 
                placeholder="••••••••" 
                className={styles.authInput} 
                value={password}
                onChange={e=>setPassword(e.target.value)}
                required
              />
            </div>

            <button type="submit" className={styles.primaryBtn} style={{width:"100%", padding:"14px", fontSize:14, marginTop:10}} disabled={loading}>
              {isLogin ? "Entrar" : "Começar Agora"}
            </button>
          </form>

          <div className={styles.divider}>ou continua com</div>

          <div style={{display:"flex", gap:12}}>
            <button className={styles.socialBtn} onClick={onLogin} disabled={loading}>Google</button>
            <button className={styles.socialBtn} onClick={() => alert("Login via Apple disponível brevemente.")}>Apple</button>
          </div>

          <div style={{textAlign:"center", marginTop:30, fontSize:13, color:"var(--text-dim)"}}>
            {isLogin ? "Ainda não tens conta?" : "Já tens uma conta?"} {" "}
            <span 
              style={{color:"var(--violet-light)", cursor:"pointer", fontWeight:600}}
              onClick={() => setIsLogin(!isLogin)}
            >
              {isLogin ? "Registar" : "Entrar"}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
