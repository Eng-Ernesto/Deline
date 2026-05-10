import styles from "../page.module.css";

export default function Badge({ status }) {
  const map = { 
    live: { cls: styles.badgeLive, text: "● LIVE" }, 
    pending: { cls: styles.badgePending, text: "⏳ PENDING" }, 
    draft: { cls: styles.badgeDraft, text: "DRAFT" }
  };
  const b = map[status] || map.draft;
  return <span className={b.cls}>{b.text}</span>;
}
