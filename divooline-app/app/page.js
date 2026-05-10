"use client";
import React, { useState, useEffect } from "react";
import { createClient } from "@neondatabase/neon-js";
import styles from "./page.module.css";

/* ─── HELPERS & DB ─── */
import { getOrInitializeUser, getArtistReleases } from "./actions";

/* ─── COMPONENTS ─── */
import DashboardScreen from "./components/DashboardScreen";
import ReleasesScreen from "./components/ReleasesScreen";
import UploadScreen from "./components/UploadScreen";
import AnalyticsScreen from "./components/AnalyticsScreen";
import DetailScreen from "./components/DetailScreen";
import WalletScreen from "./components/WalletScreen";
import SplitsScreen from "./components/SplitsScreen";
import EpkScreen from "./components/EpkScreen";
import NotificationsScreen from "./components/NotificationsScreen";
import SettingsScreen from "./components/SettingsScreen";
import AssetManagerScreen from "./components/AssetManagerScreen";
import MarketingScreen from "./components/MarketingScreen";
import FinancialReportsScreen from "./components/FinancialReportsScreen";
import SupportScreen from "./components/SupportScreen";
import LoginScreen from "./components/LoginScreen";
import Sidebar from "./components/Sidebar";

/* ─── NEON CLIENT ─── */
const neonClient = createClient({
  auth: {
    url: process.env.NEXT_PUBLIC_NEON_AUTH_URL,
  },
  dataApi: {
    url: "", 
  }
});

export default function Home() {
  const [session, setSession] = useState(null);
  const [dbUser, setDbUser] = useState(null);
  const [realReleases, setRealReleases] = useState([]);
  const [loading, setLoading] = useState(true);
  const [screen, setScreen] = useState("home");

  const navScreen = (id) => { setScreen(id); };

  useEffect(() => {
    checkSession();
  }, []);

  const checkSession = async () => {
    try {
      const { data } = await neonClient.auth.getSession();
      const currentUser = data?.session?.user || data?.user;
      
      if (data?.session && currentUser) {
        setSession(data.session);
        await syncUser(currentUser);
      }
    } catch (err) {
      console.error("Erro na sessão:", err);
    }
    setLoading(false);
  };

  const syncUser = async (user) => {
    if (!user?.id) return;
    try {
      const u = await getOrInitializeUser(user.id, user.email);
      const r = await getArtistReleases(u.artistProfile.id);
      setDbUser(u);
      setRealReleases(r);
    } catch(err) {
      console.error("Erro ao sincronizar DB:", err);
    }
  };

  const handleLogin = async () => {
    try {
      await neonClient.auth.signIn.social({ 
        provider: 'google',
        callbackURL: window.location.origin 
      });
    } catch (err) {
      alert("Erro ao iniciar login.");
    }
  };

  const handleLogout = async () => {
    try {
      await neonClient.auth.signOut();
      setSession(null);
      setDbUser(null);
      setRealReleases([]);
      setScreen("home");
    } catch (err) {
      console.error("Erro ao fazer logout:", err);
    }
  };

  if (loading) {
    return (
      <main className={styles.main}>
        <div style={{height:"100vh", display:"flex", alignItems:"center", justifyContent:"center", color:"#fff"}}>
          <div className="syne" style={{fontSize:18}}>A preparar Divooline...</div>
        </div>
      </main>
    );
  }

  if (!session) {
    return (
      <main className={styles.main}>
        <div className={styles.splineBackground}>
          <iframe src='https://my.spline.design/liquidgradientabstractbackground-GCgJmPRFqjNaG8ZBeX5jA2TR/' frameBorder='0' width='100%' height='100%'></iframe>
        </div>
        <LoginScreen onLogin={handleLogin} loading={loading} />
      </main>
    );
  }

  const activeNav = ["home","releases","detail","upload"].includes(screen) ? (screen==="home"?"home":"releases") 
    : ["stats"].includes(screen) ? "stats" 
    : ["wallet","splits"].includes(screen) ? "wallet" 
    : ["assets","marketing","reports","support"].includes(screen) ? screen
    : screen;

  return (
    <div className={styles.shell}>
      <div className={styles.splineBackground}>
        <iframe src='https://my.spline.design/liquidgradientabstractbackground-GCgJmPRFqjNaG8ZBeX5jA2TR/' frameBorder='0' width='100%' height='100%'></iframe>
      </div>

      <Sidebar 
        activeNav={activeNav} 
        onNavigate={navScreen} 
        user={dbUser} 
        onLogout={handleLogout} 
      />

      <div className={styles.main}>
        {screen==="home" && <DashboardScreen onNavigate={navScreen} user={dbUser} releases={realReleases}/>}
        {screen==="releases" && <ReleasesScreen onNavigate={navScreen} releases={realReleases}/>}
        {screen==="upload" && <UploadScreen user={dbUser} onComplete={async () => {
          const updated = await getArtistReleases(dbUser.artistProfile.id);
          setRealReleases(updated);
          navScreen("releases");
        }}/>}
        {screen==="stats" && <AnalyticsScreen/>}
        {screen==="detail" && <DetailScreen onNavigate={navScreen}/>}
        {screen==="wallet" && <WalletScreen onNavigate={navScreen}/>}
        {screen==="splits" && <SplitsScreen onNavigate={navScreen}/>}
        {screen==="epk" && <EpkScreen user={dbUser} releases={realReleases}/>}
        {screen==="notifications" && <NotificationsScreen/>}
        {screen==="settings" && <SettingsScreen onLogout={handleLogout} user={dbUser}/>}
        {screen==="assets" && <AssetManagerScreen/>}
        {screen==="marketing" && <MarketingScreen/>}
        {screen==="reports" && <FinancialReportsScreen/>}
        {screen==="support" && <SupportScreen/>}
      </div>
    </div>
  );
}
