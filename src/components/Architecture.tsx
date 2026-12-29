import type { Stage } from '@/lib/portfolio'
import styles from './Architecture.module.css'
export function Architecture({stages, compact=false}: {stages: Stage[]; compact?: boolean}) {
  return <figure className={`${styles.architecture} ${compact ? styles.compact : ''}`}>
    <figcaption><span className={styles.architectureLabel}><i aria-hidden="true" /> ARCHITECTURE OVERVIEW</span><span>Conceptual · anonymized</span></figcaption>
    <ol className={styles.flow} aria-label="Simplified architecture stages">
      {stages.map((stage, index) => <li key={stage.label} className={styles.stage}>
        <span className={styles.stageIndex}>0{index+1}</span><h3>{stage.label}</h3>
        <div className={styles.stageItems}>{stage.items.map(item=><div key={item} className={styles.stageItem}><span className={styles.nodeMark} aria-hidden="true" />{item}</div>)}</div>
        {!compact && stage.note && <p>{stage.note}</p>}
      </li>)}
    </ol>
    {!compact && <p className={styles.diagramNote}>Logical overview only. Grouping and sequence illustrate the implementation at a high level; no private endpoints or network details are shown.</p>}
  </figure>
}
