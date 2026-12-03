import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import * as THREE from 'three'
import { ArrowDown, ArrowRight, ArrowUpRight, Check, ChevronDown, Clock3, Instagram, MapPin, Menu, Minus, Plus, ShoppingBag, Sparkles, X } from 'lucide-react'

type Product = { id:number; name:string; desc:string; price:number; category:string; image:string; tag?:string }
const products:Product[] = [
 {id:1,name:'Opa Smash',desc:'Blend da casa, queijo cheddar, cebola caramelizada e molho secreto.',price:32.9,category:'Burgers',tag:'Mais pedido',image:'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=900&q=85'},
 {id:2,name:'Truffle Melt',desc:'Dois queijos, cogumelos na manteiga e maionese trufada.',price:38.9,category:'Burgers',image:'https://images.unsplash.com/photo-1553979459-d2229ba7433a?w=900&q=85'},
 {id:3,name:'Crispy Chicken',desc:'Frango crocante, coleslaw fresco e picles da casa.',price:34.9,category:'Burgers',image:'https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=900&q=85'},
 {id:4,name:'Batata Opa',desc:'Batatas rústicas, páprica defumada e aioli.',price:18.9,category:'Acompanhamentos',image:'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=900&q=85'},
 {id:5,name:'Onion Rings',desc:'Anéis de cebola empanados, dourados e sequinhos.',price:19.9,category:'Acompanhamentos',image:'https://images.unsplash.com/photo-1639024471283-03518883512d?w=900&q=85'},
 {id:6,name:'Milkshake Cookies',desc:'Baunilha cremosa, cookies e calda de chocolate.',price:22.9,category:'Bebidas',image:'https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=900&q=85'},
]
const money=(n:number)=>n.toLocaleString('pt-BR',{style:'currency',currency:'BRL'})
export default function App(){
 const [category,setCategory]=useState('Todos')
 const [cart,setCart]=useState<Record<number,number>>({})
 const [cartOpen,setCartOpen]=useState(false)
 const [mobileOpen,setMobileOpen]=useState(false)
 const [toast,setToast]=useState('')
 const [name,setName]=useState('')
 const [phone,setPhone]=useState('')
 const [address,setAddress]=useState('')
 const [note,setNote]=useState('')
 const [orderSent,setOrderSent]=useState(false)
 useEffect(()=>{
  gsap.registerPlugin(ScrollTrigger)
  const lenis=new Lenis({duration:1.15,smoothWheel:true})
  lenis.on('scroll',ScrollTrigger.update)
  const tick=(time:number)=>lenis.raf(time*1000)
  gsap.ticker.add(tick)
  gsap.ticker.lagSmoothing(0)
  const ctx=gsap.context(()=>{
   gsap.utils.toArray<HTMLElement>('.reveal').forEach(el=>{
    gsap.fromTo(el,{autoAlpha:0,y:42},{autoAlpha:1,y:0,duration:1.05,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 88%',once:true}})
   })
   gsap.to('.hero-image img',{yPercent:11,scale:1.08,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}})
   gsap.to('.round-stamp',{rotation:28,y:18,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}})
  })
  let renderer:THREE.WebGLRenderer|undefined
  let frame=0
  const mount=document.getElementById('ambient-canvas')
  if(mount){
   try{
    renderer=new THREE.WebGLRenderer({alpha:true,antialias:true})
    renderer.setPixelRatio(Math.min(window.devicePixelRatio,1.5))
    renderer.setSize(mount.clientWidth,mount.clientHeight)
    mount.appendChild(renderer.domElement)
    const scene=new THREE.Scene()
    const camera=new THREE.PerspectiveCamera(55,mount.clientWidth/mount.clientHeight,.1,100)
    camera.position.z=8
    const positions=new Float32Array(360*3)
    for(let i=0;i<360;i++){positions[i*3]=(Math.random()-.5)*13;positions[i*3+1]=(Math.random()-.5)*8;positions[i*3+2]=(Math.random()-.5)*5}
    const geometry=new THREE.BufferGeometry()
    geometry.setAttribute('position',new THREE.BufferAttribute(positions,3))
    const material=new THREE.PointsMaterial({color:0xc7a66a,size:.025,transparent:true,opacity:.8})
    const points=new THREE.Points(geometry,material)
    scene.add(points)
    const resize=()=>{if(!mount||!renderer)return;renderer.setSize(mount.clientWidth,mount.clientHeight);camera.aspect=mount.clientWidth/Math.max(mount.clientHeight,1);camera.updateProjectionMatrix()}
    window.addEventListener('resize',resize)
    const animate=()=>{frame=requestAnimationFrame(animate);points.rotation.y+=.0007;points.rotation.x+=.00025;renderer?.render(scene,camera)}
    animate()
    ;(mount as HTMLElement & {__opaResize?:()=>void}).__opaResize=resize
   }catch(e){console.warn('WebGL indisponível; mantendo a experiência sem partículas.',e)}
  }
  return()=>{
   ctx.revert()
   gsap.ticker.remove(tick)
   lenis.destroy()
   cancelAnimationFrame(frame)
   if(mount){const resize=(mount as HTMLElement & {__opaResize?:()=>void}).__opaResize;if(resize)window.removeEventListener('resize',resize);mount.innerHTML=''}
   renderer?.dispose()
  }
 },[])
 const categories=['Todos','Burgers','Acompanhamentos','Bebidas']
 const visible=useMemo(()=>category==='Todos'?products:products.filter(p=>p.category===category),[category])
 const count=Object.values(cart).reduce((a,b)=>a+b,0)
 const total=products.reduce((sum,p)=>sum+p.price*(cart[p.id]||0),0)
 const add=(id:number)=>{setCart(c=>({...c,[id]:(c[id]||0)+1}));setToast('Adicionado à sua sacola');window.setTimeout(()=>setToast(''),1800)}
 const change=(id:number,delta:number)=>setCart(c=>{const next={...c,[id]:Math.max(0,(c[id]||0)+delta)};if(!next[id])delete next[id];return next})
 useEffect(()=>{const els=document.querySelectorAll('.reveal');const obs=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');obs.unobserve(e.target)}}),{threshold:.12});els.forEach(el=>obs.observe(el));return()=>obs.disconnect()},[category,cartOpen])
 const checkout=()=>{if(!count)return;const lines=products.filter(p=>cart[p.id]).map(p=>`• ${cart[p.id]}x ${p.name} — ${money(p.price*cart[p.id])}`).join('%0A');const message=`Olá, OPA CONNECT! Quero fazer um pedido:%0A%0A${encodeURIComponent(lines)}%0A%0ATotal: ${encodeURIComponent(money(total))}%0A%0ANome: ${encodeURIComponent(name)}%0ATelefone: ${encodeURIComponent(phone)}%0AEndereço: ${encodeURIComponent(address)}%0AObservações: ${encodeURIComponent(note)}`;window.open('https://wa.me/5532999999999?text='+message,'_blank');setOrderSent(true)}
 return <div className="app">
  <div className="announcement"><span>FEITO COM INGREDIENTES DE VERDADE</span><i>✳</i><span>ENTREGAMOS MOMENTOS, NÃO SÓ PEDIDOS</span><i>✳</i><span>OPA, CHEGOU!</span></div>
  <header className="nav"><a className="brand" href="#inicio">opa<span>.</span><small>CONNECT</small></a><nav className={mobileOpen?'navlinks open':'navlinks'}><a href="#cardapio" onClick={()=>setMobileOpen(false)}>Cardápio</a><a href="#historia" onClick={()=>setMobileOpen(false)}>Nossa vibe</a><a href="#visite" onClick={()=>setMobileOpen(false)}>Onde estamos</a></nav><div className="navright"><button className="bag-btn" onClick={()=>setCartOpen(true)}><ShoppingBag size={17}/><span>Sacola</span><b>{count}</b></button><button className="mobile-menu" onClick={()=>setMobileOpen(!mobileOpen)} aria-label="Abrir menu">{mobileOpen?<X/>:<Menu/>}</button></div></header>
  <main id="inicio">
   <section className="hero">
    <div className="hero-copy"><div className="eyebrow"><span className="dot"/> BURGER BAR • JUIZ DE FORA</div><h1>Mais que<br/>comida. <em>Conexão.</em></h1><p>O sabor aproxima. A conversa acontece. E o momento vira história. Chega mais, a casa é sua.</p><div className="hero-actions"><a className="btn-primary" href="#cardapio">Explorar cardápio <ArrowUpRight size={17}/></a><a className="text-link" href="#historia">Conheça a Opa <ArrowDown size={15}/></a></div><div className="hero-note"><div className="avatars"><span>O</span><span>+</span><span>♡</span></div><div><strong>Feito pra compartilhar</strong><small>Comida boa. Gente perto.</small></div></div></div>
    <div className="hero-visual"><div id="ambient-canvas" aria-hidden="true"/><div className="hero-image"><img src="https://images.unsplash.com/photo-1550547660-d9450f859349?w=1400&q=90" alt="Hambúrguer artesanal suculento"/><div className="image-shade"/></div><div className="round-stamp"><span>GOOD FOOD</span><b>GOOD<br/>MOOD</b><span>OPA CONNECT ✳</span></div><div className="hero-caption"><span>01 / 06</span><span>O sabor de estar junto.</span></div></div>
    <div className="hero-scroll">SCROLL PARA DESCOBRIR <ArrowDown size={14}/></div>
   </section>
   <section className="ticker" aria-label="Manifesto"><div className="ticker-track">{Array.from({length:4}).map((_,i)=><span key={i}>COMIDA QUE CONECTA <b>✳</b> GENTE QUE INSPIRA <b>✳</b> MOMENTOS QUE FICAM <b>✳</b></span>)}</div></section>
   <section className="manifesto section" id="historia"><div className="manifesto-top reveal"><span className="eyebrow">01 — NOSSA VIBE</span><span className="side-note">A gente acredita no poder<br/>de sentar à mesa.</span></div><div className="manifesto-grid"><h2 className="reveal">O melhor<br/>ingrediente é<br/><em>estar junto.</em></h2><div className="manifesto-text reveal"><p>Nasceu de uma ideia simples: transformar uma refeição em um ponto de encontro. Aqui, cada detalhe tem intenção — do primeiro ingrediente ao último pedaço.</p><a href="#cardapio" className="under-link">Vem provar <ArrowUpRight size={16}/></a></div></div><div className="manifesto-photo reveal"><img src="https://images.unsplash.com/photo-1528605248644-14dd04022da1?w=1600&q=85" alt="Amigos reunidos à mesa"/><div className="photo-label">BONS MOMENTOS NÃO PRECISAM DE FILTRO.</div></div></section>
   <section className="menu-section section" id="cardapio"><div className="section-head reveal"><div><span className="eyebrow">02 — DIRETO DA COZINHA</span><h2>Escolha seu<br/><em>próximo favorito.</em></h2></div><p>Feito na hora, com cuidado em cada camada.<br/>Escolha o seu e deixa o resto com a gente.</p></div><div className="filters">{categories.map(c=><button key={c} className={category===c?'filter active':'filter'} onClick={()=>setCategory(c)}>{c}</button>)}</div><div className="product-grid">{visible.map((p,i)=><motion.article layout key={p.id} className="product-card"><div className="product-image"><img src={p.image} alt={p.name}/>{p.tag&&<span className="product-tag">{p.tag}</span>}<button className="quick-add" onClick={()=>add(p.id)} aria-label={'Adicionar '+p.name}><Plus/></button></div><div className="product-info"><div><span className="product-category">{p.category}</span><h3>{p.name}</h3><p>{p.desc}</p></div><div className="product-bottom"><strong>{money(p.price)}</strong><button onClick={()=>add(p.id)}>Adicionar <Plus size={14}/></button></div></div></motion.article>)}</div></section>
   <section className="quote-section"><div className="quote-bg"><img src="https://images.unsplash.com/photo-1525059696034-4967a729002e?w=1800&q=85" alt="Mesa com comida compartilhada"/></div><div className="quote-content reveal"><span className="eyebrow">A FILOSOFIA OPA</span><h2>“A vida acontece<br/>entre uma mordida<br/>e uma <em>boa conversa.</em>”</h2><span className="quote-sign">OPA CONNECT — DESDE SEMPRE, AQUI.</span></div></section>
   <section className="visit section" id="visite"><div className="visit-copy reveal"><span className="eyebrow">03 — SUA MESA ESTÁ ESPERANDO</span><h2>Chega mais.<br/><em>Sem cerimônia.</em></h2><p>Chama a galera, escolhe seu pedido e aproveita. A gente cuida do sabor.</p><a className="btn-primary" href="#cardapio">Pedir agora <ArrowUpRight size={17}/></a></div><div className="visit-card reveal"><div className="visit-card-top"><span>OPA CONNECT</span><Sparkles size={18}/></div><div className="visit-card-body"><div className="visit-detail"><MapPin/><div><strong>Juiz de Fora, MG</strong><small>Endereço em breve</small></div></div><div className="visit-detail"><Clock3/><div><strong>Ter a dom • 18h às 23h</strong><small>Horário ilustrativo — confirme antes de publicar</small></div></div><div className="visit-detail"><Instagram/><div><strong>@opaconnect</strong><small>Acompanhe as novidades</small></div></div></div><div className="visit-card-bottom">BOM TE VER POR AQUI. ✳</div></div></section>
  </main>
  <footer><a className="brand" href="#inicio">opa<span>.</span><small>CONNECT</small></a><span>COMIDA BOA APROXIMA PESSOAS.</span><span>© 2026 OPA CONNECT</span></footer>
  <AnimatePresence>{cartOpen&&<><motion.div className="scrim" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={()=>setCartOpen(false)}/><motion.aside className="cart-panel" initial={{x:'100%'}} animate={{x:0}} exit={{x:'100%'}} transition={{type:'spring',damping:28}}><div className="cart-head"><div><span className="eyebrow">SUA SELEÇÃO</span><h2>Sacola <em>opa.</em></h2></div><button className="icon-btn" onClick={()=>setCartOpen(false)}><X/></button></div>{count===0?<div className="empty-cart"><ShoppingBag size={38}/><h3>Tá meio vazio por aqui.</h3><p>Seu próximo favorito está esperando.</p><button className="btn-primary" onClick={()=>setCartOpen(false)}>Ver cardápio <ArrowRight size={16}/></button></div>:<><div className="cart-items">{products.filter(p=>cart[p.id]).map(p=><div className="cart-item" key={p.id}><img src={p.image} alt=""/><div className="cart-item-info"><strong>{p.name}</strong><small>{money(p.price)}</small><div className="qty"><button onClick={()=>change(p.id,-1)}><Minus size={13}/></button><span>{cart[p.id]}</span><button onClick={()=>change(p.id,1)}><Plus size={13}/></button></div></div><b>{money(p.price*cart[p.id])}</b></div>)}</div><div className="checkout"><div className="subtotal"><span>Subtotal</span><strong>{money(total)}</strong></div><p className="checkout-hint">Entrega e taxas são confirmadas pelo WhatsApp.</p><input value={name} onChange={e=>setName(e.target.value)} placeholder="Seu nome"/><input value={phone} onChange={e=>setPhone(e.target.value)} placeholder="Seu telefone"/><input value={address} onChange={e=>setAddress(e.target.value)} placeholder="Endereço de entrega"/><textarea value={note} onChange={e=>setNote(e.target.value)} placeholder="Observações do pedido (opcional)"/><button className="btn-primary checkout-btn" onClick={checkout}>Finalizar pelo WhatsApp <ArrowUpRight size={17}/></button><small className="privacy">Ao continuar, seu pedido será enviado para conferência.</small></div></>}</motion.aside></>}</AnimatePresence>
  <AnimatePresence>{toast&&<motion.div className="toast" initial={{y:30,opacity:0}} animate={{y:0,opacity:1}} exit={{y:20,opacity:0}}><Check size={16}/>{toast}</motion.div>}</AnimatePresence>
 </div>
}