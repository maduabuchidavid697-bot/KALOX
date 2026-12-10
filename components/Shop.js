"use client";
import {useEffect,useRef,useState} from "react";
import {products,cats,heroA,heroB} from "./data";
const money=n=>new Intl.NumberFormat("en-NG",{style:"currency",currency:"NGN",maximumFractionDigits:0}).format(n);
function Rv({children,className="",d=0}){
  const r=useRef(null);
  useEffect(()=>{const o=new IntersectionObserver(([e])=>{if(e.isIntersecting){e.target.classList.add("in");o.disconnect()}},{threshold:.12});
    r.current&&o.observe(r.current);return()=>o.disconnect()},[]);
  return <div ref={r} style={{transitionDelay:`${d}ms`}} className={`rv ${className}`}>{children}</div>;
}
const Words=({text,start=0})=>text.split(" ").map((w,i)=><span key={i} className="word mr-[.25em]" style={{animationDelay:`${start+i*110}ms`}}>{w}</span>);
const Gem=({s=16})=><svg viewBox="0 0 24 24" width={s} height={s} aria-hidden="true"><path d="M6 3h12l4 6-10 12L2 9l4-6Z" fill="#2347D9" stroke="#fff" strokeWidth="1.3" strokeLinejoin="round"/><path d="M2 9h20M9 3 7 9l5 12 5-12-2-6" fill="none" stroke="#fff" strokeWidth="1" strokeLinejoin="round"/></svg>;
const Row=({imgs,rev})=><div className="overflow-hidden"><div className={`marquee ${rev?"marquee-rev":""}`} style={{animationDuration:"90s"}}>
  {[0,1].map(k=><div key={k} className="flex shrink-0 gap-4 pr-4">{imgs.map((s,i)=><img key={i} src={s} alt="Iced silver jewellery" className="h-52 w-64 rounded-3xl object-cover sm:h-72 sm:w-96"/>)}</div>)}</div></div>;

export default function Shop(){
  const [cart,setCart]=useState([]),[open,setOpen]=useState(false),[toast,setToast]=useState(""),[cat,setCat]=useState("All"),[fav,setFav]=useState([]);
  const say=m=>{setToast(m);setTimeout(()=>setToast(""),2400)};
  const add=p=>{setCart(c=>c.find(x=>x.id===p.id)?c.map(x=>x.id===p.id?{...x,q:x.q+1}:x):[...c,{...p,q:1}]);say(`${p.name} added to your bag`)};
  const qty=(id,d)=>setCart(c=>c.map(x=>x.id===id?{...x,q:x.q+d}:x).filter(x=>x.q>0));
  const heart=id=>setFav(f=>f.includes(id)?f.filter(x=>x!==id):[...f,id]);
  const count=cart.reduce((a,x)=>a+x.q,0),total=cart.reduce((a,x)=>a+x.q*x.price,0);
  const list=cat==="All"?products:products.filter(p=>p.cat===cat);

  return (<>
  <div className="bg-royal py-2 text-center text-[13px] font-medium">Free delivery over ₦500,000. Every order arrives gift-ready.</div>
  <header className="sticky top-0 z-40 border-b border-white/10 bg-black/70 backdrop-blur-xl backdrop-saturate-150">
    <nav className="mx-auto flex h-14 max-w-7xl items-center justify-between px-5 text-[13px] text-white/80">
      <a href="#top" className="flex items-center gap-2 text-lg font-semibold tracking-[.3em] text-white">KALOX<Gem s={20}/></a>
      <div className="hidden gap-8 md:flex">{[["Shop all","#shop"],["Watches","#shop"],["Chains","#shop"],["Gifts","#gifts"],["Reviews","#reviews"],["Help","#help"]].map(([l,h])=><a key={l} href={h} onClick={()=>l==="Shop all"||setCat(l)} className="transition hover:text-white">{l}</a>)}</div>
      <div className="flex items-center gap-1">
        <span className="hidden px-3 sm:block" title="Saved pieces">♡ {fav.length}</span>
        <button onClick={()=>setOpen(true)} aria-label="Open bag" className="rounded-full px-3 py-1 transition hover:bg-white/10">Bag{count>0&&<span className="ml-2 rounded-full bg-royal px-2 py-0.5 text-xs text-white">{count}</span>}</button>
      </div>
    </nav>
  </header>

  <main id="top">
  <section className="relative overflow-hidden pb-16 pt-20 text-center">
    <div className="pointer-events-none absolute left-1/2 top-16 h-[50vh] w-[50vh] -translate-x-1/2 rounded-full bg-royal/40 blur-[140px]"/>
    <div className="relative mx-auto max-w-5xl px-5">
      <p className="word mb-5 text-lg text-white/70" style={{animationDelay:"100ms"}}>Welcome to KALOX. Where the ICE never melts.</p>
      <h1 className="text-6xl uppercase leading-[.95] sm:text-8xl"><Words text="Ice so cold it's illegal" start={300}/></h1>
      <div className="word mt-9 flex justify-center gap-3" style={{animationDelay:"1200ms"}}>
        <a href="#shop" className="rounded-full bg-royal px-7 py-3 text-[15px] font-medium transition hover:bg-royal-glow">Shop the ice</a>
        <a href="#gifts" className="rounded-full border border-white/30 px-7 py-3 text-[15px] transition hover:bg-white/10">Find a gift</a>
      </div>
    </div>
    <div className="relative mt-14 space-y-4"><Row imgs={heroA}/><Row imgs={heroB} rev/></div>
  </section>

  <section className="mx-auto max-w-7xl px-5 py-24">
    <Rv><h2 className="text-4xl sm:text-5xl">Shop by category</h2></Rv>
    <div className="mt-10 grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-5">
      {cats.map((c,n)=><Rv key={c.n} d={n*80}><a href="#shop" onClick={()=>setCat(c.n)} className="zoom group block text-center">
        <div className="mx-auto aspect-square w-full overflow-hidden rounded-full ring-1 ring-white/15 transition group-hover:ring-royal-glow"><img src={c.i} alt={c.n} className="h-full w-full object-cover"/></div>
        <p className="mt-4 text-lg font-medium">{c.n}</p></a></Rv>)}
    </div>
  </section>

  <section id="shop" className="bg-white py-24 text-black">
    <div className="mx-auto max-w-7xl px-5">
      <Rv><h2 className="text-4xl sm:text-6xl">Find your piece.</h2>
      <p className="mt-3 max-w-xl text-lg text-neutral-500">Silver, ice and stones that catch every room. Tap a heart to save what you love.</p></Rv>
      <div className="mt-8 flex flex-wrap gap-2">{["All",...cats.map(c=>c.n)].map(c=>
        <button key={c} onClick={()=>setCat(c)} className={`rounded-full border px-5 py-2 text-sm font-medium transition ${cat===c?"border-black bg-black text-white":"border-neutral-300 hover:border-black"}`}>{c}</button>)}</div>
      <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4">
        {list.map(p=><div key={p.id} className="rv in">
          <div className="zoom relative overflow-hidden rounded-3xl bg-neutral-100"><img src={p.img} alt={p.name} loading="lazy" className="aspect-[4/5] w-full object-cover"/>
            {p.badge&&<span className="absolute left-3 top-3 rounded-full bg-royal px-3 py-1 text-xs font-medium text-white">{p.badge}</span>}
            <button onClick={()=>heart(p.id)} aria-label="Save" className={`absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-white/90 text-lg transition active:scale-90 ${fav.includes(p.id)?"text-royal":"text-neutral-400"}`}>{fav.includes(p.id)?"♥":"♡"}</button></div>
          <h3 className="mt-3 text-xl leading-tight">{p.name}</h3><p className="text-sm text-neutral-500">{p.note}</p>
          <div className="mt-2 flex items-center justify-between"><span className="font-semibold">{money(p.price)}</span>
            <button onClick={()=>add(p)} className="rounded-full bg-black px-4 py-2 text-sm font-medium text-white transition hover:bg-royal active:scale-95">Add to bag</button></div></div>)}
      </div>
    </div>
  </section>

  <section id="gifts" className="mx-auto grid max-w-7xl gap-5 px-5 py-24 md:grid-cols-2">
    {[{t:"Chains made to be seen",s:"Prong Cuban, infinity and choker styles",i:"/images/cuban-prong-chain.jpg",c:"Chains"},
      {t:"Tennis bracelets, one halo at a time",s:"Soft on the wrist, loud in the light",i:"/images/bracelet-halo.jpg",c:"Bracelets"}].map((x,n)=>
      <Rv key={x.t} d={n*120} className="zoom relative min-h-[420px] overflow-hidden rounded-[28px]">
        <img src={x.i} alt={x.t} className="absolute inset-0 h-full w-full object-cover"/><div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10"/>
        <div className="absolute bottom-7 left-7 right-7"><h3 className="text-3xl sm:text-4xl">{x.t}</h3><p className="mt-1 text-white/70">{x.s}</p>
          <a href="#shop" onClick={()=>setCat(x.c)} className="mt-4 inline-block rounded-full bg-white px-6 py-2.5 text-sm font-medium text-black transition hover:bg-royal-glow hover:text-white">Shop {x.c.toLowerCase()}</a></div></Rv>)}
  </section>

  <section id="craft" className="bg-royal py-24"><div className="mx-auto max-w-7xl px-5">
    <Rv><h2 className="max-w-3xl text-4xl sm:text-6xl">Gifts that arrive ready to open.</h2></Rv>
    <div className="mt-12 grid gap-5 md:grid-cols-3">
      {[["Gift-ready boxes","Every piece comes in a presentation box with a care card. Add a note at checkout."],
        ["Fit that feels right","Not sure of a size? Message us and we will walk you through measuring. Resizing is free."],
        ["Looked after","Polishing, repairs and clasp replacements are on us for the first year."]].map(([h,t],n)=>
        <Rv key={h} d={n*120} className="rounded-[28px] bg-black p-8"><h3 className="text-2xl">{h}</h3><p className="mt-3 text-white/65">{t}</p></Rv>)}
    </div></div></section>

  <section id="reviews" className="mx-auto max-w-7xl px-5 py-24">
    <Rv><h2 className="text-4xl sm:text-5xl">Worn and loved.</h2></Rv>
    <div className="mt-10 grid gap-5 md:grid-cols-3">
      {[["The watch looked even better in person. It arrived in a gift box and my brother loved it.","Tobi A."],
        ["I asked about sizing at 9pm and got a reply in minutes. The chain fits perfectly.","Chinedu O."],
        ["The halo studs catch the light all day. I get a compliment every time I wear them.","Amara E."]].map(([q,a],n)=>
        <Rv key={a} d={n*100} className="rounded-[28px] border border-white/15 p-7"><p className="text-royal-glow">★★★★★</p><p className="mt-3 text-lg text-white/85">{q}</p><p className="mt-5 text-sm text-white/50">{a}, verified buyer</p></Rv>)}
    </div></section>

  <section id="help" className="border-y border-white/10"><div className="mx-auto grid max-w-7xl gap-8 px-5 py-12 text-center sm:grid-cols-2 lg:grid-cols-4">
    {[["Free delivery","On orders over ₦500,000"],["12-month care","Polish and repairs included"],["Secure payment","Card and bank transfer"],["7-day returns","Changed your mind? Send it back"]].map(([h,t])=>
      <div key={h}><p className="text-lg font-medium">{h}</p><p className="mt-1 text-sm text-white/55">{t}</p></div>)}
  </div></section>

  <section className="mx-auto max-w-3xl px-5 py-28 text-center">
    <Rv><h2 className="text-4xl sm:text-6xl">Not sure where to start?</h2>
    <p className="mx-auto mt-4 max-w-xl text-lg text-white/60">Tell us the occasion and a KALOX stylist will suggest three pieces within a day.</p>
    <form onSubmit={e=>{e.preventDefault();say("Thank you. A KALOX stylist will be in touch.");e.target.reset()}} className="mx-auto mt-8 flex max-w-md gap-2">
      <input required type="email" placeholder="Your email" aria-label="Your email" className="min-w-0 flex-1 rounded-full border border-white/20 bg-white/5 px-5 py-3 outline-none placeholder:text-white/40 focus:border-royal-glow"/>
      <button className="rounded-full bg-white px-6 py-3 font-medium text-black transition hover:bg-white/85">Get ideas</button></form></Rv>
  </section>
  </main>

  <footer className="border-t border-white/10 px-5 py-14 text-sm text-white/55"><div className="mx-auto grid max-w-7xl gap-10 sm:grid-cols-2 lg:grid-cols-4">
    <div><p className="flex items-center gap-2 text-lg font-semibold tracking-[.3em] text-white">KALOX<Gem/></p><p className="mt-3">Ice so cold it's illegal.</p></div>
    {[["Shop",["Watches","Chains","Bracelets","Earrings","Sets"]],["Help",["Sizing guide","Delivery","Returns","Care"]],["KALOX",["Our story","Contact","Instagram","WhatsApp"]]].map(([h,ls])=>
      <div key={h}><p className="mb-3 font-medium text-white">{h}</p><ul className="space-y-2">{ls.map(l=><li key={l}><a href="#shop" className="transition hover:text-white">{l}</a></li>)}</ul></div>)}
  </div><p className="mt-12 text-center">© {new Date().getFullYear()} KALOX. All rights reserved.</p></footer>

  <div className={`fixed inset-0 z-50 transition ${open?"visible":"invisible"}`}>
    <div onClick={()=>setOpen(false)} className={`absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity ${open?"opacity-100":"opacity-0"}`}/>
    <aside role="dialog" aria-label="Your bag" className={`absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-white text-black shadow-2xl transition-transform duration-500 ${open?"translate-x-0":"translate-x-full"}`}>
      <div className="flex items-center justify-between border-b p-5"><h2 className="text-2xl">Your bag</h2><button onClick={()=>setOpen(false)} className="text-neutral-500 hover:text-black">Close</button></div>
      <div className="flex-1 space-y-5 overflow-y-auto p-5">
        {cart.length===0&&<p className="text-neutral-500">Your bag is empty. Pick a piece and it will wait for you here.</p>}
        {cart.map(x=><div key={x.id} className="flex gap-4"><img src={x.img} alt="" className="h-20 w-20 rounded-2xl object-cover"/>
          <div className="flex-1"><p className="font-medium">{x.name}</p><p className="text-sm text-neutral-500">{money(x.price)}</p>
            <div className="mt-2 inline-flex items-center gap-3 rounded-full bg-neutral-100 px-3 py-1"><button onClick={()=>qty(x.id,-1)} aria-label="Remove one">−</button><span>{x.q}</span><button onClick={()=>qty(x.id,1)} aria-label="Add one">+</button></div></div></div>)}
      </div>
      <div className="border-t p-5"><div className="mb-4 flex justify-between text-lg font-semibold"><span>Total</span><span>{money(total)}</span></div>
        <button disabled={!cart.length} onClick={()=>alert("Connect Paystack or Flutterwave here.")} className="w-full rounded-full bg-royal py-3.5 font-medium text-white transition hover:bg-royal-deep disabled:opacity-40">Checkout</button></div>
    </aside></div>
  <div role="status" className={`fixed bottom-6 left-1/2 z-[60] -translate-x-1/2 rounded-full bg-white px-5 py-3 text-sm font-medium text-black shadow-xl transition-all duration-500 ${toast?"translate-y-0 opacity-100":"translate-y-6 opacity-0"}`}>{toast}</div>
  </>);
}
