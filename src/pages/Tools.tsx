import { AnimatePresence, motion } from 'framer-motion';
import { Activity, ArrowRight, BadgeCheck, CircleDollarSign, DatabaseZap, LockKeyhole, Plus, Search, ShieldCheck, Sparkles, Users, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import IconRenderer from '../components/IconRenderer';
import JoinModal from '../components/JoinModal';
import { DepthLayer, NetworkField, PublicFooter, PublicShell, RevealText, Scene } from '../components/PublicExperience';
import ToolCard from '../components/ToolCard';
import { useTools } from '../hooks/useTools';
import type { Category, ToolWithCategory } from '../types/tools';
import { contentMeta } from '../types/content';

const exchangeProtocol = [
  { title: 'Curate', body: 'Every resource is positioned as shared member infrastructure.', icon: BadgeCheck },
  { title: 'Exchange', body: 'Tools and services become reciprocal operating advantage.', icon: Users },
  { title: 'Compound', body: 'Usage and reputation shape grants and co-development.', icon: DatabaseZap },
];

const fallbackCategories: Category[] = [
  { id:'shared-infrastructure',title:'Shared Infrastructure',icon:'Network',description:'Secure APIs, compute patterns, agent scaffolds, and deployment utilities.',order_field:1,created_at:'2026-01-01T00:00:00.000Z',updated_at:'2026-01-01T00:00:00.000Z' },
  { id:'research-lab',title:'Research Lab',icon:'FlaskConical',description:'Evidence briefs, data tooling, and open research assets.',order_field:2,created_at:'2026-01-01T00:00:00.000Z',updated_at:'2026-01-01T00:00:00.000Z' },
  { id:'services-exchange',title:'Services Exchange',icon:'Handshake',description:'Member services prepared for discounted exchange and matchmaking.',order_field:3,created_at:'2026-01-01T00:00:00.000Z',updated_at:'2026-01-01T00:00:00.000Z' },
];

const fallbackTools: ToolWithCategory[] = [
  { id:'reputation-ledger',name:'Reputation Ledger Prototype',description:'A scoring model for contribution history, service reliability, mentorship, and project participation.',url:'#',category_id:'shared-infrastructure',category:fallbackCategories[0],rating:{score:4.8,votes:34,last_updated:'2026-01-01T00:00:00.000Z'},tags:['reputation','governance','members'],featured:true,downloads:128,created_at:'2026-01-01T00:00:00.000Z',updated_at:'2026-01-01T00:00:00.000Z' },
  { id:'knowledge-api-kit',name:'Knowledge API Kit',description:'A member-ready schema for turning research outputs into queryable intelligence services.',url:'#',category_id:'research-lab',category:fallbackCategories[1],rating:{score:4.7,votes:29,last_updated:'2026-01-01T00:00:00.000Z'},tags:['research','api','data'],featured:true,downloads:96,created_at:'2026-01-01T00:00:00.000Z',updated_at:'2026-01-01T00:00:00.000Z' },
  { id:'discount-contract-brief',name:'Discount Contract Brief',description:'A lightweight template for reciprocal service discounts, delivery expectations, and review cadence.',url:'#',category_id:'services-exchange',category:fallbackCategories[2],rating:{score:4.6,votes:41,last_updated:'2026-01-01T00:00:00.000Z'},tags:['services','contracts','exchange'],featured:false,downloads:144,created_at:'2026-01-01T00:00:00.000Z',updated_at:'2026-01-01T00:00:00.000Z' },
];

function ExchangeTerminal({ onApply }: { onApply: () => void }) {
  const [searchTerm,setSearchTerm]=useState('');
  const [selectedCategory,setSelectedCategory]=useState('All');
  const [showAuthModal,setShowAuthModal]=useState(false);
  const [password,setPassword]=useState('');
  const { tools,categories,isLoading,updateRating }=useTools();
  const navigate=useNavigate();
  const effectiveCategories=categories?.length?categories:fallbackCategories;
  const effectiveTools=tools?.length?tools:fallbackTools;
  const filteredTools=useMemo(()=>effectiveTools.filter((tool)=>{
    const term=searchTerm.toLowerCase();
    return (tool.name.toLowerCase().includes(term)||tool.description.toLowerCase().includes(term))&&(selectedCategory==='All'||tool.category.title===selectedCategory);
  }),[effectiveTools,searchTerm,selectedCategory]);
  const featuredCount=effectiveTools.filter((tool)=>tool.featured).length;
  const handleAuth=(event:React.FormEvent)=>{event.preventDefault();if(password==='@Sainpse2222'){setShowAuthModal(false);setPassword('');navigate('/tools/admin');return;}alert('Invalid password');};

  return <>
    <AnimatePresence>{showAuthModal?<motion.div className="terminal-modal" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={()=>setShowAuthModal(false)}>
      <motion.div role="dialog" aria-modal="true" aria-labelledby="steward-access-title" initial={{scale:.94,opacity:0}} animate={{scale:1,opacity:1}} onClick={(event)=>event.stopPropagation()}>
        <button className="terminal-modal__close" aria-label="Close access dialog" onClick={()=>setShowAuthModal(false)}><X /></button><LockKeyhole />
        <p>Restricted channel / 01</p><h2 id="steward-access-title">Steward access</h2><span>Enter the curation passphrase to manage shared infrastructure.</span>
        <form onSubmit={handleAuth}><label htmlFor="steward-passphrase">Passphrase</label><input id="steward-passphrase" type="password" value={password} onChange={(event)=>setPassword(event.target.value)} autoFocus/><button type="submit">Open terminal <ArrowRight /></button></form>
      </motion.div>
    </motion.div>:null}</AnimatePresence>
    <main id="main-content" className="terminal-page">
      <Scene config={{name:'exchange-terminal'}} className="terminal-hero">
        <DepthLayer depth={0}><div className="terminal-grid"/></DepthLayer><DepthLayer depth={1}><div className="terminal-aura"/></DepthLayer><DepthLayer depth={2}><NetworkField dense/></DepthLayer>
        <DepthLayer depth={3}><div className="terminal-core"><img src="/sainpse_logo_white.png" alt=""/><i/><i/></div></DepthLayer>
        <div className="scene-content terminal-hero__content">
          <div><RevealText className="eyebrow" immediate>Exchange terminal / live infrastructure</RevealText><RevealText as="h1" className="section-title" delay={.08} immediate>Capability,<br/><em>in circulation.</em></RevealText><RevealText className="lede" delay={.15} immediate>A curated exchange surface where member tools, trusted services, and reputation signals become collective advantage.</RevealText>
            <div className="terminal-actions"><a href="#resource-index" className="signal-button">Enter resource index <ArrowRight/></a><button onClick={()=>setShowAuthModal(true)}><Plus/> Steward access</button></div>
          </div>
          <div className="terminal-telemetry">
            <div className={isLoading?'is-syncing':''}><Activity/><span>Network status</span><strong>{isLoading?'Synchronising':tools?.length?'Operational':'Prototype index'}</strong></div>
            {[[Sparkles,'Resources',effectiveTools.length],[ShieldCheck,'Domains',effectiveCategories.length],[BadgeCheck,'Featured',featuredCount],[CircleDollarSign,'Exchange','Reciprocal']].map(([Icon,label,value])=><div key={String(label)}>{typeof Icon!=='string'&&<Icon className="terminal-stat-icon"/>}<span>{label}</span><strong>{value}</strong></div>)}
          </div>
        </div>
      </Scene>

      <section className="exchange-protocol"><div className="scene-content"><p className="eyebrow">The exchange loop</p><div>{exchangeProtocol.map((item,index)=><article key={item.title}><span>0{index+1}</span><item.icon/><h2>{item.title}</h2><p>{item.body}</p></article>)}</div></div></section>

      <section id="resource-index" className="resource-index">
        <div className="resource-toolbar"><div className="resource-toolbar__inner"><label><Search/><span className="sr-only">Search member infrastructure</span><input value={searchTerm} onChange={(event)=>setSearchTerm(event.target.value)} placeholder="Query tools, services, protocols"/>{searchTerm?<button aria-label="Clear search" onClick={()=>setSearchTerm('')}><X/></button>:null}</label><div role="group" aria-label="Resource categories">{['All',...effectiveCategories.map((category)=>category.title)].map((category)=><button key={category} className={selectedCategory===category?'is-active':''} onClick={()=>setSelectedCategory(category)}>{category}</button>)}</div></div></div>
        <div className="scene-content resource-content"><div className="resource-heading"><div><p className="eyebrow">Resource index</p><h2>Shared infrastructure.<br/><em>Verified signal.</em></h2><p className="resource-disclosure">The index separates live member records from seed dossiers so visitors can understand what is available now and what is being shaped.</p></div><span>{String(filteredTools.length).padStart(2,'0')} matching resources</span></div>
          <AnimatePresence mode="popLayout">{effectiveCategories.map((category)=>{const categoryTools=filteredTools.filter((tool)=>tool.category.id===category.id);if(!categoryTools.length)return null;return <motion.article className="resource-category" key={category.id} layout initial={{opacity:0,y:28}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-20}}><header><div><IconRenderer name={category.icon}/><span><small>Domain / {String(category.order_field).padStart(2,'0')}</small><h3>{category.title}</h3></span></div><p>{category.description}</p></header><div className="resource-grid">{categoryTools.map((tool)=><ToolCard key={tool.id} tool={tool} onRate={(score)=>{if(tools?.length)updateRating.mutate({toolId:tool.id,score});}}/>)}</div></motion.article>})}</AnimatePresence>
          {!filteredTools.length?<div className="resource-empty"><Search/><p>No signal found for this query.</p><button onClick={()=>{setSearchTerm('');setSelectedCategory('All');}}>Reset terminal</button></div>:null}
        </div>
      </section>
    </main><PublicFooter onApply={onApply}/>
  </>;
}

export default function Tools(){const[showJoinModal,setShowJoinModal]=useState(false);const open=()=>setShowJoinModal(true);return <PublicShell onApply={open}><ExchangeTerminal onApply={open}/><JoinModal isOpen={showJoinModal} onClose={()=>setShowJoinModal(false)}/></PublicShell>;}
