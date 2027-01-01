/* KALE – sipariş sayfası görünümleri (gorunum.js)
   - Yalnızca siparis.html ana ekranında (body.hm) çalışır; diğer ekranlar ve baskı her zaman standart görünümdedir.
   - Seçim bu cihazda saklanır: localStorage "kale_gorunum_v1". Firebase'e HİÇBİR ŞEY yazmaz / okumaz.
   - Görünüm eklemek: TEMALAR'a {id, ad, font?, css} ekle; hareketli zemin isteniyorsa aynı id ile MODLAR'a bir çizim fonksiyonu ekle.
   - Kart değişkenleri: --uc durum rengi, --p yapılan % (0–100), --i kart sırası (siparis.html ocard() verir). */
(() => {
  "use strict";
  const KEY = "kale_gorunum_v1", R = document.documentElement;
  const TEMALAR = [
  {id:"cekirdek",ad:"Kahve yağmuru",css:String.raw`html[data-z=cekirdek] header{background:var(--card);backdrop-filter:none}
html[data-z=cekirdek]{background:#1a0e08;--card:#21130b;--card2:#322014;--bd:#6e4a31;--mu:#e6d0bd}
html[data-z=cekirdek] .oc{background:linear-gradient(165deg,rgba(50,30,19,.74),rgba(23,12,7,.83));border:1px solid #e0ad7a59;border-radius:20px;box-shadow:none}
html[data-z=cekirdek] .oc::before{left:auto;right:13px;top:12px;width:18px;height:26px;border-radius:50%;transform:rotate(28deg);background:radial-gradient(ellipse 5px 9px at 0 50%,#0000 82%,#0009 88% 112%,#0000 118%) 9px 0/100% 100% no-repeat,radial-gradient(ellipse at 30% 25%,#fff9,#fff0 50%),var(--uc)}
html[data-z=cekirdek] .oc .cn{padding-right:28px}
html[data-z=cekirdek] .oc .pbar i{background:linear-gradient(90deg,#7a4523,#f0bd85)}
html[data-z=cekirdek] .oc :is(.bd,.ic,.nxb){background:#120804cc;border-color:transparent}`},
  {id:"kahve",ad:"Kahve fincanı",css:String.raw`html[data-z=kahve] header{background:var(--card);backdrop-filter:none}
html[data-z=kahve]{background:radial-gradient(90% 60% at 50% 100%,#4a2a17,#1c100a 75%);background-color:#1c100a;background-attachment:fixed;--card:#21140d;--card2:#2f1d13;--bd:#5b3c28;--mu:#e0cbb4}
html[data-z=kahve] .oc{isolation:isolate;background:rgba(40,25,16,.72);border:2px solid #f2dfc4;border-top-width:1px;border-radius:10px 10px 40px 40px;box-shadow:0 10px 20px #0006;padding-bottom:20px}
html[data-z=kahve] .oc::before{left:14px;right:14px;height:5px;border-radius:0 0 5px 5px}
html[data-z=kahve] .oc::after{content:"";position:absolute;z-index:-1;left:-120px;right:0;bottom:0;height:calc(16px + var(--p,0)*.92%);background:linear-gradient(180deg,#e3bd86 0 9px,#a5703f 12px,#6d4122 34px,#3a1f10);--w:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='8'%3E%3Cpath d='M0 4Q30-3 60 4T120 4V8H0Z'/%3E%3C/svg%3E");-webkit-mask:var(--w) 0 0/120px 8px repeat-x,linear-gradient(#000,#000) 0 7px/100% 100% no-repeat;mask:var(--w) 0 0/120px 8px repeat-x,linear-gradient(#000,#000) 0 7px/100% 100% no-repeat;animation:dalga 6s linear infinite}
html[data-z=kahve] .oc .pbar{display:none}
html[data-z=kahve] .oc :is(.cn,.ps,.pnum){color:#fff6e9;text-shadow:0 1px 3px #1c100a,0 0 2px #1c100a}
html[data-z=kahve] .oc .pnum{font-size:.95rem}
html[data-z=kahve] .oc :is(.bd,.ic){background:#1c100ac7}
html[data-z=kahve] .oc .nxb{background:#1c100ad1;border-color:transparent;border-radius:10px 10px 22px 22px;color:#ffd9a0}
html[data-z=kahve] .oc .nxb.late{color:#ffa79f}
@keyframes dalga{to{transform:translateX(120px)}}`},
  {id:"balon",ad:"Kapadokya balonları",css:String.raw`html[data-z=balon] header{background:var(--card);backdrop-filter:none}
html[data-z=balon]{background:#3b3a6b;--card:#2c2a55;--card2:#3d3a70;--bd:#8078b8;--mu:#e6e0f4}
html[data-z=balon] .oc{background:linear-gradient(170deg,rgba(38,35,78,.7),rgba(28,22,56,.8));border:1px solid #ffe1c266;border-radius:24px;box-shadow:0 8px 18px #0004}
html[data-z=balon] .oc::before{left:auto;right:12px;top:10px;width:24px;height:32px;background:linear-gradient(#f3d9b0,#f3d9b0) 50% 100%/8px 6px no-repeat,radial-gradient(ellipse 12px 12px at 50% 12px,var(--uc) 97%,#0000) 0 0/100% 24px no-repeat,linear-gradient(115deg,#0000 42%,var(--uc) 43% 57%,#0000 58%) 50% 18px/24px 8px no-repeat}
html[data-z=balon] .oc .cn{padding-right:30px}
html[data-z=balon] .oc .pbar i{background:linear-gradient(90deg,#ff7e6b,#ffd88a)}
html[data-z=balon] .oc :is(.bd,.ic,.nxb){background:#17133acc;border-color:transparent}`},
  {id:"sehir",ad:"Geleceğin şehri",css:String.raw`html[data-z=sehir] header{background:var(--card);backdrop-filter:none}
html[data-z=sehir]{background:#0a0618;--card:#130b28;--card2:#20143f;--bd:#5b2f8a;--mu:#d6c8f0}
html[data-z=sehir] .oc{background:linear-gradient(170deg,rgba(21,11,44,.72),rgba(9,5,22,.82));border:1px solid #ff4fd866;border-radius:4px 18px 4px 18px;box-shadow:0 0 14px #ff4fd822,inset 0 0 20px #2de2ff14}
html[data-z=sehir] .oc::before{height:3px;right:40%;box-shadow:0 0 14px 2px var(--uc)}
html[data-z=sehir] .oc .cn{text-shadow:0 0 12px #2de2ffaa}
html[data-z=sehir] .oc .pbar i{background:linear-gradient(90deg,#ff4fd8,#2de2ff);box-shadow:0 0 10px #2de2ff88}
html[data-z=sehir] .oc :is(.bd,.ic,.nxb){background:#07041acc;border-color:transparent;border-radius:3px 10px}`},
  {id:"gosterge",ad:"Araç göstergesi",css:String.raw`html[data-z=gosterge] header{background:var(--card);backdrop-filter:none}
html[data-z=gosterge]{background:linear-gradient(45deg,#0000 50%,#ffffff0a 50%) 0 0/8px 8px,linear-gradient(-45deg,#0000 50%,#0006 50%) 0 0/8px 8px,#17181b;--card:#121316;--card2:#1e2024;--bd:#3a3d45;--mu:#c6cad2}
html[data-z=gosterge] .oc{border:1px solid #4a4e57;border-radius:20px;padding-top:112px;background:linear-gradient(180deg,#1c1e22,#0c0d0f);box-shadow:inset 0 1px 0 #ffffff2e,0 10px 18px #000a}
html[data-z=gosterge] .oc::before{left:10px;right:auto;top:10px;width:96px;height:96px;border-radius:50%;background:radial-gradient(circle,#2c2f35 0 7px,#0000 7.5px),radial-gradient(circle,#0c0d0f 0 31px,#0000 31.5px),repeating-conic-gradient(from 225deg,#fff 0 2deg,#0000 2deg 27deg),radial-gradient(circle,#0c0d0f 0 38px,#0000 38.5px),conic-gradient(from 225deg,var(--uc) calc(var(--p,0)*2.7deg),#33363d 0 270deg,#0c0d0f 0)}
html[data-z=gosterge] .oc::after{content:"";position:absolute;left:56px;top:22px;width:4px;height:36px;border-radius:3px;background:linear-gradient(#ff3b30,#ff3b30 80%,#9b1a12);transform-origin:50% 100%;--r:calc(-135deg + var(--p,0)*2.7deg);transform:translateX(0) rotate(var(--r));box-shadow:0 0 8px #ff3b3088;animation:ibre 1.6s cubic-bezier(.2,1.3,.4,1) backwards}
html[data-z=gosterge] .oc .bd{position:absolute;right:8px;top:20px;max-width:calc(100% - 115px);white-space:normal;text-align:right;background:none;padding:0;border:0;font-size:.66rem}
html[data-z=gosterge] .oc .pbar{display:none}
html[data-z=gosterge] .oc .pnum{font-size:.95rem;color:#fff}
html[data-z=gosterge] .oc :is(.ic,.nxb){background:#26292f;border-color:transparent}
@keyframes ibre{from{transform:rotate(-135deg)}}`},
  {id:"bocek",ad:"Ateşböcekleri",css:String.raw`html[data-z=bocek] header{background:var(--card);backdrop-filter:none}
html[data-z=bocek]{background:#06120f;background:#081018;--card:#0d1820;--card2:#16252f;--bd:#33505c;--mu:#c8dadd}
html[data-z=bocek] .oc{background:linear-gradient(170deg,rgba(14,28,36,.62),rgba(5,12,17,.78));border:1px solid #d8ff8a38;border-radius:22px;box-shadow:none}
html[data-z=bocek] .oc::before{left:auto;right:16px;top:18px;width:9px;height:9px;border-radius:50%;box-shadow:0 0 16px 7px color-mix(in srgb,var(--uc) 65%,transparent);animation:led 3.2s ease-in-out infinite;animation-delay:calc(var(--i)*-.7s)}
html[data-z=bocek] .oc .cn{padding-right:28px}
html[data-z=bocek] .oc .pbar i{background:linear-gradient(90deg,#7fae3a,#f4ff9c)}
html[data-z=bocek] .oc :is(.bd,.ic,.nxb){background:#050c11cc;border-color:transparent}
@keyframes led{50%{opacity:.35}}`},
  {id:"istanbul",ad:"İstanbul gün batımı",css:String.raw`html[data-z=istanbul] header{background:var(--card);backdrop-filter:none}
html[data-z=istanbul]{background:#2a1b3d;--card:#21173a;--card2:#31234f;--bd:#6b4f82;--mu:#e2d3e6}
html[data-z=istanbul] .oc{background:linear-gradient(180deg,rgba(33,22,58,.7),rgba(24,15,42,.78));border:1px solid #ffd3a659;border-radius:18px;box-shadow:0 8px 18px #0005}
html[data-z=istanbul] .oc::before{left:12px;right:12px;height:4px;border-radius:0 0 5px 5px;box-shadow:0 0 14px var(--uc)}
html[data-z=istanbul] .oc .pbar i{background:linear-gradient(90deg,#e0566b,#ffcf86)}
html[data-z=istanbul] .oc :is(.bd,.ic,.nxb){background:#140c26cc;border-color:transparent}`},
  {id:"yagmur",ad:"Camda yağmur",css:String.raw`html[data-z=yagmur] header{background:var(--card);backdrop-filter:none}
html[data-z=yagmur]{background:#0a1018;--card:#101823;--card2:#1a2533;--bd:#3a4c61;--mu:#cad6e3}
html[data-z=yagmur] .oc{background:linear-gradient(160deg,rgba(20,31,45,.66),rgba(8,14,22,.74));border:1px solid #cfe6ff40;border-radius:20px;box-shadow:inset 0 1px 0 #ffffff40}
html[data-z=yagmur] .oc::before{left:auto;right:13px;top:11px;width:19px;height:19px;border-radius:0 60% 60% 60%;transform:rotate(45deg);background:radial-gradient(circle at 62% 62%,#fff9 0 14%,var(--uc) 34%)}
html[data-z=yagmur] .oc .cn{padding-right:26px}
html[data-z=yagmur] .oc .pbar i{background:linear-gradient(90deg,#4f8fd6,#d8efff)}
html[data-z=yagmur] .oc :is(.bd,.ic,.nxb){background:#070c13c9;border-color:transparent}`},
  {id:"cark",ad:"Çarklar",css:String.raw`html[data-z=cark] header{background:var(--card);backdrop-filter:none}
html[data-z=cark]{background:#15110c;--card:#1b1610;--card2:#292118;--bd:#5f4b2c;--mu:#dccdb2}
html[data-z=cark] .oc{background:linear-gradient(160deg,rgba(43,35,25,.9),rgba(20,16,11,.92));border:2px solid #a67c3d;border-radius:12px;box-shadow:inset 0 0 0 1px #0008,0 10px 18px #0008}
html[data-z=cark] .oc::before{left:auto;right:11px;top:11px;width:26px;height:26px;border-radius:50%;background:repeating-conic-gradient(var(--uc) 0 22.5deg,#0000 0 45deg);-webkit-mask:radial-gradient(circle,#0000 22%,#000 24%);mask:radial-gradient(circle,#0000 22%,#000 24%);box-shadow:inset 0 0 0 5px var(--uc);animation:cark 9s linear infinite}
html[data-z=cark] .oc::after{content:"";position:absolute;inset:5px;pointer-events:none;background:radial-gradient(circle,#f2d08a 0 1px,#8b6227 1.5px 3px,#0000 3.5px) 0 100%/8px 8px no-repeat,radial-gradient(circle,#f2d08a 0 1px,#8b6227 1.5px 3px,#0000 3.5px) 100% 100%/8px 8px no-repeat,radial-gradient(circle,#f2d08a 0 1px,#8b6227 1.5px 3px,#0000 3.5px) 0 0/8px 8px no-repeat}
html[data-z=cark] .oc .cn{padding-right:32px;color:#ffe6b3}
html[data-z=cark] .oc .pbar i{background:linear-gradient(90deg,#8b5a22,#f5cf82)}
html[data-z=cark] .oc :is(.bd,.ic,.nxb){background:#0d0a07cc;border-color:transparent}
@keyframes cark{to{transform:rotate(360deg)}}`},
  {id:"yaprak",ad:"Sonbahar",css:String.raw`html[data-z=yaprak] header{background:var(--card);backdrop-filter:none}
html[data-z=yaprak]{background:linear-gradient(180deg,#2c1810,#140b08);background-color:#1e110c;background-attachment:fixed;--card:#24140d;--card2:#352015;--bd:#6d442a;--mu:#e6cfbb}
html[data-z=yaprak] .oc{background:linear-gradient(160deg,rgba(58,33,20,.74),rgba(29,16,10,.8));border:1px solid #ffb86b4d;border-radius:24px 6px 24px 6px;box-shadow:none}
html[data-z=yaprak] .oc::before{left:auto;right:14px;top:13px;width:22px;height:22px;border-radius:0 80% 0 80%;background:linear-gradient(45deg,#0000 47%,#0006 48% 53%,#0000 54%),var(--uc)}
html[data-z=yaprak] .oc .cn{padding-right:28px}
html[data-z=yaprak] .oc .pbar i{background:linear-gradient(90deg,#b5401e,#f6b23c)}
html[data-z=yaprak] .oc :is(.bd,.ic,.nxb){background:#150b07cc;border-color:transparent}`},
  {id:"origami",ad:"Origami",css:String.raw`html[data-z=origami] header{background:var(--card);backdrop-filter:none}
html[data-z=origami]{background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='140'%3E%3Crect width='160' height='140' fill='%231b2030'/%3E%3Cpath d='M0 0h80L40 70z' fill='%23262d44'/%3E%3Cpath d='M80 0h80l-40 70z' fill='%23222840'/%3E%3Cpath d='M80 0l40 70H40z' fill='%231a1f31'/%3E%3Cpath d='M0 0l40 70H0zM0 70h40L0 140z' fill='%23151a29'/%3E%3Cpath d='M160 0l-40 70h40z' fill='%232d3550'/%3E%3Cpath d='M40 70h80l-40 70z' fill='%232b3350'/%3E%3Cpath d='M40 70l40 70H0z' fill='%231f2539'/%3E%3Cpath d='M120 70l40 70H80z' fill='%23171c2c'/%3E%3Cpath d='M120 70h40v70z' fill='%23252c44'/%3E%3C/svg%3E") 50% 0/160px;background-color:#1b2030;--card:#1a2031;--card2:#272f47;--bd:#465075;--mu:#dde2f0}
html[data-z=origami] .oc{--d:color-mix(in srgb,var(--uc) 50%,#141828);border:0;border-radius:0;clip-path:polygon(0 0,calc(100% - 38px) 0,100% 38px,100% 100%,0 100%);background:linear-gradient(118deg,#ffffff2e 0 34%,#0000 34.3%),linear-gradient(62deg,#00000047 0 38%,#0000 38.3%),linear-gradient(-28deg,#00000038 0 30%,#0000 30.3%),linear-gradient(205deg,#ffffff1c 0 42%,#0000 42.3%),var(--d);box-shadow:none}
html[data-z=origami] .oc::before{left:auto;right:0;top:0;width:38px;height:38px;background:linear-gradient(45deg,color-mix(in srgb,var(--uc) 62%,#fff) 50%,#0000 0);filter:drop-shadow(-2px 3px 3px #0007)}
html[data-z=origami] .oc .cn{padding-right:32px}
html[data-z=origami] .oc :is(.cn,.ps,.pnum){color:#fff}
html[data-z=origami] .oc .bd{color:#fff}
html[data-z=origami] .oc :is(.bd,.ic,.nxb){background:#0e1220bd;border-color:transparent;border-radius:3px}
html[data-z=origami] .oc .pbar{background:#0e122099;border-radius:0}
html[data-z=origami] .oc .pbar i{background:#fff;border-radius:0}`},
  {id:"kaset",ad:"Kaset",css:String.raw`html[data-z=kaset] header{background:var(--card);backdrop-filter:none}
html[data-z=kaset]{background:repeating-linear-gradient(135deg,#f2a65a 0 26px,#e0694f 26px 52px,#a63d57 52px 78px,#3d2a55 78px 104px,#1f1c35 104px 190px);background-color:#1f1c35;background-attachment:fixed;--card:#1d1a30;--card2:#2b2745;--bd:#564e7d;--mu:#d8d2ea}
html[data-z=kaset] .oc{border:0;border-radius:12px;background:#24232b;box-shadow:inset 0 0 0 2px #45434f,inset 0 2px 0 3px #ffffff1c,0 10px 18px #0009;padding-top:88px}
html[data-z=kaset] .oc::before{left:10px;right:10px;top:10px;height:66px;border-radius:7px;background:linear-gradient(#f4ecdb 0 12px,var(--uc) 12px 20px,color-mix(in srgb,var(--uc) 60%,#fff) 20px 26px,#f4ecdb 26px)}
html[data-z=kaset] .oc::after{content:"";position:absolute;left:50%;top:32px;width:112px;height:34px;margin-left:-56px;border-radius:17px;border:3px solid #24232b;background:radial-gradient(circle at 17px 50%,#24232b 0 4px,#0000 4.5px),radial-gradient(circle at calc(100% - 17px) 50%,#24232b 0 4px,#0000 4.5px),repeating-conic-gradient(from var(--a) at 17px 50%,#24232b 0 20deg,#f4ecdb 0 60deg) 0 0/34px 100% no-repeat,repeating-conic-gradient(from var(--a) at 17px 50%,#24232b 0 20deg,#f4ecdb 0 60deg) 100% 0/34px 100% no-repeat,linear-gradient(90deg,#5b3a2a calc(18% + var(--p,0)*.64%),#8f8ca0 0);animation:don 4s linear infinite}
html[data-z=kaset] .oc .nxb{border-color:transparent}
html[data-z=kaset] .oc .pbar i{background:var(--uc)}
@keyframes don{to{--a:360deg}}`},
  {id:"koi",ad:"Koi havuzu",css:String.raw`html[data-z=koi] header{background:var(--card);backdrop-filter:none}
html[data-z=koi]{background:#06343b;--card:#08313a;--card2:#0e4450;--bd:#2c7480;--mu:#c8e4e6}
html[data-z=koi] .oc{background:linear-gradient(160deg,rgba(6,42,50,.62),rgba(3,26,33,.74));border:1px solid #d6fbff4d;border-radius:26px;box-shadow:inset 0 1px 0 #ffffff55,0 8px 18px #0005}
html[data-z=koi] .oc::before{left:auto;right:12px;top:12px;width:24px;height:24px;border-radius:50%;background:conic-gradient(from 200deg,#0000 0 28deg,var(--uc) 0)}
html[data-z=koi] .oc .cn{padding-right:30px}
html[data-z=koi] .oc .pbar i{background:linear-gradient(90deg,#ff7a3c,#fff)}
html[data-z=koi] .oc :is(.ps,.pnum){color:#eefbfc;text-shadow:0 0 4px #03222b,0 0 3px #03222b}
html[data-z=koi] .oc .cn{text-shadow:0 0 5px #03222b}
html[data-z=koi] .oc :is(.bd,.ic,.nxb){background:#03222bd0;border-color:transparent}`},
  {id:"mermer",ad:"Mermer ve altın",font:"Playfair+Display:wght@700;800",css:String.raw`html[data-z=mermer] header{background:var(--card);backdrop-filter:none}
html[data-z=mermer]{background:#0c0c0e;--card:#131315;--card2:#1e1e21;--bd:#5d4c28;--mu:#cfc8b8}
html[data-z=mermer] .oc{isolation:isolate;border:1.5px solid transparent;border-radius:14px;background:linear-gradient(155deg,#1f1f23,#0d0d0f) padding-box,linear-gradient(135deg,#8a6424,#f9e3a2 30%,#b98a35 52%,#fff0bd 72%,#8a6424) border-box;box-shadow:0 12px 24px #000a}
html[data-z=mermer] .oc::before{left:auto;right:12px;top:13px;width:22px;height:22px;clip-path:polygon(25% 8%,75% 8%,100% 38%,50% 100%,0 38%);background:conic-gradient(from 20deg at 50% 38%,#fff,var(--uc) 18%,color-mix(in srgb,var(--uc) 55%,#000) 38%,var(--uc) 55%,color-mix(in srgb,var(--uc) 50%,#fff) 76%,#fff)}
html[data-z=mermer] .oc::after{content:"";position:absolute;z-index:-1;inset:0;background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='260' preserveAspectRatio='none' viewBox='0 0 200 260'%3E%3Cg fill='none' stroke='%23d9ae55' stroke-linecap='round'%3E%3Cpath d='M210 30Q160 60 150 105T96 170 60 265' stroke-width='1.6' stroke-opacity='.75'/%3E%3Cpath d='M150 105Q175 130 205 138M96 170Q60 168 30 200M128 138Q120 190 140 262' stroke-width='.8' stroke-opacity='.6'/%3E%3Cpath d='M206 60Q176 84 170 118T130 210' stroke='%23fff' stroke-opacity='.16' stroke-width='3'/%3E%3C/g%3E%3C/svg%3E") 0 0/100% 100%;opacity:.6}
html[data-z=mermer] .oc:nth-child(3n+2)::after{transform:scaleX(-1)}
html[data-z=mermer] .oc:nth-child(3n)::after{transform:scaleY(-1)}
html[data-z=mermer] .oc .cn{padding-right:28px;font-family:"Playfair Display",Georgia,serif;font-size:1.2rem;color:#f7e3ae}
html[data-z=mermer] .oc .pbar{height:4px}
html[data-z=mermer] .oc .pbar i{background:linear-gradient(90deg,#a87a2c,#ffeab0)}
html[data-z=mermer] .oc :is(.bd,.ic,.nxb){background:#09090bd0;border-color:transparent}
html[data-z=mermer] .oc .nxb{border-color:#d9ae5544}`},
  {id:"zelic",ad:"Zellij",css:String.raw`html[data-z=zelic] header{background:var(--card);backdrop-filter:none}
html[data-z=zelic]{background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='88' height='88'%3E%3Crect width='88' height='88' fill='%230f4c5c'/%3E%3Cpolygon points='88.0,44.0 75.1,56.9 75.1,75.1 56.9,75.1 44.0,88.0 31.1,75.1 12.9,75.1 12.9,56.9 0.0,44.0 12.9,31.1 12.9,12.9 31.1,12.9 44.0,0.0 56.9,12.9 75.1,12.9 75.1,31.1' fill='%23123a7a' stroke='%23e7c77a' stroke-width='1.6'/%3E%3Cpolygon points='72.0,44.0 63.8,52.2 63.8,63.8 52.2,63.8 44.0,72.0 35.8,63.8 24.2,63.8 24.2,52.2 16.0,44.0 24.2,35.8 24.2,24.2 35.8,24.2 44.0,16.0 52.2,24.2 63.8,24.2 63.8,35.8' fill='%23f3ead6' stroke='%23e7c77a' stroke-width='1.6'/%3E%3Cpolygon points='61.0,44.0 56.0,49.0 56.0,56.0 49.0,56.0 44.0,61.0 39.0,56.0 32.0,56.0 32.0,49.0 27.0,44.0 32.0,39.0 32.0,32.0 39.0,32.0 44.0,27.0 49.0,32.0 56.0,32.0 56.0,39.0' fill='%23b5482f' stroke='%23e7c77a' stroke-width='1.6'/%3E%3Ccircle cx='44' cy='44' r='5' fill='%23e7c77a'/%3E%3Cpolygon points='17.0,0.0 12.0,5.0 12.0,12.0 5.0,12.0 0.0,17.0 -5.0,12.0 -12.0,12.0 -12.0,5.0 -17.0,0.0 -12.0,-5.0 -12.0,-12.0 -5.0,-12.0 -0.0,-17.0 5.0,-12.0 12.0,-12.0 12.0,-5.0' fill='%231f8a8a' stroke='%23e7c77a' stroke-width='1.6'/%3E%3Ccircle cx='0' cy='0' r='5' fill='%23f3ead6'/%3E%3Cpolygon points='17.0,88.0 12.0,93.0 12.0,100.0 5.0,100.0 0.0,105.0 -5.0,100.0 -12.0,100.0 -12.0,93.0 -17.0,88.0 -12.0,83.0 -12.0,76.0 -5.0,76.0 -0.0,71.0 5.0,76.0 12.0,76.0 12.0,83.0' fill='%231f8a8a' stroke='%23e7c77a' stroke-width='1.6'/%3E%3Ccircle cx='0' cy='88' r='5' fill='%23f3ead6'/%3E%3Cpolygon points='105.0,0.0 100.0,5.0 100.0,12.0 93.0,12.0 88.0,17.0 83.0,12.0 76.0,12.0 76.0,5.0 71.0,0.0 76.0,-5.0 76.0,-12.0 83.0,-12.0 88.0,-17.0 93.0,-12.0 100.0,-12.0 100.0,-5.0' fill='%231f8a8a' stroke='%23e7c77a' stroke-width='1.6'/%3E%3Ccircle cx='88' cy='0' r='5' fill='%23f3ead6'/%3E%3Cpolygon points='105.0,88.0 100.0,93.0 100.0,100.0 93.0,100.0 88.0,105.0 83.0,100.0 76.0,100.0 76.0,93.0 71.0,88.0 76.0,83.0 76.0,76.0 83.0,76.0 88.0,71.0 93.0,76.0 100.0,76.0 100.0,83.0' fill='%231f8a8a' stroke='%23e7c77a' stroke-width='1.6'/%3E%3Ccircle cx='88' cy='88' r='5' fill='%23f3ead6'/%3E%3C/svg%3E") 50% 0/88px;background-color:#0f4c5c;--card:#0b2530;--card2:#123644;--bd:#8d7740;--mu:#d9d2bd}
html[data-z=zelic] .oc{isolation:isolate;background:linear-gradient(165deg,#0e2f42f2,#0a1c2bf5);border:2px solid #e7c77a;border-radius:6px;box-shadow:0 0 0 3px #0a1c2b,0 0 0 4px #e7c77a,0 10px 18px #0009}
html[data-z=zelic] .oc::before{left:auto;right:9px;top:9px;width:34px;height:34px;clip-path:polygon(100.0% 50.0%,85.3% 64.6%,85.4% 85.4%,64.6% 85.3%,50.0% 100.0%,35.4% 85.3%,14.6% 85.4%,14.7% 64.6%,0.0% 50.0%,14.7% 35.4%,14.6% 14.6%,35.4% 14.7%,50.0% 0.0%,64.6% 14.7%,85.4% 14.6%,85.3% 35.4%);background:radial-gradient(circle,#0a1c2b 0 22%,#e7c77a 24% 31%,var(--uc) 33%)}
html[data-z=zelic] .oc::after{content:"";position:absolute;z-index:-1;right:-34px;bottom:-34px;width:130px;height:130px;clip-path:polygon(100.0% 50.0%,85.3% 64.6%,85.4% 85.4%,64.6% 85.3%,50.0% 100.0%,35.4% 85.3%,14.6% 85.4%,14.7% 64.6%,0.0% 50.0%,14.7% 35.4%,14.6% 14.6%,35.4% 14.7%,50.0% 0.0%,64.6% 14.7%,85.4% 14.6%,85.3% 35.4%);background:color-mix(in srgb,var(--uc) 22%,transparent)}
html[data-z=zelic] .oc .cn{padding-right:34px;color:#fff6df}
html[data-z=zelic] .oc .pbar i{background:linear-gradient(90deg,#1f9a9a,#e7c77a)}
html[data-z=zelic] .oc .nxb{background:#07141fd0;border-color:#e7c77a55;border-radius:4px}
html[data-z=zelic] .oc .bd{background:#07141fb0;border-radius:4px}`},
  {id:"mesrebiye",ad:"Meşrebiye",css:String.raw`html[data-z=mesrebiye] header{background:var(--card);backdrop-filter:none}
html[data-z=mesrebiye]{background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='44' height='44'%3E%3Cg stroke='%232b1508' stroke-width='5' fill='%233d200d'%3E%3Cpath d='M0 22H44M22 0V44' /%3E%3Cpath d='M0 0L44 44M44 0L0 44' stroke-width='3'/%3E%3Ccircle cx='22' cy='22' r='8.5' stroke-width='2'/%3E%3Ccircle cx='0' cy='0' r='7' stroke-width='2'/%3E%3Ccircle cx='44' cy='0' r='7' stroke-width='2'/%3E%3Ccircle cx='0' cy='44' r='7' stroke-width='2'/%3E%3Ccircle cx='44' cy='44' r='7' stroke-width='2'/%3E%3Ccircle cx='0' cy='22' r='4.5' stroke-width='1'/%3E%3Ccircle cx='44' cy='22' r='4.5' stroke-width='1'/%3E%3Ccircle cx='22' cy='0' r='4.5' stroke-width='1'/%3E%3Ccircle cx='22' cy='44' r='4.5' stroke-width='1'/%3E%3C/g%3E%3C/svg%3E") 50% 0/44px,radial-gradient(60% 45% at 50% 38%,#ffcf73,#d9812b 45%,#5d2a0c 100%);background-color:#8a4715;background-attachment:fixed;--card:#25120a;--card2:#351b0f;--bd:#70431f;--mu:#e5cdb0}
html[data-z=mesrebiye] .oc{background:linear-gradient(180deg,#4a260f,#26120a 46%);border:3px solid #7a4619;border-radius:50% 50% 8px 8px/74px 74px 8px 8px;padding-top:46px;align-items:stretch;box-shadow:inset 0 0 0 2px #1b0c05,inset 0 0 0 3px #c58a3f,0 10px 20px #000a}
html[data-z=mesrebiye] .oc::before{left:50%;right:auto;top:0;width:24px;height:40px;margin-left:-12px;background:linear-gradient(#e0b061,#e0b061) 50% 0/2px 12px no-repeat,radial-gradient(circle at 50% 60%,#fff 0,var(--uc) 45%) 0 12px/100% 26px no-repeat;clip-path:polygon(45% 0,55% 0,55% 30%,80% 44%,100% 62%,80% 88%,60% 100%,40% 100%,20% 88%,0 62%,20% 44%,45% 30%)}
html[data-z=mesrebiye] .oc::after{content:"";position:absolute;left:0;right:0;top:0;height:110px;background:radial-gradient(closest-side at 50% 28px,color-mix(in srgb,var(--uc) 50%,transparent),transparent);pointer-events:none}
html[data-z=mesrebiye] .oc .cn{text-align:center}
html[data-z=mesrebiye] .oc .bd{align-self:center;background:#140803b8}
html[data-z=mesrebiye] .oc .pbar i{background:linear-gradient(90deg,#b8661c,#ffd27a)}
html[data-z=mesrebiye] .oc .nxb{background:#140803c9;border-color:transparent}`},
  {id:"col",ad:"Çöl gecesi",css:String.raw`html[data-z=col] header{background:var(--card);backdrop-filter:none}
html[data-z=col]{background:#0d1233;--card:#14183a;--card2:#1f2450;--bd:#474c83;--mu:#d0cfe8}
html[data-z=col] .oc{isolation:isolate;background:linear-gradient(180deg,#161b4699,#3a234f99 60%,#7a3f3999);border:1px solid #ffd9a04d;border-radius:20px;box-shadow:none}
html[data-z=col] .oc::before{left:auto;right:12px;top:13px;width:25px;height:25px;border-radius:50%;background:none;box-shadow:inset -7px -3px 0 0 var(--uc);transform:rotate(12deg)}
html[data-z=col] .oc::after{content:"";position:absolute;z-index:-1;left:0;right:0;bottom:0;height:70px;background:#1c1030;-webkit-mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='70' preserveAspectRatio='none' viewBox='0 0 200 70'%3E%3Cpath d='M0 46Q50 6 108 40T200 30V70H0Z' fill='%23000' fill-opacity='.55'/%3E%3Cpath d='M0 60Q70 30 130 56T200 52V70H0Z' fill='%23000'/%3E%3C/svg%3E") 0 0/100% 100%;mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='70' preserveAspectRatio='none' viewBox='0 0 200 70'%3E%3Cpath d='M0 46Q50 6 108 40T200 30V70H0Z' fill='%23000' fill-opacity='.55'/%3E%3Cpath d='M0 60Q70 30 130 56T200 52V70H0Z' fill='%23000'/%3E%3C/svg%3E") 0 0/100% 100%}
html[data-z=col] .oc .cn{padding-right:28px}
html[data-z=col] .oc :is(.ps,.pnum){color:#efeaf8}
html[data-z=col] .oc .pbar{background:#0006}
html[data-z=col] .oc .pbar i{background:linear-gradient(90deg,#e0793f,#ffdb94)}
html[data-z=col] .oc :is(.bd,.ic,.nxb){background:#0d1030cc;border-color:transparent}`},
  {id:"tezgah",ad:"Çalışan tezgâh",css:String.raw`html[data-z=tezgah] header{background:var(--card);backdrop-filter:none}
html[data-z=tezgah]{background:#110d0b;--card:#1a1411;--card2:#261d18;--bd:#4b3a30;--mu:#d8c6b8}
html[data-z=tezgah] .oc{background:rgba(20,14,11,.84);border:1px solid #e9cfa84d;border-radius:12px;box-shadow:0 8px 20px #0007}
html[data-z=tezgah] .oc::before{height:7px;background:repeating-linear-gradient(90deg,var(--uc) 0 3px,color-mix(in srgb,var(--uc) 45%,#000) 3px 5px)}
html[data-z=tezgah] .oc .pbar{height:10px;border-radius:2px}
html[data-z=tezgah] .oc .pbar i{border-radius:0;background:conic-gradient(#e8b45c 25%,#a8324a 0 50%,#e8b45c 0 75%,#a8324a 0) 0 0/6px 6px}
html[data-z=tezgah] .oc .nxb{border-color:transparent}`},
  {id:"sinir",ad:"Sinir hücreleri",css:String.raw`html[data-z=sinir] header{background:var(--card);backdrop-filter:none}
html[data-z=sinir]{background:radial-gradient(80% 55% at 60% 35%,#2a1440,#0a0613);background-color:#0e081a;background-attachment:fixed;--card:#150d24;--card2:#211638;--bd:#45306e;--mu:#cdc0e6}
html[data-z=sinir] .oc{background:rgba(17,10,31,.72);border:1px solid #b88cff4d;border-radius:26px 14px 26px 14px;box-shadow:inset 0 0 22px #a65cff1f}
html[data-z=sinir] .oc::before{left:18px;right:auto;width:46px;height:5px;border-radius:0 0 6px 6px;box-shadow:0 0 16px var(--uc)}
html[data-z=sinir] .oc .pbar i{background:linear-gradient(90deg,#8f5bff,#ffb35c)}
html[data-z=sinir] .oc :is(.bd,.ic,.nxb){background:#0c0717bd;border-color:transparent}`},
  {id:"gezegen",ad:"Güneş sistemi",css:String.raw`html[data-z=gezegen] header{background:var(--card);backdrop-filter:none}
html[data-z=gezegen]{background:radial-gradient(70% 40% at 50% 42%,#2b1a0c,#06060c 75%);background-color:#06060c;background-attachment:fixed;--card:#10101a;--card2:#1b1b2a;--bd:#38384f;--mu:#c6c6da}
html[data-z=gezegen] .oc{background:rgba(13,13,23,.72);border:1px solid #ffffff2b;border-radius:22px;box-shadow:none}
html[data-z=gezegen] .oc::before{left:auto;right:-18px;top:-18px;width:58px;height:58px;border-radius:50%;background:radial-gradient(circle at 34% 66%,color-mix(in srgb,var(--uc) 75%,#fff),var(--uc) 38%,color-mix(in srgb,var(--uc) 25%,#000) 82%);box-shadow:0 0 26px color-mix(in srgb,var(--uc) 45%,transparent)}
html[data-z=gezegen] .oc .cn{padding-right:42px}
html[data-z=gezegen] .oc .pbar i{background:linear-gradient(90deg,#ff9d3c,#ffe9a8)}
html[data-z=gezegen] .oc .nxb{background:#06060cc9;border-color:transparent}`},
  {id:"hucre",ad:"Mikroskop",css:String.raw`html[data-z=hucre] header{background:var(--card);backdrop-filter:none}
html[data-z=hucre]{background:radial-gradient(75% 55% at 50% 45%,#123a3d,#05100f 90%);background:radial-gradient(75% 55% at 50% 45%,#3a1830,#10060d 90%);background-color:#1b0b16;background-attachment:fixed;--card:#1d0e18;--card2:#2c1725;--bd:#573148;--mu:#e2c6d6}
html[data-z=hucre] .oc{background:rgba(27,11,21,.74);border:2px solid #ffb3d94d;border-radius:34px 28px 36px 26px/28px 36px 26px 34px;padding:20px 16px 18px;box-shadow:inset 0 0 24px #ff8cc626}
html[data-z=hucre] .oc::before{left:auto;right:16px;top:16px;width:20px;height:20px;border-radius:50%;background:radial-gradient(circle,#fff8 0 18%,var(--uc) 24% 62%,color-mix(in srgb,var(--uc) 40%,transparent) 66%)}
html[data-z=hucre] .oc .cn{padding-right:24px}
html[data-z=hucre] .oc .pbar i{background:linear-gradient(90deg,#ff6fb0,#ffd0e6)}
html[data-z=hucre] .oc :is(.bd,.ic,.nxb){background:#12060ec4;border-color:transparent}
html[data-z=hucre] .oc .nxb{border-radius:14px}`},
  {id:"tahta",ad:"Kara tahta",font:"Patrick+Hand",css:String.raw`html[data-z=tahta] header{background:var(--card);backdrop-filter:none}
html[data-z=tahta]{background:radial-gradient(90% 60% at 40% 20%,#2c3137,#1a1d21);background-color:#1f2226;background-attachment:fixed;--card:#22262b;--card2:#2b3036;--bd:#4a5058;--mu:#c9ced4;--hf:"Patrick Hand","Segoe Print",cursive}
html[data-z=tahta] .oc{isolation:isolate;background:rgba(32,36,41,.9);border:2px solid #e9ecef99;border-radius:14px 6px 16px 5px/6px 15px 5px 14px;box-shadow:none}
html[data-z=tahta] .oc::before{top:7px;left:12px;right:12px;height:4px;border-radius:40% 60% 50% 40%;opacity:.95}
html[data-z=tahta] .oc .cn{font:400 1.42rem/1.05 var(--hf);color:#fff}
html[data-z=tahta] .oc :is(.bd,.ps,.pnum,.nxb){font-family:var(--hf);font-size:.95rem;font-weight:400}
html[data-z=tahta] .oc::after{content:"a² + b² = c²";position:absolute;z-index:-1;right:8px;bottom:58px;font:400 1.35rem/1 var(--hf);color:#fff;opacity:.22;transform:rotate(-7deg);white-space:nowrap}
html[data-z=tahta] .oc:nth-child(5n+2)::after{content:"∫ x² dx = x³/3"}
html[data-z=tahta] .oc:nth-child(5n+3)::after{content:"E = mc²"}
html[data-z=tahta] .oc:nth-child(5n+4)::after{content:"∑ 1/n² = π²/6"}
html[data-z=tahta] .oc:nth-child(5n)::after{content:"e^(iπ) + 1 = 0"}
html[data-z=tahta] .oc .bd{background:none;border:0;padding:0;text-decoration:underline wavy 1px;text-underline-offset:4px}
html[data-z=tahta] .oc .pbar{height:10px;background:none;border:1.5px solid #e9ecefaa;border-radius:5px 3px}
html[data-z=tahta] .oc .pbar i{background:repeating-linear-gradient(115deg,#fff 0 2px,#ffffff66 2px 4px);border-radius:0}
html[data-z=tahta] .oc .nxb{background:none;border:1.5px dashed #ffe08a99;color:#ffe08a}
html[data-z=tahta] .oc .nxb.late{color:#ffaaa5;border-color:#ffaaa599}
html[data-z=tahta] .oc .nxb.add{color:#c9ced4;border-color:#c9ced466}`},
  {id:"egri",ad:"Matematik eğrileri",css:String.raw`html[data-z=egri] header{background:var(--card);backdrop-filter:none}
html[data-z=egri]{background:linear-gradient(#ffffff0a 1px,transparent 1px) 0 0/12px 12px,linear-gradient(90deg,#ffffff0a 1px,transparent 1px) 0 0/12px 12px,linear-gradient(#ffffff17 1px,transparent 1px) 0 0/60px 60px,linear-gradient(90deg,#ffffff17 1px,transparent 1px) 0 0/60px 60px;background-color:#101430;--card:#161b3d;--card2:#1e2450;--bd:#39417c;--mu:#bcc3ec}
html[data-z=egri] .oc{isolation:isolate;background:rgba(19,24,58,.78);border:1px solid #6672c477;border-radius:12px;box-shadow:none}
html[data-z=egri] .oc::before{top:0;bottom:0;left:0;right:auto;width:3px;height:auto}
html[data-z=egri] .oc::after{content:"";position:absolute;z-index:-1;left:-160px;right:0;bottom:36px;height:90px;background:color-mix(in srgb,var(--uc) 75%,transparent);opacity:.6;--w:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='90'%3E%3Cpath d='M0 45C27 0 53 0 80 45S133 90 160 45' fill='none' stroke='%23000' stroke-width='2.5'/%3E%3Cpath d='M0 45C13 18 27 18 40 45S67 72 80 45 107 18 120 45 147 72 160 45' fill='none' stroke='%23000' stroke-opacity='.45' stroke-width='1.5'/%3E%3C/svg%3E");-webkit-mask:var(--w) 0 0/160px 90px repeat-x;mask:var(--w) 0 0/160px 90px repeat-x;animation:egri 7s linear infinite}
html[data-z=egri] .oc .pbar i{background:var(--uc)}
html[data-z=egri] .oc .nxb{background:#0d1130e0;border-color:transparent}
@keyframes egri{to{transform:translateX(160px)}}`},
  {id:"dna",ad:"DNA",css:String.raw`html[data-z=dna] header{background:var(--card);backdrop-filter:none}
html[data-z=dna]{background:radial-gradient(90% 60% at 50% 40%,#0d2436,#050b13);background-color:#060e18;background-attachment:fixed;--card:#0b1825;--card2:#122334;--bd:#27445c;--mu:#b3c8d8}
html[data-z=dna] .oc{background:rgba(8,20,32,.74);border:1px solid #6cc5ff4d;border-radius:20px;box-shadow:inset 0 0 20px #4db5ff1c}
html[data-z=dna] .oc::before{left:16px;right:auto;top:0;width:40px;height:5px;border-radius:0 0 6px 6px}
html[data-z=dna] .oc .pbar i{background:linear-gradient(90deg,#ff6fa8,#5cc8ff)}
html[data-z=dna] .oc :is(.bd,.ic){background:#06101bb8}
html[data-z=dna] .oc .nxb{background:#06101bc4;border-color:transparent}`},
  {id:"sivi",ad:"Sıvı deposu",css:String.raw`html[data-z=sivi] header{background:var(--card);backdrop-filter:none}
html[data-z=sivi]{background:linear-gradient(180deg,#0d1118,#05070a);background-color:#090c11;background-attachment:fixed;--card:#10141b;--card2:#181d26;--bd:#2a313d;--mu:#c3cad6}
html[data-z=sivi] .oc{isolation:isolate;border:1.5px solid color-mix(in srgb,var(--uc) 55%,#2a313d);border-radius:24px;background:#10141b;box-shadow:inset 0 0 0 4px #0a0d12}
html[data-z=sivi] .oc::before{display:none}
html[data-z=sivi] .oc::after{content:"";position:absolute;z-index:-1;left:-120px;right:0;bottom:0;height:calc(10px + var(--p,0)*.94%);background:linear-gradient(180deg,color-mix(in srgb,var(--uc) 62%,#0a0d12),color-mix(in srgb,var(--uc) 30%,#0a0d12));--w:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='12'%3E%3Cpath d='M0 6Q30-5 60 6T120 6V12H0Z'/%3E%3C/svg%3E");-webkit-mask:var(--w) 0 0/120px 12px repeat-x,linear-gradient(#000,#000) 0 11px/100% 100% no-repeat;mask:var(--w) 0 0/120px 12px repeat-x,linear-gradient(#000,#000) 0 11px/100% 100% no-repeat;animation:dalga 4s linear infinite;animation-delay:calc(var(--i)*-.9s)}
html[data-z=sivi] .oc .pbar{display:none}
html[data-z=sivi] .oc .ps,html[data-z=sivi] .oc .pnum{color:#eef1f6}
html[data-z=sivi] .oc .pnum{font-size:.95rem}
html[data-z=sivi] .oc :is(.bd,.ic){background:rgba(5,7,10,.62)}
html[data-z=sivi] .oc .nxb{background:rgba(5,7,10,.66);border-color:transparent;border-radius:13px}
html[data-z=sivi] .oc .nxb.add{color:#dfe4ec}
@keyframes dalga{to{transform:translateX(120px)}}`},
  {id:"devre",ad:"Elektronik devre",css:String.raw`html[data-z=devre] header{background:var(--card);backdrop-filter:none}
html[data-z=devre]{background:#07110f;background:#0a0f1a;--card:#0e1524;--card2:#162036;--bd:#2c3a58;--mu:#adb9d3}
html[data-z=devre] .oc{background:linear-gradient(160deg,rgba(22,32,54,.9),rgba(11,17,30,.84));border:1px solid #c9834a88;border-radius:10px;box-shadow:0 0 0 3px #0a0f1a,0 0 0 4px #c9834a44}
html[data-z=devre] .oc::before{left:12px;right:12px;height:5px;background:repeating-linear-gradient(90deg,#d99a5e 0 7px,transparent 7px 13px)}
html[data-z=devre] .oc::after{content:"";position:absolute;right:12px;top:16px;width:9px;height:9px;border-radius:50%;background:var(--uc);box-shadow:0 0 12px 2px var(--uc);animation:led 2.4s ease-in-out infinite;animation-delay:calc(var(--i)*-.5s)}
html[data-z=devre] .oc .cn{padding-right:16px}
html[data-z=devre] .oc .pbar i{background:linear-gradient(90deg,#b8672c,#ffc48a)}
html[data-z=devre] .oc :is(.bd,.ic,.nxb){border-radius:5px}
@keyframes led{50%{opacity:.35}}`},
  {id:"uzay",ad:"Uzay",css:String.raw`html[data-z=uzay] header{background:var(--card);backdrop-filter:none}
html[data-z=uzay]{background:radial-gradient(80% 50% at 50% 46%,#1c1745,#070616 70%,#030309);background-color:#05040e;background-attachment:fixed;--card:#0f0d22;--card2:#191633;--bd:#332e5c;--mu:#bab6dc}
html[data-z=uzay] .oc{background:rgba(12,10,32,.4);border:1px solid rgba(170,165,255,.3);border-radius:22px;box-shadow:inset 0 0 26px rgba(120,110,255,.13)}
html[data-z=uzay] .oc::before{left:50%;right:auto;top:-62px;width:130px;height:74px;margin-left:-65px;border-radius:50%;background:radial-gradient(closest-side,var(--uc),transparent);opacity:.75}
html[data-z=uzay] .oc .pbar i{background:linear-gradient(90deg,#8b7bff,#fff)}
html[data-z=uzay] .oc .nxb{border-color:transparent}`},
  {id:"pano",ad:"Havaalanı panosu",font:"Roboto+Mono:wght@700",css:String.raw`html[data-z=pano] header{background:var(--card);backdrop-filter:none}
html[data-z=pano]{background:#0b0b0c;--card:#141416;--card2:#1c1c1f;--bd:#2e2e33;--mu:#b5b5ba;--mf:"Roboto Mono",ui-monospace,Menlo,monospace}
html[data-z=pano] .oc{background:#18181b;border:1px solid #2c2c31;border-radius:10px;box-shadow:inset 0 1px 0 #ffffff14,0 8px 18px rgba(0,0,0,.5);padding:18px 11px 12px}
html[data-z=pano] .oc::before{height:7px;background:var(--uc)}
html[data-z=pano] .oc .cn{font:700 1.02rem/1.75rem var(--mf);letter-spacing:.16em;color:#ffd25e;background:linear-gradient(transparent calc(50% - .5px),#000 0 calc(50% + 1px),transparent 0) 0 0/100% 1.75rem,repeating-linear-gradient(90deg,#050506 0 calc(1ch + .1em),#18181b 0 calc(1ch + .16em)),#050506;border-radius:3px;overflow-wrap:anywhere}
html[data-z=pano] .oc .cn .no{font:inherit;letter-spacing:inherit;color:#fff}
html[data-z=pano] .oc :is(.bd,.ic,.ps,.pnum,.nxb){font-family:var(--mf);border-radius:3px;letter-spacing:-.02em}
html[data-z=pano] .oc .bd{background:#050506}
html[data-z=pano] .oc .ic{background:#050506;color:#fff}
html[data-z=pano] .oc .nxb{background:#050506;border-color:transparent;color:#ffd25e}
html[data-z=pano] .oc .nxb.late{color:#ff8b8b}
html[data-z=pano] .oc .pbar{border-radius:0;background:repeating-linear-gradient(90deg,#33333a 0 8px,transparent 8px 10px)}
html[data-z=pano] .oc .pbar i{border-radius:0;background:repeating-linear-gradient(90deg,#ffd25e 0 8px,transparent 8px 10px)}`},
  {id:"hud",ad:"Kontrol odası",css:String.raw`html[data-z=hud]{--card:#06141b;--card2:#0a1e28;--bd:#1b4a5c;--mu:#8fb9c8;background:linear-gradient(rgba(56,200,240,.13) 1px,transparent 1px) 0 0/28px 28px,linear-gradient(90deg,rgba(56,200,240,.13) 1px,transparent 1px) 0 0/28px 28px,radial-gradient(120% 70% at 50% 0,#0b2f3f,#030a0e 70%);background-color:#030a0e;background-attachment:fixed}
html[data-z=hud] header{background:#041017;border-color:#22d3ee55}
html[data-z=hud] .oc{border:0;border-radius:0;box-shadow:none;background:linear-gradient(#071a23,#051118) padding-box;clip-path:polygon(0 0,calc(100% - 20px) 0,100% 20px,100% 100%,20px 100%,0 calc(100% - 20px));padding:18px 14px 20px}
html[data-z=hud] .oc::before{inset:0;height:auto;background:linear-gradient(var(--uc),var(--uc)) 0 0/34px 3px,linear-gradient(var(--uc),var(--uc)) 0 0/3px 34px,linear-gradient(var(--uc),var(--uc)) 100% 100%/34px 3px,linear-gradient(var(--uc),var(--uc)) 100% 100%/3px 34px,linear-gradient(225deg,var(--uc) 14px,transparent 15px) 100% 0/20px 20px,linear-gradient(45deg,var(--uc) 14px,transparent 15px) 0 100%/20px 20px;background-repeat:no-repeat;pointer-events:none}
html[data-z=hud] .oc::after{content:"";position:absolute;left:0;right:0;top:0;height:60px;background:linear-gradient(transparent,color-mix(in srgb,var(--uc) 24%,transparent));border-bottom:1px solid color-mix(in srgb,var(--uc) 60%,transparent);animation:tara 5s linear infinite;animation-delay:calc(var(--i)*-.7s);pointer-events:none}
html[data-z=hud] .oc :is(.bd,.pnum,.ic,.nxb){font-family:ui-monospace,"Roboto Mono",Menlo,monospace;border-radius:2px}
html[data-z=hud] .oc .bd{background:color-mix(in srgb,var(--uc) 16%,transparent)}
html[data-z=hud] .oc .pbar{height:10px;border-radius:0;background:repeating-linear-gradient(90deg,#12333f 0 5px,transparent 5px 8px)}
html[data-z=hud] .oc .pbar i{border-radius:0;background:repeating-linear-gradient(90deg,var(--uc) 0 5px,transparent 5px 8px)}
html[data-z=hud] .oc .nxb{background:rgba(34,211,238,.1);border:0;border-left:3px solid #22d3ee;color:#a5f0ff}
html[data-z=hud] .oc .nxb.late{border-color:#f87171;color:#ffb0b0}
@keyframes tara{from{transform:translateY(-70px)}60%,to{transform:translateY(330px)}}`},
  {id:"cam",ad:"Sıvı cam",css:String.raw`html[data-z=cam]{--card:#191c34;--card2:#292d4b;--bd:rgba(255,255,255,.2);--mu:#d3d8ea;background:#0a0d1f}
html[data-z=cam] header{background:rgba(8,10,26,.72);backdrop-filter:none}
#gzBlob{position:fixed;inset:0;z-index:-1;overflow:hidden;display:none;pointer-events:none}
html[data-z=cam] #gzBlob{display:block}
#gzBlob i{position:absolute;width:110vmax;height:110vmax;margin:-55vmax;border-radius:50%;will-change:transform}
#gzBlob i:nth-child(1){left:0;top:15%;background:radial-gradient(closest-side,#2563ebdd,transparent 62%);animation:yuz 17s ease-in-out infinite alternate}
#gzBlob i:nth-child(2){left:100%;top:45%;background:radial-gradient(closest-side,#c026d3bb,transparent 58%);animation:yuz 21s ease-in-out infinite alternate-reverse}
#gzBlob i:nth-child(3){left:20%;top:95%;background:radial-gradient(closest-side,#0ea5b7cc,transparent 58%);animation:yuz 14s ease-in-out infinite alternate}
html[data-z=cam] .oc{border:1px solid rgba(255,255,255,.3);border-radius:26px;background:linear-gradient(150deg,rgba(255,255,255,.2),rgba(8,10,28,.5) 42%,rgba(8,10,28,.58));box-shadow:inset 0 1.5px 1px rgba(255,255,255,.55),inset 0 -10px 20px rgba(255,255,255,.07),0 10px 26px rgba(0,0,0,.3)}
html[data-z=cam] .oc::before{left:18px;right:18px;height:4px;border-radius:0 0 6px 6px}
html[data-z=cam] .oc .bd{background:rgba(4,6,20,.62)}
html[data-z=cam] .oc .ic{background:rgba(4,6,20,.45)}
html[data-z=cam] .oc .pbar{background:rgba(0,0,0,.4)}
html[data-z=cam] .oc .pbar i{background:#fff}
html[data-z=cam] .oc .nxb{background:rgba(4,6,20,.5);border-color:transparent;border-radius:14px}
@keyframes yuz{from{transform:translate(-12vw,-8vh)}to{transform:translate(28vw,14vh) scale(1.15)}}`},
  {id:"neon",ad:"Dönen neon",css:String.raw`html[data-z=neon]{background:#050507;--card:#0d0d12;--card2:#15151c;--bd:#282833}
html[data-z=neon] header{background:#050507}
html[data-z=neon] .oc{border:2px solid transparent;border-radius:20px;background:linear-gradient(#0d0d12,#0d0d12) padding-box,conic-gradient(from var(--a),#22222b 0 55%,color-mix(in srgb,var(--uc) 60%,#22222b) 72%,#fff 84%,var(--uc) 90%,#22222b) border-box;box-shadow:0 0 18px color-mix(in srgb,var(--uc) 22%,transparent);animation:don 5s linear infinite!important;animation-delay:calc(var(--i)*-.6s)!important}
html[data-z=neon] .oc::before{display:none}
html[data-z=neon] .oc .pbar i{background:var(--uc);box-shadow:0 0 10px var(--uc)}
@keyframes don{to{--a:360deg}}`},
  {id:"ag",ad:"Veri ağı",css:String.raw`html[data-z=ag]{--card:#0b1020;--card2:#121a30;--bd:#26345a;--mu:#a3b1d1;background:linear-gradient(180deg,#081127,#04070f);background-color:#060b18;background-attachment:fixed}
html[data-z=ag] header{background:#070d1c}
html[data-z=ag] .oc{background:rgba(9,15,33,.56);border:1px solid rgba(120,160,255,.32);border-radius:14px;box-shadow:none}
html[data-z=ag] .oc::before{height:2px;box-shadow:0 0 14px 2px var(--uc)}
html[data-z=ag] .oc .pbar i{background:linear-gradient(90deg,#3b82f6,#67e8f9)}`},
  {id:"piksel",ad:"Dijital jakar",css:String.raw`html[data-z=piksel]{--card:#14100a;--card2:#1e180f;--bd:#43361d;--mu:#c4b594;background:#090704}
html[data-z=piksel] header{background:#0c0905}
html[data-z=piksel] .oc{background:rgba(14,11,6,.88);border:1px solid rgba(240,198,116,.34);border-radius:6px;box-shadow:none}
html[data-z=piksel] .oc::before{height:8px;background:repeating-linear-gradient(90deg,var(--uc) 0 6px,transparent 6px 8px)}
html[data-z=piksel] .oc :is(.bd,.ic,.nxb,.pbar){border-radius:3px}
html[data-z=piksel] .oc .pbar{height:9px}
html[data-z=piksel] .oc .pbar i{border-radius:0;background:repeating-linear-gradient(90deg,#f0c674 0 6px,transparent 6px 8px)}`}
  ];
  const ORTAK = `@property --a{syntax:"<angle>";inherits:false;initial-value:0deg}
#gzBg{position:fixed;left:0;top:0;width:100%;height:100vh;height:100lvh;z-index:-1;pointer-events:none}
html[data-z] .oc.hot{animation:none}
html[data-z] .oc .ic,html[data-z] .oc .bd{border-color:transparent}
html[data-z] .hshown{justify-self:center;width:fit-content;margin-inline:auto;padding:4px 12px;border-radius:99px;background:var(--card);color:var(--tx)}
html[data-z] .bcol{background:color-mix(in srgb,var(--card) 84%,transparent)}
html[data-z] details.fold{background:var(--card)}
@media(prefers-reduced-motion:reduce){html[data-z] .oc,html[data-z] .oc::before,html[data-z] .oc::after,#gzBlob i{animation:none!important}html[data-z=hud] .oc::after{display:none}}
@media print{html[data-z]{background:#fff!important}}`;
  const BAR = `#gzBar{position:fixed;left:0;right:0;bottom:0;z-index:70;display:grid;grid-template-columns:46px minmax(0,1fr) 46px;gap:8px;align-items:center;padding:10px 10px calc(10px + env(safe-area-inset-bottom,0px));background:#0c0e12;border-top:1px solid #f0c674;color:#f3efe6}
#gzBar[hidden]{display:none}#gzBar button{min-height:44px;border-radius:11px;border:1px solid #454a54;background:#22252c;color:#f3efe6;font:700 .88rem/1.15 var(--ff);padding:6px 13px;cursor:pointer;white-space:nowrap}
#gzBar button[aria-pressed=true]{background:#f0c674;color:#1a1405;border-color:#f0c674}#gzBar .ar{font-size:1.4rem;padding:0}
#gzList{display:flex;gap:6px;overflow-x:auto;scrollbar-width:none}#gzList::-webkit-scrollbar{display:none}#gzList button{flex:none}
#gzBar .alt{grid-column:1/-1;display:flex;justify-content:space-between;align-items:center;gap:10px;font-size:.78rem;color:#aab2bd}#gzBar .alt button{background:#34d399;border-color:#34d399;color:#06281a}
body.gzOpen{padding-bottom:170px}@media print{#gzBar,#gzBg,#gzBlob{display:none!important}}`;

  let secim = "", aktif = null;
  try { secim = localStorage.getItem(KEY) || ""; } catch {}
  if (!TEMALAR.some(t => t.id === secim)) secim = "";
  const el = (tag, id, css) => { const e = document.createElement(tag); e.id = id; if (css) e.textContent = css; return e; };
  document.head.append(el("style", "gzBarCss", BAR));

  /* ---- hareketli zeminler (canvas) ---- */
  let c = null, x = null, W = 0, H = 0, P = [], memo = {}, raf = 0, last = 0;
  const still = matchMedia("(prefers-reduced-motion:reduce)");
  let mk = () => {};
  const rnd = n => Math.random() * n;
  const off = () => { const o = document.createElement("canvas"); o.width = W; o.height = H; return [o, o.getContext("2d")]; };
  const once = (k, f) => { const s = W + "x" + H; if (!memo[k] || memo[k].s !== s) memo[k] = { s, ...f() }; return memo[k]; };
  const net=d=>{x.clearRect(0,0,W,H);for(const p of P){p.x+=p.u*d;p.y+=p.v*d;if(p.x<0||p.x>W)p.u*=-1;if(p.y<0||p.y>H)p.v*=-1}
for(let i=0;i<P.length;i++){const a=P[i];for(let j=i+1;j<P.length;j++){const b=P[j],q=Math.hypot(a.x-b.x,a.y-b.y);if(q<115){x.strokeStyle=`rgba(96,165,250,${(1-q/115)*.75})`;x.beginPath();x.moveTo(a.x,a.y);x.lineTo(b.x,b.y);x.stroke()}}x.fillStyle="#a5d8ff";x.fillRect(a.x-1.5,a.y-1.5,3,3)}};
  const S=9,pix=t=>{x.clearRect(0,0,W,H);const n=Math.ceil(W/S),m=Math.ceil(H/S),off=t*2.2;for(let r=0;r<m;r++)for(let k=0;k<n;k++){const X=Math.abs(((k+2)%24)-12),Y=Math.abs(((r+Math.floor(off))%24)-12),q=X+Y,on=q===12||q===8||q<3||(q===16&&X%2===0);const w=.5+.5*Math.sin(k*.22+r*.13-t*1.6);x.fillStyle=on?`rgba(240,198,116,${.28+.62*w})`:`rgba(150,105,45,${.10+.10*w})`;x.fillRect(k*S,r*S,S-2,S-2)}};
  let T=[],D=[],tr,Q=[];
  const hue=["124,92,255","255,122,198","255,197,107","92,200,255"];
  mk=()=>{T=Array.from({length:Math.round(W/13)},(_,i)=>({x:i*13+6,y:rnd(H*1.4),v:60+rnd(190),l:90+rnd(190),c:hue[i%4]}));
D=Array.from({length:Math.min(220,Math.round(W*H/2600))},()=>({x:rnd(2)-1,y:rnd(2)-1,z:rnd(1)+.05}));
tr=document.createElement("canvas");tr.width=W;tr.height=H;const g=tr.getContext("2d"),s=20;Q=[];g.lineWidth=2;
for(let n=0;n<W*H/9000;n++){let X=Math.round(rnd(W/s))*s,Y=Math.round(rnd(H/s))*s,pt=[[X,Y]],d=Math.floor(rnd(4))*2;for(let k=0;k<6;k++){const L=(1+Math.floor(rnd(5)))*s,a=d*Math.PI/4;X+=Math.round(Math.cos(a))*L;Y+=Math.round(Math.sin(a))*L;pt.push([X,Y]);d+=rnd(1)<.5?1:-1}
g.strokeStyle="rgba(201,131,74,.42)";g.beginPath();pt.forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.stroke();for(const p of[pt[0],pt[6]]){g.fillStyle="#0a0f1a";g.beginPath();g.arc(...p,5,0,7);g.fill();g.stroke()}
Q.push({pt,t:rnd(6),v:.6+rnd(1)})}};
  const devre=d=>{x.clearRect(0,0,W,H);x.drawImage(tr,0,0);for(const q of Q){q.t=(q.t+q.v*d)%6;for(let k=0;k<5;k++){const t=q.t-k*.07;if(t<0)continue;const i=Math.floor(t),f=t-i,a=q.pt[i],b=q.pt[i+1];x.fillStyle=`rgba(255,${215-k*22},${165-k*30},${1-k*.19})`;x.beginPath();x.arc(a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f,3-k*.4,0,7);x.fill()}}};
  const uzay=d=>{x.clearRect(0,0,W,H);const m=Math.max(W,H)*.5;x.lineCap="round";for(const a of D){const o=a.z;a.z-=d*.16;if(a.z<.04){a.z=1;a.x=rnd(2)-1;a.y=rnd(2)-1;continue}const X=W/2+a.x/a.z*m*.5,Y=H*.46+a.y/a.z*m*.5,e=o+.03;x.strokeStyle=`rgba(${a.x>.3?"190,180,255":"255,255,255"},${Math.min(1,1.15-a.z)})`;x.lineWidth=Math.min(3,.5/a.z);x.beginPath();x.moveTo(W/2+a.x/e*m*.5,H*.46+a.y/e*m*.5);x.lineTo(X,Y);x.stroke()}};
  const F=["∫ f(x) dx","π ≈ 3.14159","sin²x + cos²x = 1","lim n→∞","√2","Δx / Δt","∑ k = n(n+1)/2","V = 4/3 πr³","x = (−b ± √Δ) / 2a","φ = 1.618"];
  const tahta=(d,t)=>{x.clearRect(0,0,W,H);x.font='24px "Patrick Hand",cursive';const n=Math.ceil(H/62);for(let r=0;r<n;r++)for(let k=0;k<Math.ceil(W/230);k++){const s=F[(r*3+k*7)%F.length],q=(t/1000+r*1.7+k*3.1)%16,m=Math.ceil(s.length*Math.min(1,q/3)),a=q<12?1:1-(q-12)/4;x.fillStyle=`rgba(255,255,255,${.5*a})`;x.fillText(s.slice(0,m),12+k*230+(r%2)*70,44+r*62)}};
  const egri=(d,t)=>{x.clearRect(0,0,W,H);const A=[[3,2,"255,120,180"],[5,4,"110,200,255"],[7,3,"255,210,110"]],m=Math.min(W,H)*.47;A.forEach(([p,q,c],j)=>{const cy=H*(.2+j*.3),o=t/2600+j;x.strokeStyle=`rgba(${c},.75)`;x.lineWidth=1.6;x.beginPath();for(let i=0;i<=360;i+=2){const a=i*Math.PI/180;x.lineTo(W/2+Math.sin(p*a+o)*m*(W>700?1.6:1),cy+Math.sin(q*a)*m*.42)}x.stroke()})};
  const dna=(d,t)=>{x.clearRect(0,0,W,H);const N=Math.max(1,Math.round(W/380));for(let s=0;s<N;s++){const cx=W*(s+.5)/N,A=Math.min(150,W/N*.43);for(let y=-10;y<H+16;y+=15){const a=y*.017+t/1500+s,u=Math.sin(a),z=Math.cos(a);x.strokeStyle="rgba(150,200,240,.34)";x.lineWidth=2;x.beginPath();x.moveTo(cx-u*A,y);x.lineTo(cx+u*A,y);x.stroke();for(const[g,h,c]of z>0?[[-1,-z,"92,200,255"],[1,z,"255,111,168"]]:[[1,z,"255,111,168"],[-1,-z,"92,200,255"]]){x.fillStyle=`rgba(${c},${.66+.34*h})`;x.beginPath();x.arc(cx+g*u*A,y,5+2.6*h,0,7);x.fill()}}}};
  const kahve=(d,t)=>{x.clearRect(0,0,W,H);x.lineCap="round";x.lineJoin="round";const n=Math.round(W/55);for(let i=0;i<n;i++){const X=(i+.5)*W/n,h=H*(.5+.3*Math.sin(i*2.3)),q=(t/11000+i*.37)%1,y0=H*1.05-q*(H*1.1+h),g=x.createLinearGradient(0,y0,0,y0+h);g.addColorStop(0,"rgba(255,236,214,0)");g.addColorStop(.5,"rgba(255,236,214,.17)");g.addColorStop(1,"rgba(255,236,214,0)");x.strokeStyle=g;x.beginPath();for(let y=y0;y<=y0+h;y+=9)x.lineTo(X+Math.sin(y*.016+i+t/1900)*15,y);for(const w of[24,14,6]){x.lineWidth=w;x.stroke()}}};
  const tezgah=d=>{const S=7,m=once("tz",()=>{const[o,g]=off();g.fillStyle="#1a1310";g.fillRect(0,0,W,H);for(let i=0;i<W;i+=S){g.fillStyle="#d8c3a055";g.fillRect(i+2,0,2,H)}return{o,g,r:0,c:0}}),n=Math.ceil(W/S),R2=Math.ceil(H/S);
const cell=(r,k)=>{const a=Math.abs(k%26-13)+Math.abs(r%26-13),col=a<4?"#f1d28a":a>11&&a<15?"#e2a84e":a>19?"#3f6ea3":"#9c2f45";m.g.fillStyle=(r+k)%2?col:"#00000066";if(!((r+k)%2)){m.g.fillStyle=col;m.g.globalAlpha=.62}m.g.fillRect(k*S,r*S,S-1,S-1);m.g.globalAlpha=1};
if(!m.init){m.init=1;for(;m.r<R2*.55;m.r++)for(let k=0;k<n;k++)cell(Math.floor(m.r),k);m.r=Math.floor(m.r)}
let q=Math.max(1,Math.round(d*W/S*1.5));while(q--){cell(m.r,m.r%2?n-1-m.c:m.c);if(++m.c>=n){m.c=0;if(++m.r>=R2){memo.tz=null;return}}}
x.clearRect(0,0,W,H);x.drawImage(m.o,0,0);const X=(m.r%2?n-1-m.c:m.c)*S,Y=m.r*S+3;x.fillStyle="#f6e3bd";x.beginPath();x.ellipse(X,Y,26,6,0,0,7);x.fill();x.fillStyle="#9c2f45";x.fillRect(X-10,Y-3,20,6)};
  const sinir=(d,t)=>{const m=once("sn",()=>{const[o,g]=off(),N=Array.from({length:Math.max(9,Math.round(W*H/24000))},()=>({x:rnd(W),y:rnd(H),r:5+rnd(6)})),E=[];g.lineCap="round";N.forEach((a,i)=>{[...N.keys()].filter(j=>j!==i).sort((p,q)=>Math.hypot(N[p].x-a.x,N[p].y-a.y)-Math.hypot(N[q].x-a.x,N[q].y-a.y)).slice(0,3).forEach(j=>{const b=N[j],e=[a.x,a.y,(a.x+b.x)/2+rnd(70)-35,(a.y+b.y)/2+rnd(70)-35,b.x,b.y,rnd(1),.25+rnd(.5)];E.push(e);g.strokeStyle="rgba(190,140,255,.42)";g.lineWidth=1.7;g.beginPath();g.moveTo(e[0],e[1]);g.quadraticCurveTo(...e.slice(2,6));g.stroke()});for(let k=0;k<9;k++){const u=k*.7+rnd(.4),l=a.r+14+rnd(24);g.lineWidth=2.4;g.beginPath();g.moveTo(a.x,a.y);g.quadraticCurveTo(a.x+Math.cos(u)*l*.6,a.y+Math.sin(u)*l*.6,a.x+Math.cos(u+.4)*l,a.y+Math.sin(u+.4)*l);g.stroke()}const f=g.createRadialGradient(a.x,a.y,0,a.x,a.y,a.r*2.4);f.addColorStop(0,"#ffd9a0");f.addColorStop(.35,"#c98bff");f.addColorStop(1,"#c98bff00");g.fillStyle=f;g.beginPath();g.arc(a.x,a.y,a.r*2.4,0,7);g.fill()});return{o,E}});
x.clearRect(0,0,W,H);x.drawImage(m.o,0,0);for(const e of m.E){const p=(e[6]+t/1000*e[7])%1.6;if(p>1)continue;const u=1-p,X=u*u*e[0]+2*u*p*e[2]+p*p*e[4],Y=u*u*e[1]+2*u*p*e[3]+p*p*e[5];x.fillStyle="#ffb35c55";x.beginPath();x.arc(X,Y,7,0,7);x.fill();x.fillStyle="#fff0d0";x.beginPath();x.arc(X,Y,2.6,0,7);x.fill()}};
  const gezegen=(d,t)=>{const m=once("gz",()=>{const[o,g]=off();for(let i=0;i<W*H/2600;i++){g.fillStyle=`rgba(255,255,255,${.2+rnd(.7)})`;g.fillRect(rnd(W),rnd(H),1.5,1.5)}return{o}});x.clearRect(0,0,W,H);x.drawImage(m.o,0,0);const X=W/2,Y=H*.42,f=x.createRadialGradient(X,Y,4,X,Y,90);f.addColorStop(0,"#fff3c4");f.addColorStop(.22,"#ffb23e");f.addColorStop(1,"#ff7a0000");x.fillStyle=f;x.beginPath();x.arc(X,Y,90,0,7);x.fill();
[["#c9b29b",5,9],["#f0c27a",8,14],["#5aa9ff",9,20],["#ff6b4a",7,27],["#e3b98a",17,42],["#f2d79b",14,60]].forEach(([c,r,s],i)=>{const k=70+i*Math.max(W,H)*.085,a=t/1000*6.28/s+i*2,px=X+Math.cos(a)*k,py=Y+Math.sin(a)*k*.9;x.strokeStyle="rgba(255,255,255,.2)";x.lineWidth=1;x.beginPath();x.ellipse(X,Y,k,k*.9,0,0,7);x.stroke();if(i===5){x.strokeStyle="#f2d79bcc";x.lineWidth=3;x.beginPath();x.ellipse(px,py,26,8,-.4,0,7);x.stroke()}x.fillStyle=c;x.beginPath();x.arc(px,py,r,0,7);x.fill()})};
  const hucre=(d,t)=>{const m=once("hc",()=>({C:Array.from({length:Math.max(12,Math.round(W*H/17000))},(_,i)=>({x:rnd(W),y:rnd(H),r:26+rnd(38),p:rnd(6),c:["255,120,180","255,170,120","190,130,255"][i%3]}))}));x.clearRect(0,0,W,H);for(const a of m.C){const X=a.x+Math.sin(t/4200+a.p)*26,Y=a.y+Math.cos(t/5100+a.p)*26;x.beginPath();for(let i=0;i<=30;i++){const u=i/30*6.2832,r=a.r*(1+.09*Math.sin(3*u+t/900+a.p)+.05*Math.sin(5*u-t/1300));x.lineTo(X+Math.cos(u)*r,Y+Math.sin(u)*r)}x.fillStyle=`rgba(${a.c},.24)`;x.fill();x.strokeStyle=`rgba(${a.c},.85)`;x.lineWidth=2.4;x.stroke();x.fillStyle=`rgba(${a.c},.75)`;x.beginPath();x.arc(X+a.r*.15,Y-a.r*.1,a.r*.28,0,7);x.fill()}};
  const deve=(X,Y,s,p)=>{x.save();x.translate(X,Y);x.scale(s,s);x.fillStyle=x.strokeStyle="#150b22";x.lineCap=x.lineJoin="round";x.beginPath();x.ellipse(0,-27,17,8,0,0,7);x.fill();x.beginPath();x.moveTo(-13,-30);x.quadraticCurveTo(-5,-52,5,-45);x.quadraticCurveTo(12,-40,13,-29);x.fill();x.lineWidth=6;x.beginPath();x.moveTo(13,-27);x.quadraticCurveTo(27,-20,27,-42);x.stroke();x.beginPath();x.ellipse(31,-45,7,3.6,.2,0,7);x.fill();x.lineWidth=2;x.beginPath();x.moveTo(26,-47);x.lineTo(25,-52);x.moveTo(-16,-29);x.lineTo(-20,-19);x.stroke();x.lineWidth=3;for(const[a,o]of[[-12,0],[-8,3.1],[9,1.6],[13,4.7]]){const k=Math.sin(p+o)*4;x.beginPath();x.moveTo(a,-24);x.lineTo(a+k*.3,-12);x.lineTo(a+k,0);x.stroke()}x.restore()};
  const col=(d,t)=>{const D=(j,X)=>H*[.36,.62,.86][j]+Math.sin(X*.006+j*2)*H*.035+Math.sin(X*.014+j)*H*.014,m=once("cl",()=>{const[o,g]=off();let f=g.createLinearGradient(0,0,0,H);f.addColorStop(0,"#0b1030");f.addColorStop(.3,"#332556");f.addColorStop(.5,"#8a4560");g.fillStyle=f;g.fillRect(0,0,W,H);for(let i=0;i<W*H/2600;i++){g.fillStyle=`rgba(255,244,220,${.25+rnd(.7)})`;g.fillRect(rnd(W),rnd(H*.34),1.6,1.6)}const L=[["#b8644a","#6a3350"],["#8b4543","#43223f"],["#552b3b","#1f1230"]].map(([a,e],j)=>{const[p,q]=off(),h=q.createLinearGradient(0,H*[.33,.58,.82][j],0,H*[.65,.9,1][j]);h.addColorStop(0,a);h.addColorStop(1,e);q.fillStyle=h;q.beginPath();q.moveTo(0,H);for(let X=0;X<=W+6;X+=6)q.lineTo(X,D(j,X));q.lineTo(W,H);q.fill();return p});return{o,L}});
x.drawImage(m.o,0,0);for(let j=0;j<3;j++){x.drawImage(m.L[j],0,0);const s=[.75,1.05,1.3][j],span=W+420;for(let k=0;k<4;k++){const X=((t/1000*[9,13,17][j]+j*260-k*78*s)%span+span)%span-60;deve(X,D(j,X)+3,s,t/330+k)}}};
  const mermer=()=>{const m=once("mr",()=>{const[o,g]=off(),I=g.createImageData(W,H),q=I.data,a=rnd(9),b=rnd(9);for(let Y=0;Y<H;Y++)for(let X=0;X<W;X++){const u=Math.sin(X*.008+Y*.005+a)*60+Math.sin(X*.021-Y*.017+b)*24+Math.sin(X*.05+Y*.043)*8+Math.sin(X*.11-Y*.09)*3,v=Math.abs(Math.sin((X+Y*.62+u)*.0115+a)),w=Math.abs(Math.sin((X*.7-Y+u*1.3)*.007+b)),A=Math.max(0,1-v*26),B=Math.max(0,1-w*9)*.32,k=15+9*Math.sin(u*.05),e=(Y*W+X)*4;q[e]=k+A*225+B*190;q[e+1]=k+A*175+B*190;q[e+2]=k+3+A*85+B*200;q[e+3]=255}g.putImageData(I,0,0);return{o}});x.drawImage(m.o,0,0)};
  const koi=(d,t)=>{const m=once("ko",()=>({F:Array.from({length:Math.max(7,Math.round(W*H/45000))},(_,i)=>({x:rnd(W),y:rnd(H),a:rnd(6.28),v:26+rnd(22),p:rnd(6),s:.8+rnd(.6),c:[["#fff","#ff5a2a"],["#ff7a30","#fff3e0"],["#f6f2ea","#222"],["#ffc23a","#fff"]][i%4]})),L:Array.from({length:Math.max(5,Math.round(W*H/60000))},()=>({x:rnd(W),y:rnd(H),r:20+rnd(26),a:rnd(6)})),R:[]}));
let f=x.createLinearGradient(0,0,0,H);f.addColorStop(0,"#0d5a62");f.addColorStop(1,"#04262e");x.fillStyle=f;x.fillRect(0,0,W,H);if(rnd(1)<d*.7)m.R.push({x:rnd(W),y:rnd(H),r:0});m.R=m.R.filter(r=>(r.r+=d*26)<62);for(const r of m.R)for(const k of[0,10]){if(r.r<=k)continue;x.strokeStyle=`rgba(215,250,255,${.5*(1-r.r/62)})`;x.lineWidth=1.4;x.beginPath();x.arc(r.x,r.y,r.r-k,0,7);x.stroke()}
for(const a of m.F){a.a+=Math.sin(t/2300+a.p)*d*.55;a.x+=Math.cos(a.a)*a.v*d;a.y+=Math.sin(a.a)*a.v*d;const B=50;if(a.x<-B)a.x=W+B;if(a.x>W+B)a.x=-B;if(a.y<-B)a.y=H+B;if(a.y>H+B)a.y=-B;x.save();x.translate(a.x,a.y);x.rotate(a.a);x.scale(a.s,a.s);const w=k=>Math.sin(t/190+a.p-k*.07)*(.05*k+1)*1.5,R=k=>k<12?4+k*.5:10*Math.pow(Math.max(0,1-(k-12)/58),.75);
const body=()=>{x.beginPath();for(let k=0;k<=64;k+=4)x.lineTo(24-k,w(k)-R(k));for(let k=64;k>=0;k-=4)x.lineTo(24-k,w(k)+R(k));x.closePath()};x.fillStyle=a.c[0]+"";x.globalAlpha=.55;const z=Math.sin(t/260+a.p)*3;for(const e of[-1,1]){x.beginPath();x.moveTo(10,e*7);x.quadraticCurveTo(2,e*(22+z),-9,e*(19+z));x.quadraticCurveTo(-3,e*10,0,e*7);x.fill()}x.beginPath();x.moveTo(-38,w(62));x.quadraticCurveTo(-52,w(76)-12,-64,w(86)-11);x.quadraticCurveTo(-54,w(80),-64,w(86)+11);x.quadraticCurveTo(-52,w(76)+12,-38,w(62));x.fill();x.globalAlpha=1;body();x.fill();x.save();body();x.clip();x.fillStyle=a.c[1];for(const[X,Y,q,u]of[[15,-2,8,6],[-6,4,11,7],[-26,-3,8,6]]){x.beginPath();x.ellipse(X,Y+w(24-X),q,u,.3,0,7);x.fill()}x.restore();x.fillStyle="#111";for(const e of[-5,5]){x.beginPath();x.arc(20,e+w(4),1.3,0,7);x.fill()}x.restore()}
for(const l of m.L){const Y=l.y+Math.sin(t/2600+l.a)*3;x.fillStyle="#1f7a4b";x.beginPath();x.moveTo(l.x,Y);x.arc(l.x,Y,l.r,l.a+.3,l.a+6);x.fill();x.strokeStyle="#5cba7d77";x.lineWidth=1;for(let k=1;k<9;k++){const u=l.a+.3+k*.66;x.beginPath();x.moveTo(l.x,Y);x.lineTo(l.x+Math.cos(u)*l.r*.9,Y+Math.sin(u)*l.r*.9);x.stroke()}}};
  const yagmur=d=>{const dr=(g,X,Y,r)=>{const f=g.createRadialGradient(X-r*.3,Y-r*.5,0,X,Y,r*1.3);f.addColorStop(0,"rgba(255,255,255,.85)");f.addColorStop(.35,"rgba(190,215,240,.35)");f.addColorStop(1,"rgba(10,20,35,.5)");g.fillStyle=f;g.beginPath();g.ellipse(X,Y,r,r*1.25,0,0,7);g.fill()},m=once("yg",()=>{const[o,g]=off(),h=g.createLinearGradient(0,0,0,H);h.addColorStop(0,"#111c2c");h.addColorStop(1,"#1a1420");g.fillStyle=h;g.fillRect(0,0,W,H);const C=["255,176,84","255,96,88","94,176,255","255,226,150","140,120,255"];for(let i=0;i<W*H/9000;i++){const X=rnd(W),Y=H*.15+rnd(H*.85),r=12+rnd(34),c=C[i%5],f=g.createRadialGradient(X,Y,r*.6,X,Y,r);f.addColorStop(0,`rgba(${c},.34)`);f.addColorStop(1,`rgba(${c},0)`);g.fillStyle=f;g.beginPath();g.arc(X,Y,r,0,7);g.fill()}for(let i=0;i<W*H/900;i++)dr(g,rnd(W),rnd(H),.8+rnd(2.4));return{o,g,S:Array.from({length:Math.round(W*H/9000)},()=>({x:rnd(W),y:rnd(H),r:3+rnd(3.5),v:0,w:rnd(4)}))}});x.drawImage(m.o,0,0);for(const a of m.S){a.w-=d;if(a.w<0){a.v=a.v?0:50+rnd(190);a.w=a.v?.3+rnd(1):.4+rnd(3)}a.y+=a.v*d;a.x+=a.v?Math.sin(a.y*.06)*.5:0;if(a.y>H+12){a.y=-10;a.x=rnd(W)}if(a.v){const f=x.createLinearGradient(0,a.y-70,0,a.y);f.addColorStop(0,"rgba(200,225,250,0)");f.addColorStop(1,"rgba(200,225,250,.34)");x.fillStyle=f;x.fillRect(a.x-a.r*.5,a.y-70,a.r,70)}dr(x,a.x,a.y,a.r)}};
  const cark=(d,t)=>{const m=once("ck",()=>{const G=[],M0=7,add=(X,Y,n,p,th)=>{const r=n*M0/2,s=Math.ceil(r+10),o=document.createElement("canvas");o.width=o.height=s*2;const g=o.getContext("2d");g.translate(s,s);const f=g.createRadialGradient(-r*.3,-r*.4,0,0,0,r*1.2);const q=[["#f0cf8a","#8a6126"],["#c7ccd2","#565d66"],["#dd9a62","#7a3f1d"]][G.length%3];f.addColorStop(0,q[0]);f.addColorStop(1,q[1]);g.fillStyle=f;g.beginPath();for(let i=0;i<n;i++){const a=i/n*6.28319,u=6.28319/n;for(const[k,e]of[[-.27,-4],[-.15,4.5],[.15,4.5],[.27,-4]])g.lineTo(Math.cos(a+k*u)*(r+e),Math.sin(a+k*u)*(r+e))}g.closePath();g.fill();g.globalCompositeOperation="destination-out";const sp=n>16?6:n>11?5:0;for(let i=0;i<sp;i++){const a=i/sp*6.28319;g.beginPath();g.arc(Math.cos(a)*r*.56,Math.sin(a)*r*.56,r*.2,0,7);g.fill()}g.beginPath();g.arc(0,0,Math.max(4,r*.12),0,7);g.fill();g.globalCompositeOperation="source-over";g.strokeStyle="#0006";g.lineWidth=2;g.beginPath();g.arc(0,0,r*.84,0,7);g.stroke();const e={x:X,y:Y,n,r,s,o,p,th};G.push(e);return e};const cols=Math.max(1,Math.round(W/420));for(let k=0;k<cols;k++){let a=add(W*(k+.25)/cols,10,18,null,0),q=1;while(a.y<H+60){const n=10+Math.floor(rnd(15)),L=(a.n+n)*M0/2,lo=W*(k+.5+q*.33)/cols;let dx=Math.max(-L*.9,Math.min(L*.9,lo-a.x)),th=Math.atan2(Math.sqrt(L*L-dx*dx),dx);a=add(a.x+Math.cos(th)*L,a.y+Math.sin(th)*L,n,a,th);q*=-1}}return{G}});x.fillStyle="#15110c";x.fillRect(0,0,W,H);for(const a of m.G){a.a=a.p?a.th+Math.PI+Math.PI/a.n-(a.p.a-a.th)*a.p.n/a.n:t/2600;x.save();x.translate(a.x,a.y);x.rotate(a.a);x.drawImage(a.o,-a.s,-a.s);x.restore()}};
  const istanbul=(d,t)=>{const hz=H*.56,m=once("is",()=>{const[o,g]=off(),f=g.createLinearGradient(0,0,0,hz);f.addColorStop(0,"#231645");f.addColorStop(.45,"#8e3a68");f.addColorStop(.8,"#ef7d55");f.addColorStop(1,"#ffc36e");g.fillStyle=f;g.fillRect(0,0,W,hz+2);const X0=W*.5,s=g.createRadialGradient(X0,hz-30,10,X0,hz-30,190);s.addColorStop(0,"#fff4cf");s.addColorStop(.22,"#ffdf95");s.addColorStop(.24,"#ffdf9566");s.addColorStop(1,"#ffb25c00");g.fillStyle=s;g.fillRect(0,0,W,hz);
const mos=(X,k,c)=>{g.fillStyle=c;const B=hz+2,D=(u,w,h)=>{g.beginPath();g.ellipse(X+u*k,B-h*k,w*k,w*.82*k,0,Math.PI,0);g.fill();g.fillRect(X+u*k-1,B-h*k-w*.82*k-7*k,2,8*k)};g.fillRect(X-52*k,B-26*k,104*k,26*k);g.fillRect(X-27*k,B-44*k,54*k,30*k);D(0,26,43);D(-33,15,25);D(33,15,25);for(const u of[-66,-50,50,66]){g.fillRect(X+u*k-2*k,B-92*k,4*k,92*k);g.fillRect(X+u*k-3.4*k,B-66*k,6.8*k,3*k);g.beginPath();g.moveTo(X+u*k-2.6*k,B-91*k);g.lineTo(X+u*k,B-110*k);g.lineTo(X+u*k+2.6*k,B-91*k);g.fill()}},kule=(X,k,c)=>{g.fillStyle=c;g.fillRect(X-11*k,hz+2-62*k,22*k,62*k);g.fillRect(X-13*k,hz-62*k,26*k,5*k);g.beginPath();g.moveTo(X-13*k,hz-61*k);g.lineTo(X,hz-94*k);g.lineTo(X+13*k,hz-61*k);g.fill()};
g.fillStyle="#7a345f";for(let X=0;X<W;X+=14)g.fillRect(X,hz-16-rnd(26),14.5,50);for(let X=90,i=0;X<W+120;X+=230,i++)i%2?kule(X,1.25,"#3b1c48"):mos(X,1+.25*(i%3),"#3b1c48");g.fillStyle="#3b1c48";for(let X=0;X<W;X+=18)g.fillRect(X,hz-4-rnd(13),18.5,20);return{o}});
x.drawImage(m.o,0,0);const f=x.createLinearGradient(0,hz,0,H);f.addColorStop(0,"#d9705a");f.addColorStop(.3,"#6b2f62");f.addColorStop(1,"#1b1236");x.fillStyle=f;x.fillRect(0,hz,W,H-hz);for(let i=0;i<70;i++){const q=(i/70)**1.5,Y=hz+4+q*(H-hz),w=(14+q*70)*(.6+.4*Math.sin(t/700+i*1.9)),X=W/2+Math.sin(i*7.3)*(18+q*W*.4)+Math.sin(t/1300+i)*8;x.fillStyle=`rgba(255,214,140,${.5*(1-q)+.08})`;x.fillRect(X-w/2,Y,w,1.5+q*2)}
const X=W+80-(t/1000*16)%(W+200),Y=hz+34+Math.sin(t/900)*1.5;x.fillStyle="#1d1230";x.beginPath();x.moveTo(X-48,Y);x.lineTo(X+46,Y);x.lineTo(X+38,Y+13);x.lineTo(X-38,Y+13);x.fill();x.fillStyle="#f4e6d2";x.fillRect(X-36,Y-10,68,10);x.fillRect(X-24,Y-18,44,8);x.fillStyle="#1d1230";for(let i=0;i<7;i++)x.fillRect(X-31+i*9,Y-7,5,4);x.fillStyle="#d8402f";x.fillRect(X-4,Y-32,10,14);for(let i=0;i<6;i++)x.fillStyle=`rgba(60,40,70,${.34-i*.05})`,x.beginPath(),x.arc(X+6+i*11,Y-38-i*5,4+i*2,0,7),x.fill();
x.strokeStyle="#2a1638";x.lineWidth=2;for(let i=0;i<7;i++){const q=((t/1000*(14+i*2)+i*170)%(W+80))-40,b=H*(.1+.05*(i%5))+Math.sin(t/1500+i)*10,w=6+3*Math.sin(t/170+i*2);x.beginPath();x.moveTo(q-10,b-w*.6);x.quadraticCurveTo(q-4,b-w,q,b);x.quadraticCurveTo(q+4,b-w,q+10,b-w*.6);x.stroke()}};
  const yaprak=(d,t)=>{const m=once("yp",()=>({L:Array.from({length:Math.max(26,Math.round(W*H/11000))},(_,i)=>({x:rnd(W),y:rnd(H),s:.7+rnd(1),v:24+rnd(34),p:rnd(6),q:.6+rnd(1.2),c:["#d9531e","#f0a02c","#b3321f","#e8c04a","#8f4a1f","#c9731f"][i%6]}))}));x.clearRect(0,0,W,H);for(const a of m.L){a.y+=a.v*d;if(a.y>H+30){a.y=-30;a.x=rnd(W)}const X=a.x+Math.sin(t/1400*a.q+a.p)*34;x.save();x.translate(X,a.y);x.rotate(Math.sin(t/1100*a.q+a.p)*1.1+a.p);x.scale(a.s,a.s*(.35+.65*Math.abs(Math.cos(t/900*a.q+a.p))));x.fillStyle=a.c;x.beginPath();x.moveTo(0,-20);for(const[l,r]of[[9,-9],[7,-5],[14,0],[8,4],[10,11]])x.lineTo(l,r);x.lineTo(0,15);for(const[l,r]of[[10,11],[8,4],[14,0],[7,-5],[9,-9]])x.lineTo(-l,r);x.fill();x.strokeStyle="#0005";x.lineWidth=1.2;x.beginPath();x.moveTo(0,-15);x.lineTo(0,23);x.moveTo(0,4);x.lineTo(9,0);x.moveTo(0,4);x.lineTo(-9,0);x.stroke();x.restore()}};
  const balon=(d,t)=>{const m=once("bl",()=>{const[o,g]=off(),f=g.createLinearGradient(0,0,0,H);f.addColorStop(0,"#33356e");f.addColorStop(.4,"#a0618f");f.addColorStop(.68,"#ffb283");f.addColorStop(1,"#ffe0a8");g.fillStyle=f;g.fillRect(0,0,W,H);[["#c98a78",.74],["#9a5f5c",.84],["#5d3a48",.94]].forEach(([c,q],j)=>{g.fillStyle=c;for(let X=-20;X<W+40;X+=26+rnd(34)){const w=14+rnd(20),h=(36+rnd(74))*(1+j*.25),B=H*q+20;g.beginPath();g.moveTo(X-w,B+20);g.quadraticCurveTo(X-w*.5,B-h*.5,X-w*.22,B-h);g.lineTo(X+w*.22,B-h);g.quadraticCurveTo(X+w*.5,B-h*.5,X+w,B+20);g.fill();g.beginPath();g.moveTo(X-w*.42,B-h+2);g.quadraticCurveTo(X,B-h-20-j*4,X+w*.42,B-h+2);g.fill()}g.fillRect(0,H*q+18,W,H)});const P=[["#e5484d","#fff1d6"],["#2f80c3","#ffd15c"],["#f2a33a","#7a2f6b"],["#3aa58c","#fff1d6"],["#8a4fc9","#ffb9d5"],["#e8743b","#26406e"]];return{o,B:Array.from({length:Math.max(8,Math.round(W/95))},(_,i)=>{const k=.45+rnd(1),s=document.createElement("canvas"),w=Math.ceil(64*k),h=Math.ceil(88*k);s.width=w;s.height=h;const q=s.getContext("2d"),c=P[i%6];q.scale(k,k);q.beginPath();q.moveTo(24,66);q.bezierCurveTo(18,54,2,46,2,30);q.arc(32,30,30,Math.PI,0);q.bezierCurveTo(62,46,46,54,40,66);q.closePath();q.save();q.clip();for(let n=0;n<9;n++){q.fillStyle=c[n%2];q.beginPath();const a=Math.cos(n/9*Math.PI)*-30,b=Math.cos((n+1)/9*Math.PI)*-30;q.moveTo(32,-2);q.quadraticCurveTo(32+a*1.35,30,32+a*.27,68);q.lineTo(32+b*.27,68);q.quadraticCurveTo(32+b*1.35,30,32,-2);q.fill()}const e=q.createRadialGradient(22,18,2,32,32,40);e.addColorStop(0,"#ffffff66");e.addColorStop(.5,"#fff0");e.addColorStop(1,"#0005");q.fillStyle=e;q.fillRect(0,0,64,70);q.restore();q.strokeStyle="#4a2c22";q.beginPath();q.moveTo(25,66);q.lineTo(27,78);q.moveTo(39,66);q.lineTo(37,78);q.stroke();q.fillStyle="#6b3f26";q.fillRect(26,77,12,9);return{s,k,x:rnd(W),y:H*(.03+rnd(.62)),p:rnd(6)}}).sort((a,b)=>a.k-b.k)}});x.drawImage(m.o,0,0);for(const b of m.B){const w=b.s.width,X=(b.x+t/1000*7*b.k)%(W+w*2)-w;x.drawImage(b.s,X,b.y+Math.sin(t/2800+b.p)*12)}};
  const sehir=(d,t)=>{const m=once("sh",()=>{const[o,g]=off(),f=g.createLinearGradient(0,0,0,H);f.addColorStop(0,"#090518");f.addColorStop(.55,"#3a1262");f.addColorStop(1,"#b02a7c");g.fillStyle=f;g.fillRect(0,0,W,H);const s=g.createRadialGradient(W*.6,H*.3,0,W*.6,H*.3,150);s.addColorStop(0,"#ff9ad5");s.addColorStop(.42,"#ff5fb4");s.addColorStop(.44,"#ff5fb444");s.addColorStop(1,"#ff5fb400");g.fillStyle=s;g.fillRect(0,0,W,H);const F=[];[["#2c1250",.3,.5],["#1a0b38",.42,.42],["#0c0620",.6,.34]].forEach(([c,q,v],j)=>{for(let X=-10;X<W;){const w=30+rnd(46)+j*8,Y=H*(q+rnd(v)*.8);g.fillStyle=c;g.fillRect(X,Y,w-3,H);if(rnd(1)<.4)g.fillRect(X+w/2-1,Y-26,2,26);if(rnd(1)<.3){g.beginPath();g.moveTo(X,Y);g.lineTo(X+w*.5,Y-20);g.lineTo(X+w-3,Y);g.fill()}for(let y=Y+8;y<H;y+=9+j*2)for(let u=X+5;u<X+w-8;u+=7+j){if(rnd(1)<.36){g.fillStyle=["#ffd27a","#2de2ff","#ff6fd0","#ffe9c0"][Math.floor(rnd(4))]+["66","99","cc"][j];g.fillRect(u,y,3+j*.6,4+j*.6)}}if(j&&rnd(1)<.34)F.push({x:X+w*.3,y:Y+22,h:34+rnd(50),c:rnd(1)<.5?"45,226,255":"255,79,216",p:rnd(6)});X+=w}});return{o,F,C:Array.from({length:Math.max(10,Math.round(W/60))},(_,i)=>({y:H*(.12+rnd(.7)),x:rnd(W),v:(i%2?1:-1)*(50+rnd(110)),c:i%2?"255,90,110":"140,235,255"}))}});x.drawImage(m.o,0,0);for(const a of m.F){const k=Math.sin(t/90+a.p*9)>.96?.2:.75+.25*Math.sin(t/800+a.p);x.fillStyle=`rgba(${a.c},${.22*k})`;x.fillRect(a.x-5,a.y-5,19,a.h+10);x.fillStyle=`rgba(${a.c},${k})`;x.fillRect(a.x,a.y,3,a.h);for(let y=0;y<a.h;y+=9)x.fillRect(a.x+5,a.y+y,5,5)}for(const a of m.C){a.x+=a.v*d;if(a.x>W+60)a.x=-60;if(a.x<-60)a.x=W+60;const e=a.x-Math.sign(a.v)*46,f=x.createLinearGradient(a.x,0,e,0);f.addColorStop(0,`rgba(${a.c},1)`);f.addColorStop(1,`rgba(${a.c},0)`);x.fillStyle=f;x.fillRect(Math.min(a.x,e),a.y,46,2);x.fillStyle="#fff";x.fillRect(a.x-1.5,a.y-1,4,4)}};
  const bocek=(d,t)=>{const m=once("bc",()=>{const[o,g]=off(),f=g.createLinearGradient(0,0,0,H);f.addColorStop(0,"#0b1c33");f.addColorStop(.6,"#1d4450");f.addColorStop(1,"#0a1a1c");g.fillStyle=f;g.fillRect(0,0,W,H);const s=g.createRadialGradient(W*.7,H*.16,0,W*.7,H*.16,120);s.addColorStop(0,"#fdfbe2");s.addColorStop(.25,"#f2f0cf");s.addColorStop(.27,"#f2f0cf3a");s.addColorStop(1,"#f2f0cf00");g.fillStyle=s;g.fillRect(0,0,W,H);["#1b3f4a","#122d36","#091a20"].forEach((c,j)=>{g.fillStyle=c;for(let X=-20;X<W+30;X+=34+j*20+rnd(38)){const h=H*(.42+rnd(.3)+j*.06),w=24+j*13+rnd(14),B=H*(.86+j*.07);g.fillRect(X-2-j,B-h*.3,4+j*2,H);for(let k=0;k<6;k++){const y=B-h+k*h*.15,q=w*(.3+k*.15);g.beginPath();g.moveTo(X,y);g.quadraticCurveTo(X+q*.4,y+h*.16,X+q,y+h*.22);g.lineTo(X-q,y+h*.22);g.quadraticCurveTo(X-q*.4,y+h*.16,X,y);g.fill()}}g.fillRect(0,H*(.9+j*.04),W,H);const a=g.createLinearGradient(0,H*.5,0,H);a.addColorStop(0,"#9fd8d600");a.addColorStop(1,"#9fd8d61f");g.fillStyle=a;g.fillRect(0,0,W,H)});const q=document.createElement("canvas");q.width=q.height=48;const e=q.getContext("2d"),r=e.createRadialGradient(24,24,0,24,24,24);r.addColorStop(0,"#fffde0");r.addColorStop(.12,"#f2ff8a");r.addColorStop(.35,"#c8f0508c");r.addColorStop(1,"#a8e03000");e.fillStyle=r;e.fillRect(0,0,48,48);return{o,q,L:Array.from({length:Math.max(34,Math.round(W*H/8500))},()=>({x:rnd(W),y:H*.15+rnd(H*.85),p:rnd(6),q:.4+rnd(.9),s:.4+rnd(.8)}))}});x.drawImage(m.o,0,0);for(const a of m.L){const k=Math.max(0,Math.sin(t/900*a.q+a.p*3)),X=a.x+Math.sin(t/2600*a.q+a.p)*46,Y=a.y+Math.cos(t/3100*a.q+a.p*2)*34,s=48*a.s;x.globalAlpha=.1+.9*k;x.drawImage(m.q,X-s/2,Y-s/2,s,s)}x.globalAlpha=1};
  const cekirdek=(d,t)=>{const m=once("ck2",()=>{const S=["#8a5430","#6b3c20","#4a2714"].map(c=>{const o=document.createElement("canvas");o.width=72;o.height=96;const g=o.getContext("2d");g.translate(36,48);const f=g.createRadialGradient(-10,-16,2,0,0,46);f.addColorStop(0,"#d79a67");f.addColorStop(.3,c);f.addColorStop(1,"#1d0e07");g.fillStyle=f;g.beginPath();g.ellipse(0,0,30,43,0,0,7);g.fill();g.strokeStyle="#170a05";g.lineWidth=5;g.beginPath();g.moveTo(2,-41);g.bezierCurveTo(-15,-16,15,14,-2,41);g.stroke();g.strokeStyle="#e3ab7855";g.lineWidth=1.6;g.beginPath();g.moveTo(6,-38);g.bezierCurveTo(-10,-15,20,14,3,38);g.stroke();return o});return{S,B:Array.from({length:Math.max(34,Math.round(W*H/8500))},(_,i)=>{const k=.18+rnd(.52);return{x:rnd(W),y:rnd(H),k,v:40+k*190,a:rnd(6),q:rnd(2)-1,i:i%3}}).sort((a,b)=>a.k-b.k)}});const f=x.createLinearGradient(0,0,0,H);f.addColorStop(0,"#3a2013");f.addColorStop(1,"#120804");x.fillStyle=f;x.fillRect(0,0,W,H);for(const b of m.B){b.y+=b.v*d;b.a+=b.q*d;if(b.y>H+50){b.y=-50;b.x=rnd(W)}x.save();x.translate(b.x+Math.sin(t/1700+b.q*6)*8,b.y);x.rotate(b.a);x.scale(b.k,b.k);x.globalAlpha=.55+b.k*.6>1?1:.55+b.k*.6;x.drawImage(m.S[b.i],-36,-48);x.restore()}};
  const MODLAR = {cekirdek:cekirdek,kahve:kahve,balon:balon,sehir:sehir,bocek:bocek,istanbul:istanbul,yagmur:yagmur,cark:cark,yaprak:yaprak,koi:koi,mermer:mermer,col:col,tezgah:tezgah,sinir:sinir,gezegen:gezegen,hucre:hucre,tahta:tahta,egri:egri,dna:dna,devre:devre,uzay:uzay,ag:(d,t)=>net(d),piksel:(d,t)=>pix(t/1000)};
  const boyut = () => {
    if (!c) return;
    const w = innerWidth, h = Math.max(1, c.clientHeight || innerHeight);
    if (w === W && h === H) return;   /* telefonda adres çubuğu gizlenince zemin yeniden çizilmesin */
    W = c.width = w; H = c.height = h; memo = {};
    P = Array.from({ length: Math.min(90, Math.round(W * H / 7000)) }, () => ({ x: rnd(W), y: rnd(H), u: (Math.random() - .5) * 26, v: (Math.random() - .5) * 26 }));
    mk();
    if (still.matches) ciz(performance.now());
  };
  const ciz = t => { const d = Math.min(.1, Math.max(0, (t - last) / 1000)); last = t; MODLAR[aktif](d, t); };
  const kare = t => { raf = requestAnimationFrame(kare); if (t - last >= 32) ciz(t); };
  const durdur = () => { cancelAnimationFrame(raf); raf = 0; if (c) c.remove(); c = x = null; W = H = 0; memo = {}; };
  addEventListener("resize", boyut);

  /* ---- uygula: yalnızca ana ekranda ---- */
  function uygula() {
    const id = document.body.classList.contains("hm") ? secim : "";
    if (id === aktif) return;
    durdur(); aktif = id;
    for (const k of ["gzCss", "gzBlob"]) document.getElementById(k)?.remove();
    const t = TEMALAR.find(v => v.id === id);
    if (!t) { delete R.dataset.z; return; }
    document.head.append(el("style", "gzCss", ORTAK + "\n" + t.css));
    if (t.font && !document.getElementById("gzF-" + id)) { const l = el("link", "gzF-" + id); l.rel = "stylesheet"; l.href = `https://fonts.googleapis.com/css2?family=${t.font}&display=swap`; document.head.append(l); }
    R.dataset.z = id;
    if (id === "cam") { const b = el("div", "gzBlob"); b.innerHTML = "<i></i><i></i><i></i>"; document.body.prepend(b); }
    if (MODLAR[id]) {
      c = el("canvas", "gzBg"); c.setAttribute("aria-hidden", "true"); document.body.prepend(c); x = c.getContext("2d");
      boyut(); if (!still.matches) { last = performance.now(); raf = requestAnimationFrame(kare); }
    }
  }
  function sec(id) { secim = id; try { id ? localStorage.setItem(KEY, id) : localStorage.removeItem(KEY); } catch {} uygula(); ciz_bar(); }

  /* ---- seçim çubuğu ---- */
  const HEPSI = [{ id: "", ad: "Standart" }, ...TEMALAR];
  const bar = el("div", "gzBar"); bar.hidden = true;
  bar.setAttribute("role", "group"); bar.setAttribute("aria-label", "Görünüm seç");
  bar.innerHTML = `<button type="button" class="ar" data-gz="-1" aria-label="Önceki görünüm">‹</button><div id="gzList">${HEPSI.map(t => `<button type="button" data-t="${t.id}">${t.ad}</button>`).join("")}</div><button type="button" class="ar" data-gz="1" aria-label="Sonraki görünüm">›</button><div class="alt"><span id="gzNo"></span><button type="button" data-gz="0">✓ Tamam</button></div>`;
  function ciz_bar() {
    if (bar.hidden) return;
    const list = bar.querySelector("#gzList");
    for (const b of list.children) { const on = b.dataset.t === secim; b.setAttribute("aria-pressed", on); if (on) list.scrollTo({ left: b.offsetLeft - list.offsetLeft - (list.clientWidth - b.offsetWidth) / 2, behavior: "smooth" }); }
    bar.querySelector("#gzNo").textContent = `${HEPSI.findIndex(t => t.id === secim) + 1} / ${HEPSI.length} · bu cihazda saklanır`;
  }
  const kapat = () => { if (bar.hidden) return;   /* sınıfa boşuna dokunma: gözlemci sonsuz döngüye girer */
    bar.hidden = true; document.body.classList.remove("gzOpen"); };
  bar.addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return; e.stopPropagation();
    if (b.dataset.t !== undefined) return sec(b.dataset.t);
    const n = +b.dataset.gz; if (!n) return kapat();
    sec(HEPSI[(HEPSI.findIndex(t => t.id === secim) + n + HEPSI.length) % HEPSI.length].id);
  });
  document.addEventListener("click", e => { const b = e.target.closest("[data-act]"); if (b && b.dataset.act !== "gorunum") kapat(); }, true);   /* kart / düğme açılınca çubuk kapansın, kaydet düğmesini örtmesin */
  document.body.append(bar);
  new MutationObserver(() => { if (!document.body.classList.contains("hm")) kapat(); uygula(); }).observe(document.body, { attributes: true, attributeFilter: ["class"] });
  uygula();
  window.KaleGorunum = { ac() { bar.hidden = false; document.body.classList.add("gzOpen"); ciz_bar();
    const k = document.querySelector(".oc"); if (k) scrollTo({ top: Math.max(0, k.getBoundingClientRect().top + scrollY - (innerWidth < 900 ? 16 : document.querySelector("header").offsetHeight + 16)) }); }   /* kartlar görünsün */ };
})();
