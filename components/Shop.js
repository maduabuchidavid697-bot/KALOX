"use client";
import {useEffect,useRef,useState} from "react";
const products=[
  { id: "gold-chain-trio", name: "Gold Chain Trio", note: "Three chains, one effortless layer", price: 485000, img: "/images/chains.jpg" },
  { id: "teardrop-pearl-pendant", name: "Teardrop & Pearl Pendant", note: "Sterling silver with a baroque pearl", price: 210000, img: "/images/pendant.jpg" },
  { id: "iced-cuban-choker", name: "Iced Cuban Choker", note: "Pavé-set links, box clasp", price: 620000, img: "/images/cuban.jpg" },
  { id: "rose-gold-tennis-stack", name: "Rose Gold Tennis Stack", note: "Brilliant stones, stacked for presence", price: 890000, img: "/images/rose-stack.jpg" },
  { id: "kite-pave-studs", name: "Kite Pavé Studs", note: "Micro-set, sharp at every angle", price: 145000, img: "/images/kite-studs.jpg" },
  { id: "frost-halo-stud", name: "Frost Halo Stud", note: "A centre stone in a crown of light", price: 168000, img: "/images/halo-stud.jpg" },
  { id: "soiree-set", name: "Soirée Set", note: "Drop earrings, Y-necklace and bracelet", price: 340000, img: "/images/soiree-set.jpg" },
  { id: "infinity-ice-choker", name: "Infinity Ice Choker", note: "Pavé-set infinity links", price: 560000, img: "/images/jollie.jpg" },
  { id: "gift-box-set", name: "The Gift Box Set", note: "Chain, bracelet, pendant and watch", price: 1500000, img: "/images/people.jpg" },
];
const money=n=>new Intl.NumberFormat("en-NG",{style:"currency",currency:"NGN",maximumFractionDigits:0}).format(n);

function Rv({children,className="",d=0,as:T="div"}){
  const r=useRef(null);
  useEffect(()=>{const o=new IntersectionObserver(([e])=>{if(e.isIntersecting){e.target.classList.add("in");o.disconnect()}},{threshold:.15});
    r.current&&o.observe(r.current);return()=>o.disconnect()},[]);
  return <T ref={r} style={{transitionDelay:`${d}ms`}} className={`rv ${className}`}>{children}</T>;
}
const Words=({text,start=0})=>text.split(" ").map((w,i)=><span key={i} className="word mr-[.25em]" style={{animationDelay:`${start+i*90}ms`}}>{w}</span>);

const Diamond=({className=""})=>(
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 56" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinejoin="round" strokeLinecap="round" className={className} aria-hidden="true">
    <path d="M18 4h28l14 16-28 32L4 20z"/>
    <path d="M4 20h56M22 20l10 32 10-32M18 4l4 16 10-16 10 16 4-16"/>
  </svg>
);

export default function Shop(){
  const [cart,setCart]=useState([]),[open,setOpen]=useState(false),[toast,setToast]=useState("");
  const hero=useRef(null);
  useEffect(()=>{const on=()=>{const el=hero.current;if(!el)return;
    const p=Math.min(1,Math.max(0,-el.getBoundingClientRect().top/(el.offsetHeight-innerHeight)));el.style.setProperty("--p",p)};
    on();addEventListener("scroll",on,{passive:true});return()=>removeEventListener("scroll",on)},[]);
  const add=p=>{setCart(c=>{const f=c.find(x=>x.id===p.id);return f?c.map(x=>x.id===p.id?{...x,q:x.q+1}:x):[...c,{...p,q:1}]});
    setToast(`${p.name} added to your bag`);setTimeout(()=>setToast(""),2200)};
  const qty=(id,d)=>setCart(c=>c.map(x=>x.id===id?{...x,q:x.q+d}:x).filter(x=>x.q>0));
  const count=cart.reduce((a,x)=>a+x.q,0),total=cart.reduce((a,x)=>a+x.q*x.price,0);

  return (<>
  <header className="fixed inset-x-0 top-0 z-40 border-b border-white/10 bg-black/60 backdrop-blur-xl backdrop-saturate-150">
    <nav className="mx-auto flex h-12 max-w-6xl items-center justify-between px-5 text-[13px] text-white/80">
      <a href="#top" className="flex items-center gap-2.5 text-base font-semibold tracking-[.3em] text-white">KALOX<Diamond className="h-5 w-[22px] text-white"/></a>
      <div className="hidden gap-8 sm:flex">{[["Collection","#collection"],["Shop","#shop"],["Craft","#craft"],["Visit","#visit"]].map(([l,h])=><a key={h} href={h} className="transition hover:text-white">{l}</a>)}</div>
      <button onClick={()=>setOpen(true)} aria-label="Open bag" className="rounded-full px-3 py-1 transition hover:bg-white/10">Bag{count>0&&<span className="ml-2 rounded-full bg-royal px-2 py-0.5 text-xs text-white">{count}</span>}</button>
    </nav>
  </header>

  <main id="top">
  <section ref={hero} className="relative h-[220vh]" style={{"--p":0}}>
    <div className="sticky top-0 flex h-screen flex-col items-center justify-center overflow-hidden px-5 text-center">
      <div className="pointer-events-none absolute left-1/2 top-1/3 h-[60vh] w-[60vh] -translate-x-1/2 rounded-full bg-royal/40 blur-[140px]"/>
      <p className="word relative mb-4 text-lg text-white/70" style={{animationDelay:"100ms"}}>Welcome to KALOX. We saved you a seat.</p>
      <h1 className="relative max-w-4xl text-5xl font-semibold leading-[1.02] tracking-tight sm:text-7xl"><Words text="Jewellery that feels like coming home." start={300}/></h1>
      <div className="word relative mt-8 flex gap-3" style={{animationDelay:"1100ms"}}>
        <a href="#shop" className="rounded-full bg-royal px-7 py-3 text-[15px] font-medium transition hover:bg-royal-glow">Shop the collection</a>
        <a href="#craft" className="rounded-full border border-white/30 px-7 py-3 text-[15px] transition hover:bg-white/10">How we make it</a>
      </div>
      <div className="relative mt-10 w-full max-w-5xl overflow-hidden"
        style={{transform:"scale(calc(.62 + var(--p)*.38))",borderRadius:"calc(40px - var(--p)*20px)",willChange:"transform"}}>
        <img src="/images/ice.jpg" alt="Iced out Cuban link chains worn on the neck" className="h-[55vh] w-full object-cover object-[50%_62%]"/>
      </div>
    </div>
  </section>

  <div className="overflow-hidden border-y border-white/10 py-5 text-white/50" aria-hidden>
    <div className="marquee text-2xl font-medium tracking-tight">{[0,1].map(k=><span key={k} className="flex shrink-0 gap-12 pr-12">
      {["Solid gold","Sterling silver","Pavé stones","Free sizing help","Gift-ready packaging","Made to be worn daily"].map(t=><span key={t}>{t}</span>)}</span>)}</div>
  </div>

  <section id="collection" className="mx-auto max-w-6xl px-5 py-28">
    <Rv><h2 className="max-w-2xl text-4xl font-semibold tracking-tight sm:text-6xl">Three ways to shine. All of them yours.</h2></Rv>
    <div className="mt-14 grid gap-5 md:grid-cols-3 md:grid-rows-2">
      {[{t:"Everyday chains",s:"Layer them or wear one",i:"/images/chains.jpg",c:"md:row-span-2"},
        {t:"Iced & icy",s:"Pavé that catches every room",i:"/images/cuban.jpg",c:"md:col-span-2"},
        {t:"Pearl & silver",s:"Quiet, sculptural, timeless",i:"/images/pendant.jpg",c:"md:col-span-2"}].map((x,n)=>
        <Rv key={x.t} d={n*120} className={`zoom group relative min-h-[320px] overflow-hidden rounded-[28px] bg-neutral-900 ${x.c}`}>
          <img src={x.i} alt={x.t} className="absolute inset-0 h-full w-full object-cover"/>
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent"/>
          <div className="absolute bottom-6 left-6"><h3 className="text-2xl font-semibold">{x.t}</h3><p className="text-white/70">{x.s}</p></div>
        </Rv>)}
    </div>
  </section>

  <section id="shop" className="bg-white py-28 text-black">
    <div className="mx-auto max-w-6xl px-5">
      <Rv><h2 className="text-4xl font-semibold tracking-tight sm:text-6xl">Find your piece.</h2>
      <p className="mt-4 max-w-xl text-lg text-neutral-500">Every order arrives gift-wrapped, with a care card and a person to call if anything feels off.</p></Rv>
      <div className="mt-14 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((p,n)=><Rv key={p.id} d={(n%3)*100}>
          <div className="zoom overflow-hidden rounded-3xl bg-neutral-100"><img src={p.img} alt={p.name} loading="lazy" className="aspect-[4/5] w-full object-cover"/></div>
          <div className="mt-4 flex items-start justify-between gap-4">
            <div><h3 className="text-lg font-semibold">{p.name}</h3><p className="text-sm text-neutral-500">{p.note}</p><p className="mt-1 font-medium">{money(p.price)}</p></div>
            <button onClick={()=>add(p)} className="shrink-0 rounded-full bg-royal px-5 py-2 text-sm font-medium text-white transition hover:bg-royal-deep active:scale-95">Add to bag</button>
          </div></Rv>)}
      </div>
    </div>
  </section>

  <section id="craft" className="bg-royal py-28">
    <div className="mx-auto max-w-6xl px-5">
      <Rv><h2 className="max-w-3xl text-4xl font-semibold tracking-tight sm:text-6xl">Made slowly. Meant for every day.</h2></Rv>
      <div className="mt-14 grid gap-5 md:grid-cols-3">
        {[["Honest materials","Solid gold, sterling silver and hand-set stones, with every spec written on the product page."],
          ["Fit that feels right","Not sure of your size? Message us and we will walk you through measuring, with free resizing on rings and chains."],
          ["Looked after for life","Polishing, repairs and clasp replacements are on us for the first year."]].map(([h,t],n)=>
          <Rv key={h} d={n*120} className="rounded-[28px] bg-black p-8"><h3 className="text-xl font-semibold">{h}</h3><p className="mt-3 text-white/65">{t}</p></Rv>)}
      </div>
    </div>
  </section>

  <section id="visit" className="mx-auto max-w-4xl px-5 py-32 text-center">
    <Rv><h2 className="text-4xl font-semibold tracking-tight sm:text-6xl">Not sure where to start?</h2>
    <p className="mx-auto mt-5 max-w-xl text-lg text-white/60">Tell us the occasion and we will suggest three pieces. Leave your email and a stylist replies within a day.</p>
    <form onSubmit={e=>{e.preventDefault();setToast("Thank you. A KALOX stylist will be in touch.");setTimeout(()=>setToast(""),3000);e.target.reset()}} className="mx-auto mt-8 flex max-w-md gap-2">
      <input required type="email" placeholder="Your email" aria-label="Your email" className="min-w-0 flex-1 rounded-full border border-white/20 bg-white/5 px-5 py-3 outline-none placeholder:text-white/40 focus:border-royal-glow"/>
      <button className="rounded-full bg-white px-6 py-3 font-medium text-black transition hover:bg-white/85">Get suggestions</button>
    </form></Rv>
  </section>
  </main>

  <footer className="border-t border-white/10 px-5 py-10 text-center text-sm text-white/40">
    <p className="text-base font-semibold tracking-[.3em] text-white/80">KALOX</p>
    <p className="mt-2">© {new Date().getFullYear()} KALOX. Fine jewellery, worn with ease.</p>
  </footer>

  <div className={`fixed inset-0 z-50 transition ${open?"visible":"invisible"}`}>
    <div onClick={()=>setOpen(false)} className={`absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity ${open?"opacity-100":"opacity-0"}`}/>
    <aside role="dialog" aria-label="Your bag" className={`absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-white text-black shadow-2xl transition-transform duration-500 ease-[cubic-bezier(.2,.7,.2,1)] ${open?"translate-x-0":"translate-x-full"}`}>
      <div className="flex items-center justify-between border-b p-5"><h2 className="text-xl font-semibold">Your bag</h2><button onClick={()=>setOpen(false)} className="text-neutral-500 hover:text-black">Close</button></div>
      <div className="flex-1 space-y-5 overflow-y-auto p-5">
        {cart.length===0&&<p className="text-neutral-500">Your bag is empty. Pick a piece from the shop and it will wait for you here.</p>}
        {cart.map(x=><div key={x.id} className="flex gap-4"><img src={x.img} alt="" className="h-20 w-20 rounded-2xl object-cover"/>
          <div className="flex-1"><p className="font-medium">{x.name}</p><p className="text-sm text-neutral-500">{money(x.price)}</p>
            <div className="mt-2 inline-flex items-center gap-3 rounded-full bg-neutral-100 px-3 py-1"><button onClick={()=>qty(x.id,-1)} aria-label="Remove one">−</button><span>{x.q}</span><button onClick={()=>qty(x.id,1)} aria-label="Add one">+</button></div></div></div>)}
      </div>
      <div className="border-t p-5"><div className="mb-4 flex justify-between text-lg font-semibold"><span>Total</span><span>{money(total)}</span></div>
        <button disabled={!cart.length} onClick={()=>alert("Connect your payment provider (Paystack or Flutterwave) here.")} className="w-full rounded-full bg-royal py-3.5 font-medium text-white transition hover:bg-royal-deep disabled:opacity-40">Checkout</button></div>
    </aside>
  </div>
  <div role="status" className={`fixed bottom-6 left-1/2 z-[60] -translate-x-1/2 rounded-full bg-white px-5 py-3 text-sm font-medium text-black shadow-xl transition-all duration-500 ${toast?"translate-y-0 opacity-100":"translate-y-6 opacity-0"}`}>{toast}</div>
  </>);
}
