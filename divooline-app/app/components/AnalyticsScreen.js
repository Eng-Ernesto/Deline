import { Music, Users, Disc, Globe } from "lucide-react";
import { 
  ResponsiveContainer, AreaChart, Area, XAxis, YAxis, 
  CartesianGrid, Tooltip, BarChart, Bar, Cell 
} from "recharts";
import styles from "../page.module.css";
import { STREAM_DATA, PLATFORMS } from "./constants";

export default function AnalyticsScreen() {
  return (
    <div className={styles.screen}>
      <div className={styles.pageHeader}>
        <div><h1 className={styles.pageTitle}>Analytics</h1><div className={styles.pageSub}>Performance em tempo real</div></div>
        <div className={styles.headerActions}>
           <div className={styles.filterRow} style={{marginBottom:0}}>
            {["7D","30D","90D","1Y","ALL"].map(k=>(
              <button key={k} className={`${styles.chip} ${k==="30D"?styles.chipActive:""}`}>{k}</button>
            ))}
          </div>
        </div>
      </div>

      <div className={styles.statsGrid}>
        {[
          {icon:<Music size={20}/>,val:"842K",label:"STREAMS",delta:"↑ 8%"},
          {icon:<Users size={20}/>,val:"52K",label:"OUVINTES",delta:"↑ 12%"},
          {icon:<Disc size={20}/>,val:"AOA 125K",label:"ROYALTIES EST.",delta:"↑ 5%"},
          {icon:<Globe size={20}/>,val:"Top 1",label:"ANGOLA",delta:"Region"}
        ].map((s,i)=>(
          <div key={i} className={styles.statCard}>
            <div className={styles.statTop}><span className={styles.statIcon}>{s.icon}</span><span className={styles.statDelta} style={{color:"var(--green)"}}>{s.delta}</span></div>
            <span className={styles.statVal}>{s.val}</span>
            <span className={styles.statLabel}>{s.label}</span>
          </div>
        ))}
      </div>

      <div className={styles.chartContainer}>
        <div className={styles.chartTitle}>Crescimento de Streams (Resumo Mensal)</div>
        <ResponsiveContainer width="100%" height="85%">
          <AreaChart data={STREAM_DATA}>
            <defs>
              <linearGradient id="colorStreams" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#7C3AED" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#7C3AED" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
            <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill:'rgba(255,255,255,0.4)', fontSize:12}} dy={10} />
            <YAxis axisLine={false} tickLine={false} tick={{fill:'rgba(255,255,255,0.4)', fontSize:12}} />
            <Tooltip 
              contentStyle={{background:'var(--bg-card)', border:'1px solid var(--border-subtle)', borderRadius:'12px', backdropFilter:'blur(10px)'}}
              itemStyle={{color:'#fff', fontSize:12}}
            />
            <Area type="monotone" dataKey="streams" stroke="#7C3AED" strokeWidth={3} fillOpacity={1} fill="url(#colorStreams)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className={styles.analyticsGrid}>
        <div className={styles.miniChartCard}>
          <div className={styles.chartTitle}>Quota de Receita</div>
          <ResponsiveContainer width="100%" height="85%">
            <BarChart data={PLATFORMS}>
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill:'rgba(255,255,255,0.4)', fontSize:10}} />
              <Tooltip 
                contentStyle={{background:'var(--bg-card)', border:'1px solid var(--border-subtle)', borderRadius:'12px'}}
                cursor={{fill: 'rgba(255,255,255,0.05)'}}
              />
              <Bar dataKey="pct" radius={[4, 4, 0, 0]}>
                {PLATFORMS.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={['#7C3AED', '#4F46E5', '#3B82F6', '#6366F1'][index % 4]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
        
        <div className={styles.miniChartCard}>
          <div className={styles.chartTitle}>Principais Regiões</div>
          <div style={{display:"flex", flexDirection:"column", gap:14, marginTop:10}}>
            {[["Angola","45%","#7C3AED"],["Portugal","25%","#4F46E5"],["Brasil","15%","#3B82F6"],["Outros","15%","rgba(255,255,255,0.2)"]].map(([country, val, color])=>(
              <div key={country} style={{display:"flex", alignItems:"center", gap:12}}>
                <div style={{width:8, height:8, borderRadius:"50%", background:color}}></div>
                <div style={{flex:1, fontSize:13, color:"#fff"}}>{country}</div>
                <div className="mono" style={{fontSize:12, color:"rgba(255,255,255,0.5)"}}>{val}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
