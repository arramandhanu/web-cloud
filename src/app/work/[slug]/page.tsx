/* eslint-disable @next/next/no-html-link-for-pages -- Native fragment navigation updates CSS :target on the static export. */
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { cases } from '@/lib/portfolio'
import { Architecture } from '@/components/Architecture'
import styles from './page.module.css'
type Props = {params: Promise<{slug:string}>}
export function generateStaticParams(){return cases.map(c=>({slug:c.slug}))}
export async function generateMetadata({params}:Props):Promise<Metadata>{
 const {slug}=await params; const c=cases.find(item=>item.slug===slug)
 return c ? {title:c.title+' | Arya Ramandhanu',description:c.summary,openGraph:{title:c.title,description:c.summary}}:{}
}
export default async function CasePage({params}:Props){
 const {slug}=await params;const c=cases.find(item=>item.slug===slug);if(!c)notFound()
 return <article className={styles.page}>
  <a className={styles.back} href="/#projects">← All case studies</a>
  <div className={styles.intro}><p className={styles.eyebrow}>{c.category} / CASE STUDY</p><h1>{c.title}</h1><p>{c.summary}</p></div>
  <dl className={styles.meta}><div><dt>Scope</dt><dd>{c.scope}</dd></div><div><dt>My role</dt><dd>{c.role}</dd></div><div><dt>Delivery status</dt><dd>{c.status}</dd></div></dl>
  <Architecture stages={c.stages}/>
  <div className={styles.content}><section><p className={styles.eyebrow}>01 / CONTEXT</p><h2>The starting point</h2><p>{c.context}</p></section><section><p className={styles.eyebrow}>02 / DECISIONS</p><h2>What I implemented</h2><ol>{c.decisions.map(d=><li key={d}>{d}</li>)}</ol></section><section><p className={styles.eyebrow}>03 / OUTCOME</p><h2>What was delivered</h2><p>{c.result}</p></section><section><p className={styles.eyebrow}>STACK</p><div className={styles.tags}>{c.stack.map(t=><span key={t}>{t}</span>)}</div></section></div>
  <div className={styles.end}><p>Interested in similar infrastructure work?</p><a href="/#contact">Discuss a project ↗</a></div>
 </article>
}
