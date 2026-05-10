import { 
  Trophy, CheckCircle, Heart, Disc, 
  LayoutDashboard, Music, Library, BarChart2, Rocket, Wallet,
  Link2, FileText, LifeBuoy, Bell, Settings
} from "lucide-react";

export const RELEASES = [
  { id:1, title:"Midnight Sessions", type:"EP", tracks:6, date:"Mai 2025", status:"live", gradient:"linear-gradient(135deg,#1a0533,#7C3AED)", streams:"128K", royalties:"AOA 45,000" },
  { id:2, title:"Alma do Meu Povo", type:"Single", tracks:1, date:"Mai 2026", status:"pending", gradient:"linear-gradient(135deg,#0f2027,#2c5364)", streams:"0", royalties:"AOA 0" },
  { id:3, title:"Projecto Novo", type:"Álbum", tracks:0, date:"—", status:"draft", gradient:"linear-gradient(135deg,#1a1a2e,#2a2a3e)", streams:"0", royalties:"AOA 0" },
  { id:4, title:"Deep Luanda Vol.2", type:"EP", tracks:4, date:"Jan 2025", status:"live", gradient:"linear-gradient(135deg,#0d1117,#1f2937)", streams:"340K", royalties:"AOA 112,000" },
];

export const TRANSACTIONS = [
  { title:"Royalties Spotify", date:"12 Mai 2026", amount:"+AOA 12,400", type:"in" },
  { title:"Royalties AppMusica", date:"5 Mai 2026", amount:"+AOA 8,200", type:"in" },
  { title:"Levantamento", date:"1 Mai 2026", amount:"-AOA 50,000", type:"out" },
  { title:"Royalties Boomplay", date:"28 Abr 2026", amount:"+AOA 4,900", type:"in" },
];

export const NOTIFICATIONS = [
  { icon: <Trophy size={20} color="#fbbf24"/>, title:"Milestone alcançado!", sub:"100K streams no Spotify", time:"há 2 horas", unread:true },
  { icon: <CheckCircle size={20} color="#10b981"/>, title:"Release no ar!", sub:"AppMusica e Boomplay", time:"ontem 14:30", unread:true },
  { icon: <Heart size={20} color="#a78bfa"/>, title:"Royalties creditados", sub:"AOA 12,400 · Março 2025", time:"há 3 dias", unread:false },
  { icon: <Disc size={20} color="#94a3b8"/>, title:"Nova release em review", sub:"Alma do Meu Povo", time:"há 5 dias", unread:false },
];

export const PLATFORMS = [
  { name:"Spotify", pct:78, val:"78K", revenue:"AOA 28,000" },
  { name:"AppMusica", pct:40, val:"40K", revenue:"AOA 14,000" },
  { name:"Boomplay", pct:25, val:"25K", revenue:"AOA 8,500" },
  { name:"Apple", pct:15, val:"15K", revenue:"AOA 5,000" },
  { name:"Deezer", pct:8, val:"8K", revenue:"AOA 2,400" },
];

export const STREAM_DATA = [
  { name: 'Jan', streams: 4000, royalties: 2400 },
  { name: 'Fev', streams: 3000, royalties: 1398 },
  { name: 'Mar', streams: 8000, royalties: 9800 },
  { name: 'Abr', streams: 2780, royalties: 3908 },
  { name: 'Mai', streams: 1890, royalties: 4800 },
  { name: 'Jun', streams: 2390, royalties: 3800 },
  { name: 'Jul', streams: 3490, royalties: 4300 },
];

export const SIDEBAR_NAV = [
  { id:"home", icon: <LayoutDashboard size={16} strokeWidth={2}/>, label:"Dashboard" },
  { id:"releases", icon: <Music size={16} strokeWidth={2}/>, label:"Catálogo" },
  { id:"assets", icon: <Library size={16} strokeWidth={2}/>, label:"Asset Vault" },
  { id:"stats", icon: <BarChart2 size={16} strokeWidth={2}/>, label:"Analytics" },
  { id:"marketing", icon: <Rocket size={16} strokeWidth={2}/>, label:"Marketing" },
  { id:"wallet", icon: <Wallet size={16} strokeWidth={2}/>, label:"Wallet & Splits" },
];

export const SIDEBAR_SECONDARY = [
  { id:"epk", icon: <Link2 size={16} strokeWidth={2}/>, label:"EPK Público" },
  { id:"reports", icon: <FileText size={16} strokeWidth={2}/>, label:"Taxes & Reports" },
  { id:"support", icon: <LifeBuoy size={16} strokeWidth={2}/>, label:"Helpdesk" },
  { id:"notifications", icon: <Bell size={16} strokeWidth={2}/>, label:"Notificações", badge:"3" },
  { id:"settings", icon: <Settings size={16} strokeWidth={2}/>, label:"Definições" },
];
