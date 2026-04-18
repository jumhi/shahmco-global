import { useState, useEffect, useRef, useCallback } from "react";

/* ─────────────────────────────────────────────
   SHAHMCO GLOBAL FZC LLC
   Sharjah Publishing City Free Zone (SPCFZ)
   License No: 4423928.01
   Catchphrase: Corporate Advisory & Software Solutions
───────────────────────────────────────────── */

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;0,700;1,300;1,400;1,600&family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500;9..40,600&display=swap');
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
:root{
  --gold:#C9A432;--gold-l:#E4C76B;--gold-d:#A07A1E;--gold-xl:#F0D87A;
  --blue:#0066FF;--blue-l:#3B82F6;--blue-d:#0041CC;--blue-xl:#93C5FD;
  --pu-0:#08050F;--pu-1:#0E0A1A;--pu-2:#120D22;--pu-3:#1A1235;
  --pu-4:#1E1540;--pu-5:#251C4A;--pu-b:#2A1F55;
  --tx-1:#F5F0E8;--tx-2:#C8BFDF;--tx-3:#9B91B5;--tx-4:#6B6090;
}
html{scroll-behavior:smooth}
body{background:var(--pu-1);color:var(--tx-1);font-family:'DM Sans',sans-serif;font-size:16px;line-height:1.7;overflow-x:hidden}

/* LOADER */
.loader{position:fixed;inset:0;z-index:9999;background:var(--pu-0);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:0;transition:opacity 0.8s ease,visibility 0.8s ease}
.loader.out{opacity:0;visibility:hidden;pointer-events:none}
.loader-inner{display:flex;flex-direction:column;align-items:center;gap:20px}
.loader-logo-wrap{animation:lPulse 2s ease-in-out infinite}
@keyframes lPulse{0%,100%{filter:drop-shadow(0 0 6px rgba(201,164,50,0.3))}50%{filter:drop-shadow(0 0 28px rgba(201,164,50,1))}}
.loader-brand{font-family:'Cormorant Garamond',serif;font-size:24px;font-weight:600;color:var(--gold);letter-spacing:0.18em;text-transform:uppercase;animation:lFade 2s ease-in-out infinite}
.loader-catch{font-size:9px;letter-spacing:0.3em;text-transform:uppercase;color:var(--tx-4);margin-top:-14px;animation:lFade 2s ease-in-out infinite 0.2s}
@keyframes lFade{0%,100%{opacity:0.35}50%{opacity:1}}
.loader-bar{width:140px;height:1px;background:rgba(201,164,50,0.12);position:relative;overflow:hidden;margin-top:4px}
.loader-bar::after{content:'';position:absolute;left:-100%;top:0;bottom:0;width:100%;background:linear-gradient(to right,transparent,var(--gold),transparent);animation:lBar 1.5s ease-in-out infinite}
@keyframes lBar{to{left:200%}}

/* NAV */
nav{position:fixed;top:0;left:0;right:0;z-index:500;height:72px;display:flex;align-items:center;justify-content:space-between;padding:0 52px;transition:background 0.4s,box-shadow 0.4s,border-color 0.4s;border-bottom:1px solid transparent}
nav.scrolled{background:rgba(8,5,15,0.95);backdrop-filter:blur(18px);border-color:rgba(201,164,50,0.1);box-shadow:0 4px 40px rgba(0,0,0,0.6)}
.nb{display:flex;align-items:center;gap:13px;cursor:pointer}
.nb-text .n1{font-family:'Cormorant Garamond',serif;font-size:17px;font-weight:600;color:var(--gold);letter-spacing:0.1em;line-height:1.2}
.nb-text .n2{font-size:8.5px;font-weight:400;letter-spacing:0.2em;text-transform:uppercase;color:var(--tx-4);line-height:1}
.nb-text .n3{font-size:7.5px;font-weight:400;letter-spacing:0.14em;text-transform:uppercase;color:rgba(201,164,50,0.4);line-height:1;margin-top:1px}
.nl{display:flex;align-items:center;gap:32px}
.nb-btn{background:none;border:none;color:var(--tx-3);font-family:'DM Sans',sans-serif;font-size:11.5px;font-weight:500;letter-spacing:0.1em;text-transform:uppercase;cursor:pointer;padding:4px 0;position:relative;transition:color 0.25s}
.nb-btn::after{content:'';position:absolute;bottom:-3px;left:0;right:0;height:1px;background:var(--gold);transform:scaleX(0);transform-origin:center;transition:transform 0.3s}
.nb-btn:hover,.nb-btn.active{color:var(--gold-l)}
.nb-btn.active::after,.nb-btn:hover::after{transform:scaleX(1)}
.nc{background:transparent;border:1px solid rgba(201,164,50,0.45);color:var(--gold);font-family:'DM Sans',sans-serif;font-size:11px;font-weight:600;letter-spacing:0.12em;text-transform:uppercase;padding:9px 22px;cursor:pointer;transition:all 0.3s;position:relative;overflow:hidden}
.nc::before{content:'';position:absolute;inset:0;background:var(--gold);transform:translateX(-100%);transition:transform 0.3s;z-index:-1}
.nc:hover{color:var(--pu-1);border-color:var(--gold)}
.nc:hover::before{transform:translateX(0)}

/* REVEAL */
.pw{animation:pgIn 0.5s ease both}
@keyframes pgIn{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:translateY(0)}}
.rv{opacity:0;transform:translateY(22px);transition:opacity 0.7s ease,transform 0.7s ease}
.rv.vis{opacity:1;transform:translateY(0)}
.rl{opacity:0;transform:translateX(-26px);transition:opacity 0.7s ease,transform 0.7s ease}
.rl.vis{opacity:1;transform:translateX(0)}
.rr{opacity:0;transform:translateX(26px);transition:opacity 0.7s ease,transform 0.7s ease}
.rr.vis{opacity:1;transform:translateX(0)}

/* HERO */
.hero{position:relative;min-height:calc(100vh - 72px);display:flex;align-items:center;padding:100px 52px 80px;overflow:hidden}
.hbg{position:absolute;inset:0;background:radial-gradient(ellipse 75% 65% at 62% 46%,rgba(42,31,85,0.6) 0%,transparent 65%),radial-gradient(ellipse 40% 40% at 80% 15%,rgba(201,164,50,0.07) 0%,transparent 55%),linear-gradient(155deg,#08050F 0%,#0E0A1A 40%,#120D22 70%,#08050F 100%)}
.hgrid{position:absolute;inset:0;background-image:linear-gradient(to right,rgba(201,164,50,0.035) 1px,transparent 1px),linear-gradient(to bottom,rgba(201,164,50,0.035) 1px,transparent 1px);background-size:72px 72px;mask-image:radial-gradient(ellipse 80% 80% at 50% 50%,black,transparent)}
.hpart{position:absolute;inset:0;overflow:hidden;pointer-events:none}
.pt{position:absolute;border-radius:50%;background:var(--gold);animation:pfloat linear infinite;opacity:0}
@keyframes pfloat{0%{opacity:0;transform:translateY(100vh) scale(0)}8%{opacity:0.5}90%{opacity:0.15}100%{opacity:0;transform:translateY(-8vh) scale(1.8)}}
.hcon{position:relative;z-index:2;max-width:720px}
.hbadge{display:inline-flex;align-items:center;gap:9px;border:1px solid rgba(201,164,50,0.28);background:rgba(201,164,50,0.04);padding:7px 18px;margin-bottom:36px;font-size:10px;font-weight:500;letter-spacing:0.22em;text-transform:uppercase;color:var(--gold);animation:fsD 0.8s ease 0.3s both}
@keyframes fsD{from{opacity:0;transform:translateY(-10px)}to{opacity:1;transform:translateY(0)}}
.bdot{width:5px;height:5px;border-radius:50%;background:var(--gold);animation:blk 2.5s ease-in-out infinite}
@keyframes blk{0%,100%{opacity:1}50%{opacity:0.2}}
.hh1{font-family:'Cormorant Garamond',serif;font-size:clamp(42px,5.5vw,76px);font-weight:600;line-height:1.08;color:var(--tx-1);animation:fsU 0.9s ease 0.5s both}
.hh1 em{font-style:italic;color:var(--gold);display:block}
@keyframes fsU{from{opacity:0;transform:translateY(18px)}to{opacity:1;transform:translateY(0)}}
.hsub{font-size:16.5px;font-weight:300;color:var(--tx-3);line-height:1.82;max-width:530px;margin:22px 0 46px;animation:fsU 0.9s ease 0.7s both}
.hbtns{display:flex;gap:16px;flex-wrap:wrap;animation:fsU 0.9s ease 0.9s both}
.bg{background:var(--gold);color:var(--pu-1);font-family:'DM Sans',sans-serif;font-size:12px;font-weight:700;letter-spacing:0.12em;text-transform:uppercase;padding:14px 34px;border:none;cursor:pointer;transition:background 0.3s}
.bg:hover{background:var(--gold-l)}
.bgh{background:transparent;border:1px solid rgba(201,164,50,0.35);color:var(--gold-l);font-family:'DM Sans',sans-serif;font-size:12px;font-weight:500;letter-spacing:0.12em;text-transform:uppercase;padding:14px 34px;cursor:pointer;transition:all 0.3s}
.bgh:hover{border-color:var(--gold);background:rgba(201,164,50,0.07)}

/* TRUST BAR */
.tbar{background:var(--pu-3);border-top:1px solid rgba(201,164,50,0.07);border-bottom:1px solid rgba(201,164,50,0.07);padding:15px 52px;display:flex;align-items:center;overflow-x:auto}
.ti{display:flex;align-items:center;gap:9px;white-space:nowrap;padding:0 32px;border-right:1px solid var(--pu-b);flex-shrink:0}
.ti:first-child{padding-left:0}
.ti:last-child{border:none}
.ti-t{font-size:10px;font-weight:500;letter-spacing:0.14em;text-transform:uppercase;color:var(--tx-4)}

/* SECTIONS */
.sec{padding:96px 52px}
.sec-alt{background:var(--pu-3)}
.ey{font-size:10px;font-weight:500;letter-spacing:0.22em;text-transform:uppercase;color:var(--gold);margin-bottom:14px}
.st{font-family:'Cormorant Garamond',serif;font-size:clamp(32px,4vw,54px);font-weight:600;line-height:1.12;color:var(--tx-1)}
.st em{font-style:italic;color:var(--gold)}
.gr{width:44px;height:2px;background:linear-gradient(to right,var(--gold-d),var(--gold));margin:18px 0}
.sl{font-size:15.5px;color:var(--tx-3);max-width:540px;margin-top:10px;line-height:1.82;font-weight:300}

/* SVC CARDS */
.sg{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:1px;background:var(--pu-b)}
.sc{background:var(--pu-4);padding:46px 36px;position:relative;overflow:hidden;transition:background 0.35s}
.sc::before{content:'';position:absolute;top:0;left:0;right:0;height:2px;background:linear-gradient(90deg,transparent,var(--gold),transparent);transform:scaleX(0);transform-origin:left;transition:transform 0.5s}
.sc:hover{background:#211745}
.sc:hover::before{transform:scaleX(1)}
.sn{font-family:'Cormorant Garamond',serif;font-size:54px;font-weight:300;color:rgba(201,164,50,0.07);position:absolute;top:18px;right:24px;line-height:1;transition:color 0.4s}
.sc:hover .sn{color:rgba(201,164,50,0.13)}
.si{font-size:25px;margin-bottom:20px;display:block;transition:transform 0.3s}
.sc:hover .si{transform:scale(1.1)}
.stt{font-family:'Cormorant Garamond',serif;font-size:22px;font-weight:600;color:var(--tx-1);margin-bottom:14px;line-height:1.3}
.sl2{list-style:none}
.sl2 li{font-size:13.5px;color:var(--tx-3);padding:5px 0 5px 15px;position:relative;line-height:1.55;border-bottom:1px solid rgba(201,164,50,0.04)}
.sl2 li:last-child{border:none}
.sl2 li::before{content:'—';position:absolute;left:0;color:var(--gold-d);font-size:11px;top:7px}
.sd{margin-top:16px;padding:12px 14px;border:1px solid rgba(201,164,50,0.16);background:rgba(201,164,50,0.03);font-size:11.5px;color:rgba(201,164,50,0.75);line-height:1.65;font-style:italic;border-left:2px solid var(--gold-d)}

/* STEPS */
.stps{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:0;position:relative}
.stps::before{content:'';position:absolute;top:26px;left:12%;right:12%;height:1px;background:linear-gradient(to right,transparent,rgba(201,164,50,0.2),var(--gold-d),rgba(201,164,50,0.2),transparent)}
.stp{padding:0 20px;text-align:center;position:relative;z-index:1}
.sr{width:52px;height:52px;border:1px solid rgba(201,164,50,0.35);display:flex;align-items:center;justify-content:center;margin:0 auto 24px;font-family:'Cormorant Garamond',serif;font-size:20px;font-weight:600;color:var(--gold);background:var(--pu-1);transition:all 0.3s}
.stp:hover .sr{background:rgba(201,164,50,0.05);border-color:var(--gold);color:var(--gold-l)}
.stit{font-family:'Cormorant Garamond',serif;font-size:19px;font-weight:600;color:var(--tx-1);margin-bottom:9px}
.sde{font-size:13.5px;color:var(--tx-3);line-height:1.7}

/* COMPLIANCE */
.cst{background:var(--pu-4);border:1px solid var(--pu-b);border-left:3px solid var(--gold);padding:42px 46px;margin-bottom:24px}
.cgr{display:grid;grid-template-columns:1fr 1fr;gap:18px}
.cc{background:var(--pu-4);border:1px solid var(--pu-b);padding:34px;transition:border-color 0.3s}
.cc:hover{border-color:rgba(201,164,50,0.22)}
.cct{font-family:'Cormorant Garamond',serif;font-size:19px;font-weight:600;color:var(--gold-l);margin-bottom:16px;display:flex;align-items:center;gap:9px}
.cl{list-style:none}
.cl li{font-size:13.5px;color:var(--tx-3);padding:7px 0 7px 18px;position:relative;border-bottom:1px solid rgba(201,164,50,0.05)}
.cl li:last-child{border:none}
.cl li::before{content:'✓';position:absolute;left:0;color:var(--gold);font-size:10px;top:9px}
.nt{padding:20px 24px;border-left:2px solid rgba(201,164,50,0.35);background:rgba(201,164,50,0.03);margin-top:18px}
.nt p{font-size:13.5px;color:var(--tx-3);line-height:1.82}
.nt strong{color:var(--tx-2)}

/* ABOUT */
.agr{display:grid;grid-template-columns:1fr 1.15fr;gap:76px;align-items:center}
.sbx{background:var(--pu-4);border:1px solid var(--pu-b);padding:42px 38px;position:relative;overflow:hidden}
.sbx::before{content:'';position:absolute;left:0;top:0;bottom:0;width:2px;background:linear-gradient(to bottom,transparent,var(--gold),transparent)}
.ss{margin-bottom:26px;padding-bottom:26px;border-bottom:1px solid var(--pu-b)}
.ss:last-of-type{border:none;margin:0;padding:0}
.snu{font-family:'Cormorant Garamond',serif;font-size:48px;font-weight:600;color:var(--gold);line-height:1}
.slb{font-size:10.5px;font-weight:500;letter-spacing:0.12em;text-transform:uppercase;color:var(--tx-4);margin-top:3px}
.ap{font-size:15px;color:var(--tx-3);line-height:1.88;margin-bottom:17px;font-weight:300}
.tg{display:inline-block;border:1px solid rgba(201,164,50,0.22);color:rgba(201,164,50,0.65);font-size:10px;font-weight:500;letter-spacing:0.12em;text-transform:uppercase;padding:5px 12px;margin:3px;transition:all 0.25s;cursor:default}
.tg:hover{border-color:var(--gold);color:var(--gold);background:rgba(201,164,50,0.05)}

/* CONTACT */
.cgrd{display:grid;grid-template-columns:1fr 1.2fr;gap:60px}
.cii{display:flex;gap:15px;margin-bottom:26px}
.cic{width:44px;height:44px;border:1px solid rgba(201,164,50,0.22);display:flex;align-items:center;justify-content:center;color:var(--gold);font-size:15px;flex-shrink:0;transition:all 0.3s}
.cii:hover .cic{background:rgba(201,164,50,0.05);border-color:rgba(201,164,50,0.45)}
.cil{font-size:10px;font-weight:500;letter-spacing:0.12em;text-transform:uppercase;color:var(--tx-4);margin-bottom:3px}
.civ{font-size:14px;color:var(--tx-2);white-space:pre-line;line-height:1.65}
.frm{display:flex;flex-direction:column;gap:14px}
.fg{display:flex;flex-direction:column;gap:5px}
.fl{font-size:10px;font-weight:500;letter-spacing:0.12em;text-transform:uppercase;color:var(--tx-4)}
.fi,.fs,.fta{background:var(--pu-4);border:1px solid var(--pu-b);color:var(--tx-1);font-family:'DM Sans',sans-serif;font-size:14px;padding:11px 15px;outline:none;transition:border-color 0.25s;width:100%}
.fi:focus,.fs:focus,.fta:focus{border-color:rgba(201,164,50,0.4)}
.fs option{background:var(--pu-2)}
.fta{resize:vertical;min-height:112px}
.fdis{font-size:11.5px;color:var(--tx-4);font-style:italic;line-height:1.65}

/* LEGAL PAGES (ToS / Privacy) */
.legal-page{padding:72px 52px 96px;max-width:860px;margin:0 auto}
.legal-page h1{font-family:'Cormorant Garamond',serif;font-size:clamp(32px,4vw,52px);font-weight:600;color:var(--tx-1);margin-bottom:8px}
.legal-page h1 em{font-style:italic;color:var(--gold)}
.legal-meta{font-size:12px;color:var(--tx-4);letter-spacing:0.08em;margin-bottom:48px;padding-bottom:24px;border-bottom:1px solid var(--pu-b)}
.legal-sec{margin-bottom:44px}
.legal-sec h2{font-family:'Cormorant Garamond',serif;font-size:24px;font-weight:600;color:var(--gold-l);margin-bottom:14px;padding-bottom:10px;border-bottom:1px solid rgba(201,164,50,0.12)}
.legal-sec p{font-size:14.5px;color:var(--tx-3);line-height:1.88;margin-bottom:12px}
.legal-sec ul{list-style:none;margin:8px 0 12px}
.legal-sec ul li{font-size:14px;color:var(--tx-3);padding:6px 0 6px 18px;position:relative;line-height:1.65}
.legal-sec ul li::before{content:'—';position:absolute;left:0;color:var(--gold-d);font-size:11px;top:8px}
.legal-sec strong{color:var(--tx-2)}
.legal-note{background:var(--pu-4);border:1px solid var(--pu-b);border-left:3px solid var(--gold);padding:22px 26px;margin-top:36px}
.legal-note p{font-size:13.5px;color:var(--tx-3);line-height:1.8}
.legal-note strong{color:var(--gold-l)}

/* FOOTER */
footer{background:var(--pu-0);border-top:1px solid var(--pu-b);padding:52px 52px 32px}
.ft{display:flex;justify-content:space-between;gap:44px;margin-bottom:44px;flex-wrap:wrap}
.fbn{font-family:'Cormorant Garamond',serif;font-size:20px;font-weight:600;color:var(--gold);margin-bottom:2px}
.fbs{font-size:8.5px;letter-spacing:0.2em;text-transform:uppercase;color:var(--tx-4);margin-bottom:3px}
.fbc{font-size:8px;letter-spacing:0.14em;text-transform:uppercase;color:rgba(201,164,50,0.35);margin-bottom:13px}
.fbd{font-size:12px;color:var(--tx-4);line-height:1.75;max-width:275px}
.fnc h4{font-size:9.5px;font-weight:600;letter-spacing:0.18em;text-transform:uppercase;color:var(--gold);margin-bottom:14px}
.fnc ul{list-style:none}
.fnc li{margin-bottom:9px}
.fnc button{background:none;border:none;color:var(--tx-4);font-family:'DM Sans',sans-serif;font-size:13px;cursor:pointer;transition:color 0.2s;padding:0}
.fnc button:hover{color:var(--gold-l)}
.fb{border-top:1px solid var(--pu-b);padding-top:22px;display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:12px}
.fc{font-size:11px;color:var(--tx-4)}
.freg{font-size:9.5px;color:rgba(201,164,50,0.45);letter-spacing:0.08em;margin-top:3px}
.fleg{font-size:11px;color:var(--tx-4);max-width:500px;line-height:1.72;font-style:italic}

/* PAGE HEAD */
.ph{padding:70px 52px 46px;background:linear-gradient(155deg,var(--pu-0) 0%,var(--pu-3) 100%);border-bottom:1px solid var(--pu-b);position:relative}
.ph::after{content:'';position:absolute;bottom:0;left:0;right:0;height:1px;background:linear-gradient(to right,transparent,rgba(201,164,50,0.25),transparent)}

/* SERVICES PAGE */
.spg{display:grid;grid-template-columns:290px 1fr;gap:60px;align-items:start}
.spl{list-style:none;margin-top:14px}
.spl li{display:flex;gap:13px;padding:13px 0;border-bottom:1px solid rgba(201,164,50,0.07);font-size:14.5px;color:var(--tx-3);align-items:flex-start}
.spl li::before{content:'◆';color:var(--gold);font-size:7px;margin-top:7px;flex-shrink:0}

/* ── VISA SERVICES PAGE ── */
.wa-float{position:fixed;right:0;top:50%;transform:translateY(-50%);z-index:700;display:flex;flex-direction:column;align-items:center;gap:12px;background:rgba(37,211,102,0.08);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);border:1px solid rgba(37,211,102,0.25);border-right:none;border-radius:12px 0 0 12px;padding:18px 10px;cursor:pointer;transition:all 0.3s;text-decoration:none}
.wa-float:hover{background:rgba(37,211,102,0.12);border-color:rgba(37,211,102,0.4)}
.wa-float-btn{width:48px;height:48px;background:#25D366;border-radius:50%;display:flex;align-items:center;justify-content:center;box-shadow:0 4px 16px rgba(37,211,102,0.3);cursor:pointer;transition:all 0.3s;position:relative;overflow:hidden}
.wa-float-btn:hover{transform:scale(1.08);box-shadow:0 6px 24px rgba(37,211,102,0.5)}
.wa-float-btn svg{width:24px;height:24px;fill:#fff;position:relative;z-index:2}
.wa-pulse{position:absolute;inset:0;border-radius:50%;background:rgba(37,211,102,0.5);animation:waPulse 2.5s ease-out infinite;z-index:1}
@keyframes waPulse{0%{transform:scale(1);opacity:0.8}100%{transform:scale(1.8);opacity:0}}
.wa-label{font-size:9px;font-weight:600;letter-spacing:0.12em;text-transform:uppercase;color:var(--tx-4);text-align:center;white-space:nowrap}

/* GLASSMORPHISM */
.glass{background:rgba(14,10,26,0.65);backdrop-filter:blur(20px);-webkit-backdrop-filter:blur(20px);border:1px solid rgba(255,255,255,0.07)}
.glass-sm{background:rgba(14,10,26,0.5);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);border:1px solid rgba(255,255,255,0.05)}

/* TOAST NOTIFICATIONS */
.toast-container{position:fixed;top:24px;right:24px;z-index:9000;max-width:420px;font-family:'DM Sans',sans-serif}
.toast{background:var(--pu-2);border:1px solid var(--pu-b);border-left:3px solid var(--gold);padding:16px 20px;border-radius:4px;margin-bottom:12px;display:flex;align-items:flex-start;gap:12px;box-shadow:0 8px 32px rgba(0,0,0,0.4);animation:toastSlideIn 0.35s ease both}
.toast.success{border-left-color:#10B981}
.toast.error{border-left-color:#EF4444}
.toast.loading{border-left-color:var(--blue)}
.toast-icon{font-size:20px;flex-shrink:0;margin-top:1px}
.toast-content{flex:1}
.toast-title{font-weight:600;font-size:14px;color:var(--tx-1);margin-bottom:2px}
.toast-msg{font-size:13px;color:var(--tx-3);line-height:1.5}
@keyframes toastSlideIn{from{opacity:0;transform:translateX(420px)}to{opacity:1;transform:translateX(0)}}

.visa-hero{position:relative;min-height:88vh;display:flex;align-items:center;padding:100px 52px 80px;overflow:hidden;background:linear-gradient(155deg,#04020A 0%,#0A0518 35%,#130D28 65%,#04020A 100%)}
.visa-hero-orb{position:absolute;border-radius:50%;filter:blur(80px);pointer-events:none}
.visa-hero-orb1{width:500px;height:500px;background:radial-gradient(circle,rgba(201,164,50,0.12) 0%,transparent 70%);top:-100px;right:-100px}
.visa-hero-orb2{width:400px;height:400px;background:radial-gradient(circle,rgba(106,42,140,0.3) 0%,transparent 70%);bottom:-50px;left:-80px}
.visa-hero-content{position:relative;z-index:2;max-width:760px}
.visa-hero-eyebrow{display:inline-flex;align-items:center;gap:8px;background:rgba(201,164,50,0.08);border:1px solid rgba(201,164,50,0.25);padding:6px 18px;font-size:10px;font-weight:600;letter-spacing:0.22em;text-transform:uppercase;color:var(--gold);margin-bottom:28px;animation:fsD 0.8s ease 0.2s both}
.visa-hero h1{font-family:'Cormorant Garamond',serif;font-size:clamp(40px,5.5vw,74px);font-weight:600;line-height:1.08;color:var(--tx-1);margin-bottom:22px;animation:fsU 0.9s ease 0.4s both}
.visa-hero h1 em{font-style:italic;color:var(--gold)}
.visa-hero-sub{font-size:17px;font-weight:300;color:var(--tx-3);line-height:1.82;max-width:580px;margin-bottom:36px;animation:fsU 0.9s ease 0.6s both}
.visa-hero-ctas{display:flex;gap:14px;flex-wrap:wrap;align-items:center;animation:fsU 0.9s ease 0.8s both}
.wa-btn-inline{display:inline-flex;align-items:center;gap:8px;background:#25D366;color:#fff;font-family:'DM Sans',sans-serif;font-size:12px;font-weight:600;letter-spacing:0.08em;text-transform:uppercase;padding:14px 22px;text-decoration:none;transition:all 0.3s;border:none;cursor:pointer}
.wa-btn-inline:hover{background:#1FAD54;transform:translateY(-1px)}
.visa-stats{display:flex;gap:0;border-top:1px solid rgba(201,164,50,0.12);border-bottom:1px solid rgba(201,164,50,0.12);margin:48px 0 0;animation:fsU 0.9s ease 1s both}
.visa-stat{padding:20px 32px;border-right:1px solid rgba(201,164,50,0.1);flex:1;text-align:center}
.visa-stat:last-child{border:none}
.visa-stat-num{font-family:'Cormorant Garamond',serif;font-size:36px;font-weight:600;color:var(--gold);line-height:1}
.visa-stat-lbl{font-size:10px;font-weight:500;letter-spacing:0.12em;text-transform:uppercase;color:var(--tx-4);margin-top:4px}

/* DESTINATION CARDS */
.dest-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(180px,1fr));gap:12px;margin-top:40px}
.dest-card{background:var(--pu-4);border:1px solid var(--pu-b);padding:20px 18px;cursor:pointer;transition:all 0.3s;position:relative;overflow:hidden;text-align:left}
.dest-card::before{content:'';position:absolute;bottom:0;left:0;right:0;height:2px;background:linear-gradient(90deg,transparent,var(--gold),transparent);transform:scaleX(0);transform-origin:center;transition:transform 0.4s}
.dest-card:hover{border-color:rgba(201,164,50,0.25);background:#1C1448;transform:translateY(-2px)}
.dest-card:hover::before{transform:scaleX(1)}
.dest-flag{font-size:28px;margin-bottom:10px;display:block}
.dest-name{font-family:'Cormorant Garamond',serif;font-size:17px;font-weight:600;color:var(--tx-1);margin-bottom:4px;line-height:1.3}
.dest-tag{font-size:9px;font-weight:500;letter-spacing:0.1em;text-transform:uppercase;color:var(--tx-4)}
.dest-arrow{position:absolute;top:16px;right:16px;color:rgba(201,164,50,0.3);font-size:14px;transition:all 0.3s}
.dest-card:hover .dest-arrow{color:var(--gold);transform:translate(2px,-2px)}

/* QUICK FILTER TAGS */
.filter-tags{display:flex;gap:10px;flex-wrap:wrap;margin-top:28px}
.ftag{background:transparent;border:1px solid var(--pu-b);color:var(--tx-3);font-family:'DM Sans',sans-serif;font-size:11px;font-weight:500;letter-spacing:0.08em;padding:7px 18px;cursor:pointer;transition:all 0.25s}
.ftag:hover,.ftag.act{border-color:var(--gold);color:var(--gold);background:rgba(201,164,50,0.06)}

/* REGION EXPLORER */
.region-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:16px;margin-top:36px}
.region-card{background:var(--pu-4);border:1px solid var(--pu-b);padding:26px 24px;transition:all 0.3s;cursor:default}
.region-card:hover{border-color:rgba(201,164,50,0.18);background:#1C1448}
.region-title{font-family:'Cormorant Garamond',serif;font-size:20px;font-weight:600;color:var(--gold-l);margin-bottom:10px;display:flex;align-items:center;gap:10px}
.region-countries{font-size:13px;color:var(--tx-3);line-height:1.7}
.region-countries span{color:var(--tx-4);margin:0 4px}

/* VISA ACCORDION (country detail) */
.vacc{border:1px solid var(--pu-b);margin-bottom:8px;transition:border-color 0.3s}
.vacc:hover,.vacc.open{border-color:rgba(201,164,50,0.2)}
.vacc-head{display:flex;align-items:center;justify-content:space-between;padding:16px 20px;cursor:pointer;transition:background 0.25s}
.vacc-head:hover{background:rgba(201,164,50,0.03)}
.vacc-flag{font-size:22px;flex-shrink:0}
.vacc-name{font-family:'Cormorant Garamond',serif;font-size:18px;font-weight:600;color:var(--tx-1);margin-left:12px}
.vacc-count{font-size:10px;color:var(--tx-4);letter-spacing:0.08em;margin-left:8px}
.vacc-chevron{color:var(--gold);font-size:18px;transition:transform 0.3s;flex-shrink:0}
.vacc-chevron.open{transform:rotate(45deg)}
.vacc-body{padding:0 20px 20px}
.vtype{background:var(--pu-2);border:1px solid var(--pu-b);padding:16px 18px;margin-bottom:8px;border-left:2px solid var(--gold-d)}
.vtype-name{font-family:'Cormorant Garamond',serif;font-size:15px;font-weight:600;color:var(--gold-l);margin-bottom:10px}
.vtype-grid{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:10px}
.vtype-field{font-size:9px;font-weight:600;letter-spacing:0.12em;text-transform:uppercase;color:var(--tx-4);margin-bottom:3px}
.vtype-val{font-size:12px;color:var(--tx-2)}
.vtype-req{font-size:11.5px;color:var(--tx-3);line-height:1.65}
.vnote{font-size:12px;color:var(--tx-4);font-style:italic;padding:10px 14px;border-left:2px solid rgba(201,164,50,0.2);margin-top:10px;background:rgba(201,164,50,0.02);line-height:1.65}

/* PR / GOLDEN VISA / CBI */
.inv-hero{background:linear-gradient(135deg,#0A0518 0%,#1A1235 50%,#0A0518 100%);border:1px solid var(--pu-b);padding:52px;position:relative;overflow:hidden;margin-bottom:32px}
.inv-hero::before{content:'';position:absolute;top:-60px;right:-60px;width:300px;height:300px;background:radial-gradient(circle,rgba(201,164,50,0.08) 0%,transparent 70%);pointer-events:none}
.inv-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:18px;margin-top:36px}
.inv-card{background:var(--pu-4);border:1px solid var(--pu-b);padding:32px 28px;position:relative;overflow:hidden;transition:all 0.3s;display:flex;flex-direction:column}
.inv-card::before{content:'';position:absolute;top:0;left:0;right:0;height:3px;transition:opacity 0.3s}
.inv-card.gold-tier::before{background:linear-gradient(90deg,#A07A1E,#E4C76B,#A07A1E);opacity:1}
.inv-card.silver-tier::before{background:linear-gradient(90deg,#6B7280,#D1D5DB,#6B7280);opacity:0.7}
.inv-card.premium-tier::before{background:linear-gradient(90deg,#7C3AED,#A78BFA,#7C3AED);opacity:0.8}
.inv-card:hover{border-color:rgba(201,164,50,0.22);background:#1C1448;transform:translateY(-2px)}
.inv-region{font-size:9px;font-weight:600;letter-spacing:0.18em;text-transform:uppercase;color:var(--tx-4);margin-bottom:8px}
.inv-country{font-family:'Cormorant Garamond',serif;font-size:22px;font-weight:600;color:var(--tx-1);margin-bottom:4px}
.inv-program{font-size:11px;color:var(--gold);font-weight:500;letter-spacing:0.06em;margin-bottom:16px}
.inv-invest{font-family:'Cormorant Garamond',serif;font-size:30px;font-weight:600;color:var(--gold);line-height:1;margin-bottom:4px}
.inv-invest-label{font-size:10px;color:var(--tx-4);letter-spacing:0.1em;margin-bottom:16px}
.inv-pills{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:16px}
.inv-pill{font-size:9.5px;font-weight:500;letter-spacing:0.06em;padding:3px 10px;border-radius:0;border:1px solid rgba(201,164,50,0.2);color:var(--tx-3)}
.inv-features{list-style:none;flex:1;margin-bottom:20px}
.inv-features li{font-size:12.5px;color:var(--tx-3);padding:5px 0 5px 16px;position:relative;border-bottom:1px solid rgba(201,164,50,0.04)}
.inv-features li:last-child{border:none}
.inv-features li::before{content:'✓';position:absolute;left:0;color:var(--gold);font-size:10px;top:7px}
.inv-cta{background:transparent;border:1px solid rgba(201,164,50,0.35);color:var(--gold);font-family:'DM Sans',sans-serif;font-size:10px;font-weight:600;letter-spacing:0.12em;text-transform:uppercase;padding:10px;width:100%;cursor:pointer;transition:all 0.3s;margin-top:auto}
.inv-cta:hover{background:var(--gold);color:var(--pu-1);border-color:var(--gold)}

/* WHY CHOOSE */
.why-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:16px;margin-top:36px}
.why-card{background:var(--pu-4);border:1px solid var(--pu-b);padding:26px 22px;transition:all 0.3s}
.why-card:hover{border-color:rgba(201,164,50,0.2);background:#1C1448}
.why-ico{font-size:28px;margin-bottom:14px}
.why-title{font-family:'Cormorant Garamond',serif;font-size:18px;font-weight:600;color:var(--tx-1);margin-bottom:8px}
.why-desc{font-size:13px;color:var(--tx-3);line-height:1.7}

/* MOBILE */
@media(max-width:900px){
  nav,.sec,.ph,.legal-page{padding-left:24px;padding-right:24px}
  .nl{display:none}
  .hero{padding:48px 24px 60px}
  .tbar{padding:14px 24px}
  .cgr,.agr,.cgrd,.spg,.prod-hero-grid,.pricing-grid{grid-template-columns:1fr}
  .stps::before{display:none}
  footer{padding:40px 24px 26px}
  .ft{flex-direction:column;gap:26px}
  .prod-hero{padding:48px 24px 40px}
  .dl-grid,.bundle-grid{grid-template-columns:1fr}
  .modal{padding:32px 24px;margin:16px}
  .modal-methods{grid-template-columns:1fr}
}

/* iPhone 16 / 17 Optimization (393px / 402px) */
@media(max-width:430px){
  nav{padding:0 16px}
  .hero,.sec,.ph,.legal-page{padding-left:16px;padding-right:16px}
  .wa-float{padding:12px 6px;gap:10px}
  .wa-float-btn{width:44px;height:44px}
  .hh1{font-size:clamp(32px,7vw,48px)}
  .st{font-size:clamp(22px,5vw,32px)}
  .hbtns{flex-direction:column;gap:10px}
  .bg,.bgh{padding:12px 20px;font-size:11px}
  .modal{padding:20px;margin:12px}
}

/* ── PRODUCTS PAGE ── */
.prod-hero{position:relative;padding:80px 52px 60px;overflow:hidden;background:linear-gradient(155deg,#08050F 0%,#0E0A1A 40%,#1A1235 100%);border-bottom:1px solid var(--pu-b)}
.prod-hero-grid{display:grid;grid-template-columns:1fr 1fr;gap:64px;align-items:center}
.prod-featured-badge{display:inline-flex;align-items:center;gap:8px;background:rgba(201,164,50,0.1);border:1px solid rgba(201,164,50,0.3);padding:6px 16px;font-size:10px;font-weight:600;letter-spacing:0.2em;text-transform:uppercase;color:var(--gold);margin-bottom:24px}
.prod-hero-visual{background:var(--pu-4);border:1px solid var(--pu-b);padding:28px;position:relative;overflow:hidden}
.prod-hero-visual::before{content:'';position:absolute;top:0;left:0;right:0;height:2px;background:linear-gradient(90deg,transparent,var(--gold),transparent)}
.prod-screen{background:var(--pu-2);border:1px solid var(--pu-b);padding:16px;margin-bottom:12px}
.prod-screen-bar{display:flex;gap:5px;margin-bottom:12px}
.prod-screen-dot{width:7px;height:7px;border-radius:50%;background:rgba(201,164,50,0.15)}
.prod-screen-line{height:7px;background:rgba(201,164,50,0.07);border-radius:1px;margin-bottom:7px}
.prod-screen-line.w60{width:60%}.prod-screen-line.w80{width:80%}.prod-screen-line.w40{width:40%}
.prod-screen-row{display:flex;gap:6px;margin-bottom:6px}
.prod-screen-cell{flex:1;height:28px;background:rgba(201,164,50,0.04);border:1px solid rgba(201,164,50,0.07);display:flex;align-items:center;padding:0 7px}
.prod-screen-cell span{font-size:8px;color:var(--tx-4);letter-spacing:0.05em}
.prod-screen-cell.hl{background:rgba(201,164,50,0.09);border-color:rgba(201,164,50,0.18)}
.prod-screen-cell.hl span{color:var(--gold)}
.bill-toggle{display:inline-flex;align-items:center;background:var(--pu-4);border:1px solid var(--pu-b);padding:5px;margin-bottom:44px}
.bill-opt{font-size:12px;font-weight:500;letter-spacing:0.08em;color:var(--tx-4);padding:8px 22px;cursor:pointer;transition:all 0.25s;position:relative}
.bill-opt.active{background:var(--gold);color:var(--pu-1);font-weight:700}
.bill-save{position:absolute;top:-9px;right:-12px;background:#22C55E;color:#fff;font-size:7.5px;font-weight:700;letter-spacing:0.06em;padding:2px 6px;white-space:nowrap}
.pricing-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:1px;background:var(--pu-b);margin-top:44px}
.pc{background:var(--pu-4);padding:38px 30px;position:relative;overflow:hidden;transition:background 0.3s;display:flex;flex-direction:column}
.pc.featured{background:#1C1445}
.pc::before{content:'';position:absolute;top:0;left:0;right:0;height:2px;background:var(--pu-b);transition:background 0.3s}
.pc.featured::before{background:linear-gradient(90deg,var(--gold-d),var(--gold),var(--gold-d))}
.pc:hover{background:#1E1848}
.pc-badge{display:inline-block;background:var(--gold);color:var(--pu-1);font-size:8.5px;font-weight:700;letter-spacing:0.14em;text-transform:uppercase;padding:4px 10px;margin-bottom:18px;align-self:flex-start}
.pc-name{font-family:'Cormorant Garamond',serif;font-size:26px;font-weight:600;color:var(--tx-1);margin-bottom:5px}
.pc-desc{font-size:12.5px;color:var(--tx-4);line-height:1.6;margin-bottom:22px;flex-grow:0}
.pc-price{display:flex;align-items:baseline;gap:4px;margin-bottom:4px}
.pc-cur{font-size:14px;font-weight:600;color:var(--gold-d);margin-top:6px}
.pc-amt{font-family:'Cormorant Garamond',serif;font-size:52px;font-weight:600;color:var(--gold);line-height:1;transition:all 0.3s}
.pc-per{font-size:13px;color:var(--tx-4)}
.pc-orig{font-size:11.5px;color:var(--tx-4);text-decoration:line-through;min-height:18px;margin-bottom:18px}
.pc-div{height:1px;background:var(--pu-b);margin:18px 0}
.pc-feat{list-style:none;margin-bottom:28px;flex:1}
.pc-feat li{font-size:13px;color:var(--tx-3);padding:6px 0 6px 18px;position:relative;border-bottom:1px solid rgba(201,164,50,0.04)}
.pc-feat li:last-child{border:none}
.pc-feat li::before{content:'✓';position:absolute;left:0;color:var(--gold);font-size:10px;top:8px}
.pc-feat li.na{color:var(--tx-4)}.pc-feat li.na::before{content:'–';color:var(--tx-4)}
.pc-btn{width:100%;padding:13px;font-family:'DM Sans',sans-serif;font-size:11.5px;font-weight:700;letter-spacing:0.12em;text-transform:uppercase;cursor:pointer;transition:all 0.3s;border:none;margin-top:auto}
.pc-btn.primary{background:var(--gold);color:var(--pu-1)}.pc-btn.primary:hover{background:var(--gold-l)}
.pc-btn.outline{background:transparent;border:1px solid rgba(201,164,50,0.35);color:var(--gold)}.pc-btn.outline:hover{background:rgba(201,164,50,0.07);border-color:var(--gold)}
.dl-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(255px,1fr));gap:18px;margin-top:44px}
.dl-card{background:var(--pu-4);border:1px solid var(--pu-b);padding:28px 26px;position:relative;overflow:hidden;transition:all 0.3s;display:flex;flex-direction:column}
.dl-card::after{content:'';position:absolute;inset:0;background:radial-gradient(ellipse 80% 60% at 50% 0%,rgba(201,164,50,0.04),transparent);opacity:0;transition:opacity 0.3s}
.dl-card:hover{border-color:rgba(201,164,50,0.2);background:#1E1848}.dl-card:hover::after{opacity:1}
.dl-ico{font-size:26px;margin-bottom:14px}
.dl-tag{display:inline-block;font-size:8.5px;font-weight:600;letter-spacing:0.14em;text-transform:uppercase;padding:3px 9px;margin-bottom:10px;border:1px solid}
.dl-tag.pdf{color:#E4C76B;border-color:rgba(228,199,107,0.3);background:rgba(228,199,107,0.05)}
.dl-tag.kit{color:#86EFAC;border-color:rgba(134,239,172,0.3);background:rgba(134,239,172,0.05)}
.dl-tag.bundle{color:#93C5FD;border-color:rgba(147,197,253,0.3);background:rgba(147,197,253,0.05)}
.dl-tag.tmpl{color:#F9A8D4;border-color:rgba(249,168,212,0.3);background:rgba(249,168,212,0.05)}
.dl-title{font-family:'Cormorant Garamond',serif;font-size:18px;font-weight:600;color:var(--tx-1);margin-bottom:7px;line-height:1.35}
.dl-desc{font-size:12.5px;color:var(--tx-4);line-height:1.65;margin-bottom:18px;flex:1}
.dl-footer{display:flex;align-items:center;justify-content:space-between;padding-top:16px;border-top:1px solid rgba(201,164,50,0.07)}
.dl-price{font-family:'Cormorant Garamond',serif;font-size:22px;font-weight:600;color:var(--gold)}
.dl-price span{font-size:11px;font-weight:400;color:var(--tx-4);font-family:'DM Sans',sans-serif;margin-left:2px}
.dl-buy{background:transparent;border:1px solid rgba(201,164,50,0.28);color:var(--gold);font-family:'DM Sans',sans-serif;font-size:9.5px;font-weight:600;letter-spacing:0.1em;text-transform:uppercase;padding:7px 14px;cursor:pointer;transition:all 0.25s}
.dl-buy:hover{background:var(--gold);color:var(--pu-1);border-color:var(--gold)}
.bundle-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(290px,1fr));gap:18px;margin-top:44px}
.bun{background:var(--pu-4);border:1px solid var(--pu-b);padding:34px 30px;position:relative;overflow:hidden;transition:all 0.3s;display:flex;flex-direction:column}
.bun::before{content:'';position:absolute;top:0;left:0;right:0;height:2px;background:var(--pu-b);transition:background 0.4s}
.bun:hover::before{background:linear-gradient(90deg,transparent,var(--gold-d),transparent)}
.bun:hover{border-color:rgba(201,164,50,0.15);background:#1C1445}
.bun-label{display:inline-block;font-size:8.5px;font-weight:600;letter-spacing:0.16em;text-transform:uppercase;color:var(--gold);border:1px solid rgba(201,164,50,0.22);padding:3px 10px;margin-bottom:14px;align-self:flex-start}
.bun-title{font-family:'Cormorant Garamond',serif;font-size:21px;font-weight:600;color:var(--tx-1);margin-bottom:7px}
.bun-desc{font-size:12.5px;color:var(--tx-4);line-height:1.65;margin-bottom:18px}
.bun-inc{list-style:none;margin-bottom:22px;flex:1}
.bun-inc li{font-size:12.5px;color:var(--tx-3);padding:5px 0 5px 15px;position:relative}
.bun-inc li::before{content:'◆';position:absolute;left:0;color:var(--gold-d);font-size:6px;top:8px}
.bun-foot{display:flex;align-items:flex-end;justify-content:space-between;padding-top:18px;border-top:1px solid var(--pu-b);margin-top:auto}
.bun-price{font-family:'Cormorant Garamond',serif;font-size:28px;font-weight:600;color:var(--gold)}
.bun-psub{font-size:10.5px;color:var(--tx-4);font-family:'DM Sans',sans-serif;margin-top:2px}
.modal-overlay{position:fixed;inset:0;background:rgba(8,5,15,0.9);z-index:800;display:flex;align-items:center;justify-content:center;padding:24px;backdrop-filter:blur(10px)}
.modal{background:var(--pu-2);border:1px solid var(--pu-b);padding:44px;max-width:500px;width:100%;position:relative;animation:pgIn 0.35s ease both}
.modal::before{content:'';position:absolute;top:0;left:0;right:0;height:2px;background:linear-gradient(90deg,transparent,var(--gold),transparent)}
.modal-x{position:absolute;top:14px;right:18px;background:none;border:none;color:var(--tx-4);font-size:22px;cursor:pointer;transition:color 0.2s;line-height:1}
.modal-x:hover{color:var(--tx-1)}
.modal-prod{display:flex;align-items:center;gap:14px;margin-bottom:24px;padding-bottom:20px;border-bottom:1px solid var(--pu-b)}
.modal-pname{font-family:'Cormorant Garamond',serif;font-size:20px;font-weight:600;color:var(--tx-1)}
.modal-pprice{font-family:'Cormorant Garamond',serif;font-size:16px;color:var(--gold);margin-top:3px}
.mmeths{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:18px 0}
.mm{background:var(--pu-4);border:2px solid var(--pu-b);padding:14px;cursor:pointer;transition:all 0.25s;text-align:center}
.mm.sel{border-color:var(--gold);background:rgba(201,164,50,0.06)}
.mm-ico{font-size:18px;margin-bottom:5px}
.mm-lbl{font-size:11px;font-weight:600;letter-spacing:0.07em;color:var(--tx-3)}
.mm-sub{font-size:9.5px;color:var(--tx-4);margin-top:2px}
.bnpl-box{background:rgba(34,197,94,0.05);border:1px solid rgba(34,197,94,0.18);padding:12px 14px;margin:14px 0;display:flex;gap:10px}
.bnpl-box p{font-size:12px;color:rgba(134,239,172,0.85);line-height:1.6}
`;

/* ══════════════════════════
   PHOENIX SVG — matches actual brand mark
   Wings: 3 swept feathers up-left
   Body: S-curve with omega loop
   Head: hooked beak right
══════════════════════════ */
const Phoenix = ({ size = 44, glow = false }) => (
  <svg width={size} height={size} viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg"
    style={glow ? { animation:"lPulse 2s ease-in-out infinite", display:"block" } : { display:"block" }}>

    {/* Purple square background */}
    <rect width="200" height="200" rx="14" fill="#5B2D8E"/>

    <defs>
      {/* Metallic gold gradient — matches 3D look */}
      <linearGradient id="gMet" x1="60" y1="160" x2="150" y2="30" gradientUnits="userSpaceOnUse">
        <stop offset="0%"   stopColor="#7A5510"/>
        <stop offset="25%"  stopColor="#C9A432"/>
        <stop offset="50%"  stopColor="#F0D87A"/>
        <stop offset="75%"  stopColor="#C9A432"/>
        <stop offset="100%" stopColor="#A07A1E"/>
      </linearGradient>
      <linearGradient id="gWing" x1="40" y1="100" x2="115" y2="30" gradientUnits="userSpaceOnUse">
        <stop offset="0%"   stopColor="#C9A432"/>
        <stop offset="40%"  stopColor="#F0D87A"/>
        <stop offset="100%" stopColor="#C9A432"/>
      </linearGradient>
      <linearGradient id="gBody" x1="80" y1="155" x2="145" y2="55" gradientUnits="userSpaceOnUse">
        <stop offset="0%"   stopColor="#8B5E10"/>
        <stop offset="45%"  stopColor="#E4C76B"/>
        <stop offset="100%" stopColor="#C9A432"/>
      </linearGradient>
      <filter id="fGlow">
        <feGaussianBlur stdDeviation="1.5" result="blur"/>
        <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
      </filter>
    </defs>

    {/* ── WING FEATHER 1 (bottom / largest) ── */}
    {/* Sweeps from center-bottom up-left */}
    <path d="M105 148 C100 140, 85 120, 65 95 C50 76, 32 58, 25 42"
      stroke="url(#gWing)" strokeWidth="7.5" fill="none" strokeLinecap="round" filter="url(#fGlow)"/>
    {/* feather highlight */}
    <path d="M105 148 C100 140, 85 120, 65 95 C50 76, 32 58, 25 42"
      stroke="rgba(240,216,122,0.35)" strokeWidth="3" fill="none" strokeLinecap="round"/>

    {/* ── WING FEATHER 2 (middle) ── */}
    <path d="M100 138 C96 128, 82 108, 62 82 C48 63, 36 48, 32 34"
      stroke="url(#gWing)" strokeWidth="5.5" fill="none" strokeLinecap="round" opacity="0.85"/>
    <path d="M100 138 C96 128, 82 108, 62 82 C48 63, 36 48, 32 34"
      stroke="rgba(240,216,122,0.25)" strokeWidth="2.2" fill="none" strokeLinecap="round"/>

    {/* ── WING FEATHER 3 (top / thinnest) ── */}
    <path d="M97 128 C94 116, 82 95, 65 70 C54 53, 46 40, 44 26"
      stroke="url(#gWing)" strokeWidth="3.8" fill="none" strokeLinecap="round" opacity="0.65"/>

    {/* ── BODY — omega/loop shape ── */}
    {/* Lower circular loop */}
    <path d="M110 155 C90 155, 75 142, 78 128 C81 114, 96 110, 108 118 C120 126, 122 140, 112 148"
      stroke="url(#gBody)" strokeWidth="8" fill="none" strokeLinecap="round" filter="url(#fGlow)"/>
    <path d="M110 155 C90 155, 75 142, 78 128 C81 114, 96 110, 108 118 C120 126, 122 140, 112 148"
      stroke="rgba(240,216,122,0.3)" strokeWidth="3.5" fill="none" strokeLinecap="round"/>

    {/* ── NECK — S-curve rising from body ── */}
    <path d="M108 118 C112 105, 120 95, 128 85 C135 76, 145 70, 148 60"
      stroke="url(#gMet)" strokeWidth="6.5" fill="none" strokeLinecap="round" filter="url(#fGlow)"/>
    <path d="M108 118 C112 105, 120 95, 128 85 C135 76, 145 70, 148 60"
      stroke="rgba(240,216,122,0.28)" strokeWidth="2.8" fill="none" strokeLinecap="round"/>

    {/* ── HEAD ── */}
    <path d="M148 60 C152 53, 158 47, 162 48 C168 49, 172 56, 168 64 C164 70, 156 72, 150 68"
      stroke="url(#gMet)" strokeWidth="6" fill="none" strokeLinecap="round" filter="url(#fGlow)"/>
    <path d="M148 60 C152 53, 158 47, 162 48 C168 49, 172 56, 168 64 C164 70, 156 72, 150 68"
      stroke="rgba(240,216,122,0.28)" strokeWidth="2.5" fill="none" strokeLinecap="round"/>

    {/* ── BEAK — hooked tip ── */}
    <path d="M168 64 C172 66, 175 70, 172 75 C170 78, 165 78, 162 74"
      stroke="url(#gMet)" strokeWidth="5" fill="none" strokeLinecap="round"/>

    {/* ── EYE ── */}
    <circle cx="163" cy="54" r="3.5" fill="#E4C76B"/>
    <circle cx="163" cy="54" r="1.6" fill="#3D1E7A"/>

    {/* ── TAIL / wing-tip accent lines ── */}
    <path d="M78 128 C72 138, 64 148, 55 152" stroke="url(#gBody)" strokeWidth="4" fill="none" strokeLinecap="round" opacity="0.55"/>
    <path d="M80 136 C75 148, 68 158, 60 162" stroke="url(#gBody)" strokeWidth="3" fill="none" strokeLinecap="round" opacity="0.38"/>
  </svg>
);

/* Full-size centered logo for loader */
const PhoenixFull = ({ size = 100 }) => (
  <div style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:10 }}>
    <div className="loader-logo-wrap"><Phoenix size={size} /></div>
  </div>
);

/* ── LOADER ── */
function Loader({ done }) {
  return (
    <div className={`loader${done ? " out" : ""}`}>
      <div className="loader-inner">
        <PhoenixFull size={110} />
        <div className="loader-brand">SHAHMCO</div>
        <div className="loader-catch">Corporate Advisory & Software Solutions</div>
        <div className="loader-bar" />
      </div>
    </div>
  );
}

/* ── TOAST NOTIFICATION ── */
function Toast({ toasts, onRemove }) {
  useEffect(() => {
    const timers = toasts.map(t => setTimeout(() => onRemove(t.id), 4000));
    return () => timers.forEach(clearTimeout);
  }, [toasts, onRemove]);

  return (
    <div className="toast-container">
      {toasts.map(t => (
        <div key={t.id} className={`toast ${t.type}`}>
          <div className="toast-icon">{t.icon}</div>
          <div className="toast-content">
            <div className="toast-title">{t.title}</div>
            <div className="toast-msg">{t.message}</div>
          </div>
        </div>
      ))}
    </div>
  );
}

/* ── PARTICLES ── */
function Particles() {
  const pts = Array.from({ length: 16 }, (_, i) => ({
    id: i, left:`${Math.random()*100}%`,
    delay:`${Math.random()*14}s`, dur:`${11+Math.random()*13}s`,
    sz:`${1+Math.random()*1.8}px`,
  }));
  return (
    <div className="hpart">
      {pts.map(p => <div key={p.id} className="pt" style={{ left:p.left, width:p.sz, height:p.sz, animationDelay:p.delay, animationDuration:p.dur }} />)}
    </div>
  );
}

/* ── REVEAL HOOK ── */
function useRev() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const ob = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.classList.add("vis"); ob.disconnect(); } }, { threshold:0.1 });
    ob.observe(el); return () => ob.disconnect();
  }, []);
  return ref;
}
function R({ children, d="", delay=0, style={} }) {
  const ref = useRev();
  return <div ref={ref} className={d==="l"?"rl":d==="r"?"rr":"rv"} style={{ transitionDelay:`${delay}ms`,...style }}>{children}</div>;
}

/* ── NAV ── */
const MAIN_NAV = ["Home","Services","Products","Visa Services","How It Works","About Us","Compliance","Contact"];

function Nav({ page, go }) {
  const [sc, setSc] = useState(false);
  useEffect(() => { const h = () => setSc(window.scrollY > 28); window.addEventListener("scroll",h); return () => window.removeEventListener("scroll",h); }, []);
  return (
    <nav className={sc?"scrolled":""}>
      <div className="nb" onClick={() => go("Home")}>
        <Phoenix size={44} />
        <div className="nb-text">
          <div className="n1">SHAHMCO GLOBAL</div>
          <div className="n2">FZC LLC · Sharjah Publishing City Free Zone</div>
          <div className="n3">Corporate Advisory & Software Solutions</div>
        </div>
      </div>
      <div className="nl">
        {MAIN_NAV.map(n => <button key={n} className={`nb-btn${page===n?" active":""}`} onClick={() => go(n)}>{n}</button>)}
        <button className="nc" onClick={() => go("Contact")}>Get Started</button>
      </div>
    </nav>
  );
}

/* ══ HOME ══ */
function Home({ go }) {
  return (
    <div className="pw">
      <section className="hero">
        <div className="hbg"/><div className="hgrid"/><Particles/>
        <div className="hcon">
          <div className="hbadge"><span className="bdot"/>UAE-Based Global Excellence · SPCFZ Licensed</div>
          <h1 className="hh1">Business Support,<br/><em>Digital Solutions</em>& Global Connections.</h1>
          <p className="hsub">Advisory, digital transformation, and ready-to-purchase software products — serving businesses and individuals across the GCC and international markets.</p>
          <div className="hbtns">
            <button className="bg" onClick={() => go("Products")}>Browse Products</button>
            <button className="bgh" onClick={() => go("Services")}>Our Services</button>
          </div>
        </div>
      </section>

      <div className="tbar">
        {[["🏛","SPCFZ Licensed · No. 4423928"],["💳","B2C & B2B Ready"],["🔒","AML / KYC Compliant"],["🌐","GCC & International Markets"],["📦","Instant Digital Delivery"]].map(([ic,tx]) => (
          <div className="ti" key={tx}><span>{ic}</span><span className="ti-t">{tx}</span></div>
        ))}
      </div>

      <section className="sec">
        <R><div className="ey">What We Offer</div></R>
        <R delay={70}><h2 className="st">Our <em>Core Services</em></h2></R>
        <R delay={110}><div className="gr"/></R>
        <R delay={150}><p className="sl">Structured advisory, digital, and business support services — delivered with precision, transparency, and a commitment to long-term client success.</p></R>
        <div style={{marginTop:52}}>
          <div className="sg">
            {[
              {n:"01",ic:"💻",t:"Digital Solutions & E-Commerce",items:["Website design & development","E-commerce store setup","Business systems: CRM, email, workflows","Payment integration guidance"],disc:null},
              {n:"02",ic:"🏢",t:"Business Support & Advisory",items:["UAE business setup guidance","Market entry strategy","Coordination with licensed service providers","Business structuring assistance"],disc:null},
              {n:"03",ic:"📋",t:"Commercial Advisory & Documentation",items:["Commercial agreement drafting support","NDA & inter-party contract preparation","Business partner profile review","Feasibility assessments & business advisory","Inter-party communication coordination"],disc:"All services are provided strictly on an advisory basis. We do not provide legal representation. Agreements are entered into directly between the respective parties."},
              {n:"04",ic:"✈️",t:"Travel & Lifestyle Services",items:["Travel planning and packages","Tourism support services","Partner-based booking assistance","Visa consultation & application guidance"],disc:null},
              {n:"05",ic:"🌐",t:"International Business Coordination",items:["International market entry support","Business partner introduction services","Cross-border liaison and communication support","Inter-party coordination support"],disc:"Shahmco Global provides coordination and liaison support only. All commercial transactions are concluded directly between the contracting parties through regulated channels."},
            ].map((s,i) => (
              <R delay={i*75} key={s.n}>
                <div className="sc">
                  <span className="sn">{s.n}</span>
                  <span className="si">{s.ic}</span>
                  <div className="stt">{s.t}</div>
                  <ul className="sl2">{s.items.map(it=><li key={it}>{it}</li>)}</ul>
                  {s.disc && <div className="sd">{s.disc}</div>}
                </div>
              </R>
            ))}
          </div>
        </div>
      </section>

      <section className="sec sec-alt">
        <R style={{textAlign:"center",marginBottom:56}}>
          <div className="ey">Our Process</div>
          <h2 className="st">How It <em>Works</em></h2>
          <div className="gr" style={{margin:"18px auto"}}/>
        </R>
        <div className="stps">
          {[{n:"1",t:"Share Requirements",d:"Tell us your goals and challenges — we listen first, then advise."},
            {n:"2",t:"Analyze & Propose",d:"We identify the best approach or connect you with the right licensed partners."},
            {n:"3",t:"Execution",d:"Services delivered directly by our team or through licensed third-party providers."},
            {n:"4",t:"Ongoing Support",d:"We stay involved for smooth coordination and measurable results."},
          ].map((s,i) => (
            <R delay={i*90} key={s.n}>
              <div className="stp">
                <div className="sr">{s.n}</div>
                <div className="stit">{s.t}</div>
                <p className="sde">{s.d}</p>
              </div>
            </R>
          ))}
        </div>
      </section>

      <section className="sec" style={{textAlign:"center"}}>
        <R><div className="ey">Our Foundation</div></R>
        <R delay={80}><h2 className="st" style={{maxWidth:720,margin:"0 auto",fontSize:"clamp(26px,3.4vw,46px)"}}>
          We combine digital expertise, global networks, and strategic partnerships to <em>support businesses at every stage of growth.</em>
        </h2></R>
        <R delay={130}><div className="gr" style={{margin:"22px auto"}}/></R>
        <R delay={180}>
          <div style={{display:"flex",justifyContent:"center",gap:16,flexWrap:"wrap",marginTop:28}}>
            <button className="bg" onClick={() => go("Products")}>Browse Products</button>
            <button className="bgh" onClick={() => go("Services")}>View All Services</button>
          </div>
        </R>
      </section>
    </div>
  );
}

/* ══ SERVICES ══ */
function Services() {
  const secs = [
    {eye:"Section 01",ic:"💻",t:"Digital Solutions",desc:"We design and implement digital systems to help businesses operate efficiently and scale with confidence.",items:["Website development","E-commerce setup","CRM and workflow systems","Business email and infrastructure setup"],note:null,alt:false},
    {eye:"Section 02",ic:"🏢",t:"Business Support & Advisory",desc:"We guide entrepreneurs and companies through business setup and expansion processes across the GCC and international markets.",items:["UAE business setup guidance","Market entry strategy","Coordination with licensed service providers","Business structuring assistance"],note:"All regulated services are delivered through licensed third-party partners.",alt:true},
    {eye:"Section 03",ic:"🌐",t:"International Business Coordination",desc:"We assist businesses in connecting with international partners and coordinating cross-border commercial relationships.",items:["International market entry support","Business partner introduction services","Cross-border liaison and communication support","Inter-party coordination support","Coordination with regional logistics and supply networks"],note:"Shahmco Global acts strictly as a coordination support provider. All commercial transactions are concluded directly between the contracting parties through regulated financial channels. Shahmco Global does not act as a financial intermediary or hold client funds.",alt:false},
    {eye:"Section 04",ic:"✈️",t:"Travel & Partner Services",desc:"We connect clients with trusted international travel partners to provide tailored travel solutions.",items:["Travel planning and packages","Tourism coordination","Partner-based booking services"],note:"All bookings and payments are processed directly through licensed travel partners.",alt:true},
    {eye:"Section 05",ic:"📋",t:"Commercial Advisory & Documentation Support",desc:"Shahmco Global FZC LLC provides commercial advisory and documentation support services to businesses engaged in local and international operations.",items:["Commercial agreement drafting support and formatting assistance","NDA and inter-party commercial contract preparation","Business partner profile review using publicly available information","Feasibility assessments and general business advisory","Coordination support to facilitate communication between contracting parties"],note:null,alt:false,extended:true},
    {eye:"Section 06",ic:"🛂",t:"Visa Consultation & Application Support",desc:"Shahmco Global FZC LLC provides consultation and guidance services to individuals and families seeking to apply for visas to international destinations worldwide.",items:["General guidance on visa requirements and application processes","Document preparation support and application review","Advisory to improve accuracy and completeness of submissions","Country-specific visa category guidance","Coordination support where applicable"],note:null,alt:true,visa:true},
  ];
  return (
    <div className="pw">
      <div className="ph">
        <R><div className="ey">Our Services</div></R>
        <R delay={70}><h1 className="st">What We <em>Deliver</em></h1></R>
        <R delay={110}><div className="gr"/></R>
        <R delay={150}><p className="sl">Structured services — delivered directly or through our verified partner network, with clarity on roles and responsibilities at every step.</p></R>
      </div>
      {secs.map((s,i) => (
        <div key={s.t} style={{padding:"60px 52px",borderBottom:"1px solid var(--pu-b)",background:s.alt?"var(--pu-3)":"transparent"}}>
          <div className="spg">
            <R d="l">
              <div className="ey">{s.eye}</div>
              <h2 className="st" style={{fontSize:32}}>{s.ic} {s.t}</h2>
              <div className="gr"/>
              <p style={{color:"var(--tx-3)",fontSize:14.5,lineHeight:1.82,fontWeight:300}}>{s.desc}</p>
            </R>
            <R d="r" delay={100}>
              <ul className="spl">{s.items.map(it=><li key={it}>{it}</li>)}</ul>
              {s.note && <div className="nt" style={{marginTop:20}}><p><strong>Note:</strong> {s.note}</p></div>}
              {s.extended && (
                <div style={{marginTop:24}}>
                  <div className="nt" style={{marginBottom:12}}>
                    <p><strong>Advisory basis only:</strong> All services are provided strictly on an advisory and documentation support basis. Shahmco Global FZC LLC does not provide legal representation, legal advice, or act as a regulated financial intermediary in any transaction. Documentation drafting support does not constitute legal counsel. Clients are advised to seek independent legal advice before executing any agreements.</p>
                  </div>
                  <div className="nt" style={{borderLeftColor:"rgba(201,164,50,0.25)",background:"rgba(201,164,50,0.02)"}}>
                    <p>All agreements are entered into <strong>directly between the respective contracting parties.</strong> Shahmco Global FZC LLC invoices clients solely for advisory and support services rendered under defined service agreements. Shahmco Global FZC LLC does not handle third-party funds, act as an escrow agent, or process payments on behalf of other entities.</p>
                  </div>
                </div>
              )}
              {s.visa && <VisaSection/>}
            </R>
          </div>
        </div>
      ))}
    </div>
  );
}

/* ══ HOW IT WORKS ══ */
function HowItWorks() {
  return (
    <div className="pw">
      <div className="ph">
        <R><div className="ey">Our Process</div></R>
        <R delay={70}><h1 className="st">How It <em>Works</em></h1></R>
        <R delay={110}><div className="gr"/></R>
        <R delay={150}><p className="sl">A clear, structured engagement from first contact to ongoing coordination.</p></R>
      </div>
      <section className="sec">
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(250px,1fr))",gap:20}}>
          {[
            {n:"01",t:"Initial Consultation",d:"We understand your requirements and objectives fully. No commitment required — we listen, map your situation, and identify the right path forward."},
            {n:"02",t:"Solution Design",d:"We identify the best approach: direct delivery by our team, or connection to suitable licensed partners. All options presented with clear scope, roles, and costs."},
            {n:"03",t:"Execution",d:"Services delivered either directly or through licensed third-party providers. Roles and responsibilities are defined by written agreement before execution begins."},
            {n:"04",t:"Ongoing Support",d:"We remain involved for smooth coordination and results — regular follow-ups, partner communication, and adjustments as your needs evolve."},
          ].map((s,i) => (
            <R delay={i*80} key={s.n}>
              <div className="sc">
                <div style={{fontFamily:"'Cormorant Garamond',serif",fontSize:66,fontWeight:300,color:"rgba(201,164,50,0.09)",lineHeight:1,marginBottom:6}}>{s.n}</div>
                <div className="stt" style={{fontSize:23,marginBottom:11}}>{s.t}</div>
                <p style={{color:"var(--tx-3)",fontSize:14,lineHeight:1.8}}>{s.d}</p>
              </div>
            </R>
          ))}
        </div>
      </section>
    </div>
  );
}

/* ══ ABOUT ══ */
function About() {
  return (
    <div className="pw">
      <div className="ph">
        <R><div className="ey">About Us</div></R>
        <R delay={70}><h1 className="st">Who We <em>Are</em></h1></R>
        <R delay={110}><div className="gr"/></R>
      </div>
      <section className="sec">
        <div className="agr">
          <R d="l">
            <div className="sbx">
              {[{nu:"SPCFZ",lb:"Sharjah Publishing City Free Zone"},{nu:"4423928",lb:"License No. — Valid to Sep 2026"},{nu:"5",lb:"Licensed Business Activities"},{nu:"GCC+",lb:"GCC & Sub-Saharan Markets"}].map((s,i,arr)=>(
                <div className="ss" key={s.lb} style={{marginBottom:i===arr.length-1?0:undefined,paddingBottom:i===arr.length-1?0:undefined,borderBottom:i===arr.length-1?"none":undefined}}>
                  <div className="snu">{s.nu}</div><div className="slb">{s.lb}</div>
                </div>
              ))}
              <div style={{marginTop:22,display:"flex",flexWrap:"wrap",gap:5}}>
                {["Commercial Brokerage","Software Dev","E-Commerce","Travel & Tourism","Digital Marketing"].map(t=><span className="tg" key={t}>{t}</span>)}
              </div>
            </div>
          </R>
          <R d="r" delay={110}>
            <div className="ey">Our Story</div>
            <h2 className="st" style={{fontSize:36,marginBottom:18}}>Built on <em>Trust & Transparency</em></h2>
            <div className="gr"/>
            <p className="ap">Shahmco Global FZC LLC is a commercial brokerage and advisory firm registered in the Sharjah Publishing City Free Zone (SPCFZ), UAE — License No. 4423928.01, issued 03 September 2025, valid through 02 September 2026.</p>
            <p className="ap">We support entrepreneurs, SMEs, and corporations across digital transformation, international business coordination, and commercial advisory — serving clients across the GCC and sub-Saharan markets with local insight and global reach.</p>
            <p className="ap">Where services require licensed professionals — such as company formation or banking — we coordinate with verified, regulated third-party providers rather than acting beyond our licensed scope.</p>
            <div className="nt" style={{marginTop:22}}>
              <p><strong>Registered Entity:</strong> Shahmco Global FZC LLC — Sharjah Publishing City Free Zone (SPCFZ), Sharjah, UAE.<br/>Activities: 4610.01 · 4610.11 · 4791.07 · 6201.01 · 7911.02</p>
            </div>
          </R>
        </div>
      </section>
    </div>
  );
}

/* ══ COMPLIANCE ══ */
function Compliance({ go }) {
  return (
    <div className="pw">
      <div className="ph">
        <R><div className="ey">⚖ Compliance & Transparency</div></R>
        <R delay={70}><h1 className="st">Our Compliance <em>Framework</em></h1></R>
        <R delay={110}><div className="gr"/></R>
        <R delay={150}><p className="sl">Shahmco Global FZC LLC is committed to transparent, lawful, and structured business operations. This page defines what we do — and what we do not do.</p></R>
      </div>
      <section className="sec">
        <R>
          <div className="cst">
            <div className="ey">Official Compliance Statement</div>
            <h2 className="st" style={{fontSize:26,marginBottom:18}}>Shahmco Global FZC LLC — Registered & Compliant</h2>
            <p style={{color:"var(--tx-3)",fontSize:14.5,lineHeight:1.95}}>
              Shahmco Global FZC LLC is a <strong style={{color:"var(--tx-1)"}}>licensed commercial brokerage and advisory firm</strong>, registered with Sharjah Publishing City Free Zone (SPCFZ) under License No. 4423928.01.<br/><br/>
              We operate with full transparency: we do not hold, transfer, or process client funds. All commercial transactions are concluded directly between contracting parties or through regulated financial institutions. All regulated services are delivered through licensed third-party providers.<br/><br/>
              We operate in accordance with applicable UAE laws and regulations, including UAE Federal Decree-Law No. 20 of 2018 on Anti-Money Laundering and Combating the Financing of Terrorism. Our commercial advisory and documentation services are provided strictly on an advisory basis — we do not provide legal representation and we do not act as an escrow agent or financial intermediary.
            </p>
          </div>
        </R>
        <div className="cgr">
          {[
            {ic:"✅",t:"Services We Provide Directly",items:["Website development and digital systems","E-commerce store setup","CRM, email, and workflow implementation","Business advisory and coordination","Digital marketing services","Travel planning coordination","Commercial agreement drafting support","Business partner profile review","Feasibility assessments"]},
            {ic:"🔗",t:"Services via Licensed Partners",items:["Company formation and registration","PRO and government liaison services","Banking and account opening assistance","Legal documentation and representation","Travel bookings and reservations","Visa and immigration support"]},
            {ic:"🌐",t:"International Business Coordination",items:["We provide liaison and coordination support only","No client funds held at any stage","All transactions concluded directly between contracting parties","Regulated financial channels used for all settlements","We do not act as a financial intermediary or principal"]},
            {ic:"📋",t:"Commercial Advisory Standards",items:["Documentation support is advisory only — not legal advice","Clients retain independent legal counsel for agreement execution","Business partner reviews based on publicly available information","All engagements governed by written service agreements","Invoicing solely for advisory and support services rendered"]},
          ].map((c,i) => (
            <R delay={i*65} key={c.t}>
              <div className="cc">
                <div className="cct"><span>{c.ic}</span>{c.t}</div>
                <ul className="cl">{c.items.map(it=><li key={it}>{it}</li>)}</ul>
              </div>
            </R>
          ))}
        </div>
        <R delay={90}>
          <div className="nt" style={{marginTop:24}}>
            <p><strong>Regulatory Basis:</strong> Shahmco Global FZC LLC is licensed by Sharjah Publishing City Free Zone Authority (SPCFZ), Sharjah, UAE — License No. 4423928.01, valid 03/09/2025–02/09/2026. Operations comply with UAE Federal Laws governing commercial activities and UAE Federal Decree-Law No. 20 of 2018 (AML/CTF) and its amendments. Licensed activities: 4610.01 · 4610.11 · 4791.07 · 6201.01 · 7911.02.</p>
          </div>
        </R>
        <R delay={150} style={{marginTop:32,textAlign:"center"}}>
          <button className="bgh" onClick={() => go("Contact")}>Have Questions? Contact Us</button>
        </R>
      </section>
    </div>
  );
}

/* ══ CONTACT ══ */
function Contact() {
  const [f, setF] = useState({name:"",email:"",company:"",service:"",message:""});
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [toasts, setToasts] = useState([]);
  const u = (k,v) => setF(p=>({...p,[k]:v}));

  const addToast = (type, title, message) => {
    const id = Date.now();
    const icons = {success:"✓",error:"✕",loading:"⟳"};
    setToasts(p=>[...p,{id,type,title,message,icon:icons[type]}]);
  };

  const removeToast = (id) => setToasts(p=>p.filter(t=>t.id!==id));

  const validateForm = () => {
    if(!f.name.trim()){addToast("error","Validation Error","Please enter your name");return false}
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if(!emailRegex.test(f.email.trim())){addToast("error","Validation Error","Please enter a valid email");return false}
    if(!f.message.trim()){addToast("error","Validation Error","Please describe your requirements");return false}
    return true;
  };

  const sendEmail = async () => {
    if(!validateForm()) return;
    setLoading(true);
    addToast("loading","Sending","Submitting your enquiry...");

    try {
      const res = await fetch("/api/send-email", {
        method:"POST",
        headers:{"Content-Type":"application/json"},
        body:JSON.stringify({
          name:f.name,
          email:f.email,
          company:f.company||"Not provided",
          service:f.service||"General Enquiry",
          message:f.message,
          to:"info@shahmco.com"
        })
      });

      if(!res.ok) throw new Error("Email send failed");
      setSent(true);
      addToast("success","Sent!","Your enquiry has been received. We'll respond within 1–2 business days.");
      setF({name:"",email:"",company:"",service:"",message:""});
    } catch(err) {
      addToast("error","Error","Failed to send enquiry. Please try WhatsApp or contact directly.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="pw">
      <Toast toasts={toasts} onRemove={removeToast}/>
      <div className="ph">
        <R><div className="ey">Get In Touch</div></R>
        <R delay={70}><h1 className="st">Let's <em>Connect</em></h1></R>
        <R delay={110}><div className="gr"/></R>
        <R delay={150}><p className="sl">Share your requirements and we'll identify the best path forward.</p></R>
      </div>
      <section className="sec">
        <div className="cgrd">
          <R d="l">
            <h3 style={{fontFamily:"'Cormorant Garamond',serif",fontSize:24,fontWeight:600,marginBottom:28}}>Contact Information</h3>
            {[
              {ic:"📍",lb:"Registered Address",v:"Business Centre\nSharjah Publishing City Free Zone (SPCFZ)\nSharjah, United Arab Emirates"},
              {ic:"🌐",lb:"Website",v:"www.shahmco.com"},
              {ic:"📋",lb:"License Number",v:"4423928.01 — Active (SPCFZ)"},
              {ic:"💼",lb:"Entity",v:"Free Zone Company (FZC LLC)\nCommercial Brokerage & Advisory"},
            ].map(c=>(
              <div className="cii" key={c.lb}>
                <div className="cic">{c.ic}</div>
                <div><div className="cil">{c.lb}</div><div className="civ">{c.v}</div></div>
              </div>
            ))}
            <div className="nt" style={{marginTop:8}}>
              <p>Initial consultations carry no charge. We assess your requirements and advise on the appropriate service pathway before any engagement.</p>
            </div>
          </R>
          <R d="r" delay={110}>
            {sent ? (
              <div style={{padding:48,textAlign:"center",background:"var(--pu-4)",border:"1px solid var(--pu-b)"}}>
                <div style={{fontSize:40,marginBottom:14,animation:"popIn 0.5s ease"}}>✓</div>
                <h3 style={{fontFamily:"'Cormorant Garamond',serif",fontSize:26,color:"var(--gold)",marginBottom:10}}>Enquiry Received</h3>
                <p style={{color:"var(--tx-3)",fontSize:14}}>We'll review your message and respond within 1–2 business days.</p>
              </div>
            ) : (
              <div className="frm">
                <h3 style={{fontFamily:"'Cormorant Garamond',serif",fontSize:24,fontWeight:600,marginBottom:4}}>Send an Enquiry</h3>
                <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:13}}>
                  {[{l:"Full Name *",k:"name"},{l:"Email *",k:"email"}].map(x=>(
                    <div className="fg" key={x.k}><label className="fl">{x.l}</label><input className="fi" value={f[x.k]} onChange={e=>u(x.k,e.target.value)} disabled={loading}/></div>
                  ))}
                </div>
                <div className="fg"><label className="fl">Company / Organisation</label><input className="fi" value={f.company} onChange={e=>u("company",e.target.value)} disabled={loading}/></div>
                <div className="fg"><label className="fl">Service of Interest</label>
                  <select className="fs" value={f.service} onChange={e=>u("service",e.target.value)} disabled={loading}>
                    <option value="">Select a service</option>
                    <option>Digital Solutions & E-Commerce</option>
                    <option>Business Support & Advisory</option>
                    <option>Global Sourcing & Trade Support</option>
                    <option>Travel & Partner Services</option>
                    <option>General Enquiry</option>
                  </select>
                </div>
                <div className="fg"><label className="fl">Your Requirements *</label><textarea className="fta" value={f.message} onChange={e=>u("message",e.target.value)} placeholder="Describe your requirements briefly..." disabled={loading}/></div>
                <p className="fdis">By submitting, your enquiry will be reviewed by our team. No payments are processed through this form. View our <span style={{color:"var(--gold)",cursor:"pointer"}}>Privacy Policy</span>.</p>
                <button className="bg" style={{padding:"15px",fontSize:12,letterSpacing:"0.12em",opacity:loading?0.6:1,cursor:loading?"not-allowed":"pointer"}} onClick={sendEmail} disabled={loading}>{loading?"Sending...":"Submit Enquiry"}</button>
              </div>
            )}
          </R>
        </div>
      </section>
    </div>
  );
}

/* ══ TERMS OF SERVICE ══ */
function Terms() {
  return (
    <div className="pw">
      <div className="ph">
        <R><div className="ey">Legal</div></R>
        <R delay={70}><h1 className="st">Terms of <em>Service</em></h1></R>
        <R delay={110}><div className="gr"/></R>
      </div>
      <div className="legal-page">
        <div className="legal-meta">
          Effective Date: 03 September 2025 &nbsp;·&nbsp; Last Updated: September 2025 &nbsp;·&nbsp;
          Shahmco Global FZC LLC — License No. 4423928.01 — Sharjah Publishing City Free Zone (SPCFZ), UAE
        </div>

        <div className="legal-sec">
          <h2>1. About These Terms</h2>
          <p>These Terms of Service ("Terms") govern your access to and use of the website www.shahmco.com and any services offered by Shahmco Global FZC LLC ("Shahmco Global", "we", "us", or "our"), a Free Zone Company registered in the Sharjah Publishing City Free Zone (SPCFZ), Sharjah, United Arab Emirates, under License No. 4423928.01.</p>
          <p>By accessing our website or engaging our services, you agree to be bound by these Terms. If you do not agree, please do not use our website or services.</p>
        </div>

        <div className="legal-sec">
          <h2>2. Nature of Our Services</h2>
          <p>Shahmco Global operates as a <strong>commercial brokerage and advisory firm</strong>. Our licensed activities include:</p>
          <ul>
            <li>Commission agency and commercial brokerage services (4610.01 / 4610.11)</li>
            <li>E-commerce facilitation via social media platforms (4791.07)</li>
            <li>Software and web development (6201.01)</li>
            <li>Travel and tourism coordination (7911.02)</li>
            <li>Commercial advisory and documentation support services</li>
          </ul>
          <p>We do not hold, transfer, or process client funds for third-party transactions. All regulated services — including company formation, banking, and PRO services — are delivered through licensed third-party partners. We act as a coordination and liaison support provider, not as a principal or financial intermediary. For commercial advisory and documentation services, Shahmco Global FZC LLC does not provide legal representation, legal advice, or act as a regulated financial broker or intermediary. We do not act as an escrow agent or process payments on behalf of other entities.</p>
        </div>

        <div className="legal-sec">
          <h2>3. Eligibility & Use</h2>
          <p>Our services are intended for businesses, entrepreneurs, and professional individuals. By using our website, you confirm that:</p>
          <ul>
            <li>You are at least 18 years of age</li>
            <li>You have the authority to enter into a business relationship if acting on behalf of a company</li>
            <li>The information you provide to us is accurate, complete, and current</li>
            <li>You will not use our services for any unlawful purpose</li>
          </ul>
        </div>

        <div className="legal-sec">
          <h2>4. Payment Terms</h2>
          <p>Payments for services provided directly by Shahmco Global — including website development, digital marketing, advisory, and documentation support fees — may be processed through approved payment gateways or via bank transfer, as agreed in writing prior to engagement.</p>
          <ul>
            <li>Company formation, PRO, and partner-facilitated services are invoiced and settled directly with the relevant licensed provider — not through Shahmco Global</li>
            <li>International business coordination engagements are settled through bank transfer between the contracting parties — as outlined in the applicable service agreement</li>
            <li>All fees are quoted and agreed in writing before any payment is requested</li>
            <li>Shahmco Global FZC LLC does not hold client funds in escrow or on account for third-party transactions</li>
          </ul>
        </div>

        <div className="legal-sec">
          <h2>5. Intellectual Property</h2>
          <p>All content on www.shahmco.com — including the SHAHMCO logo, phoenix mark, text, graphics, and design — is the property of Shahmco Global FZC LLC and protected under applicable intellectual property laws. You may not reproduce, distribute, or create derivative works without prior written consent.</p>
        </div>

        <div className="legal-sec">
          <h2>6. Disclaimer of Warranties</h2>
          <p>Our website and services are provided "as is" without warranties of any kind, express or implied. We do not warrant that the website will be uninterrupted, error-free, or that information presented is complete or current. We are not liable for decisions made by clients based on information obtained from our website.</p>
        </div>

        <div className="legal-sec">
          <h2>7. Limitation of Liability</h2>
          <p>To the fullest extent permitted by UAE law, Shahmco Global FZC LLC shall not be liable for any indirect, incidental, consequential, or punitive damages arising from your use of our services or website. Our total liability in any matter shall not exceed the fees paid by you for the specific service giving rise to the claim.</p>
        </div>

        <div className="legal-sec">
          <h2>8. Third-Party Services & Partners</h2>
          <p>Where we coordinate services through licensed third-party providers, those providers operate under their own terms and conditions, licenses, and regulatory obligations. Shahmco Global acts solely as a coordination and liaison support provider and is not responsible for the acts or omissions of third-party providers.</p>
        </div>

        <div className="legal-sec">
          <h2>9. Governing Law</h2>
          <p>These Terms are governed by the laws of the United Arab Emirates and, where applicable, the regulations of the Sharjah Publishing City Free Zone Authority (SPCFZ). Any disputes arising from these Terms shall be subject to the jurisdiction of the competent courts of Sharjah, UAE.</p>
        </div>

        <div className="legal-sec">
          <h2>10. Changes to These Terms</h2>
          <p>We reserve the right to update these Terms at any time. Changes will be posted on this page with an updated effective date. Continued use of our website or services after changes constitutes acceptance of the updated Terms.</p>
        </div>

        <div className="legal-note">
          <p><strong>Contact regarding these Terms:</strong> For any questions or concerns about these Terms of Service, please contact Shahmco Global FZC LLC through our <a href="#" style={{color:"var(--gold)"}}>Contact page</a>. Registered office: Business Centre, Sharjah Publishing City Free Zone, Sharjah, UAE.</p>
        </div>
      </div>
    </div>
  );
}

/* ══ PRIVACY POLICY ══ */
function Privacy() {
  return (
    <div className="pw">
      <div className="ph">
        <R><div className="ey">Legal</div></R>
        <R delay={70}><h1 className="st">Privacy <em>Policy</em></h1></R>
        <R delay={110}><div className="gr"/></R>
      </div>
      <div className="legal-page">
        <div className="legal-meta">
          Effective Date: 03 September 2025 &nbsp;·&nbsp; Last Updated: September 2025 &nbsp;·&nbsp;
          Shahmco Global FZC LLC — License No. 4423928.01 — SPCFZ, Sharjah, UAE
        </div>

        <div className="legal-sec">
          <h2>1. Introduction</h2>
          <p>Shahmco Global FZC LLC ("we", "us", "our") is committed to protecting your personal information and your right to privacy. This Privacy Policy explains how we collect, use, store, and protect information when you visit www.shahmco.com or engage with our services.</p>
          <p>We comply with applicable UAE Federal data protection principles and the UAE Federal Decree-Law No. 45 of 2021 on Personal Data Protection (PDPL).</p>
        </div>

        <div className="legal-sec">
          <h2>2. Information We Collect</h2>
          <p>We collect information you provide directly, including:</p>
          <ul>
            <li>Contact information: name, email address, phone number, company name</li>
            <li>Enquiry details: service interests, project requirements, and messages submitted via our contact form</li>
            <li>Business information: company registration details, jurisdiction, and relevant business context (when provided voluntarily)</li>
          </ul>
          <p>We also collect limited technical data automatically, including IP address, browser type, and pages visited — solely for website analytics and security purposes.</p>
          <p><strong>We do not collect payment card data directly.</strong> All payment processing is handled by PCI-DSS compliant third-party payment gateways.</p>
        </div>

        <div className="legal-sec">
          <h2>3. How We Use Your Information</h2>
          <p>Your information is used exclusively for:</p>
          <ul>
            <li>Responding to your enquiries and providing requested services</li>
            <li>Coordinating with licensed third-party partners on your behalf (only with your knowledge and consent)</li>
            <li>Sending service-related communications (not marketing without consent)</li>
            <li>Fulfilling our legal and regulatory obligations under UAE law, including AML/KYC requirements where applicable</li>
            <li>Improving our website and service quality</li>
          </ul>
        </div>

        <div className="legal-sec">
          <h2>4. AML / KYC Data Handling</h2>
          <p>As a SPCFZ-licensed commercial brokerage, we may be required to collect and verify identity information from clients in accordance with UAE Federal Decree-Law No. 20 of 2018 on Anti-Money Laundering and Combating the Financing of Terrorism. Such information is:</p>
          <ul>
            <li>Collected only when legally required for a specific transaction or service</li>
            <li>Stored securely with restricted access</li>
            <li>Not shared except with competent UAE authorities when legally mandated</li>
            <li>Retained for the period required by applicable UAE regulations</li>
          </ul>
        </div>

        <div className="legal-sec">
          <h2>5. Information Sharing</h2>
          <p>We do not sell, rent, or trade your personal information. We may share information only in the following limited circumstances:</p>
          <ul>
            <li><strong>Licensed third-party providers:</strong> When coordinating services on your behalf (e.g., company formation agents, travel partners) — shared only with your consent and as necessary to deliver the service</li>
            <li><strong>Legal obligations:</strong> When required by UAE law, court order, or regulatory authority</li>
            <li><strong>Business transfers:</strong> In the event of a merger, acquisition, or sale of business assets, subject to appropriate confidentiality obligations</li>
          </ul>
        </div>

        <div className="legal-sec">
          <h2>6. Data Security</h2>
          <p>We implement appropriate technical and organizational measures to protect your personal data against unauthorized access, alteration, disclosure, or destruction. Our website uses HTTPS encryption for all data transmission.</p>
          <p>However, no method of transmission over the internet is completely secure. We encourage you to contact us using secure channels and to avoid sharing sensitive financial information via email.</p>
        </div>

        <div className="legal-sec">
          <h2>7. Data Retention</h2>
          <p>We retain personal data for as long as necessary to fulfill the purposes outlined in this policy, or as required by UAE law. Enquiry data is retained for a minimum of 3 years. AML/KYC records are retained for a minimum of 5 years as required by UAE regulations.</p>
        </div>

        <div className="legal-sec">
          <h2>8. Your Rights</h2>
          <p>Subject to applicable UAE law, you have the right to:</p>
          <ul>
            <li>Request access to the personal data we hold about you</li>
            <li>Request correction of inaccurate data</li>
            <li>Request deletion of your data (subject to legal retention obligations)</li>
            <li>Withdraw consent for marketing communications at any time</li>
            <li>Lodge a complaint with the relevant UAE data protection authority</li>
          </ul>
          <p>To exercise any of these rights, please contact us through our Contact page.</p>
        </div>

        <div className="legal-sec">
          <h2>9. Cookies</h2>
          <p>Our website may use essential cookies for functionality and analytics cookies to understand usage patterns. Analytics data is aggregated and anonymized. You may configure your browser to reject cookies; however, some website functionality may be affected.</p>
        </div>

        <div className="legal-sec">
          <h2>10. Updates to This Policy</h2>
          <p>We may update this Privacy Policy periodically. The effective date at the top of this page reflects the most recent revision. Continued use of our website after changes constitutes acceptance of the updated policy.</p>
        </div>

        <div className="legal-note">
          <p><strong>Privacy enquiries:</strong> For any questions regarding this Privacy Policy or your personal data, contact Shahmco Global FZC LLC through our <a href="#" style={{color:"var(--gold)"}}>Contact page</a>. Registered office: Business Centre, Sharjah Publishing City Free Zone (SPCFZ), Sharjah, United Arab Emirates. License No. 4423928.01.</p>
        </div>
      </div>
    </div>
  );
}

/* ══ PRODUCTS ══ */
function Products({ go }) {
  const [billing, setBilling] = useState("monthly");
  const [modal, setModal] = useState(null);
  const [payMethod, setPayMethod] = useState("card");

  const annual = billing === "annual";

  const plans = [
    {
      name:"Starter", badge:null,
      desc:"For freelancers and micro-businesses getting started with e-invoicing.",
      monthly:99, annual:79,
      features:[
        "UAE FTA-compliant e-invoices","Up to 100 invoices / month",
        "1 user account","PDF & email delivery","Basic dashboard",
        "Standard support (48h)","—ZATCA compliance",
        "—API access","—Multi-entity",
      ],
      btn:"outline",
    },
    {
      name:"Professional", badge:"Most Popular",
      desc:"For growing SMEs requiring dual UAE + Saudi Arabia compliance.",
      monthly:249, annual:199,
      features:[
        "UAE FTA + ZATCA dual compliance","Up to 500 invoices / month",
        "5 user accounts","PDF, email & XML delivery",
        "Advanced dashboard & reports","Priority support (12h)",
        "VAT return summary export","—API access","—Multi-entity",
      ],
      btn:"primary", featured:true,
    },
    {
      name:"Enterprise", badge:null,
      desc:"For corporations, accountants, and multi-entity operations.",
      monthly:599, annual:479,
      features:[
        "UAE FTA + ZATCA dual compliance","Unlimited invoices",
        "Unlimited users","All delivery formats + API",
        "Custom dashboard & white-label","Dedicated account manager",
        "VAT return summary export","Full API access",
        "Multi-entity & branch support",
      ],
      btn:"outline",
    },
  ];

  const downloads = [
    {ico:"📄",tag:"pdf",tagLabel:"PDF Guide",title:"UAE Business Setup Guide 2025",desc:"40-page step-by-step guide covering mainland LLC, free zone, and offshore options. Includes cost tables and timeline estimates.",price:149,id:"dl-001"},
    {ico:"📝",tag:"tmpl",tagLabel:"Templates",title:"Commercial Contract Bundle",desc:"8 professionally drafted templates: NDA, Service Agreement, MOU, Consultancy Agreement, and more — UAE-law compliant.",price:199,id:"dl-002"},
    {ico:"✅",tag:"kit",tagLabel:"Compliance Kit",title:"UAE VAT & FTA Compliance Kit",desc:"FTA registration checklist, VAT invoice requirements, e-invoicing readiness guide, and filing calendar — updated 2025.",price:249,id:"dl-003"},
    {ico:"🛒",tag:"kit",tagLabel:"Launch Kit",title:"E-Commerce UAE Launch Checklist",desc:"Complete step-by-step checklist to launch a compliant e-commerce operation in the UAE, including payment gateway and licensing.",price:99,id:"dl-004"},
    {ico:"🌐",tag:"bundle",tagLabel:"Bundle",title:"GCC Market Entry Pack",desc:"Market entry briefing documents for UAE, Saudi Arabia, and Kuwait — regulatory overview, commercial registration, and key contacts.",price:349,id:"dl-005"},
    {ico:"📊",tag:"tmpl",tagLabel:"Templates",title:"Business Plan & Pitch Template",desc:"Investor-ready bilingual business plan template (English/Arabic) with financial projection tables and executive summary framework.",price:179,id:"dl-006"},
    {ico:"🛂",tag:"kit",tagLabel:"Consultation",title:"Visa Consultation — Individual",desc:"30-minute one-on-one advisory session covering visa requirements, document checklist, and application guidance for your chosen destination.",price:"20 USD",id:"dl-007"},
    {ico:"🌍",tag:"bundle",tagLabel:"Consultation",title:"Full Visa Advisory Session",desc:"60-minute comprehensive session including document review, country-specific requirements, application strategy, and submission checklist.",price:"50 USD",id:"dl-008"},
  ];

  const bundles = [
    {
      label:"Digital Bundle",
      title:"Business Digital Launchpad",
      desc:"Everything a new business needs to establish a professional digital presence — delivered within 5 working days.",
      includes:["5-page professional website","Business email setup (up to 5 accounts)","Google Workspace configuration","Basic SEO setup","1 month post-launch support"],
      price:1499, sub:"One-time payment · Delivered in 5 days", id:"bun-001",
    },
    {
      label:"E-Commerce Bundle",
      title:"E-Commerce Store Setup",
      desc:"A complete, payment-ready online store — built, tested, and handed over, ready to sell from day one.",
      includes:["Full e-commerce store build","Payment gateway integration","Product catalogue setup (up to 50 products)","Mobile-responsive design","2 weeks post-launch support"],
      price:2999, sub:"One-time payment · Delivered in 10 days", id:"bun-002",
    },
    {
      label:"Advisory Bundle",
      title:"Business Advisory Starter Pack",
      desc:"Three months of structured advisory support to establish your UAE business operations with clarity and compliance.",
      includes:["Initial business structure consultation","UAE FTA registration guidance","3x monthly advisory sessions (1hr each)","Document review and drafting support","Email support throughout"],
      price:2499, sub:"3-month package · Invoiced monthly", id:"bun-003",
    },
  ];

  const openModal = (item) => setModal(item);
  const closeModal = () => { setModal(null); setPayMethod("card"); };

  return (
    <div className="pw">

      {/* HERO */}
      <div className="prod-hero">
        <div className="prod-hero-grid">
          <div>
            <R><div className="prod-featured-badge">✦ Featured Product</div></R>
            <R delay={70}><h1 className="st">Shahmco <em>E-Invoicing Platform</em></h1></R>
            <R delay={110}><div className="gr"/></R>
            <R delay={150}><p className="sl" style={{maxWidth:"100%"}}>UAE FTA and ZATCA-compliant e-invoicing software for SMEs and enterprises across the GCC. Generate, send, and manage compliant invoices — in Arabic and English — from one platform.</p></R>
            <R delay={200}>
              <div style={{display:"flex",flexWrap:"wrap",gap:16,marginTop:32}}>
                <button className="bg" onClick={() => document.getElementById("pricing-section")?.scrollIntoView({behavior:"smooth"})}>View Pricing</button>
                <button className="bgh" onClick={() => go("Contact")}>Request Demo</button>
              </div>
            </R>
            <R delay={240}>
              <div style={{display:"flex",gap:24,marginTop:28,flexWrap:"wrap"}}>
                {[["🇦🇪","UAE FTA Compliant"],["🇸🇦","ZATCA Phase 2"],["🔐","256-bit Encrypted"],["📱","Mobile Ready"]].map(([ic,lb])=>(
                  <div key={lb} style={{display:"flex",alignItems:"center",gap:6}}>
                    <span style={{fontSize:14}}>{ic}</span>
                    <span style={{fontSize:11,color:"var(--tx-4)",letterSpacing:"0.06em"}}>{lb}</span>
                  </div>
                ))}
              </div>
            </R>
          </div>
          <R d="r" delay={120}>
            <div className="prod-hero-visual">
              <div className="prod-screen">
                <div className="prod-screen-bar">
                  <div className="prod-screen-dot"/><div className="prod-screen-dot"/><div className="prod-screen-dot"/>
                </div>
                <div className="prod-screen-line w80"/>
                <div className="prod-screen-line w60"/>
                <div style={{height:8}}/>
                <div className="prod-screen-row">
                  <div className="prod-screen-cell hl"><span>INV-2025-0041</span></div>
                  <div className="prod-screen-cell hl"><span>AED 12,500.00</span></div>
                </div>
                <div className="prod-screen-row">
                  <div className="prod-screen-cell"><span>Status</span></div>
                  <div className="prod-screen-cell"><span style={{color:"#86EFAC"}}>✓ FTA Validated</span></div>
                </div>
                <div className="prod-screen-row">
                  <div className="prod-screen-cell"><span>QR Code</span></div>
                  <div className="prod-screen-cell"><span style={{color:"#86EFAC"}}>✓ Generated</span></div>
                </div>
                <div className="prod-screen-line w40" style={{marginTop:10}}/>
              </div>
              <div style={{display:"flex",gap:8}}>
                {[["PDF","📄"],["XML","📋"],["Email","✉️"],["API","⚙️"]].map(([l,ic])=>(
                  <div key={l} style={{flex:1,background:"rgba(201,164,50,0.05)",border:"1px solid rgba(201,164,50,0.1)",padding:"8px 4px",textAlign:"center"}}>
                    <div style={{fontSize:12}}>{ic}</div>
                    <div style={{fontSize:9,color:"var(--tx-4)",marginTop:3}}>{l}</div>
                  </div>
                ))}
              </div>
            </div>
          </R>
        </div>
      </div>

      {/* PRICING */}
      <section className="sec" id="pricing-section">
        <R><div className="ey">E-Invoicing Platform</div></R>
        <R delay={70}><h2 className="st">Simple, Transparent <em>Pricing</em></h2></R>
        <R delay={110}><div className="gr"/></R>
        <R delay={150}><p className="sl">Choose the plan that fits your business. All plans include a 14-day free trial. Cancel anytime.</p></R>
        <R delay={190}>
          <div style={{marginTop:32}}>
            <div className="bill-toggle">
              <div className={`bill-opt${billing==="monthly"?" active":""}`} onClick={()=>setBilling("monthly")}>Monthly</div>
              <div className={`bill-opt${billing==="annual"?" active":""}`} onClick={()=>setBilling("annual")}>
                Annual
                <span className="bill-save">SAVE 20%</span>
              </div>
            </div>
          </div>
        </R>
        <div className="pricing-grid">
          {plans.map((p,i)=>(
            <R delay={i*80} key={p.name}>
              <div className={`pc${p.featured?" featured":""}`}>
                {p.badge && <div className="pc-badge">{p.badge}</div>}
                {!p.badge && <div style={{height:26}}/>}
                <div className="pc-name">{p.name}</div>
                <div className="pc-desc">{p.desc}</div>
                <div className="pc-price">
                  <span className="pc-cur">AED</span>
                  <span className="pc-amt">{annual?p.annual:p.monthly}</span>
                  <span className="pc-per">/mo</span>
                </div>
                <div className="pc-orig">{annual?`Billed AED ${p.annual*12}/year (was AED ${p.monthly*12})`:""}</div>
                <div className="pc-div"/>
                <ul className="pc-feat">
                  {p.features.map(f=>(
                    <li key={f} className={f.startsWith("—")?"na":""}>{f.startsWith("—")?f.slice(1):f}</li>
                  ))}
                </ul>
                <button className={`pc-btn ${p.btn}`}
                  onClick={()=>openModal({ico:"💻",name:`${p.name} Plan — E-Invoicing`,price:`AED ${annual?p.annual:p.monthly}/month`})}>
                  Start Free Trial
                </button>
              </div>
            </R>
          ))}
        </div>
        <R delay={100}>
          <p style={{textAlign:"center",marginTop:24,fontSize:12.5,color:"var(--tx-4)"}}>
            All prices exclusive of UAE VAT (5%). Annual plans billed as a single payment. Cancel or downgrade anytime with 30 days notice.
          </p>
        </R>
      </section>

      {/* DIGITAL DOWNLOADS */}
      <section className="sec sec-alt">
        <R><div className="ey">Instant Downloads</div></R>
        <R delay={70}><h2 className="st">Digital <em>Resources</em></h2></R>
        <R delay={110}><div className="gr"/></R>
        <R delay={150}><p className="sl">Ready-to-use guides, templates, and compliance kits — purchased online and delivered instantly to your inbox.</p></R>
        <div className="dl-grid">
          {downloads.map((d,i)=>(
            <R delay={i*55} key={d.id}>
              <div className="dl-card">
                <div className="dl-ico">{d.ico}</div>
                <div className={`dl-tag ${d.tag}`}>{d.tagLabel}</div>
                <div className="dl-title">{d.title}</div>
                <div className="dl-desc">{d.desc}</div>
                <div className="dl-footer">
                  <div className="dl-price">AED {d.price}<span>+ VAT</span></div>
                  <button className="dl-buy" onClick={()=>openModal({ico:d.ico,name:d.title,price:`AED ${d.price} + VAT`})}>Buy Now</button>
                </div>
              </div>
            </R>
          ))}
        </div>
      </section>

      {/* SERVICE BUNDLES */}
      <section className="sec">
        <R><div className="ey">Packaged Services</div></R>
        <R delay={70}><h2 className="st">Ready-to-Deploy <em>Service Bundles</em></h2></R>
        <R delay={110}><div className="gr"/></R>
        <R delay={150}><p className="sl">Fixed-scope, fixed-price packages for businesses that want results without the uncertainty of open-ended engagements.</p></R>
        <div className="bundle-grid">
          {bundles.map((b,i)=>(
            <R delay={i*80} key={b.id}>
              <div className="bun">
                <div className="bun-label">{b.label}</div>
                <div className="bun-title">{b.title}</div>
                <div className="bun-desc">{b.desc}</div>
                <ul className="bun-inc">{b.includes.map(it=><li key={it}>{it}</li>)}</ul>
                <div className="bun-foot">
                  <div>
                    <div className="bun-price">AED {b.price.toLocaleString()}</div>
                    <div className="bun-psub">{b.sub}</div>
                  </div>
                  <button className="dl-buy" onClick={()=>openModal({ico:"📦",name:b.title,price:`AED ${b.price.toLocaleString()}`})}>Get Started</button>
                </div>
              </div>
            </R>
          ))}
        </div>
      </section>

      {/* HOW TO BUY */}
      <section className="sec sec-alt">
        <R style={{textAlign:"center",marginBottom:56}}>
          <div className="ey">Purchase Process</div>
          <h2 className="st">How to <em>Buy</em></h2>
          <div className="gr" style={{margin:"18px auto"}}/>
          <p className="sl" style={{margin:"0 auto",textAlign:"center"}}>Simple, secure, and instant. No account required for digital downloads.</p>
        </R>
        <div className="stps" style={{maxWidth:860,margin:"0 auto"}}>
          {[
            {n:"1",t:"Choose Your Product",d:"Select a subscription plan, digital download, or service bundle that fits your needs."},
            {n:"2",t:"Secure Checkout",d:"Pay online by card, mobile wallet, or installment plan. Bank transfer available for service bundles and larger engagements."},
            {n:"3",t:"Instant Delivery",d:"Digital downloads sent immediately to your email. Platform access activated within minutes."},
            {n:"4",t:"Ongoing Support",d:"All purchases include dedicated support. Service bundles include direct coordination with our team."},
          ].map((s,i)=>(
            <R delay={i*90} key={s.n}>
              <div className="stp">
                <div className="sr">{s.n}</div>
                <div className="stit">{s.t}</div>
                <p className="sde">{s.d}</p>
              </div>
            </R>
          ))}
        </div>
        <R delay={200} style={{textAlign:"center",marginTop:48}}>
          <div style={{background:"var(--pu-4)",border:"1px solid var(--pu-b)",display:"inline-flex",alignItems:"center",gap:20,padding:"18px 32px",flexWrap:"wrap",justifyContent:"center"}}>
            <span style={{fontSize:12,color:"var(--tx-4)",letterSpacing:"0.08em"}}>ACCEPTED PAYMENT METHODS</span>
            {["💳 Visa / Mastercard","📱 Apple Pay","🔁 Installment Plans","👛 Mobile Wallets","🏦 Bank Transfer"].map(m=>(
              <span key={m} style={{fontSize:12,color:"var(--tx-2)",fontWeight:500}}>{m}</span>
            ))}
          </div>
          <p style={{marginTop:14,fontSize:11.5,color:"var(--tx-4)"}}>All online payments are processed through a CBUAE-licensed payment gateway. Secure, encrypted, and PCI-DSS compliant.</p>
        </R>
      </section>

      {/* FAQ */}
      <section className="sec">
        <R><div className="ey">Common Questions</div></R>
        <R delay={70}><h2 className="st">Product <em>FAQs</em></h2></R>
        <R delay={110}><div className="gr"/></R>
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(340px,1fr))",gap:18,marginTop:44}}>
          {[
            {q:"Is the e-invoicing platform available now?",a:"The platform is currently completing accreditation with UAE FTA and ZATCA. Early access and free trials are available — contact us to be first on the list."},
            {q:"Can I pay in installments?",a:"Yes. Flexible installment payment options are available for qualifying purchases. Details are presented at checkout based on your location and order value."},
            {q:"Are digital downloads refundable?",a:"Digital products are non-refundable once downloaded and accessed. If you experience a technical issue preventing access, contact our support team within 48 hours of purchase."},
            {q:"Are prices inclusive of tax?",a:"All displayed prices are exclusive of applicable taxes. A tax invoice is issued automatically upon payment, referencing our Corporate Tax TRN: 105208778800001."},
            {q:"Can I upgrade my plan later?",a:"Yes. You can upgrade at any time and pay only the pro-rated difference. Downgrades take effect at the next billing cycle with 30 days notice."},
            {q:"Are service bundles available internationally?",a:"Digital downloads and advisory bundles are available globally. On-site service delivery is primarily available in the UAE and GCC region."},
          ].map((f,i)=>(
            <R delay={i*50} key={f.q}>
              <div style={{background:"var(--pu-4)",border:"1px solid var(--pu-b)",padding:"24px 26px",transition:"border-color 0.3s"}}
                onMouseEnter={e=>e.currentTarget.style.borderColor="rgba(201,164,50,0.2)"}
                onMouseLeave={e=>e.currentTarget.style.borderColor="var(--pu-b)"}>
                <div style={{fontFamily:"'Cormorant Garamond',serif",fontSize:17,fontWeight:600,color:"var(--tx-1)",marginBottom:10,lineHeight:1.35}}>{f.q}</div>
                <p style={{fontSize:13.5,color:"var(--tx-3)",lineHeight:1.75}}>{f.a}</p>
              </div>
            </R>
          ))}
        </div>
        <R delay={200} style={{textAlign:"center",marginTop:44}}>
          <button className="bgh" onClick={()=>go("Contact")}>Have Another Question?</button>
        </R>
      </section>

      {/* CHECKOUT MODAL */}
      {modal && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal" onClick={e=>e.stopPropagation()}>
            <button className="modal-x" onClick={closeModal}>×</button>
            <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:20,paddingBottom:16,borderBottom:"1px solid var(--pu-b)"}}>
              <div>
                <div style={{fontSize:9,fontWeight:600,letterSpacing:"0.18em",color:"var(--tx-4)",textTransform:"uppercase",marginBottom:4}}>Secure Checkout</div>
                <div style={{fontSize:13,color:"var(--tx-2)"}}>Shahmco Global FZC LLC</div>
              </div>
              <div style={{textAlign:"right"}}>
                <div style={{fontSize:9,color:"var(--tx-4)",letterSpacing:"0.1em",marginBottom:3}}>🔒 ENCRYPTED</div>
                <div style={{fontSize:9,color:"var(--tx-4)",letterSpacing:"0.1em"}}>PCI-DSS COMPLIANT</div>
              </div>
            </div>
            <div className="modal-prod">
              <span style={{fontSize:36}}>{modal.ico}</span>
              <div>
                <div className="modal-pname">{modal.name}</div>
                <div className="modal-pprice">{modal.price}</div>
              </div>
            </div>
            <div className="ey" style={{marginBottom:12}}>Select Payment Method</div>
            <div className="mmeths">
              {[
                {k:"card",ico:"💳",lbl:"Visa / Mastercard",sub:"Instant · Secure checkout"},
                {k:"apple",ico:"",lbl:"Apple Pay",sub:"One-tap payment"},
                {k:"install",ico:"🔁",lbl:"Installment Plan",sub:"Split your payment"},
                {k:"wallet",ico:"👛",lbl:"Mobile Wallet",sub:"UAE wallets accepted"},
                {k:"transfer",ico:"🏦",lbl:"Bank Transfer",sub:"Invoice issued · TT"},
              ].map(m=>(
                <div key={m.k} className={`mm${payMethod===m.k?" sel":""}`} onClick={()=>setPayMethod(m.k)}>
                  <div className="mm-ico">{m.ico}</div>
                  <div className="mm-lbl">{m.lbl}</div>
                  <div className="mm-sub">{m.sub}</div>
                </div>
              ))}
            </div>
            {payMethod==="install" && (
              <div className="bnpl-box">
                <span>✓</span>
                <p>Flexible installment options are available at checkout for qualifying purchases. Terms and eligibility are determined at the point of payment.</p>
              </div>
            )}
            <div className="nt" style={{marginBottom:18}}>
              <p style={{fontSize:12}}>
                {payMethod==="transfer"
                  ?"A proforma invoice will be emailed within 24 hours. Access is granted upon payment confirmation. Banking details provided on the invoice."
                  :"You will be directed to our secure checkout. A tax invoice referencing Corporate Tax TRN 105208778800001 is issued automatically upon payment."
                }
              </p>
            </div>
            <button className="bg" style={{width:"100%",padding:14,fontSize:12,letterSpacing:"0.12em"}}
              onClick={()=>{ closeModal(); go("Contact"); }}>
              Proceed to Secure Checkout
            </button>
            <p style={{textAlign:"center",fontSize:10,color:"var(--tx-4)",marginTop:12}}>All payments processed through a CBUAE-licensed gateway · Secure &amp; encrypted</p>
          </div>
        </div>
      )}
    </div>
  );
}

/* ══ VISA SECTION COMPONENT ══ */
function VisaSection() {
  const [active, setActive] = useState(null);
  const countries = [
    {
      flag:"🇯🇵", name:"Japan",
      types:[
        {cat:"Tourist (Short-Stay)",req:"Valid passport · Return ticket · Bank statements (3 months) · Hotel bookings · Itinerary · No-objection letter if employed",duration:"Up to 90 days",processing:"5–10 business days"},
        {cat:"Business",req:"Invitation letter from Japanese company · Company registration docs · Employment letter",duration:"Up to 90 days",processing:"5–10 business days"},
        {cat:"Student / Cultural",req:"Admission letter from Japanese institution · Financial evidence · CoE (Certificate of Eligibility)",duration:"Duration of course",processing:"3–4 weeks"},
      ],
      note:"Japan visa is applied through the Japanese Embassy or consulate in your country of residence. No direct online application exists for tourist visas.",
    },
    {
      flag:"🇪🇺", name:"Schengen (Europe)",
      types:[
        {cat:"Tourist / Visit (Type C)",req:"Valid passport (min. 3 months beyond stay) · Travel insurance (€30,000 min. cover) · Return ticket · Hotel bookings · Bank statements · Employment proof",duration:"Up to 90 days in any 180-day period",processing:"15 calendar days (can extend to 45)"},
        {cat:"Business",req:"Invitation from EU company · Business registration · Employment letter · Insurance",duration:"Up to 90 days",processing:"15–30 days"},
        {cat:"Long-Stay (Type D)",req:"Purpose-specific — study, work, or family reunification. Issued by individual country consulate.",duration:"Over 90 days",processing:"Varies by country"},
      ],
      note:"Schengen covers 27 European countries. Apply at the embassy of your primary destination or longest stay. UAE residents apply locally.",
    },
    {
      flag:"🇹🇷", name:"Turkey",
      types:[
        {cat:"e-Visa (Tourist / Business)",req:"Valid passport · Credit/debit card for payment · Email address · Return ticket recommendation",duration:"30–90 days (single or multiple entry)",processing:"Instant to 24 hours online"},
        {cat:"Long-Stay / Residence",req:"Applied through Turkish consulate · Purpose documentation · Financial proof",duration:"Over 90 days",processing:"2–4 weeks"},
      ],
      note:"Most nationalities can obtain an e-Visa for Turkey online at evisa.gov.tr. UAE residents with a UAE residence visa may qualify for visa-on-arrival.",
    },
    {
      flag:"🇺🇸", name:"United States",
      types:[
        {cat:"B-1/B-2 Tourist / Business",req:"DS-160 form · Interview at US Embassy · Passport · Financial evidence · Ties to home country · SEVIS fee (if applicable)",duration:"Up to 6 months per entry (I-94 determines)",processing:"Varies — weeks to months depending on interview wait time"},
        {cat:"F-1 Student",req:"SEVIS payment · I-20 from US institution · DS-160 · Financial evidence · Academic transcripts",duration:"Duration of study + 60 days",processing:"4–8 weeks"},
        {cat:"H-1B Work",req:"Employer sponsorship · Labor Condition Application · Specialty occupation · Lottery-based",duration:"3 years (extendable to 6)",processing:"3–6 months"},
      ],
      note:"US visa interviews are mandatory for most applicants. Wait times can be significant. Our consultation helps you prepare documentation and understand the interview process.",
    },
    {
      flag:"🇬🇧", name:"United Kingdom",
      types:[
        {cat:"Standard Visitor",req:"Online application · Passport · Bank statements (6 months) · Employment proof · Accommodation · Return ticket",duration:"Up to 6 months",processing:"3 weeks standard · 5 days priority"},
        {cat:"Student Visa",req:"Confirmation of Acceptance for Studies (CAS) · Financial evidence (28 days in account) · English language",duration:"Course duration + 4 months",processing:"3 weeks"},
        {cat:"Skilled Worker",req:"Job offer from UK employer with sponsor licence · Salary threshold · English language · Points-based system",duration:"Up to 5 years",processing:"3 weeks"},
      ],
      note:"UK visa is separate from Schengen. Applied online at gov.uk/apply-standard-visitor-visa. Biometrics required at a VAC (Visa Application Centre).",
    },
    {
      flag:"🇮🇪", name:"Ireland",
      types:[
        {cat:"Short-Stay C Visa (Tourist / Business)",req:"Passport · Financial evidence · Accommodation proof · Return ticket · Purpose letter",duration:"Up to 90 days",processing:"6–8 weeks"},
        {cat:"Long-Stay D Visa",req:"Employment / study / family documentation · Financial evidence",duration:"Over 90 days",processing:"8–12 weeks"},
      ],
      note:"Ireland is not part of the Schengen Area. A UK visa does not cover Ireland and vice versa. Applications submitted through Irish Naturalisation and Immigration Service (INIS).",
    },
    {
      flag:"🇨🇦", name:"Canada",
      types:[
        {cat:"Visitor Visa (TRV)",req:"Valid passport · Online application · Financial evidence · Return ticket · Ties to home country · Biometrics",duration:"Up to 6 months per entry",processing:"4–8 weeks"},
        {cat:"Student Permit",req:"Acceptance letter from DLI · Financial evidence · Language proof · Biometrics",duration:"Duration of study",processing:"8–12 weeks"},
        {cat:"Express Entry (PR pathway)",req:"Points-based (CRS score) · Work experience · Education · Language (IELTS/CELPIP)",duration:"Permanent Residence",processing:"6 months"},
        {cat:"eTA (Visa-exempt nationals)",req:"Online application · Passport · Credit card · Valid email",duration:"5 years or until passport expiry",processing:"Minutes to 72 hours"},
      ],
      note:"Canadian immigration is managed by IRCC (Immigration, Refugees and Citizenship Canada). Most applications are now online via the IRCC portal.",
    },
    {
      flag:"🇦🇺", name:"Australia",
      types:[
        {cat:"Tourist (subclass 600)",req:"ImmiAccount online application · Passport · Financial evidence · Health insurance · Return ticket",duration:"3–12 months (requested)",processing:"3–8 weeks"},
        {cat:"Student (subclass 500)",req:"CoE from registered provider · Financial evidence (AUD 21,041/year) · English language · Health exam",duration:"Duration of course",processing:"4–6 weeks"},
        {cat:"Skilled Independent (subclass 189)",req:"Points-tested · Skills assessment · EOI via SkillSelect · Invitation required",duration:"Permanent Residence",processing:"12–24 months"},
        {cat:"Working Holiday (subclass 417/462)",req:"Age 18–30 (35 for some countries) · Valid passport · Health and character requirements",duration:"12 months (extendable)",processing:"1–3 weeks"},
      ],
      note:"All Australian visa applications are submitted online through the Department of Home Affairs ImmiAccount portal.",
    },
    {
      flag:"🇧🇷", name:"Brazil",
      types:[
        {cat:"Tourist e-Visa",req:"Online application · Passport · Photo · Credit card · Return ticket",duration:"90 days (extendable to 180 days/year)",processing:"Instant to 72 hours"},
        {cat:"Business",req:"Invitation from Brazilian entity · Business documentation · Financial evidence",duration:"90 days",processing:"5–10 business days"},
      ],
      note:"Brazil introduced an e-Visa for many nationalities. UAE passport holders should verify current bilateral agreements. Apply at brazil.vfsevisa.com.",
    },
    {
      flag:"🇨🇳", name:"China",
      types:[
        {cat:"Tourist (L Visa)",req:"Application form · Passport · Photo · Hotel bookings · Return ticket · Itinerary · Bank statements",duration:"30–90 days (single/double/multiple entry)",processing:"4–7 business days"},
        {cat:"Business (M Visa)",req:"Invitation letter from Chinese company · Business registration · Employment letter",duration:"30–90 days",processing:"4–7 business days"},
        {cat:"Student (X Visa)",req:"Admission letter · JW201/202 form · Physical examination · Financial proof",duration:"Duration of study",processing:"2–4 weeks"},
        {cat:"Transit (G Visa)",req:"Connecting flight ticket · Passport · Visa for destination country (if required)",duration:"24–144 hours",processing:"At port of entry / consulate"},
      ],
      note:"China has introduced 144-hour visa-free transit in many cities. Visa-on-arrival is not widely available. Apply through the Chinese Embassy or via an authorised visa centre.",
    },
  ];

  return (
    <div style={{marginTop:28}}>
      {/* Consultation Fees */}
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,marginBottom:20}}>
        {[
          {label:"Individual Consultation",price:"USD 20",desc:"General guidance session · 30 minutes · Document checklist provided"},
          {label:"Initial Full Consultation",price:"USD 50",desc:"Comprehensive advisory session · 60 minutes · Document review included"},
        ].map(f=>(
          <div key={f.label} style={{background:"rgba(201,164,50,0.05)",border:"1px solid rgba(201,164,50,0.2)",padding:"16px 18px"}}>
            <div style={{fontSize:9,fontWeight:600,letterSpacing:"0.14em",textTransform:"uppercase",color:"var(--gold)",marginBottom:6}}>{f.label}</div>
            <div style={{fontFamily:"'Cormorant Garamond',serif",fontSize:28,fontWeight:600,color:"var(--gold)",lineHeight:1,marginBottom:6}}>{f.price}</div>
            <div style={{fontSize:11.5,color:"var(--tx-4)",lineHeight:1.6}}>{f.desc}</div>
          </div>
        ))}
      </div>

      {/* Country accordion */}
      <div style={{fontSize:10,fontWeight:600,letterSpacing:"0.16em",textTransform:"uppercase",color:"var(--gold)",marginBottom:12}}>Select Destination for Visa Information</div>
      {countries.map(c=>(
        <div key={c.name} style={{borderBottom:"1px solid rgba(201,164,50,0.08)"}}>
          <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"12px 0",cursor:"pointer"}}
            onClick={()=>setActive(active===c.name?null:c.name)}>
            <div style={{display:"flex",alignItems:"center",gap:10}}>
              <span style={{fontSize:20}}>{c.flag}</span>
              <span style={{fontFamily:"'Cormorant Garamond',serif",fontSize:17,fontWeight:600,color:"var(--tx-1)"}}>{c.name}</span>
              <span style={{fontSize:10,color:"var(--tx-4)"}}>{c.types.length} visa {c.types.length===1?"type":"types"}</span>
            </div>
            <span style={{color:"var(--gold)",fontSize:16,transition:"transform 0.25s",transform:active===c.name?"rotate(45deg)":"rotate(0)"}}> +</span>
          </div>
          {active===c.name && (
            <div style={{paddingBottom:16}}>
              {c.types.map(t=>(
                <div key={t.cat} style={{background:"var(--pu-2)",border:"1px solid var(--pu-b)",padding:"14px 16px",marginBottom:8}}>
                  <div style={{fontFamily:"'Cormorant Garamond',serif",fontSize:15,fontWeight:600,color:"var(--gold-l)",marginBottom:8}}>{t.cat}</div>
                  <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8,marginBottom:8}}>
                    <div><div style={{fontSize:9,letterSpacing:"0.12em",color:"var(--tx-4)",marginBottom:3}}>DURATION</div><div style={{fontSize:12.5,color:"var(--tx-2)"}}>{t.duration}</div></div>
                    <div><div style={{fontSize:9,letterSpacing:"0.12em",color:"var(--tx-4)",marginBottom:3}}>PROCESSING</div><div style={{fontSize:12.5,color:"var(--tx-2)"}}>{t.processing}</div></div>
                  </div>
                  <div style={{fontSize:9,letterSpacing:"0.12em",color:"var(--tx-4)",marginBottom:4}}>KEY REQUIREMENTS</div>
                  <div style={{fontSize:12,color:"var(--tx-3)",lineHeight:1.65}}>{t.req}</div>
                </div>
              ))}
              <div style={{fontSize:12,color:"var(--tx-4)",fontStyle:"italic",padding:"10px 14px",borderLeft:"2px solid rgba(201,164,50,0.2)",marginTop:8,lineHeight:1.65}}>📌 {c.note}</div>
            </div>
          )}
        </div>
      ))}

      {/* Disclaimer */}
      <div className="nt" style={{marginTop:20}}>
        <p><strong>Important:</strong> Shahmco Global FZC LLC does not act as an immigration authority, embassy, or visa issuer. All visa decisions are made solely by the respective government authorities. No guarantee of approval is provided. Our services are limited to consultation, document preparation guidance, and advisory support. Applicants remain fully responsible for the accuracy of their applications and compliance with immigration requirements.</p>
      </div>
    </div>
  );
}

/* ══ WHATSAPP VERTICAL BAR ══ */
function WAFloat() {
  const handleClick = () => {
    const msg = encodeURIComponent("Hello Shahmco Team, I am interested in your services.");
    window.open(`https://wa.me/971567878746?text=${msg}`, "_blank");
  };

  return (
    <div className="wa-float" onClick={handleClick} title="Chat on WhatsApp">
      <div className="wa-float-btn">
        <div className="wa-pulse"/>
        <svg viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
      </div>
      <div className="wa-label">Chat<br/>Now</div>
    </div>
  );
}

const WA_SVG = <svg style={{width:18,height:18,fill:"#fff",flexShrink:0}} viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>;

/* ══ VISA SERVICES PAGE ══ */
function VisaServices({ go }) {
  const [activeFilter, setActiveFilter] = useState(null);

  const destinations = [
    {flag:"🇸🇦",name:"Saudi Arabia",tag:"E-Visa Available"},
    {flag:"🇦🇪",name:"United Arab Emirates",tag:"Visa on Arrival"},
    {flag:"🇬🇧",name:"United Kingdom",tag:"Standard Visitor"},
    {flag:"🇺🇸",name:"United States",tag:"B1/B2 Tourist"},
    {flag:"🇨🇦",name:"Canada",tag:"Visitor / Express Entry"},
    {flag:"🇪🇺",name:"Schengen Europe",tag:"27 Countries"},
    {flag:"🇯🇵",name:"Japan",tag:"Short-Stay Visa"},
    {flag:"🇮🇪",name:"Ireland",tag:"Short & Long Stay"},
    {flag:"🇹🇷",name:"Turkey",tag:"e-Visa"},
    {flag:"🇮🇩",name:"Indonesia",tag:"Visa on Arrival"},
    {flag:"🇬🇪",name:"Georgia",tag:"Visa-Free 365 Days"},
    {flag:"🇨🇳",name:"China",tag:"L / M / Transit"},
  ];

  const regions = [
    {ico:"🌏",title:"Asia & Far East",countries:"Japan · China · Indonesia · Thailand · Malaysia · Singapore"},
    {ico:"🌍",title:"Europe",countries:"Schengen Area · United Kingdom · Ireland · Germany · France · Italy"},
    {ico:"🕌",title:"Middle East & GCC",countries:"Saudi Arabia · UAE · Qatar · Oman · Kuwait · Bahrain"},
    {ico:"🌍",title:"Africa",countries:"Kenya · South Africa · Tanzania · Ethiopia · Morocco · Egypt"},
    {ico:"🌎",title:"Americas",countries:"United States · Canada · Brazil · Argentina · Mexico · Colombia"},
    {ico:"🌏",title:"Australia & Oceania",countries:"Australia · New Zealand · Fiji"},
  ];

  const filters = ["Fast Processing","Higher Approval Potential","Business Travel","Tourism & Short Stay"];

  const investments = [
    {region:"United Arab Emirates",country:"UAE Golden Visa",program:"10-Year Residency by Investment",invest:"AED 2,000,000",investLabel:"Min. (real estate / public funds / talent route)",tier:"gold-tier",pills:["Real Estate","Business Investment","Talent / Profession","Startup Founders"],features:["10-year renewable residency","No national sponsor required","Sponsor family members","100% business ownership","No minimum stay required","Processing: 1–8 weeks"],note:"UAE Golden Visa does not lead to citizenship. Tax-free residency in one of the world's fastest-growing economies."},
    {region:"Saudi Arabia",country:"Saudi Premium Residency",program:"Permanent & Temporary Residency",invest:"SAR 800,000",investLabel:"One-time fee (~USD 213,000) for permanent residency",tier:"gold-tier",pills:["Permanent Residency","Temporary (Annual)","Investor Route","Talent Route"],features:["Live, work, invest freely in KSA","Own property in Saudi Arabia","Sponsor family members","No employer dependency","Annual renewal also available","Full KSA business ecosystem access"],note:"Saudi Premium Residency (Iqama Mumayaz) launched to attract global talent and investors to the Kingdom."},
    {region:"Europe — Portugal",country:"Portugal Golden Visa",program:"Residency → EU Citizenship Pathway",invest:"€500,000",investLabel:"Investment funds / research / cultural contribution",tier:"premium-tier",pills:["Investment Funds","Research Donation","EU Citizenship Path","Schengen Access"],features:["EU Residency — live across 27 EU states","Citizenship after 5 years","Schengen visa-free access","Only 7 days/year physical presence","Spouse and dependents included","World's top-ranked passports"],note:"Real estate route closed since 2023. Investment funds, research donations and cultural contributions are the qualifying routes."},
    {region:"Europe — Greece",country:"Greece Golden Visa",program:"Residency by Investment",invest:"€250,000",investLabel:"Min. real estate investment (higher in Athens / Thessaloniki)",tier:"silver-tier",pills:["Real Estate","Government Bonds","Business Investment","Most Accessible EU Program"],features:["EU Schengen residency","Citizenship path after 7 years","No minimum stay required","Family included (spouse + children under 21)","Visa-free 186+ countries","€500K threshold in prime urban zones"],note:"Greece remains one of the most accessible EU Golden Visa programs by investment amount."},
    {region:"Caribbean",country:"Grenada Citizenship",program:"Citizenship by Investment",invest:"USD 235,000",investLabel:"National Transformation Fund donation",tier:"silver-tier",pills:["No Residency Required","Full Family Included","US E-2 Treaty","140+ Visa-Free Countries"],features:["Second passport in 4–6 months","Visa-free UK, Schengen, China, Russia","US E-2 investor visa eligibility","No income or wealth tax","Lifetime citizenship — heritable","Real estate option: from USD 270,000"],note:"Grenada is the only Caribbean CBI country with a US E-2 Treaty, enabling US business visa eligibility for its citizens."},
    {region:"Caribbean",country:"St. Kitts & Nevis",program:"World's Oldest CBI Program — Est. 1984",invest:"USD 250,000",investLabel:"Sustainable Island State Contribution (SISC)",tier:"silver-tier",pills:["Oldest CBI Program","45-Day Accelerated Option","140+ Visa-Free Countries","Tax-Free Nation"],features:["Passport in 45–60 days (Accelerated)","Visa-free UK, Schengen, Singapore","No personal income or wealth tax","No inheritance tax","Family members included","Real estate option: from USD 400,000"],note:"The world's first CBI program (1984). Accelerated Application Service (45 days) available for premium applicants."},
    {region:"Türkiye",country:"Turkey Citizenship",program:"Citizenship by Investment",invest:"USD 400,000",investLabel:"Minimum real estate purchase (held 3 years)",tier:"silver-tier",pills:["Real Estate Route","Bank Deposit","Government Bonds","Dual Citizenship Allowed"],features:["Passport in 3–6 months","Visa-free / on-arrival 110+ countries","Dual citizenship permitted","No minimum stay required","Family included","Europe–Asia strategic passport"],note:"Turkey's real estate CBI requires property held minimum 3 years. Strategic geopolitical positioning between Europe and Asia."},
    {region:"Americas — Canada",country:"Canada Permanent Residency",program:"Express Entry — Points-Based PR",invest:"No minimum",investLabel:"Points-based (CRS score) — skills / income based",tier:"silver-tier",pills:["Express Entry","Provincial Nominee","Start-Up Visa","Skilled Worker"],features:["PR approved within 6 months (Express Entry)","Citizenship after 3 years","Top-ranked global passport (184+ countries)","Public healthcare and education","Family dependents included","World-class quality of life"],note:"Canada PR is points-based. Consultation covers CRS score assessment, Express Entry optimization, and Provincial Nominee pathways."},
    {region:"Americas — Argentina",country:"Argentina Residency",program:"Residency by Financial Means",invest:"No minimum",investLabel:"Income / financial solvency proof required",tier:"silver-tier",pills:["Low Cost Entry","Remote Worker Friendly","Citizenship in 2 Years","Mercosur Benefits"],features:["Temporary residency in 3–6 months","Permanent residency after 2 years","Citizenship eligible after 2 years PR","Argentine passport: 170+ countries visa-free","No investment minimum needed","Strategic South America hub"],note:"Argentina offers one of the world's most accessible residency pathways — ideal for remote workers and those with passive income."},
    {region:"Americas — Brazil",country:"Brazil Residency",program:"Investment or Income-Based Residency",invest:"BRL 500,000",investLabel:"Approx. USD 95,000 (investor route in Brazilian company)",tier:"silver-tier",pills:["Investment Route","Income-Based","Retirement Residency","Mercosur Access"],features:["PR after 4 years","Citizenship: 4 years (1 year if married to Brazilian)","Mercosur free movement","Strong agricultural and trade economy","Visa-free 160+ countries","Strategic South America hub"],note:"Brazil offers multiple pathways. Investor route requires investment in a Brazilian company or real estate."},
    {region:"United Kingdom",country:"UK Innovator Founder",program:"Business / Talent Immigration",invest:"No minimum",investLabel:"Endorsed innovative business idea required",tier:"premium-tier",pills:["Innovator Founder Visa","Global Talent Visa","Settlement (ILR) in 3 Years","Citizenship After 5 Years"],features:["Settlement (ILR) after 3 years","UK citizenship after 5 years","One of the world's strongest passports","Commonwealth and CANZUK benefits","Family dependents included","London — global financial and tech hub"],note:"UK Investor Visa (Tier 1) closed February 2022. Current business immigration routes: Innovator Founder and Global Talent visas."},
  ];

  const waSmall = <svg style={{width:20,height:20,fill:"#fff"}} viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>;

  return (
    <div className="pw">
      {/* HERO */}
      <section className="visa-hero">
        <div className="visa-hero-orb visa-hero-orb1"/>
        <div className="visa-hero-orb visa-hero-orb2"/>
        <div className="visa-hero-content">
          <div className="visa-hero-eyebrow"><span className="bdot"/>Visa & Immigration Services · Shahmco Global</div>
          <h1 style={{fontFamily:"'Cormorant Garamond',serif",fontSize:"clamp(38px,5.2vw,70px)",fontWeight:600,lineHeight:1.08,color:"var(--tx-1)",marginBottom:20,animation:"fsU 0.9s ease 0.4s both"}}>
            Expert Visa Consultation<br/><em style={{fontStyle:"italic",color:"var(--gold)"}}>& Application Support</em>
          </h1>
          <p className="visa-hero-sub">Navigate your visa process with clarity and confidence. We provide professional guidance for tourist, business, residence, and investment visas — ensuring your application is accurate, complete, and aligned with current requirements.</p>
          <div className="visa-hero-ctas">
            <button className="bg" onClick={()=>go("Contact")}>Start Your Application</button>
            <button className="bgh" onClick={()=>document.getElementById("dest-section")?.scrollIntoView({behavior:"smooth"})}>Check Requirements</button>
            <a href="https://wa.me/971567878746" target="_blank" rel="noopener noreferrer" className="wa-btn-inline">
              {waSmall}WhatsApp Chat
            </a>
          </div>
          <div className="visa-stats">
            {[["14+","Destinations"],["30+","Visa Categories"],["24/7","WhatsApp Support"],["USD 20","Starting From"]].map(([n,l])=>(
              <div className="visa-stat" key={l}><div className="visa-stat-num">{n}</div><div className="visa-stat-lbl">{l}</div></div>
            ))}
          </div>
        </div>
      </section>

      {/* MOST REQUESTED */}
      <section className="sec" id="dest-section">
        <R><div className="ey">Most Requested</div></R>
        <R delay={70}><h2 className="st">Popular <em>Destinations</em></h2></R>
        <R delay={110}><div className="gr"/></R>
        <R delay={140}><p className="sl">Select your destination to view visa types, requirements, processing times, and application guidance.</p></R>
        <R delay={170}>
          <div className="filter-tags">
            {filters.map(f=>(
              <button key={f} className={`ftag${activeFilter===f?" act":""}`} onClick={()=>setActiveFilter(activeFilter===f?null:f)}>{f}</button>
            ))}
          </div>
        </R>
        <div className="dest-grid">
          {destinations.map((d,i)=>(
            <R delay={i*40} key={d.name}>
              <div className="dest-card" onClick={()=>document.getElementById("visa-detail")?.scrollIntoView({behavior:"smooth"})}>
                <span className="dest-arrow">↗</span>
                <span className="dest-flag">{d.flag}</span>
                <div className="dest-name">{d.name}</div>
                <div className="dest-tag">{d.tag}</div>
              </div>
            </R>
          ))}
        </div>
        <R delay={100}><p style={{marginTop:24,fontSize:12.5,color:"var(--tx-4)",textAlign:"center"}}>Don't see your destination? <span style={{color:"var(--gold)",cursor:"pointer"}} onClick={()=>go("Contact")}>Contact us</span> — we cover 50+ countries worldwide.</p></R>
      </section>

      {/* COUNTRY VISA DETAIL */}
      <section className="sec sec-alt" id="visa-detail">
        <R><div className="ey">Country-by-Country</div></R>
        <R delay={70}><h2 className="st">Visa <em>Requirements Guide</em></h2></R>
        <R delay={110}><div className="gr"/></R>
        <R delay={140}><p className="sl">Detailed visa types, requirements, and processing times — updated for 2025/2026.</p></R>
        <div style={{marginTop:36}}><VisaSection/></div>
      </section>

      {/* EXPLORE MORE */}
      <section className="sec">
        <R><div className="ey">Global Coverage</div></R>
        <R delay={70}><h2 className="st">Explore <em>More Destinations</em></h2></R>
        <R delay={110}><div className="gr"/></R>
        <div className="region-grid">
          {regions.map((r,i)=>(
            <R delay={i*60} key={r.title}>
              <div className="region-card">
                <div className="region-title"><span>{r.ico}</span>{r.title}</div>
                <div style={{fontSize:13,color:"var(--tx-3)",lineHeight:1.7}}>{r.countries}</div>
              </div>
            </R>
          ))}
        </div>
      </section>

      {/* INVESTMENT MIGRATION */}
      <section className="sec sec-alt">
        <R>
          <div className="inv-hero">
            <div className="ey">Premium Advisory</div>
            <h2 className="st" style={{fontSize:"clamp(24px,3vw,46px)",maxWidth:640}}>
              Golden Visa, Permanent Residency <em>&amp; Citizenship by Investment</em>
            </h2>
            <div className="gr"/>
            <p style={{color:"var(--tx-3)",fontSize:15,lineHeight:1.82,maxWidth:560,marginTop:8}}>
              Explore pathways to long-term residency, second citizenship, and global mobility through government-approved investment programs. We provide consultation on the most credible and regulated programs across 11+ jurisdictions — based on verified public data.
            </p>
            <div style={{display:"flex",gap:10,flexWrap:"wrap",marginTop:22}}>
              {[["🏛","Government Regulated"],["🌍","11+ Jurisdictions"],["👨‍👩‍👧","Family Inclusion"],["⚡","Fast-Track Options"]].map(([ic,lb])=>(
                <div key={lb} style={{display:"flex",alignItems:"center",gap:7,background:"rgba(201,164,50,0.07)",border:"1px solid rgba(201,164,50,0.2)",padding:"7px 14px"}}>
                  <span style={{fontSize:14}}>{ic}</span><span style={{fontSize:11,color:"var(--tx-2)",fontWeight:500}}>{lb}</span>
                </div>
              ))}
            </div>
          </div>
        </R>
        <div className="inv-grid">
          {investments.map((inv,i)=>(
            <R delay={i*50} key={inv.country}>
              <div className={`inv-card ${inv.tier}`}>
                <div className="inv-region">{inv.region}</div>
                <div className="inv-country">{inv.country}</div>
                <div className="inv-program">{inv.program}</div>
                <div className="inv-invest">{inv.invest}</div>
                <div className="inv-invest-label">{inv.investLabel}</div>
                <div className="inv-pills">{inv.pills.map(p=><span className="inv-pill" key={p}>{p}</span>)}</div>
                <ul className="inv-features">{inv.features.map(f=><li key={f}>{f}</li>)}</ul>
                <div style={{fontSize:11,color:"var(--tx-4)",fontStyle:"italic",lineHeight:1.6,marginBottom:16,padding:"10px 12px",borderLeft:"2px solid rgba(201,164,50,0.18)",background:"rgba(201,164,50,0.02)"}}>{inv.note}</div>
                <button className="inv-cta" onClick={()=>go("Contact")}>Request Consultation</button>
              </div>
            </R>
          ))}
        </div>
        <R delay={100}>
          <div className="nt" style={{marginTop:28}}>
            <p><strong>Investment migration advisory only.</strong> All decisions are made solely by the respective government authorities. Investment thresholds are subject to change. All figures are based on publicly available government information as of 2025. No guarantee of approval is provided. Clients should seek independent legal counsel before any investment decision.</p>
          </div>
        </R>
      </section>

      {/* WHY CHOOSE */}
      <section className="sec">
        <R style={{textAlign:"center",marginBottom:44}}>
          <div className="ey">Why Choose Us</div>
          <h2 className="st">Why <em>Shahmco Global</em></h2>
          <div className="gr" style={{margin:"18px auto"}}/>
        </R>
        <div className="why-grid">
          {[
            {ico:"✅",title:"Professional & Compliant",desc:"All consultation is structured around official government requirements and publicly available immigration guidelines."},
            {ico:"📋",title:"Accurate Documentation",desc:"We guide document preparation to maximise accuracy and completeness before you submit to authorities."},
            {ico:"🔄",title:"Up-to-Date Requirements",desc:"We actively monitor changes in visa policies, processing times, and documentation requirements across all destinations."},
            {ico:"🔍",title:"Transparent Process",desc:"We clearly communicate what we can and cannot do. No misleading claims. No guarantees of outcomes."},
            {ico:"🌐",title:"Complex Applications",desc:"We support both straightforward applications and complex cases requiring multi-step document preparation."},
            {ico:"💬",title:"24/7 WhatsApp Support",desc:"Direct advisory team access for urgent queries, document reviews, and application status guidance."},
          ].map((w,i)=>(
            <R delay={i*60} key={w.title}>
              <div className="why-card">
                <div className="why-ico">{w.ico}</div>
                <div className="why-title">{w.title}</div>
                <div className="why-desc">{w.desc}</div>
              </div>
            </R>
          ))}
        </div>
      </section>

      {/* CONSULTATION PACKAGES */}
      <section className="sec sec-alt">
        <R style={{textAlign:"center",marginBottom:44}}>
          <div className="ey">Book a Session</div>
          <h2 className="st">Consultation <em>Packages</em></h2>
          <div className="gr" style={{margin:"18px auto"}}/>
          <p className="sl" style={{margin:"0 auto",textAlign:"center",maxWidth:500}}>Choose your consultation type. Sessions available via WhatsApp, video call, or email — at your convenience.</p>
        </R>
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(280px,1fr))",gap:16,maxWidth:980,margin:"0 auto"}}>
          {[
            {ico:"🛂",t:"Individual Consultation",price:"USD 20",dur:"30 minutes",desc:"Visa requirements, document checklist, and application walkthrough for your chosen destination.",items:["Destination-specific requirements","Document checklist provided","Timeline guidance","Application strategy overview"]},
            {ico:"🌍",t:"Full Advisory Session",price:"USD 50",dur:"60 minutes",desc:"Comprehensive consultation: document review, complex case assessment, and detailed application strategy.",items:["Everything in Individual","Document pre-review","Complex case support","Written summary provided","Priority WhatsApp follow-up"]},
            {ico:"🏛",t:"Investment Migration",price:"USD 150",dur:"90 minutes",desc:"Dedicated session for Golden Visa, Permanent Residency, and Citizenship by Investment across multiple jurisdictions.",items:["Programme comparison report","Investment route assessment","Family inclusion strategy","Risk & timeline overview","Legal referral if required"]},
          ].map((pkg,i)=>(
            <R delay={i*80} key={pkg.t}>
              <div className="inv-card gold-tier">
                <div style={{fontSize:32,marginBottom:10}}>{pkg.ico}</div>
                <div className="inv-country" style={{fontSize:19,marginBottom:3}}>{pkg.t}</div>
                <div className="inv-invest" style={{fontSize:38,marginBottom:2}}>{pkg.price}</div>
                <div className="inv-invest-label">{pkg.dur} session</div>
                <p style={{fontSize:13,color:"var(--tx-3)",lineHeight:1.7,marginBottom:14}}>{pkg.desc}</p>
                <ul className="inv-features" style={{marginBottom:18}}>{pkg.items.map(f=><li key={f}>{f}</li>)}</ul>
                <div style={{display:"flex",gap:10,marginTop:"auto"}}>
                  <button className="inv-cta" style={{flex:1}} onClick={()=>go("Contact")}>Book Now</button>
                  <a href="https://wa.me/971567878746" target="_blank" rel="noopener noreferrer"
                    style={{display:"flex",alignItems:"center",justifyContent:"center",width:46,background:"#25D366",textDecoration:"none",flexShrink:0}}>
                    {waSmall}
                  </a>
                </div>
              </div>
            </R>
          ))}
        </div>
      </section>

      {/* LEGAL NOTICE */}
      <section className="sec">
        <R>
          <div style={{background:"var(--pu-4)",border:"1px solid var(--pu-b)",borderLeft:"3px solid var(--gold-d)",padding:"36px 40px",maxWidth:860,margin:"0 auto"}}>
            <div className="ey" style={{marginBottom:10}}>⚖ Important Notice</div>
            <h3 style={{fontFamily:"'Cormorant Garamond',serif",fontSize:22,fontWeight:600,color:"var(--tx-1)",marginBottom:16}}>Scope of Services — Legal Disclaimer</h3>
            <p style={{fontSize:14,color:"var(--tx-3)",lineHeight:1.88,marginBottom:12}}>
              <strong style={{color:"var(--tx-1)"}}>Shahmco Global FZC LLC is not an immigration authority, embassy, or visa issuer.</strong> All visa, investment, and residency applications and decisions are made solely by the respective government authorities.
            </p>
            <p style={{fontSize:14,color:"var(--tx-3)",lineHeight:1.88,marginBottom:12}}>
              We provide consultation, document preparation guidance, and application support only. Our services are designed to help clients understand requirements and improve the accuracy and completeness of their submissions.
            </p>
            <p style={{fontSize:14,color:"var(--tx-3)",lineHeight:1.88}}>
              <strong style={{color:"var(--tx-1)"}}>No guarantee of approval is provided.</strong> Approval decisions are entirely at the discretion of the relevant authorities. Investment data is based on publicly available government information as of 2025 and is subject to change without notice.
            </p>
          </div>
        </R>
        <R delay={100} style={{textAlign:"center",marginTop:40}}>
          <div style={{display:"flex",justifyContent:"center",gap:14,flexWrap:"wrap"}}>
            <button className="bg" onClick={()=>go("Contact")}>Start Your Application</button>
            <a href="https://wa.me/971567878746" target="_blank" rel="noopener noreferrer" className="wa-btn-inline">
              {waSmall}Chat on WhatsApp
            </a>
          </div>
        </R>
      </section>
    </div>
  );
}

/* ══ FOOTER ══ */
function Footer({ go }) {
  return (
    <footer>
      <div className="ft">
        <div style={{maxWidth:285}}>
          <div style={{display:"flex",alignItems:"center",gap:12,marginBottom:12}}>
            <Phoenix size={42}/>
            <div>
              <div className="fbn">SHAHMCO GLOBAL</div>
              <div className="fbs">FZC LLC · License 4423928.01</div>
              <div className="fbc">Corporate Advisory & Software Solutions</div>
            </div>
          </div>
          <p className="fbd">Commercial brokerage and advisory firm registered in Sharjah Publishing City Free Zone. Certain services facilitated through licensed third-party providers in accordance with applicable UAE regulations.</p>
        </div>
        <div className="fnc">
          <h4>Navigation</h4>
          <ul>{MAIN_NAV.map(n=><li key={n}><button onClick={()=>go(n)}>{n}</button></li>)}</ul>
        </div>
        <div className="fnc">
          <h4>Products</h4>
          <ul>
            <li><button onClick={()=>go("Products")}>E-Invoicing Platform</button></li>
            <li><button onClick={()=>go("Products")}>Digital Downloads</button></li>
            <li><button onClick={()=>go("Products")}>Service Bundles</button></li>
            <li><button onClick={()=>go("Products")}>Pricing</button></li>
          </ul>
        </div>
        <div className="fnc">
          <h4>Legal & Registry</h4>
          <ul>
            <li><button onClick={()=>go("Compliance")}>Compliance</button></li>
            <li><button onClick={()=>go("Privacy Policy")}>Privacy Policy</button></li>
            <li><button onClick={()=>go("Terms of Service")}>Terms of Service</button></li>
            <li><button style={{color:"rgba(201,164,50,0.4)",fontSize:10.5,letterSpacing:"0.06em"}}>SPCFZ · Sharjah, UAE</button></li>
          </ul>
        </div>
      </div>
      <div className="fb">
        <div>
          <div className="fc">© {new Date().getFullYear()} Shahmco Global FZC LLC. All rights reserved.</div>
          <div className="freg">Sharjah Publishing City Free Zone (SPCFZ) · License No. 4423928.01 · Corporate Tax TRN: 105208778800001 · Sharjah, UAE</div>
        </div>
        <div className="fleg">Shahmco Global FZC LLC is a commercial brokerage and advisory firm. Certain services are facilitated through licensed third-party providers in accordance with applicable UAE regulations.</div>
      </div>
    </footer>
  );
}

/* ══ ROOT ══ */
const ALL_PAGES = [...MAIN_NAV, "Terms of Service", "Privacy Policy"];

export default function App() {
  const [loaded, setLoaded] = useState(false);
  const [page, setPage] = useState("Home");

  useEffect(() => { const t = setTimeout(() => setLoaded(true), 2400); return () => clearTimeout(t); }, []);

  const go = useCallback((p) => {
    setPage(p);
    setTimeout(() => window.scrollTo({ top:0, behavior:"smooth" }), 10);
  }, []);

  const VIEWS = {
    "Home":             <Home go={go}/>,
    "Services":         <Services/>,
    "Products":         <Products go={go}/>,
    "Visa Services":    <VisaServices go={go}/>,
    "How It Works":     <HowItWorks/>,
    "About Us":         <About/>,
    "Compliance":       <Compliance go={go}/>,
    "Contact":          <Contact/>,
    "Terms of Service": <Terms/>,
    "Privacy Policy":   <Privacy/>,
  };

  return (
    <>
      <style>{CSS}</style>
      <Loader done={loaded}/>
      {loaded && (
        <>
          <Nav page={page} go={go}/>
          <div style={{paddingTop:72}} key={page}>{VIEWS[page] || <Home go={go}/>}</div>
          <Footer go={go}/>
          <WAFloat/>
        </>
      )}
    </>
  );
}
