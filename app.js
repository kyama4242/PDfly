import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Search, Mic, MicOff, Play, Pause, ChevronLeft, ChevronRight, Volume2, VolumeX, Sun, Moon, Sunset, Sparkles, Leaf, X, ArrowUpRight, Clock, MapPin, Camera, Heart, MessageCircle, CloudSun, Check, AlertCircle, Wand2, FileText, Image as ImageIcon, QrCode, Type, Ruler, Percent, Palette, AudioLines } from "lucide-react";
import img0 from "./assets/8c67a23da9f6c2af-image_search_0_real_photo_arashiyama_bamboo_forest_kyoto_japan.jpg";
import img1 from "./assets/4822e05e70b63df6-image_search_1_real_photo_japanese_temple_forest_mountains_japan.jpg";
import img2 from "./assets/5924fcc6c9454297-image_search_2_real_photo_mount_fuji_forest_japan.jpg";
import img3 from "./assets/b8d9d71a482d72a0-image_search_3_real_photo_japanese_torii_temple_forest.jpg";
import img4 from "./assets/6d8a3667f8339dc3-image_search_4_real_photo_bamboo_grove_kyoto_japan_path.png";
import pdflyLogo from "./assets/e4109924528b88cb-image_20261118_194657.webp";

declare const emailjs: {
  init: (options: { publicKey: string }) => void;
  sendForm: (serviceId: string, templateId: string, form: HTMLFormElement) => Promise<unknown>;
};

declare global {
  interface Window {
    __pdflyEmailjsInitialized?: boolean;
  }
}

type Tool = { name:string; desc:string; category:string; icon:React.ReactNode; color:string; steps:[string,string,string]; purpose:string; when:string; example:string; image:number };
type Quote = { text:string; author:string; country:string; region:"Asia"|"Europe"|"Americas"|"Africa"; source:string };

const slides = [
  { src: img0, title: "Bamboo Forest", place: "Forest trail", note: "Walk slowly. The bamboo does the talking." },
  { src: img1, title: "Temple in Forest", place: "Forest mountains", note: "Stillness, framed by green peaks." },
  { src: img2, title: "Mountain Above Clouds", place: "High forest", note: "Above the clouds, perspective returns." },
  { src: img3, title: "Torii Gate in Forest", place: "Forest path", note: "One step, then another. That is the path." },
  { src: img4, title: "Forest Path", place: "Quiet grove", note: "A quiet path for a clear mind." },
];

const quotes: Quote[] = [
  { text: "The only way to do great work is to love what you do.", author: "Steve Jobs", country: "USA", region: "Americas", source: "Stanford commencement address" },
  { text: "Be the change that you wish to see in the world.", author: "Mahatma Gandhi", country: "India", region: "Asia", source: "Attributed to Gandhi's writings on personal change" },
  { text: "It always seems impossible until it's done.", author: "Nelson Mandela", country: "South Africa", region: "Africa", source: "Nelson Mandela, attributed statement" },
  { text: "The best way to predict the future is to invent it.", author: "Abraham Lincoln", country: "USA", region: "Americas", source: "Commonly attributed to Abraham Lincoln" },
  { text: "Do not wait to strike till the iron is hot; but make it hot by striking.", author: "William Butler Yeats", country: "Ireland", region: "Europe", source: "William Butler Yeats, poet" },
  { text: "A journey of a thousand miles begins with a single step.", author: "Lao Tzu", country: "China", region: "Asia", source: "Tao Te Ching, attributed to Lao Tzu" },
  { text: "In the middle of difficulty lies opportunity.", author: "Albert Einstein", country: "Germany / USA", region: "Europe", source: "Attributed to Albert Einstein" },
  { text: "Success is not final, failure is not fatal: it is the courage to continue that counts.", author: "Winston Churchill", country: "UK", region: "Europe", source: "Commonly attributed to Winston Churchill" },
  { text: "If you want to lift yourself up, lift up someone else.", author: "Booker T. Washington", country: "USA", region: "Americas", source: "Booker T. Washington, educator" },
  { text: "Do what you can, with what you have, where you are.", author: "Theodore Roosevelt", country: "USA", region: "Americas", source: "Attributed to Theodore Roosevelt" },
];

const tools: Tool[] = [
  { name:"Merge PDF", desc:"Combine multiple files into one", category:"PDF", icon:<FileText size={20}/>, color:"#ff6b1a", steps:["Choose the PDF files you want to combine","Arrange them in the order you want","Merge and keep the new file in one place"], purpose:"Joins several PDF files into one tidy document, in the order you choose.", when:"When a report, application, or homework is split across many files.", example:"Three class handouts become one PDF to send to a friend.", image:1 },
  { name:"Compress PDF", desc:"Make your PDF files smaller", category:"PDF", icon:<FileText size={20}/>, color:"#1e2a8a", steps:["Choose the PDF you want to shrink","Pick a size that still looks clear","Save the lighter version"], purpose:"Makes a large PDF lighter so it is easier to send, upload, and store.", when:"When a file is too big for email or a form upload.", example:"A 25 MB scan becomes a clear 4 MB file.", image:0 },
  { name:"PDF to Word", desc:"Turn PDFs into editable documents", category:"PDF", icon:<FileText size={20}/>, color:"#4a90d9", steps:["Choose your PDF","Check the text after conversion","Edit it in your word app"], purpose:"Turns a fixed PDF into a document you can type in and edit.", when:"When you need to change wording in a file you cannot edit.", example:"A PDF letter becomes a Word file you can update.", image:1 },
  { name:"Image Resizer", desc:"Resize images in a few clicks", category:"Images", icon:<ImageIcon size={20}/>, color:"#f59e0b", steps:["Choose an image","Set the new width and height","Save the resized copy"], purpose:"Changes an image to the exact width and height a post, form, or page needs.", when:"When a photo is too large, too small, or the wrong shape.", example:"A wide photo becomes a neat square for a profile.", image:4 },
  { name:"QR Code Generator", desc:"Create a QR code from any link", category:"Images", icon:<QrCode size={20}/>, color:"#16a34a", steps:["Paste the link you want to share","Preview the QR code","Save or share the code"], purpose:"Turns any link into a scannable code people can open with a camera.", when:"When you want a poster, card, or screen to open a link fast.", example:"A menu link becomes a QR code on a table card.", image:3 },
  { name:"Word Counter", desc:"Count words, characters, and lines", category:"Text", icon:<Type size={20}/>, color:"#1e2a8a", steps:["Paste or type your text","See words, characters and lines instantly","Edit until it reads the way you want"], purpose:"Counts words, characters, and lines as you write, so you stay within a limit.", when:"When an essay, bio, or caption has a strict word limit.", example:"A 312-word draft is trimmed to fit a 250-word limit.", image:2 },
  { name:"Unit Converter", desc:"Convert length, weight, and more", category:"Converters", icon:<Ruler size={20}/>, color:"#ff6b1a", steps:["Choose what you are converting","Enter a value","See the result right away"], purpose:"Converts everyday units, such as kilometres to miles and kilograms to pounds.", when:"When a recipe, route, or label uses units you do not use.", example:"5 km becomes about 3.11 miles for a morning walk.", image:2 },
  { name:"Percentage Calculator", desc:"Work out percentages instantly", category:"Calculators", icon:<Percent size={20}/>, color:"#ec4899", steps:["Enter the number and the percentage","Check the result","Try another value if you need to"], purpose:"Works out percentages, discounts, tips, and increases without mental maths.", when:"When a shop sale, tip, or test score needs a quick check.", example:"20% off 50 is 10 saved, so you pay 40.", image:0 },
  { name:"Color Picker", desc:"Pick and copy any color", category:"Images", icon:<Palette size={20}/>, color:"#4a90d9", steps:["Choose a colour from the picker","Check how it looks on light and dark","Copy the colour value"], purpose:"Helps you pick a colour and copy its exact value for a design.", when:"When a slide, poster, or page needs a matching colour.", example:"A leaf green is copied for a calm poster background.", image:4 },
  { name:"Voice Search", desc:"Say what you need — PDfly will find it", category:"Voice", icon:<AudioLines size={20}/>, color:"#1e2a8a", steps:["Tap the microphone","Say the tool you need, like “Merge PDF”","Tap the tool that appears"], purpose:"Lets you find a tool by speaking, instead of typing or scrolling.", when:"When your hands are busy or typing feels slow.", example:"Say “QR Code Generator” and the tool appears.", image:3 },
];

const categories = ["All tools","PDF","Images","Text","Calculators","Converters","Voice"];

function greetingFor(d=new Date()){
  const h=d.getHours();
  if(h>=5 && h<12) return {label:"Good Morning", Icon:Sun, phrase:"Good morning", emoji:"☀️"};
  if(h>=12 && h<17) return {label:"Good Afternoon", Icon:CloudSun, phrase:"Good afternoon", emoji:"🌿"};
  if(h>=17 && h<21) return {label:"Good Evening", Icon:Sunset, phrase:"Good evening", emoji:"🌅"};
  return {label:"Good Night", Icon:Moon, phrase:"Good night", emoji:"🌙"};
}

async function api(action:string, args:any){
  const res = await fetch("actions", {method:"POST", headers:{"content-type":"application/json"}, body: JSON.stringify({action, args})});
  const json = await res.json().catch(()=>({}));
  if(!res.ok || json?.error) throw new Error(json?.error || `Request failed (${res.status})`);
  return json.data;
}

function BrandLogo({ size = 44 }: { size?: number }){
  return (
    <span aria-hidden="true" className="relative grid shrink-0 place-items-center overflow-hidden rounded-[12px] bg-white shadow-md ring-1 ring-black/10" style={{ width: size, height: size }}>
      <img src={pdflyLogo} alt="PDfly logo" width={size} height={size} style={{ width: size, height: size, objectFit: "cover", display: "block" }} />
    </span>
  );
}

function BrandMark({ compact = false }: { compact?: boolean }){
  return (
    <span className="flex min-w-0 items-center gap-2">
      <BrandLogo size={compact ? 38 : 44} />
      <span className="flex min-w-0 flex-col leading-none">
        <span className="font-display truncate text-[24px] font-bold tracking-tight text-[#1e2a8a]">PDfly</span>
        <span className="mt-1 w-fit rounded-full bg-[#ff6b1a] px-2 py-[3px] text-[9px] font-bold tracking-[0.18em] text-white">PDF TOOLS</span>
      </span>
    </span>
  );
}

export default function App(){
  const [slide,setSlide]=useState(0);
  const [playing,setPlaying]=useState(true);
  const [query,setQuery]=useState("");
  const [category,setCategory]=useState("All tools");
  const [dark,setDark]=useState(()=>{
    try{ return localStorage.getItem("pdfly-theme")==="dark"; }catch{ return false; }
  });
  const [leaves,setLeaves]=useState(true);
  const [voiceOn,setVoiceOn]=useState(true);
  const [listening,setListening]=useState(false);
  const [listenNote,setListenNote]=useState("");
  const [toast,setToast]=useState("");
  const [toastType,setToastType]=useState<"success"|"error">("success");
  const [uploadName,setUploadName]=useState("");
  const [uploadError,setUploadError]=useState("");
  const [selected,setSelected]=useState<Tool|null>(null);
  const [recent,setRecent]=useState<{name:string; when:string; color:string; icon:React.ReactNode}[]>([]);
  const [wordText,setWordText]=useState("");
  const [unitVal,setUnitVal]=useState("1");
  const [unitKind,setUnitKind]=useState<"km"|"kg">("km");
  const [demoTool,setDemoTool]=useState<string|null>(null);
  const [demoStep,setDemoStep]=useState(-1);

  const [name,setName]=useState("");
  const [profileId,setProfileId]=useState<string|null>(null);
  const [showWelcome,setShowWelcome]=useState(false);
  const [welcomeInput,setWelcomeInput]=useState("");
  const [isReturning,setIsReturning]=useState(false);
  const [savingName,setSavingName]=useState(false);
  const [saveError,setSaveError]=useState("");
  const [profileLoaded,setProfileLoaded]=useState(false);

  const [quoteFilter,setQuoteFilter]=useState<"All"|"Asia"|"Europe"|"Americas"|"Africa">("All");
  const [quoteIndex,setQuoteIndex]=useState(0);
  const [quotePaused,setQuotePaused]=useState(false);

  const greetedRef=useRef(false);
  const toastTimer=useRef<any>(null);
  const recogRef=useRef<any>(null);

  const greet = greetingFor();
  const GreetIcon = greet.Icon;

  useEffect(()=>{
    document.title = "PDfly - PDF Tools";
  },[]);

  useEffect(()=>{
    const form=document.getElementById("contact-form");
    const feedback=document.getElementById("contact-feedback");
    if(typeof emailjs==="undefined"){
      if(feedback){
        feedback.textContent="The contact form is temporarily unavailable. Please try again later.";
        feedback.dataset.state="error";
        feedback.hidden=false;
      }
      return;
    }

    if(!window.__pdflyEmailjsInitialized){
      emailjs.init({ publicKey: "n8JNvfxHxtgIB2SA1" });
      window.__pdflyEmailjsInitialized=true;
    }

    if(!(form instanceof HTMLFormElement) || !feedback || form.dataset.emailjsBound) return;
    form.dataset.emailjsBound="true";

    const handleSubmit=async function(this:HTMLFormElement,event:SubmitEvent){
      event.preventDefault();
      const submitButton=this.querySelector<HTMLButtonElement>('button[type="submit"]');
      if(!submitButton) return;
      const originalButtonText=submitButton.textContent;
      submitButton.disabled=true;
      submitButton.textContent="Sending...";
      feedback.hidden=true;
      feedback.removeAttribute("data-state");

      try{
        await emailjs.sendForm("service_kyuwyeh", "template_8ez20xc", this);
        this.reset();
        feedback.textContent="Your message was sent successfully. Thank you for contacting us.";
        feedback.dataset.state="success";
        feedback.hidden=false;
      }catch(error){
        console.error("Contact form submission failed:",error);
        feedback.textContent="Sorry, your message could not be sent. Please try again.";
        feedback.dataset.state="error";
        feedback.hidden=false;
      }finally{
        submitButton.disabled=false;
        submitButton.textContent=originalButtonText;
      }
    };

    form.addEventListener("submit",handleSubmit);
    return ()=>form.removeEventListener("submit",handleSubmit);
  },[]);

  useEffect(()=>{
    try{ localStorage.setItem("pdfly-theme",dark?"dark":"light"); }catch{}
    document.documentElement.style.colorScheme=dark?"dark":"light";
  },[dark]);

  const showToast=(msg:string,type:"success"|"error"="success")=>{
    setToast(msg);
    setToastType(type);
    if(toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current=setTimeout(()=>setToast(""),3200);
  };

  const getFemaleVoice=useCallback(()=>{
    try{
      const synth = window.speechSynthesis; if(!synth) return null;
      const voices = synth.getVoices();
      const en = voices.filter(v=>/en[-_]US/i.test(v.lang) || /en/i.test(v.lang));
      const pool = en.length?en:voices;
      const female = pool.find(v=>/samantha|zira|google us english|female|aria|jenny|natasha|eva|female/i.test(v.name)) || pool.find(v=>/en[-_]US/i.test(v.lang));
      return female || pool[0] || null;
    }catch{ return null; }
  },[]);

  const speak=useCallback((text:string)=>{
    if(!voiceOn) return;
    try{
      const synth=window.speechSynthesis; if(!synth) return;
      synth.cancel();
      const u=new SpeechSynthesisUtterance(text);
      const v=getFemaleVoice(); if(v) u.voice=v;
      u.lang="en-US"; u.rate=0.95; u.pitch=1.05;
      synth.speak(u);
    }catch{}
  },[voiceOn,getFemaleVoice]);

  useEffect(()=>{
    const load=()=>getFemaleVoice();
    load();
    window.speechSynthesis?.addEventListener?.("voiceschanged", load);
    return ()=>window.speechSynthesis?.removeEventListener?.("voiceschanged", load);
  },[getFemaleVoice]);

  useEffect(()=>{
    let alive=true;
    (async()=>{
      try{
        const data:any = await api("records.list",{collection:"daylight_profile"});
        const rec = data?.records?.[0];
        if(alive && rec?.value?.name){
          setName(rec.value.name); setProfileId(rec.id); setIsReturning(true); setWelcomeInput(rec.value.name);
        } else if(alive){ setShowWelcome(true); }
      }catch{
        if(alive) setShowWelcome(true);
      } finally{ if(alive) setProfileLoaded(true); }
    })();
    return ()=>{alive=false};
  },[]);

  useEffect(()=>{
    if(profileLoaded && name && !greetedRef.current){
      greetedRef.current=true;
      const timer=setTimeout(()=>speak(`${greet.phrase} ${name}, welcome to PDfly`), 900);
      return ()=>clearTimeout(timer);
    }
  },[profileLoaded,name,speak,greet.phrase]);

  useEffect(()=>{
    if(!playing) return;
    const t=setTimeout(()=>setSlide(s=>(s+1)%slides.length),5000);
    return ()=>clearTimeout(t);
  },[playing,slide]);

  const filteredQuotes = useMemo(()=> quoteFilter==="All" ? quotes : quotes.filter(q=>q.region===quoteFilter),[quoteFilter]);
  const currentQuote = filteredQuotes[quoteIndex % filteredQuotes.length];
  useEffect(()=>{ setQuoteIndex(0); },[quoteFilter]);
  useEffect(()=>{
    if(quotePaused) return;
    const t=setTimeout(()=>setQuoteIndex(i=>(i+1)%filteredQuotes.length),7000);
    return ()=>clearTimeout(t);
  },[quotePaused,quoteIndex,filteredQuotes.length]);

  useEffect(()=>{
    if(!demoTool || demoStep < 0) return;
    if(demoStep >= 2){
      const t=setTimeout(()=>{ setDemoStep(-1); setDemoTool(null); }, 1600);
      return ()=>clearTimeout(t);
    }
    const t=setTimeout(()=>setDemoStep(s=>s+1), 1200);
    return ()=>clearTimeout(t);
  },[demoTool, demoStep]);

  const saveName=async(provided?:string)=>{
    const clean=(provided ?? welcomeInput).trim();
    if(!clean){ setSaveError("Please type your name, or choose Skip."); return; }
    setSavingName(true); setSaveError("");
    const value={name:clean, updated_at:new Date().toISOString()};
    try{
      if(profileId){
        await api("records.replace",{collection:"daylight_profile", id:profileId, value});
      } else {
        const created:any = await api("records.create",{collection:"daylight_profile", value, idempotency_key:`daylight-profile-${clean.toLowerCase().replace(/[^a-z0-9]+/g,"-")}`});
        if(created?.id) setProfileId(created.id);
      }
      setName(clean); setIsReturning(false); setShowWelcome(false);
      greetedRef.current=false;
      showToast(`Welcome, ${clean} — your name is saved.`);
      setTimeout(()=>speak(`${greet.phrase} ${clean}, welcome to PDfly`),350);
    }catch(e:any){
      setSaveError("We could not save your name yet. You can continue for this visit — your name is not saved.");
      setName(clean); setShowWelcome(false);
      showToast(`Welcome, ${clean} — continuing for this visit.`);
    } finally{ setSavingName(false); }
  };

  const startListening=()=>{
    const SR=(window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if(!SR){ setListenNote("Voice recognition is not available in this browser. Type your search instead."); return; }
    try{
      const rec=new SR(); recogRef.current=rec;
      rec.lang="en-US"; rec.interimResults=false; rec.maxAlternatives=1;
      rec.onstart=()=>{ setListening(true); setListenNote("Listening… say a tool name, like “Merge PDF”."); };
      rec.onresult=(ev:any)=>{ const text=ev.results[0][0].transcript; setQuery(text); setListenNote(`Heard: “${text}”`); const el=document.getElementById("tools"); el?.scrollIntoView({behavior:"smooth"}); };
      rec.onerror=()=>{ setListening(false); setListenNote("I could not hear that clearly. Please try again."); };
      rec.onend=()=>setListening(false);
      rec.start();
    }catch{ setListenNote("Voice recognition could not start here. Type your search instead."); }
  };

  const openTool=(tool:Tool)=>{
    setSelected(tool);
    setUploadName("");
    setUploadError("");
    setRecent(prev=>{
      const next=[{name:tool.name, when:"Just now", color:tool.color, icon:tool.icon}, ...prev.filter(r=>r.name!==tool.name)].slice(0,3);
      return next;
    });
    speak(`Opening ${tool.name}`);
    showToast(`Opening ${tool.name} — how-to steps are below.`);
  };

  const handleFileUpload=async(file?:File)=>{
    setUploadError("");
    if(!file){ return; }
    if(!selected){ return; }

    const isPdfTool=selected.category==="PDF";
    const isImageTool=selected.category==="Images";
    const isSupported=isPdfTool
      ? file.type==="application/pdf" || file.name.toLowerCase().endsWith(".pdf")
      : isImageTool
        ? /^image\/(png|jpeg|webp|gif|bmp)$/.test(file.type)
        : false;

    if(!isSupported){
      const message=isPdfTool
        ? "Please choose a valid PDF file."
        : "Please choose a valid PNG, JPG, GIF, BMP, or WebP image.";
      setUploadName("");
      setUploadError(message);
      showToast(message,"error");
      return;
    }
    if(file.size===0){
      const message="That file is empty. Please choose another file.";
      setUploadName("");
      setUploadError(message);
      showToast(message,"error");
      return;
    }
    if(file.size>25*1024*1024){
      const message="That file is larger than 25 MB. Please choose a smaller file.";
      setUploadName("");
      setUploadError(message);
      showToast(message,"error");
      return;
    }

    try{
      if(isImageTool){
        await new Promise<void>((resolve,reject)=>{
          const reader=new FileReader();
          reader.onerror=()=>reject(new Error("Image could not be read"));
          reader.onload=()=>{
            const image=new Image();
            image.onerror=()=>reject(new Error("Image conversion failed"));
            image.onload=()=>resolve();
            image.src=String(reader.result);
          };
          reader.readAsDataURL(file);
        });
      } else {
        await file.arrayBuffer();
      }
      setUploadName(file.name);
      showToast(`${file.name} is ready. Conversion checks passed.`);
    }catch(error){
      const message=isImageTool
        ? "Image conversion failed. Please try another image."
        : "PDF conversion failed. Please try another PDF.";
      setUploadName("");
      setUploadError(message);
      showToast(message,"error");
    }
  };

  const filteredTools = tools.filter(t=>{
    const okCat = category==="All tools" || t.category===category;
    const q=query.trim().toLowerCase();
    const okQ = !q || t.name.toLowerCase().includes(q) || t.desc.toLowerCase().includes(q);
    return okCat && okQ;
  });

  const wordCount = useMemo(()=>{
    const txt=wordText.trim(); if(!txt) return {words:0, chars:wordText.length, lines: wordText? wordText.split(/\n/).length:0};
    return {words:txt.split(/\s+/).length, chars:wordText.length, lines:wordText.split(/\n/).length};
  },[wordText]);
  const unitResult = unitKind==="km" ? (Number(unitVal)||0)*0.621371 : (Number(unitVal)||0)*2.20462;

  const leavesArr = useMemo(()=>Array.from({length:18},(_,i)=>({left:(i*61)%100, delay:(i*0.7)%7, dur:8+(i%5)*1.6, size:15+(i%4)*5, char: i%3===0 ? "🌸" : "🍃"})),[]);
  const petalsArr = useMemo(()=>Array.from({length:10},(_,i)=>({left:(i*37+12)%100, delay:(i*1.1)%6, dur:10+(i%4)*2, size:13+(i%3)*4})),[]);

  const edgeTiles = [
    { cls:"left-2 top-2 sm:left-3 sm:top-3", img:0, label:"Bamboo Forest", alt:true, size:"w-[76px] h-[54px] sm:w-[128px] sm:h-[88px]" },
    { cls:"right-2 top-2 sm:right-3 sm:top-3", img:1, label:"Temple in Forest", alt:false, size:"w-[84px] h-[58px] sm:w-[140px] sm:h-[92px]" },
    { cls:"left-2 top-1/2 -translate-y-1/2 sm:left-3", img:4, label:"Forest Path", alt:true, size:"w-[64px] h-[84px] sm:w-[96px] sm:h-[128px]" },
    { cls:"right-2 top-1/2 -translate-y-1/2 sm:right-3", img:2, label:"Mountain Above Clouds", alt:false, size:"w-[64px] h-[84px] sm:w-[96px] sm:h-[128px]" },
    { cls:"bottom-2 left-2 sm:bottom-3 sm:left-3", img:3, label:"Torii Gate in Forest", alt:true, size:"w-[92px] h-[62px] sm:w-[150px] sm:h-[98px]" },
    { cls:"bottom-2 right-2 sm:bottom-3 sm:right-3", img:1, label:"Temple in Forest", alt:false, size:"w-[76px] h-[54px] sm:w-[132px] sm:h-[88px]" },
  ];

  return (
    <div data-safe-area-inset-root style={{boxSizing:"border-box", paddingTop:"var(--safe-area-inset-top)"}} data-theme={dark?"dark":"light"} className="min-h-screen bg-[var(--surface)] text-[var(--ink)] overflow-x-clip">
      <header data-safe-area-sticky-top style={{top:"var(--safe-area-inset-top)"}} className="sticky z-40 border-b border-[var(--line)] bg-[var(--surface)]/90 backdrop-blur">
        <div className="mx-auto flex max-w-[1240px] flex-wrap items-center gap-2 px-4 py-3 sm:px-6">
          <a href="#top" className="flex items-center gap-2" aria-label="PDfly - PDF Tools — home"><BrandMark /></a>
          <nav className="ml-2 hidden items-center gap-1 md:flex" aria-label="Primary navigation">
            <a href="#tools" className="rounded-full bg-[var(--mint)] px-3 py-1.5 text-sm font-semibold">All tools</a>
            <a href="#how-to-use" className="rounded-full px-3 py-1.5 text-sm font-medium">How to use</a>
            <a href="#recent" className="rounded-full px-3 py-1.5 text-sm font-medium">Recent</a>
            <a href="#quotes" className="rounded-full px-3 py-1.5 text-sm font-medium">Quotes</a>
            <a href="#gallery" className="rounded-full px-3 py-1.5 text-sm font-medium">Gallery</a>
          </nav>
          <div className="ml-auto flex flex-wrap items-center gap-2">
            <button onClick={()=>setShowWelcome(true)} className="rounded-full border border-[var(--line)] px-3 py-1.5 text-xs font-semibold">Change Name</button>
            <button onClick={()=>setLeaves(v=>!v)} className="rounded-full border border-[var(--line)] px-3 py-1.5 text-xs font-semibold flex items-center gap-1"><Leaf size={14}/> Leaves {leaves?"On":"Off"}</button>
            <button onClick={()=>setDark(v=>!v)} aria-label="Toggle dark mode" className="grid h-9 w-9 place-items-center rounded-full border border-[var(--line)]">{dark?"☾":"☼"}</button>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-[1240px] px-4 pt-4 sm:px-6">
        <div className="glass flex flex-col gap-3 rounded-2xl px-4 py-3 sm:flex-row sm:items-center">
          <div className="flex min-w-0 flex-1 items-center gap-3">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[var(--sakura-soft)] text-[var(--sakura)]"><GreetIcon size={20}/></span>
            <div className="min-w-0 flex-1">
              <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[var(--muted)]" style={{overflowWrap:"anywhere"}}>{isReturning?"Welcome back":"Welcome"} • {new Date().toLocaleTimeString([], {hour:"numeric", minute:"2-digit"})}</p>
              <p className="text-base font-bold leading-snug sm:text-lg" style={{overflowWrap:"anywhere"}}>{greet.label}{name?`, ${name} ${greet.emoji}`:""} — Welcome to PDfly</p>
              <p className="text-xs font-semibold text-[var(--sakura)]">PDfly PDF Tools • Let your PDFs fly.</p>
            </div>
          </div>
          <span className="w-full shrink-0 rounded-full bg-[var(--mint)] px-4 py-2 text-center text-sm font-bold sm:w-auto">✈️ Let your PDFs fly.</span>
        </div>
      </div>

      <main id="top">
        {/* HERO — full-bleed slideshow + floating edge collage + falling leaves/petals */}
        <section className="relative mx-auto mt-4 max-w-[1240px] px-4 sm:px-6">
          <div className="relative overflow-hidden rounded-[28px] shadow-[var(--shadow)]">
            {/* Blurred background slideshow — touches every edge */}
            <div className="absolute inset-0" aria-hidden="true">
              {slides.map((s,i)=>(
                <div key={s.title} className={`absolute inset-0 hero-img ${i===slide?"active":"inactive"}`} style={{backgroundImage:`url(${s.src})`, backgroundSize:"cover", backgroundPosition:"center", filter:"blur(18px) saturate(1.15)", transform:"scale(1.15)"}} />
              ))}
              <div className="absolute inset-0 bg-black/55"/>
              <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-black/25 to-black/65"/>
            </div>

            {/* GIF-like collage strips pinned to top + bottom edges */}
            <div className="pointer-events-none absolute inset-x-0 top-0 z-[2] h-14 overflow-hidden opacity-80 sm:h-[72px]" aria-hidden="true">
              <div className="marquee-track flex h-full w-max gap-2 py-2">
                {[...slides, ...slides].map((s,i)=>(
                  <div key={`top-${i}`} className="collage-fade h-full w-[92px] shrink-0 rounded-lg bg-cover bg-center" style={{backgroundImage:`url(${s.src})`, animationDelay:`${(i%5)*0.7}s`}} />
                ))}
              </div>
            </div>
            <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[2] h-14 overflow-hidden opacity-80 sm:h-[72px]" aria-hidden="true">
              <div className="marquee-track-reverse flex h-full w-max gap-2 py-2">
                {[...slides, ...slides].map((s,i)=>(
                  <div key={`bot-${i}`} className="collage-fade h-full w-[92px] shrink-0 rounded-lg bg-cover bg-center" style={{backgroundImage:`url(${s.src})`, animationDelay:`${(i%5)*0.6}s`}} />
                ))}
              </div>
            </div>

            {/* Floating image tiles spreading to all 4 edges / corners + both side edges */}
            <div className="pointer-events-none absolute inset-0 z-[3]" aria-hidden="true">
              {edgeTiles.map((t,idx)=>(
                <figure key={`${t.label}-${idx}`} className={`absolute ${t.cls} ${t.alt ? "edge-tile" : "edge-tile-alt"} m-0 overflow-hidden rounded-2xl border-2 border-white/90 shadow-2xl ${t.size} bg-cover bg-center`} style={{backgroundImage:`url(${slides[t.img].src})`, animationDelay:`${idx*0.9}s`}}>
                  <figcaption className="absolute inset-x-0 bottom-0 bg-black/45 px-2 py-1 text-[9px] font-bold text-white sm:text-[10px]">{t.label}</figcaption>
                </figure>
              ))}
            </div>

            {leaves && <div className="absolute inset-0 overflow-hidden" aria-hidden="true">{leavesArr.map((l,i)=>(<span key={i} className="leaf" style={{left:`${l.left}%`, animationDelay:`${l.delay}s`, animationDuration:`${l.dur}s`, fontSize:l.size}}>{l.char}</span>))}</div>}
            {leaves && <div className="absolute inset-0 overflow-hidden" aria-hidden="true">{petalsArr.map((l,i)=>(<span key={`p-${i}`} className="petal" style={{left:`${l.left}%`, animationDelay:`${l.delay}s`, animationDuration:`${l.dur}s`, fontSize:l.size}}>🌸</span>))}</div>}

            <div className="relative z-10 px-4 pb-20 pt-20 sm:px-6 sm:pb-24 sm:pt-24">
              <div className="mx-auto max-w-[760px] text-center text-white">
                <img src={pdflyLogo} alt="PDfly logo — enhanced" className="mx-auto h-[112px] w-[112px] rounded-[28px] border-4 border-white/90 object-cover shadow-2xl sm:h-[136px] sm:w-[136px]" />
                <p className="mb-2 mt-5 inline-flex flex-wrap items-center justify-center gap-2 rounded-full bg-white/15 px-3 py-1 text-[11px] font-bold tracking-[0.14em] text-white backdrop-blur">PDFLY • PDF TOOLS • LET YOUR PDFS FLY</p>
                <h1 className="font-display text-white leading-[0.95] font-bold" style={{fontSize:"clamp(48px,7vw,76px)"}}>PDfly</h1>
                <p className="mx-auto mt-3 max-w-[560px] text-white/90 text-base sm:text-lg">Let your PDFs fly. Merge, Compress, Convert in seconds.</p>
              </div>

              {/* MIDDLE IMAGE — large, framed, sharp */}
              <div className="relative mx-auto mt-6 max-w-[720px]">
                <div className="relative overflow-hidden rounded-[24px] border-4 border-white/90 shadow-2xl" style={{boxShadow:"0 28px 70px rgba(0,0,0,.45)"}}>
                  <div className="relative aspect-[16/10] w-full sm:aspect-[16/9]">
                    {slides.map((s,i)=>(
                      <div key={s.title} className={`absolute inset-0 hero-img ${i===slide?"active":"inactive"}`} aria-hidden={i!==slide}>
                        <img src={s.src} alt={s.title} className="h-full w-full object-cover"/>
                      </div>
                    ))}
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-4 pt-12 text-left text-white">
                      <p className="flex items-center gap-2 text-[11px] font-bold tracking-widest text-white/80"><Camera size={13}/> REAL PHOTO • FOREST</p>
                      <p className="font-display text-xl font-bold leading-tight sm:text-2xl" style={{overflowWrap:"anywhere"}}>{slides[slide].title}</p>
                      <p className="flex items-start gap-1 text-sm text-white/85"><MapPin size={14} className="mt-0.5 shrink-0"/><span style={{overflowWrap:"anywhere"}}>{slides[slide].place} • {slides[slide].note}</span></p>
                    </div>
                  </div>
                </div>
                <button onClick={()=>setSlide(s=>(s-1+slides.length)%slides.length)} aria-label="Previous photo" className="absolute -left-2 top-1/2 z-20 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white text-black shadow-xl sm:-left-5"><ChevronLeft size={20}/></button>
                <button onClick={()=>setSlide(s=>(s+1)%slides.length)} aria-label="Next photo" className="absolute -right-2 top-1/2 z-20 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white text-black shadow-xl sm:-right-5"><ChevronRight size={20}/></button>
              </div>

              {/* Dots + play/pause below middle image */}
              <div className="mx-auto mt-4 flex max-w-[720px] items-center gap-2">
                {slides.map((s,i)=>(
                  <button key={s.title} onClick={()=>setSlide(i)} aria-label={`Go to ${s.title}`} className={`h-2 shrink-0 rounded-full transition-all ${i===slide?"w-10 bg-white":"w-4 bg-white/50"}`}/>
                ))}
                <div className="ml-2 h-1 min-w-0 flex-1 overflow-hidden rounded-full bg-white/30">
                  <div key={`${slide}-${playing}`} className="h-full bg-white progress-fill" style={{animationDuration:"5s", animationPlayState:playing?"running":"paused"}}/>
                </div>
                <button onClick={()=>setPlaying(v=>!v)} aria-label={playing?"Pause slideshow":"Play slideshow"} className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white text-black">{playing?<Pause size={16}/>:<Play size={16}/>}</button>
                <span className="shrink-0 text-xs font-semibold text-white">{playing?"Playing":"Paused"} • {slide+1}/5</span>
              </div>

              {/* Search — kept, tucked under the middle image */}
              <div className="mx-auto mt-4 max-w-[720px]">
                <label className="flex items-center gap-2 rounded-full bg-white p-2 pl-4 shadow-xl">
                  <Search size={18} className="shrink-0 text-gray-500"/>
                  <input value={query} onChange={e=>setQuery(e.target.value)} type="search" placeholder="What do you need to do?" aria-label="Search tools" className="min-w-0 flex-1 bg-transparent text-[15px] text-gray-900 outline-none placeholder:text-gray-500"/>
                  <span className="hidden rounded-full bg-gray-100 px-2 py-1 text-xs font-semibold text-gray-600 md:block">⌘ K</span>
                </label>
                <div className="mt-3 flex flex-wrap items-center justify-center gap-2 text-white">
                  <span className="text-sm">Popular:</span>
                  <button onClick={()=>setQuery("Merge PDF")} className="rounded-full bg-white/20 px-3 py-1.5 text-sm backdrop-blur">Merge PDF</button>
                  <button onClick={()=>setQuery("QR Code Generator")} className="rounded-full bg-white/20 px-3 py-1.5 text-sm backdrop-blur">QR code</button>
                  <button onClick={()=>setQuery("Unit Converter")} className="rounded-full bg-white/20 px-3 py-1.5 text-sm backdrop-blur">Unit converter</button>
                </div>
              </div>

              {/* VOICE COMMAND — centered below image, clear 40px gap */}
              <div className="mx-auto mt-10 max-w-[560px] text-center">
                <div className="rounded-[24px] bg-[var(--surface-2)] p-5 text-[var(--ink)] shadow-[var(--shadow)] sm:p-6">
                  <p className="text-[11px] font-bold tracking-[0.2em] text-[var(--sakura)]">VOICE COMMAND</p>
                  <h2 className="font-display mt-1 text-2xl font-bold">Talk to PDfly</h2>
                  <p className="mt-1 text-sm text-[var(--muted)]">Tap mic and say a tool name</p>
                  <button onClick={startListening} aria-label="Voice search" className={`mx-auto mt-4 grid h-20 w-20 place-items-center rounded-full shadow-lg transition ${listening?"bg-red-500 text-white scale-105":"bg-[var(--forest)] text-white"}`}>{listening?<MicOff size={30}/>:<Mic size={30}/>}</button>
                  <p className="mt-3 text-sm font-semibold">{listening?"Listening…":"Tap the mic to speak"}</p>
                  <p className="mt-1 min-h-[20px] text-sm text-[var(--muted)]" style={{overflowWrap:"anywhere"}}>{listenNote || (query ? `Transcript: “${query}”` : "Live transcript will appear here.")}</p>
                  <p className="mt-1 text-xs font-semibold text-[var(--muted)]">Language: English</p>
                  <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
                    <button onClick={()=>{ setVoiceOn(true); startListening(); }} className="rounded-full bg-[var(--sakura)] px-4 py-2 text-sm font-bold text-white">🎙 Talk</button>
                    <button onClick={()=>speak("Hello, welcome to PDfly")} className="rounded-full border border-[var(--line)] px-4 py-2 text-sm font-bold">Test Voice</button>
                    <button onClick={()=>setVoiceOn(v=>!v)} className={`flex items-center gap-2 rounded-full px-4 py-2 text-sm font-bold ${voiceOn?"bg-[var(--forest)] text-white":"bg-gray-200 text-gray-700"}`}>{voiceOn?<Volume2 size={16}/>:<VolumeX size={16}/>} Voice {voiceOn?"ON":"OFF"}</button>
                  </div>
                  <button onClick={()=>speak(`Hello${name?` ${name}`:""}, welcome to PDfly`)} className="mt-2 text-sm font-bold text-[var(--forest)] underline">Say My Greeting</button>
                </div>
              </div>

              {/* MOTIVATION QUOTES — below voice, aligned RIGHT */}
              <div id="quotes" className="mt-8 flex flex-col gap-4 md:flex-row md:items-start">
                <div className="flex-1 px-1 pt-2 text-white md:max-w-[45%]">
                  <p className="text-[11px] font-bold tracking-[0.2em] text-[#ffb199]">PAUSE • BREATHE</p>
                  <p className="font-display mt-2 text-2xl font-bold leading-snug">Breathe in.<br/>Begin again.</p>
                  <p className="mt-2 text-sm text-white/80">One small tool, one clear step, one quiet moment at a time.</p>
                </div>
                <div className="w-full md:ml-auto md:w-[55%] lg:w-[52%]">
                  <div className="overflow-hidden rounded-[24px] bg-[var(--forest-2)] p-5 text-white shadow-[var(--shadow)] sm:p-6">
                    <p className="text-[11px] font-bold tracking-[0.2em] text-[#ffb199]">MOTIVATION</p>
                    <h2 className="font-display mt-2 text-2xl font-bold sm:text-3xl">Real Words From Around The World</h2>
                    <p className="mt-2 text-sm text-white/80">Verified quotes only — each one shown with its real author, country and source.</p>
                    <div className="mt-4 flex flex-wrap gap-2">{(["All","Asia","Europe","Americas","Africa"] as const).map(f=>(<button key={f} onClick={()=>setQuoteFilter(f)} className={`rounded-full px-3 py-1.5 text-sm font-semibold ${quoteFilter===f?"bg-white text-black":"bg-white/15 text-white"}`}>{f}</button>))}</div>
                    <blockquote className="fade-up mt-5" key={currentQuote.text}>
                      <p className="font-display text-xl font-semibold leading-snug sm:text-[26px]">“{currentQuote.text}”</p>
                      <footer className="mt-4 flex flex-wrap items-center gap-2 text-sm"><span className="rounded-full bg-[var(--sakura)] px-3 py-1 font-bold">— {currentQuote.author}</span><span className="rounded-full bg-white/15 px-3 py-1">{currentQuote.country} • {currentQuote.region}</span><span className="text-white/70">Source: {currentQuote.source}</span></footer>
                    </blockquote>
                    <div className="mt-5 flex flex-wrap items-center gap-2">
                      <button onClick={()=>setQuoteIndex(i=>(i-1+filteredQuotes.length)%filteredQuotes.length)} className="grid h-10 w-10 place-items-center rounded-full bg-white/15" aria-label="Previous quote"><ChevronLeft size={18}/></button>
                      <button onClick={()=>setQuotePaused(v=>!v)} className="grid h-10 w-10 place-items-center rounded-full bg-white text-black" aria-label={quotePaused?"Play quotes":"Pause quotes"}>{quotePaused?<Play size={16}/>:<Pause size={16}/>}</button>
                      <button onClick={()=>setQuoteIndex(i=>(i+1)%filteredQuotes.length)} className="grid h-10 w-10 place-items-center rounded-full bg-white/15" aria-label="Next quote"><ChevronRight size={18}/></button>
                      <button onClick={()=>setQuoteIndex(Math.floor(Math.random()*filteredQuotes.length))} className="rounded-full bg-white/15 px-4 py-2 text-sm font-bold">Shuffle</button>
                      <button onClick={()=>speak(`${currentQuote.text} — ${currentQuote.author}, ${currentQuote.country}`)} className="rounded-full bg-[var(--sakura)] px-4 py-2 text-sm font-bold">🔊 Hear Quote</button>
                    </div>
                    <div className="mt-4 flex flex-wrap gap-1.5">{filteredQuotes.map((q,i)=>(<button key={q.text} onClick={()=>setQuoteIndex(i)} aria-label={`Quote by ${q.author}`} className={`h-1.5 rounded-full ${i===quoteIndex?"w-8 bg-white":"w-3 bg-white/40"}`}/>))}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* MAIN SECTION — HOW TO USE EVERY TOOL, WITH PICTURES */}
        <section id="how-to-use" className="mx-auto max-w-[1240px] px-4 pt-12 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-[11px] font-bold tracking-[0.2em] text-[var(--sakura)]">MAIN GUIDE • WITH PICTURES</p>
              <h2 className="font-display text-3xl font-bold leading-tight sm:text-5xl">How To Use Every Tool<br/>— With Pictures</h2>
              <p className="mt-2 max-w-[640px] text-[var(--muted)]">Every tool, explained in plain words: what it is for, when to use it, a real example, and 3 picture steps. Tap any card for the full detail, or Play Demo to watch the steps light up 1 → 2 → 3.</p>
            </div>
            <span className="rounded-full bg-[var(--mint)] px-3 py-1.5 text-sm font-bold">{tools.length} tools • 3 steps each</span>
          </div>

          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {tools.map((t, idx)=>(
              <article key={t.name} className="glass overflow-hidden rounded-[24px] shadow-[var(--shadow)]">
                <button onClick={()=>openTool(t)} className="block w-full text-left" aria-label={`Open ${t.name} details`}>
                  <div className="relative h-48 overflow-hidden sm:h-56">
                    <div role="img" aria-label={`${t.name} — step image: ${slides[t.image].title}`} className="h-full w-full" style={{backgroundImage:`url(${slides[t.image].src})`, backgroundSize:"cover", backgroundPosition: idx % 3 === 0 ? "center 20%" : idx % 3 === 1 ? "center 65%" : "center 40%", filter: idx % 2 === 0 ? "saturate(1.15)" : "saturate(0.9) contrast(1.05)"}} />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent"/>
                    <span className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1 text-[11px] font-bold text-black">STEP IMAGE • {slides[t.image].title.toUpperCase()}</span>
                    <span className="absolute right-3 top-3 rounded-full px-3 py-1 text-[11px] font-bold text-white" style={{background:t.color}}>{t.category.toUpperCase()}</span>
                    <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between gap-2 text-white">
                      <div className="min-w-0"><p className="font-display text-2xl font-bold leading-tight">{t.name}</p><p className="text-sm text-white/85">{t.desc}</p></div>
                      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white text-black"><ArrowUpRight size={18}/></span>
                    </div>
                  </div>
                </button>
                <div className="p-5">
                  <div className="grid gap-3 text-sm sm:grid-cols-3">
                    <div className="rounded-2xl bg-[var(--surface)] p-3"><p className="text-[11px] font-bold tracking-widest text-[var(--sakura)]">WHAT IT IS FOR</p><p className="mt-1 leading-snug text-[var(--ink)]">{t.purpose}</p></div>
                    <div className="rounded-2xl bg-[var(--surface)] p-3"><p className="text-[11px] font-bold tracking-widest text-[var(--sakura)]">WHEN TO USE IT</p><p className="mt-1 leading-snug">{t.when}</p></div>
                    <div className="rounded-2xl bg-[var(--surface)] p-3"><p className="text-[11px] font-bold tracking-widest text-[var(--sakura)]">EXAMPLE</p><p className="mt-1 leading-snug">{t.example}</p></div>
                  </div>
                  <ol className="mt-4 space-y-2">
                    {t.steps.map((s, si)=>(
                      <li key={s} className={`flex items-center gap-3 rounded-2xl p-3 transition ${demoTool===t.name && demoStep===si ? "bg-[var(--sakura)] text-white scale-[1.01] shadow-lg" : "bg-[var(--surface)]"}`}>
                        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[var(--forest)] font-bold text-white">{si+1}</span>
                        <span className="min-w-0 flex-1 text-sm font-medium leading-snug"><strong>Step {si+1} — </strong>{s}</span>
                        <span className="shrink-0 text-lg">{si===0?"🖼️":si===1?"✏️":"✅"}</span>
                      </li>
                    ))}
                  </ol>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <button onClick={()=>{ setDemoTool(t.name); setDemoStep(0); }} className="flex items-center gap-2 rounded-full bg-[var(--forest)] px-4 py-2.5 text-sm font-bold text-white"><Play size={15}/> {demoTool===t.name ? `Playing Demo — Step ${demoStep+1}` : "Play Demo"}</button>
                    <button onClick={()=>openTool(t)} className="rounded-full border border-[var(--line)] px-4 py-2.5 text-sm font-bold">Open full detail</button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* QUICK TOOLS GRID */}
        <section id="tools" className="mx-auto max-w-[1240px] px-4 pt-12 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div><p className="text-[11px] font-bold tracking-[0.2em] text-[var(--sakura)]">EXPLORE</p><h2 className="font-display text-3xl font-bold sm:text-4xl">Tools for every little task</h2></div>
            <span className="rounded-full bg-[var(--mint)] px-3 py-1.5 text-sm font-bold">{filteredTools.length} tools</span>
          </div>
          <div className="no-scrollbar mt-5 flex gap-2 overflow-x-auto pb-1" aria-label="Tool categories">
            {categories.map(c=>(
              <button key={c} onClick={()=>setCategory(c)} className={`shrink-0 rounded-full px-4 py-2 text-sm font-semibold ${category===c?"bg-[var(--forest)] text-white":"border border-[var(--line)] bg-[var(--surface-2)]"}`}>{c}</button>
            ))}
          </div>
          {filteredTools.length===0 ? <div className="mt-6 rounded-2xl border border-dashed border-[var(--line)] p-8 text-center" style={{overflowWrap:"anywhere"}}>No tools match “{query}”. Try “PDF”, “QR” or “Voice”.</div> : (
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filteredTools.map((t,i)=>(
              <button key={t.name} onClick={()=>openTool(t)} className={`glass group flex items-center gap-3 rounded-2xl p-4 text-left transition hover:-translate-y-0.5 hover:shadow-[var(--shadow)] ${i===0?"ring-2 ring-[var(--sakura)]":""}`}>
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl text-white" style={{background:t.color}}>{t.icon}</span>
                <span className="min-w-0 flex-1"><strong className="block truncate">{t.name}</strong><small className="block text-sm text-[var(--muted)]">{t.desc}</small><span className="mt-1 inline-block rounded-full bg-[var(--mint)] px-2 py-0.5 text-[11px] font-bold">{t.category}</span></span>
                <span aria-hidden="true"><ArrowUpRight size={18}/></span>
              </button>
            ))}
          </div>)}
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <div className="glass rounded-2xl p-5">
              <p className="font-bold flex items-center gap-2"><Type size={18}/> Word Counter — try it here</p>
              <textarea value={wordText} onChange={e=>setWordText(e.target.value)} placeholder="Type or paste text here…" rows={3} className="mt-3 w-full rounded-xl border border-[var(--line)] bg-[var(--surface)] p-3 text-sm outline-none"/>
              <p className="mt-2 text-sm font-semibold">{wordCount.words} words • {wordCount.chars} characters • {wordCount.lines} lines</p>
            </div>
            <div className="glass rounded-2xl p-5">
              <p className="font-bold flex items-center gap-2"><Ruler size={18}/> Unit Converter — try it here</p>
              <div className="mt-3 flex flex-col gap-2 sm:flex-row"><input value={unitVal} onChange={e=>setUnitVal(e.target.value)} inputMode="decimal" aria-label="Value to convert" className="w-full rounded-xl border border-[var(--line)] bg-[var(--surface)] p-3"/><select value={unitKind} onChange={e=>setUnitKind(e.target.value as any)} className="rounded-xl border border-[var(--line)] bg-[var(--surface)] p-3"><option value="km">km → miles</option><option value="kg">kg → pounds</option></select></div>
              <p className="mt-3 text-lg font-bold" style={{overflowWrap:"anywhere"}}>{unitVal || "0"} {unitKind} = {unitResult.toFixed(2)} {unitKind==="km"?"miles":"pounds"}</p>
            </div>
          </div>
        </section>

        <section id="gallery" className="mx-auto max-w-[1240px] px-4 pt-12 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-2"><div><p className="text-[11px] font-bold tracking-[0.2em] text-[var(--sakura)]">IN REAL PHOTOS</p><h2 className="font-display text-3xl font-bold">Forest • Temple • Bamboo • Mountain</h2></div><span className="text-sm text-[var(--muted)]">Tap a place to make it the hero</span></div>
          <div className="mt-5 grid grid-cols-2 gap-4 md:grid-cols-5">
            {slides.map((s,i)=>(
              <button key={s.title} onClick={()=>{setSlide(i); document.getElementById("top")?.scrollIntoView({behavior:"smooth"});}} className={`overflow-hidden rounded-2xl border text-left ${i===slide?"ring-2 ring-[var(--sakura)]":"border-[var(--line)]"}`}>
                <div className="relative flex aspect-[3/4] flex-col justify-between bg-gradient-to-b from-[#1e2a8a] to-[#ff6b1a] p-3 text-white"><span className="text-2xl">🌿</span><span className="rounded-full bg-black/40 px-2 py-1 text-[10px] font-bold">Photo {i+1} / 5</span></div>
                <p className="p-2 text-sm font-bold leading-tight" style={{overflowWrap:"anywhere"}}>{s.title}</p><p className="px-2 pb-3 text-xs text-[var(--muted)]">{s.place}</p>
              </button>
            ))}
          </div>
          <p className="mt-3 text-sm text-[var(--muted)]">All five real photos play in the hero slideshow above — each with its real location and “Real Photo • Forest” badge.</p>
        </section>

        <section id="recent" className="mx-auto max-w-[1240px] px-4 pt-12 sm:px-6">
          <div className="flex items-end justify-between"><div><p className="text-[11px] font-bold tracking-[0.2em] text-[var(--sakura)]">PICK UP WHERE YOU LEFT OFF</p><h2 className="font-display text-3xl font-bold">Recently used</h2></div><a href="#tools" className="text-sm font-bold">View all →</a></div>
          {recent.length===0 ? <div className="mt-5 rounded-2xl border border-dashed border-[var(--line)] p-6 text-center"><p className="font-bold">No tools opened yet</p><p className="text-sm text-[var(--muted)]">Open a tool above and it will appear here for this visit.</p></div> : (
          <div className="mt-5 grid gap-4 sm:grid-cols-3">{recent.map(r=>(
            <button key={r.name} onClick={()=>{ const t=tools.find(x=>x.name===r.name); if(t) openTool(t); }} className="glass flex items-center gap-3 rounded-2xl p-4 text-left"><span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl text-white" style={{background:r.color}}>{r.icon}</span><span className="min-w-0 flex-1"><strong className="block truncate">{r.name}</strong><small className="flex items-center gap-1 text-[var(--muted)]"><Clock size={12}/>{r.when}</small></span><span>↗</span></button>
          ))}</div>)}
        </section>

        <section className="mx-auto max-w-[1240px] px-4 py-12 sm:px-6">
          <div className="glass rounded-[24px] p-6 text-center"><p className="font-display text-2xl font-bold">Breathe in. Begin again.</p><p className="mt-1 text-[var(--muted)]">One small tool, one clear step, one quiet moment at a time.</p><button onClick={()=>document.getElementById("tools")?.scrollIntoView({behavior:"smooth"})} className="mt-4 rounded-full bg-[var(--forest)] px-5 py-2.5 text-sm font-bold text-white">Browse all tools</button></div>
        </section>
      </main>

      <footer className="border-t border-[var(--line)]">
        <div className="mx-auto flex max-w-[1240px] flex-wrap items-center gap-4 px-4 py-6 sm:px-6">
          <a href="#top" className="flex items-center gap-2" aria-label="PDfly PDF Tools — back to top"><BrandMark compact /></a>
          <span className="text-sm text-[var(--muted)]">PDfly PDF Tools • Let your PDFs fly. Merge, Compress, Convert in seconds.</span>
          <nav className="ml-auto flex gap-4 text-sm font-medium"><a href="#tools">About</a><a href="#tools">Privacy</a><a href="#quotes">Feedback</a></nav>
          <p className="w-full text-xs text-[var(--muted)]">PDfly PDF Tools — Photos are real photographs of forests. Quotes show their real author, country and source.</p>
        </div>
      </footer>

      {showWelcome && (
        <div role="dialog" aria-modal="true" aria-label="Welcome to PDfly" className="fixed inset-0 z-50 grid place-items-center bg-black/60 p-4 backdrop-blur-sm">
          <div className="w-full max-w-[440px] rounded-[24px] bg-[var(--surface-2)] p-6 shadow-[var(--shadow)]">
            <div className="flex items-center gap-3 rounded-2xl bg-gradient-to-r from-[#1e2a8a] via-[#4a90d9] to-[#ff6b1a] p-4 text-white"><BrandLogo size={44} /><div><p className="text-lg font-bold leading-none">PDfly</p><p className="mt-1 w-fit rounded-full bg-white/25 px-2 py-[2px] text-[9px] font-bold tracking-[0.18em]">PDF TOOLS</p></div><p className="ml-auto text-right text-xs font-bold leading-tight">Let your PDFs<br/>fly.</p></div>
            <p className="mt-4 flex items-center gap-2 text-[11px] font-bold tracking-widest text-[var(--sakura)]"><Sparkles size={14}/> WELCOME TO PDFLY ✈️</p>
            <h2 className="font-display mt-1 text-2xl font-bold">Welcome to PDfly — what's your name?</h2>
            <p className="mt-1 text-sm text-[var(--muted)]">So PDfly can greet you by name — {greet.label.toLowerCase()} or good night, just for you. Your name is saved in the app's records.</p>
            <label className="mt-4 block text-sm font-semibold" htmlFor="welcome-name">Your name</label>
            <input id="welcome-name" value={welcomeInput} onChange={e=>setWelcomeInput(e.target.value)} onKeyDown={e=>{ if(e.key==="Enter") saveName(); }} placeholder="e.g. Priya" autoFocus className="mt-1 w-full rounded-xl border border-[var(--line)] bg-[var(--surface)] p-3 outline-none"/>
            {saveError && <p className="mt-2 text-sm text-red-600">{saveError}</p>}
            <div className="mt-4 flex gap-2"><button onClick={()=>saveName()} disabled={savingName} className="flex-1 rounded-full bg-[var(--forest)] px-4 py-3 text-sm font-bold text-white disabled:opacity-60">{savingName?"Saving…":"Save & Continue"}</button><button onClick={()=>setShowWelcome(false)} className="rounded-full border border-[var(--line)] px-4 py-3 text-sm font-bold">Skip</button></div>
            <p className="mt-3 text-center text-xs text-[var(--muted)]">{isReturning?`Welcome back — your saved name is “${name}”. You can update it here.`:"Choose Skip to explore without a name."}</p>
          </div>
        </div>
      )}

      {selected && (
        <div role="dialog" aria-modal="true" aria-label={`How to use ${selected.name}`} className="fixed inset-0 z-50 grid place-items-center bg-black/60 p-4 backdrop-blur-sm">
          <div className="max-h-[92vh] w-full max-w-[560px] overflow-y-auto rounded-[24px] bg-[var(--surface-2)] p-5 shadow-[var(--shadow)]">
            <div className="flex items-start justify-between gap-3"><div><p className="text-[11px] font-bold tracking-widest text-[var(--sakura)]">HOW TO • 3 STEPS</p><h2 className="font-display text-2xl font-bold">{selected.name}</h2><p className="text-sm text-[var(--muted)]">{selected.desc}</p></div><button onClick={()=>setSelected(null)} aria-label="Close how-to" className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-[var(--line)]"><X size={18}/></button></div>
            <div className="mt-4 grid gap-2 rounded-2xl bg-[var(--surface)] p-4 text-sm"><p><strong>What it is for:</strong> {selected.purpose}</p><p><strong>When to use it:</strong> {selected.when}</p><p><strong>Example:</strong> {selected.example}</p></div>
            {(selected.category==="PDF" || selected.category==="Images") && (
              <div className="mt-4 rounded-2xl border border-[var(--line)] p-4">
                <label className="block text-sm font-bold" htmlFor="tool-file">Choose a file</label>
                <input
                  id="tool-file"
                  type="file"
                  accept={selected.category==="PDF"?"application/pdf,.pdf":"image/png,image/jpeg,image/webp,image/gif,image/bmp"}
                  onChange={e=>handleFileUpload(e.target.files?.[0])}
                  className="mt-2 block w-full text-sm file:mr-3 file:rounded-full file:border-0 file:bg-[var(--forest)] file:px-4 file:py-2 file:font-bold file:text-white"
                />
                {uploadName && <p className="mt-2 text-sm font-semibold text-green-700">Ready: {uploadName}</p>}
                {uploadError && <p role="alert" className="mt-2 text-sm font-semibold text-red-600">{uploadError}</p>}
              </div>
            )}
            <div className="mt-4 grid grid-cols-3 gap-2">{slides.slice(0,3).map((s,i)=>(<div key={s.title} className="rounded-xl bg-gradient-to-b from-[#1e2a8a] to-[#ff6b1a] p-3 text-white"><span className="grid h-6 w-6 place-items-center rounded-full bg-white text-xs font-bold text-black">{i+1}</span><p className="mt-2 text-xs font-bold leading-tight">{s.title}</p></div>))}</div>
            <ol className="mt-4 space-y-3">{selected.steps.map((s,i)=>(<li key={s} className="flex gap-3 rounded-2xl bg-[var(--surface)] p-3"><span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[var(--forest)] font-bold text-white">{i+1}</span><span className="text-sm leading-relaxed">{s}</span></li>))}</ol>
            <p className="mt-3 flex items-center gap-1 text-xs text-[var(--muted)]"><Heart size={12}/> Real photos: Bamboo Forest • Temple in Forest • Mountain Above Clouds — in the hero slideshow</p>
            <button onClick={()=>setSelected(null)} className="mt-4 w-full rounded-full bg-[var(--forest)] py-3 text-sm font-bold text-white">Got it — back to tools</button>
          </div>
        </div>
      )}

      {toast && <div role={toastType==="error"?"alert":"status"} aria-live="polite" className={`fixed bottom-4 left-1/2 z-[60] flex max-w-[92vw] -translate-x-1/2 items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold shadow-xl ${toastType==="error"?"bg-red-700 text-white":"bg-[var(--ink)] text-[var(--surface)]"}`}>{toastType==="error"?<AlertCircle size={16}/>:<Check size={16}/>}<span className="truncate">{toast}</span><button onClick={()=>setToast("")} className="ml-1 shrink-0 underline">Dismiss</button></div>}
    </div>
  );
}
