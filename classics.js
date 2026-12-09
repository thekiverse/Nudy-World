/* CLASSICS arcade engine · original code · a Websites by Ki build. Maze chase, snake, hop and brick breaker, re-skinned per world. Web Audio synth only. */
(()=>{
'use strict';
const DOC=document,LS=localStorage;
const CSS=`
.cl-ov{position:fixed;inset:0;z-index:9999;display:none;flex-direction:column;background:var(--cl-bg,#05070a);color:#fff;font-family:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;touch-action:none;user-select:none;-webkit-user-select:none;-webkit-tap-highlight-color:transparent;overscroll-behavior:none}
.cl-ov.on{display:flex}
.cl-hud{display:flex;align-items:center;gap:6px;padding:8px 10px;padding-top:max(8px,env(safe-area-inset-top));background:rgba(0,0,0,.6);border-bottom:2px solid var(--cl-acc,#ffd21f);box-shadow:0 2px 18px -4px var(--cl-acc,#ffd21f)}
.cl-t{font-family:var(--cl-font,system-ui);font-size:17px;letter-spacing:.04em;text-transform:uppercase;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0;flex:1;color:#fff;text-shadow:0 0 10px var(--cl-acc,#ffd21f)}
.cl-sc{display:flex;flex-direction:column;align-items:flex-end;line-height:1;margin-right:4px}
.cl-sc b{font-family:var(--cl-font,system-ui);font-size:22px;color:var(--cl-acc,#ffd21f);font-variant-numeric:tabular-nums}
.cl-sc small{font-size:10px;letter-spacing:.08em;opacity:.75;margin-top:2px}
.cl-hud button{flex:0 0 auto;width:36px;height:36px;border-radius:50%;border:1px solid rgba(255,255,255,.18);background:rgba(255,255,255,.08);color:#fff;font-size:16px;line-height:1;padding:0;display:flex;align-items:center;justify-content:center}
.cl-hud button:active{transform:scale(.92)}
.cl-stage{position:relative;flex:1;min-height:0;overflow:hidden}
.cl-stage canvas{position:absolute;left:0;top:0;touch-action:none}
.cl-msg{position:absolute;inset:0;display:none;align-items:center;justify-content:center;padding:18px;background:rgba(0,0,0,.62);backdrop-filter:blur(3px);-webkit-backdrop-filter:blur(3px);z-index:2}
.cl-msg.on{display:flex}
.cl-card{width:min(360px,100%);max-height:100%;overflow:auto;text-align:center;background:linear-gradient(160deg,rgba(255,255,255,.1),rgba(255,255,255,.03));border:1px solid rgba(255,255,255,.16);border-radius:20px;padding:20px 18px;box-shadow:0 0 40px -10px var(--cl-acc,#ffd21f)}
.cl-card h3{margin:0 0 4px;font-family:var(--cl-font,system-ui);font-size:30px;line-height:1.05;text-transform:uppercase;color:var(--cl-acc,#ffd21f);text-shadow:0 0 18px var(--cl-acc,#ffd21f)}
.cl-card .cl-sub{font-size:13px;opacity:.85;margin:0 0 12px}
.cl-card ul{list-style:none;margin:0 0 14px;padding:0;text-align:left;font-size:14px;line-height:1.35}
.cl-card li{padding:6px 0 6px 28px;position:relative;border-top:1px solid rgba(255,255,255,.08)}
.cl-card li span{position:absolute;left:0;top:5px;width:22px;text-align:center}
.cl-card .cl-big{font-family:var(--cl-font,system-ui);font-size:44px;color:#fff;margin:4px 0}
.cl-go{display:inline-block;border:0;border-radius:999px;padding:13px 34px;font-family:var(--cl-font,system-ui);font-size:20px;letter-spacing:.06em;text-transform:uppercase;color:#111;background:var(--cl-acc,#ffd21f);box-shadow:0 0 24px -2px var(--cl-acc,#ffd21f)}
.cl-go:active{transform:scale(.96)}
/* ===== END SCREENS + HOW-TO HINTS (bp4t, Ki 4:03 + 4:12 AM Oct 19) ===== */
.cl-msg.cl-endm{background:radial-gradient(120% 90% at 50% 30%,rgba(0,0,0,.35),rgba(0,0,0,.86));backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);padding:10px 12px}
.cl-end{position:relative;width:min(372px,100%);max-height:100%;overflow:hidden;text-align:center;border-radius:22px;padding:14px 14px 12px;background:linear-gradient(170deg,rgba(255,255,255,.12),rgba(255,255,255,.03) 40%,rgba(0,0,0,.35));border:1px solid rgba(255,255,255,.18);box-shadow:0 18px 50px -12px #000,0 0 46px -14px var(--cl-acc,#ffd21f),inset 0 1px 0 rgba(255,255,255,.25);animation:clEndIn .5s cubic-bezier(.2,1.4,.4,1) both}
.cl-end:after{content:'';position:absolute;top:0;bottom:0;left:-60%;width:40%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.16),transparent);transform:skewX(-18deg);animation:clShine 2.8s .5s ease-in-out infinite;pointer-events:none}
@keyframes clEndIn{0%{opacity:0;transform:scale(.82) translateY(14px)}100%{opacity:1;transform:none}}
@keyframes clShine{0%{left:-60%}55%,100%{left:130%}}
.cl-end .cl-cv{position:relative;width:clamp(84px,19vh,148px);aspect-ratio:1;margin:0 auto 8px;border-radius:12px;background:#111 center/cover no-repeat;box-shadow:0 10px 26px -6px #000,0 0 0 2px rgba(255,255,255,.85),0 0 0 4px var(--cl-acc,#ffd21f),0 0 34px -4px var(--cl-acc,#ffd21f);animation:clCov .6s .1s cubic-bezier(.2,1.5,.4,1) both}
@keyframes clCov{0%{transform:rotate(-8deg) scale(.6);opacity:0}100%{transform:rotate(-2deg);opacity:1}}
.cl-end .cl-ttl{display:block;max-width:86%;max-height:42px;margin:-2px auto 4px;object-fit:contain;filter:drop-shadow(0 3px 6px rgba(0,0,0,.8))}
.cl-end .cl-res{font-family:var(--cl-font,system-ui);font-size:clamp(26px,8.4vw,36px);line-height:1;letter-spacing:.02em;text-transform:uppercase;margin:2px 0 2px;color:var(--cl-acc,#ffd21f);text-shadow:0 2px 0 rgba(0,0,0,.6),0 0 22px var(--cl-acc,#ffd21f)}
.cl-end.best .cl-res{background:linear-gradient(180deg,#fff7c2,#ffd21f 45%,#c98a0a);-webkit-background-clip:text;background-clip:text;color:transparent;text-shadow:none;filter:drop-shadow(0 2px 0 rgba(0,0,0,.7)) drop-shadow(0 0 14px rgba(255,200,40,.8));animation:clPulse 1.2s ease-in-out infinite}
.cl-end.over .cl-res{color:#ff4b3e;text-shadow:0 2px 0 #000,0 0 20px rgba(255,60,40,.8)}
@keyframes clPulse{50%{transform:scale(1.06)}}
.cl-end .cl-scr{font-family:var(--cl-font,system-ui);font-size:clamp(34px,11vw,46px);line-height:1.05;color:#fff;margin:0;text-shadow:0 3px 0 rgba(0,0,0,.6)}
.cl-end .cl-why{font-size:12.5px;opacity:.8;margin:2px 0 8px;line-height:1.3}
.cl-end .cl-chips{display:flex;flex-wrap:wrap;justify-content:center;gap:5px;margin:0 0 10px}
.cl-end .cl-chips span{font:600 11px/1.2 system-ui,-apple-system,sans-serif;letter-spacing:.04em;text-transform:uppercase;padding:5px 9px;border-radius:999px;background:rgba(0,0,0,.45);border:1px solid rgba(255,255,255,.16);max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.cl-end .cl-chips b{color:var(--cl-acc,#ffd21f);font-weight:800}
.cl-end .cl-go{width:100%;padding:14px 10px;font-size:21px;border-radius:16px;background:linear-gradient(180deg,var(--cl-hi,#fff3a0),var(--cl-acc,#ffd21f) 45%,var(--cl-deep,#7a5a00));color:#111;box-shadow:0 6px 0 rgba(0,0,0,.45),0 0 26px -4px var(--cl-acc,#ffd21f)}
.cl-end .cl-row{display:flex;gap:7px;margin-top:8px}
.cl-end .cl-b2{flex:1;min-height:44px;border-radius:13px;border:1px solid rgba(255,255,255,.22);background:rgba(255,255,255,.08);color:#fff;font-family:var(--cl-font,system-ui);font-size:15px;letter-spacing:.05em;text-transform:uppercase}
.cl-end .cl-b2:active,.cl-end .cl-go:active{transform:scale(.96)}
.cl-cf{position:absolute;top:-12px;width:8px;height:13px;border-radius:2px;opacity:.95;animation:clFall 1.9s linear infinite;pointer-events:none}
@keyframes clFall{0%{transform:translateY(0) rotate(0)}100%{transform:translateY(560px) rotate(540deg);opacity:.2}}
.cl-hint{position:absolute;left:50%;bottom:9%;transform:translateX(-50%);z-index:1;display:flex;align-items:center;gap:10px;padding:9px 15px 9px 11px;border-radius:999px;background:rgba(0,0,0,.62);border:1px solid rgba(255,255,255,.22);box-shadow:0 0 22px -6px var(--cl-acc,#ffd21f);color:#fff;font-family:var(--cl-font,system-ui);font-size:15px;letter-spacing:.05em;text-transform:uppercase;white-space:nowrap;max-width:94%;pointer-events:none;opacity:0;transition:opacity .35s}
.cl-hint.on{opacity:1}
.cl-hint svg{width:30px;height:30px;flex:0 0 auto;overflow:visible}
.cl-hint .hf{transform-origin:50% 90%}
.cl-hint.g-tap .hf,.cl-hintc.g-tap .hf{animation:clTap 1s ease-in-out infinite}
.cl-hint.g-hold .hf,.cl-hintc.g-hold .hf{animation:clHold 1.6s ease-in-out infinite}
.cl-hint.g-lr .hf,.cl-hintc.g-lr .hf{animation:clLR 1.4s ease-in-out infinite}
.cl-hint.g-ud .hf,.cl-hintc.g-ud .hf{animation:clUD 1.2s ease-in-out infinite}
.cl-hint.g-all .hf,.cl-hintc.g-all .hf,.cl-hint.g-drag .hf,.cl-hintc.g-drag .hf{animation:clAll 2.4s ease-in-out infinite}
@keyframes clTap{0%,100%{transform:translateY(0)}45%{transform:translateY(4px) scale(.92)}}
@keyframes clHold{0%,100%{transform:translateY(0)}30%,75%{transform:translateY(4px) scale(.92)}}
@keyframes clLR{0%,100%{transform:translateX(-8px)}50%{transform:translateX(8px)}}
@keyframes clUD{0%,100%{transform:translateY(6px)}50%{transform:translateY(-8px)}}
@keyframes clAll{0%,100%{transform:translate(0,0)}25%{transform:translate(8px,-6px)}50%{transform:translate(0,-10px)}75%{transform:translate(-8px,-4px)}}
.cl-hint .hr{fill:none;stroke:var(--cl-acc,#ffd21f);stroke-width:2;opacity:0;transform-origin:15px 6px}
.cl-hint.g-tap .hr,.cl-hint.g-hold .hr,.cl-hintc.g-tap .hr,.cl-hintc.g-hold .hr{animation:clRing 1s ease-out infinite}
@keyframes clRing{0%{opacity:.9;transform:scale(.3)}100%{opacity:0;transform:scale(1.5)}}
.cl-hintc{display:flex;align-items:center;justify-content:center;gap:9px;margin:0 0 10px;padding:8px 10px;border-radius:12px;background:rgba(0,0,0,.4);border:1px solid rgba(255,255,255,.18);font-family:var(--cl-font,system-ui);font-size:15px;letter-spacing:.04em;text-transform:uppercase;color:var(--cl-acc,#ffd21f);line-height:1.15}
.cl-hintc svg{width:28px;height:28px;flex:0 0 auto;overflow:visible}

.cl-pad{flex:0 0 auto;display:grid;grid-template-columns:repeat(3,64px);grid-template-rows:repeat(3,54px);gap:4px;justify-content:center;padding:6px 0 max(10px,env(safe-area-inset-bottom));background:rgba(0,0,0,.5)}
.cl-pad button{border:1px solid color-mix(in srgb,var(--cl-acc,#ffd21f) 55%,transparent);background:rgba(255,255,255,.07);color:#fff;border-radius:16px;font-size:22px;padding:0;touch-action:none}
.cl-pad button.dn,.cl-pad button:active{background:color-mix(in srgb,var(--cl-acc,#ffd21f) 40%,transparent);box-shadow:0 0 16px var(--cl-acc,#ffd21f)}
.cl-pad .u{grid-area:1/2}.cl-pad .l{grid-area:2/1}.cl-pad .r{grid-area:2/3}.cl-pad .d{grid-area:3/2}.cl-pad .c{grid-area:2/2;font-size:12px;letter-spacing:.06em;border-radius:50%}
.cl-pad.h2{grid-template-columns:110px 90px 110px;grid-template-rows:64px}
.cl-pad.h2 .u,.cl-pad.h2 .d{display:none}.cl-pad.h2 .l{grid-area:1/1}.cl-pad.h2 .c{grid-area:1/2}.cl-pad.h2 .r{grid-area:1/3}
@media (min-height:820px){.cl-pad{grid-template-columns:repeat(3,70px);grid-template-rows:repeat(3,60px)}}
.cl-ov{height:100vh;height:100dvh;bottom:auto;right:auto;width:100%}
.cl-ov.cl-short .cl-hud{padding:5px 8px;padding-top:max(5px,env(safe-area-inset-top))}
.cl-ov.cl-short .cl-hud button{width:32px;height:32px;font-size:14px}
.cl-ov.cl-short .cl-sc b{font-size:19px}.cl-ov.cl-short .cl-t{font-size:15px}
.cl-ov.cl-short .cl-pad{grid-template-columns:repeat(3,56px);grid-template-rows:repeat(3,42px);gap:3px;padding:4px 0 max(6px,env(safe-area-inset-bottom))}
.cl-ov.cl-short .cl-pad.h2{grid-template-columns:minmax(0,100px) minmax(0,84px) minmax(0,100px);grid-template-rows:50px}
.cl-ov.cl-short .cl-card{padding:14px 14px}.cl-ov.cl-short .cl-card h3{font-size:24px}.cl-ov.cl-short .cl-card ul{font-size:13px;margin-bottom:10px}.cl-ov.cl-short .cl-card li{padding:4px 0 4px 26px}
.cl-card .cl-go{position:sticky;bottom:0}
.cl-pad.h2{grid-template-columns:minmax(0,110px) minmax(0,90px) minmax(0,110px);padding-left:8px;padding-right:8px}
.cl-ov.cl-tiny .cl-card ul{font-size:12px}.cl-ov.cl-tiny .cl-card .cl-sub{margin-bottom:6px}
.cl-ov.cl-tiny .cl-pad{grid-template-rows:repeat(3,36px)}.cl-ov.cl-tiny .cl-pad.h2{grid-template-rows:44px}

/* ===== GLOW-UP v4: controls lifted clear of the browser bar, premium HUD (Websites by Ki) ===== */
.cl-ov.cl-ov{background:radial-gradient(130% 70% at 50% 0%,color-mix(in srgb,var(--cl-acc,#ffd21f) 16%,var(--cl-bg,#05070a)) 0%,var(--cl-bg,#05070a) 62%)}
.cl-ov.cl-ov .cl-hud{background:linear-gradient(180deg,rgba(0,0,0,.78),rgba(0,0,0,.42));border-bottom:1px solid color-mix(in srgb,var(--cl-acc,#ffd21f) 42%,transparent);box-shadow:0 10px 30px -18px var(--cl-acc,#ffd21f);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px)}
.cl-ov.cl-ov .cl-hud button{width:40px;height:40px;border-radius:50%;background:linear-gradient(180deg,rgba(255,255,255,.16),rgba(255,255,255,.04));border:1px solid rgba(255,255,255,.2);box-shadow:inset 0 1px 0 rgba(255,255,255,.25)}
.cl-ov svg.ci{width:19px;height:19px;display:block;margin:auto;pointer-events:none}
.cl-ov .cl-t{text-shadow:0 1px 0 rgba(0,0,0,.6),0 0 14px color-mix(in srgb,var(--cl-acc,#ffd21f) 60%,transparent)}
.cl-ov.cl-ov .cl-stage{background:var(--cl-bg,#05070a)}
.cl-ov .cl-stage.cl-cov::before{content:"";position:absolute;inset:-6%;background:var(--cl-cover) center/cover no-repeat;filter:saturate(1.15);transform:scale(1.04);animation:clDrift 26s ease-in-out infinite alternate;opacity:.95}
.cl-ov .cl-stage.cl-cov::after{content:"";position:absolute;inset:0;background:radial-gradient(120% 90% at 50% 40%,transparent 30%,rgba(0,0,0,.55) 100%);pointer-events:none}
.cl-ov .cl-stage canvas{z-index:1}.cl-ov .cl-stage .cl-msg{z-index:3}
@keyframes clDrift{from{transform:scale(1.04) translate3d(-1.5%,-1%,0)}to{transform:scale(1.1) translate3d(1.5%,1%,0)}}
.cl-ov.cl-ov .cl-pad{display:grid;grid-template-columns:repeat(4,minmax(56px,72px));grid-template-rows:64px;gap:10px;justify-content:center;align-content:start;position:relative;
 padding:12px 12px calc(max(env(safe-area-inset-bottom,0px),0px) + var(--cl-clear,96px));
 background:linear-gradient(180deg,rgba(8,8,12,.55),rgba(0,0,0,.88));border-top:1px solid color-mix(in srgb,var(--cl-acc,#ffd21f) 35%,transparent)}
.cl-ov.cl-ov .cl-pad::before{content:"";position:absolute;left:18%;right:18%;top:-1px;height:1px;background:linear-gradient(90deg,transparent,var(--cl-acc,#ffd21f),transparent);opacity:.9}
.cl-ov.cl-ov .cl-pad::after{content:attr(data-hint);position:absolute;left:0;right:0;bottom:calc(max(env(safe-area-inset-bottom,0px),0px) + var(--cl-clear,96px)*.45);text-align:center;font:600 9.5px/1 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;letter-spacing:.34em;text-transform:uppercase;color:rgba(255,255,255,.34);pointer-events:none}
.cl-ov.cl-ov .cl-pad button{min-width:56px;min-height:56px;border-radius:18px;font:700 13px/1 var(--cl-font,system-ui);letter-spacing:.1em;color:#fff;
 background:linear-gradient(180deg,rgba(255,255,255,.17),rgba(255,255,255,.04) 55%,rgba(0,0,0,.18));border:1px solid color-mix(in srgb,var(--cl-acc,#ffd21f) 48%,rgba(255,255,255,.18));
 box-shadow:inset 0 1px 0 rgba(255,255,255,.28),inset 0 -2px 6px rgba(0,0,0,.35),0 8px 20px -10px rgba(0,0,0,.9);transition:transform .08s ease,background .12s ease}
.cl-ov.cl-ov .cl-pad button svg.ci{width:24px;height:24px}
.cl-ov.cl-ov .cl-pad button.dn,.cl-ov.cl-ov .cl-pad button:active{transform:scale(.94);background:linear-gradient(180deg,color-mix(in srgb,var(--cl-acc,#ffd21f) 70%,#fff),color-mix(in srgb,var(--cl-acc,#ffd21f) 45%,#000));box-shadow:0 0 22px -2px var(--cl-acc,#ffd21f),inset 0 1px 0 rgba(255,255,255,.5)}
.cl-ov.cl-ov .cl-pad .l{grid-area:1/1}.cl-ov.cl-ov .cl-pad .u{grid-area:1/2}.cl-ov.cl-ov .cl-pad .d{grid-area:1/3}.cl-ov.cl-ov .cl-pad .r{grid-area:1/4}
.cl-ov.cl-ov .cl-pad .c{display:none}
.cl-ov.cl-ov .cl-pad.h5{grid-template-columns:repeat(5,minmax(52px,64px));gap:7px}.cl-ov.cl-ov .cl-pad.h5 .c{display:block;grid-area:1/5;font-size:10px}
.cl-ov.cl-ov .cl-pad.h2{grid-template-columns:minmax(0,124px) minmax(0,100px) minmax(0,124px);grid-template-rows:64px}
.cl-ov.cl-ov .cl-pad.h2 .u,.cl-ov.cl-ov .cl-pad.h2 .d{display:none}
.cl-ov.cl-ov .cl-pad.h2 .l{grid-area:1/1}.cl-ov.cl-ov .cl-pad.h2 .c{display:block;grid-area:1/2;width:auto;border-radius:20px;font-size:12px}.cl-ov.cl-ov .cl-pad.h2 .r{grid-area:1/3}
.cl-ov.cl-ov.cl-short .cl-pad{grid-template-columns:repeat(4,minmax(56px,66px));grid-template-rows:58px;gap:8px;padding-top:9px;padding-bottom:calc(max(env(safe-area-inset-bottom,0px),0px) + var(--cl-clear,96px))}
.cl-ov.cl-ov.cl-short .cl-pad.h2{grid-template-columns:minmax(0,112px) minmax(0,92px) minmax(0,112px);grid-template-rows:58px}
.cl-ov.cl-ov.cl-tiny .cl-pad{grid-template-rows:56px;gap:6px;padding-top:7px}.cl-ov.cl-ov.cl-short .cl-pad.h5{grid-template-columns:repeat(5,minmax(48px,60px));gap:6px}.cl-ov.cl-ov.cl-tiny .cl-pad.h2{grid-template-rows:56px}
.cl-ov.cl-ov.cl-tiny .cl-hud button{width:36px;height:36px}
.cl-ov .cl-card{background:linear-gradient(165deg,rgba(255,255,255,.13),rgba(255,255,255,.03) 60%),rgba(8,8,12,.55);border:1px solid color-mix(in srgb,var(--cl-acc,#ffd21f) 40%,rgba(255,255,255,.12));box-shadow:0 30px 60px -30px #000,0 0 50px -20px var(--cl-acc,#ffd21f),inset 0 1px 0 rgba(255,255,255,.2);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px)}
.cl-ov .cl-card li span.cl-n{font:700 11px/1 var(--cl-font,system-ui);letter-spacing:.06em;color:var(--cl-acc,#ffd21f);top:9px;width:22px;text-align:left;opacity:.95}
.cl-ov .cl-go{background:linear-gradient(180deg,color-mix(in srgb,var(--cl-acc,#ffd21f) 55%,#fff),var(--cl-acc,#ffd21f) 45%,color-mix(in srgb,var(--cl-acc,#ffd21f) 70%,#000));box-shadow:0 10px 30px -8px var(--cl-acc,#ffd21f),inset 0 1px 0 rgba(255,255,255,.6)}
.cl-card .cl-go{z-index:2;display:block;width:100%;box-shadow:0 10px 30px -8px var(--cl-acc,#ffd21f),inset 0 1px 0 rgba(255,255,255,.6),0 0 0 12px rgb(12,12,16),0 -16px 16px 10px rgba(12,12,16,.85)}/* KV-505: steps never show through behind the sticky Play button */

/* ===== ARCADE STICK (Websites by Ki): a real arcade analog stick for directional games ===== */
.cl-ov.cl-ov .cl-pad.stk{display:flex;align-items:center;justify-content:center;gap:clamp(14px,6vw,30px);grid-template-columns:none;grid-template-rows:none;padding-top:8px}
.cl-ov.cl-ov .cl-pad.stk button.u,.cl-ov.cl-ov .cl-pad.stk button.d,.cl-ov.cl-ov .cl-pad.stk button.l,.cl-ov.cl-ov .cl-pad.stk button.r{display:none}
.cl-ov.cl-ov .cl-pad.stk button.c{display:none}
.cl-ov.cl-ov .cl-pad.stk.act button.c{display:flex;align-items:center;justify-content:center;order:2;width:calc(var(--cl-stick,128px)*.52);height:calc(var(--cl-stick,128px)*.52);min-width:60px;min-height:60px;border-radius:50%;padding:0;font:700 11px/1 var(--cl-font,system-ui);letter-spacing:.08em;
 background:radial-gradient(circle at 35% 30%,#fff 0,color-mix(in srgb,var(--cl-acc,#ffd21f) 70%,#fff) 14%,var(--cl-acc,#ffd21f) 46%,color-mix(in srgb,var(--cl-acc,#ffd21f) 55%,#000) 100%);border:3px solid #c9c9d2;box-shadow:0 0 0 4px #2a2a33,0 0 0 5px rgba(255,255,255,.18),0 10px 22px -6px #000,0 0 26px -6px var(--cl-acc,#ffd21f);color:#fff;text-shadow:0 1px 2px rgba(0,0,0,.6)}
.cl-ov.cl-ov .cl-pad.stk.act button.c.dn{transform:scale(.92);filter:brightness(1.25)}
.cl-ov.cl-ov .cl-pad.stk{background:radial-gradient(58% 34% at 50% 26%,color-mix(in srgb,var(--cl-acc,#ffd21f) 20%,transparent),transparent 72%),linear-gradient(180deg,rgba(8,8,12,.3),rgba(0,0,0,.55))}
.cl-ov .cl-stick{position:relative;order:1;width:var(--cl-stick,128px);height:var(--cl-stick,128px);flex:0 0 auto;touch-action:none;display:none;-webkit-tap-highlight-color:transparent}
.cl-ov .cl-pad.stk .cl-stick{display:block}
.cl-ov .cl-stick canvas{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
.cl-ov .cl-stick::before{content:"";position:absolute;inset:-18px;border-radius:50%}

/* ===== CALM STICK ROW (Oct 15, 11:15 PM, Ki): tall play field, one compact control row at the bottom: stick + swipe pad side by side ===== */
.cl-ov.cl-deck .cl-stage{order:1}
.cl-ov.cl-ov.cl-deck .cl-pad{order:2;padding-bottom:calc(var(--cl-lift,18px) + env(safe-area-inset-bottom,0px))!important;padding-top:10px}
.cl-ov.cl-ov.cl-deck .cl-pad.stk{display:flex;flex-direction:row;align-items:center;justify-content:center;gap:12px;padding-left:14px;padding-right:14px;background:linear-gradient(180deg,rgba(0,0,0,.35),rgba(0,0,0,.78));border-top:1px solid color-mix(in srgb,var(--cl-acc,#ffd21f) 32%,transparent)}
.cl-ov.cl-ov.cl-deck .cl-pad::after{display:none}
.cl-ov .cl-swp{display:none}
.cl-ov.cl-deck .cl-pad.stk .cl-swp{display:flex;order:3;flex:1 1 0;min-width:0;max-width:210px;height:calc(var(--cl-stick,120px)*.84);align-items:center;justify-content:center;box-sizing:border-box;border-radius:20px;border:1px solid color-mix(in srgb,var(--cl-acc,#ffd21f) 34%,transparent);background:radial-gradient(70% 80% at 50% 50%,color-mix(in srgb,var(--cl-acc,#ffd21f) 12%,transparent),transparent 76%),repeating-linear-gradient(90deg,rgba(255,255,255,.04) 0 1px,transparent 1px 18px),repeating-linear-gradient(0deg,rgba(255,255,255,.04) 0 1px,transparent 1px 18px),rgba(0,0,0,.35);box-shadow:inset 0 1px 0 rgba(255,255,255,.08),inset 0 -10px 24px -14px #000;touch-action:none;text-align:center;font:600 9.5px/1.5 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;letter-spacing:.3em;text-transform:uppercase;color:rgba(255,255,255,.42);padding:0 8px}
.cl-ov.cl-deck .cl-pad.stk .cl-swp.on{border-color:var(--cl-acc,#ffd21f);box-shadow:inset 0 0 22px -8px var(--cl-acc,#ffd21f)}
/* ===== CONTROLS v2 (Oct 16 2026, 12:25 AM, Ki): no swipe pad, a bigger stick at the bottom centre in the game's colours, "swipe anywhere" note ===== */
.cl-ov.cl-ov .cl-pad.stk .cl-swp{display:none!important}
.cl-ov.cl-ov.cl-deck .cl-pad.stk{justify-content:center;gap:0;padding-top:8px;background:radial-gradient(46% 70% at 50% 40%,color-mix(in srgb,var(--cl-acc,#ffd21f) 16%,transparent),transparent 72%),linear-gradient(180deg,rgba(0,0,0,.3),rgba(0,0,0,.78))}
.cl-ov.cl-ov.cl-deck .cl-pad.stk .cl-stick{order:1;margin:0 auto}
.cl-ov.cl-ov.cl-deck .cl-pad.stk.act button.c{position:absolute;right:max(14px,calc(50% - var(--cl-stick,128px)*.5 - var(--cl-stick,128px)*.52 - 26px));top:calc(8px + var(--cl-stick,128px)/2);transform:translateY(-50%)}
.cl-ov.cl-ov.cl-deck .cl-pad.stk.act button.c.dn{transform:translateY(-50%) scale(.92)}
.cl-ov.cl-ov.cl-deck .cl-pad.stk::after{display:none;content:"";white-space:pre;position:absolute;left:calc(50% - var(--cl-stick,128px)/2 - 14px);right:auto;bottom:auto;top:calc(8px + var(--cl-stick,128px)/2);transform:translate(-100%,-50%);text-align:right;font:600 9px/1.6 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;letter-spacing:.2em;text-transform:uppercase;color:rgba(255,255,255,.45);pointer-events:none}
.cl-ov.cl-ov.cl-deck .cl-pad.stk::before{left:30%;right:30%}
.cl-ov.cl-ov.cl-deck .cl-pad:not(.stk){grid-template-columns:repeat(3,minmax(56px,70px));grid-template-rows:56px 56px;gap:8px}
/* CONTROLS v3 (Oct 19 2026): the action button is a domed gem in the game's own cover colours: cover-colour metal rim, recessed seat, soft glow, glossy top */
.cl-ov.cl-ov.cl-ov .cl-pad.stk.act button.c{background:radial-gradient(circle at 34% 28%,rgba(255,255,255,.95) 0,var(--cl-hi,#fff3b0) 13%,var(--cl-ball,#ffd21f) 47%,var(--cl-deep,#3a2a06) 100%);border:3px solid var(--cl-rim,#c9c9d2);box-shadow:inset 0 -6px 12px -2px rgba(0,0,0,.55),inset 0 3px 6px -2px rgba(255,255,255,.55),0 0 0 3px rgba(0,0,0,.82),0 0 0 5px color-mix(in srgb,var(--cl-rim,#c9c9d2) 55%,#000),0 0 0 6px rgba(255,255,255,.14),0 12px 22px -8px #000,0 0 28px -4px var(--cl-ball,#ffd21f);color:#fff;text-shadow:0 1px 2px rgba(0,0,0,.7)}
.cl-ov.cl-ov.cl-ov .cl-pad.stk.act button.c svg{filter:drop-shadow(0 1px 1px rgba(0,0,0,.6))}
.cl-ov.cl-ov.cl-ov .cl-pad.stk.act button.c.dn{filter:brightness(1.2);box-shadow:inset 0 4px 10px rgba(0,0,0,.6),0 0 0 3px rgba(0,0,0,.82),0 0 0 5px color-mix(in srgb,var(--cl-rim,#c9c9d2) 55%,#000),0 4px 10px -6px #000,0 0 36px 0 var(--cl-ball,#ffd21f)}
.cl-ov.cl-ov.cl-deck .cl-pad:not(.stk):not(.h2):not(.h5) .u{grid-area:1/2}.cl-ov.cl-ov.cl-deck .cl-pad:not(.stk):not(.h2):not(.h5) .l{grid-area:2/1}.cl-ov.cl-ov.cl-deck .cl-pad:not(.stk):not(.h2):not(.h5) .d{grid-area:2/2}.cl-ov.cl-ov.cl-deck .cl-pad:not(.stk):not(.h2):not(.h5) .r{grid-area:2/3}
.cl-ov.cl-ov.cl-deck .cl-pad.h2{grid-template-rows:64px}


/* bp5 tapfix: while a card is up, the stick/d-pad/swipe pad take no touches; card buttons sit on top, big, instant */
.cl-ov.cl-carded .cl-pad,.cl-ov.cl-carded .cl-pad *,.cl-ov.cl-carded .as-zone,.cl-ov.cl-carded .as-stick{pointer-events:none!important}
.cl-ov.cl-carded .cl-pad{opacity:.35;transition:opacity .2s}
.cl-msg.on{pointer-events:auto}
.cl-msg.on .cl-end,.cl-msg.on .cl-card{pointer-events:auto}
.cl-msg.on button{position:relative;z-index:3;pointer-events:auto;touch-action:manipulation;-webkit-tap-highlight-color:transparent;-webkit-user-select:none;user-select:none;cursor:pointer}
.cl-msg.on .cl-go{min-height:52px}
.cl-end .cl-b2{min-height:48px}
`;

const CI=(p,f)=>`<svg class="ci" viewBox="0 0 24 24" fill="${f?'currentColor':'none'}" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
const IC={snd:CI('<path d="M4 9.5v5h3.6L12 18.5v-13L7.6 9.5H4z" fill="currentColor"/><path d="M15.6 9a4.2 4.2 0 0 1 0 6M18.2 6.6a7.8 7.8 0 0 1 0 10.8"/>'),
 mute:CI('<path d="M4 9.5v5h3.6L12 18.5v-13L7.6 9.5H4z" fill="currentColor"/><path d="M16 9.5l5 5M21 9.5l-5 5"/>'),
 pause:CI('<rect x="6.5" y="5" width="3.6" height="14" rx="1.2"/><rect x="13.9" y="5" width="3.6" height="14" rx="1.2"/>',1),
 play:CI('<path d="M8 5.5v13l10.5-6.5z"/>',1),
 again:CI('<path d="M19.5 12a7.5 7.5 0 1 1-2.2-5.3"/><path d="M19.6 4.2v4.4h-4.4"/>'),
 x:CI('<path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/>'),
 u:CI('<path d="M5.5 15.5L12 9l6.5 6.5"/>'),d:CI('<path d="M5.5 8.5L12 15l6.5-6.5"/>'),
 l:CI('<path d="M15.5 5.5L9 12l6.5 6.5"/>'),r:CI('<path d="M8.5 5.5L15 12l-6.5 6.5"/>'),act:CI('<path d="M12 2.8l2.4 5.9 6.3.5-4.8 4.1 1.5 6.2L12 16.2l-5.4 3.3 1.5-6.2-4.8-4.1 6.3-.5z"/>',1)};
const EMO=/(?:[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}\u{2300}-\u{23FF}\u{E0020}-\u{E007F}\u{1F1E6}-\u{1F1FF}][\u{FE0F}\u{1F3FB}-\u{1F3FF}]?|\u{200D}|\u{FE0F})/gu;
const noEmo=s=>String(s==null?'':s).replace(EMO,'').replace(/\s{2,}/g,' ').replace(/^\s+|\s+$/g,'');
/* ---------- audio ---------- */
let AC=null,MAST=null,sndOn=LS.getItem('cl-snd')!=='0';
function ac(){try{if(!AC){AC=new (window.AudioContext||window.webkitAudioContext)();MAST=AC.createGain();MAST.gain.value=.5;MAST.connect(AC.destination)}if(AC.state==='suspended')AC.resume()}catch(e){}return AC}
function tone(f,d,type,v,f2,dl){const c=ac();if(!c||!sndOn)return;const t=c.currentTime+(dl||0),o=c.createOscillator(),g=c.createGain();o.type=type||'square';o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v||.08,t+.005);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(MAST);o.start(t);o.stop(t+d+.03)}
function noise(d,v,fq,dl){const c=ac();if(!c||!sndOn)return;const t=c.currentTime+(dl||0),n=Math.floor(c.sampleRate*d),b=c.createBuffer(1,n,c.sampleRate),a=b.getChannelData(0);for(let i=0;i<n;i++)a[i]=(Math.random()*2-1)*(1-i/n);const s=c.createBufferSource();s.buffer=b;const fl=c.createBiquadFilter();fl.type='lowpass';fl.frequency.value=fq||1200;const g=c.createGain();g.gain.value=v||.15;s.connect(fl);fl.connect(g);g.connect(MAST);s.start(t)}
const SFX={
 chomp:(()=>{let a=0,lt=0;return()=>{const n=performance.now();if(n-lt<75)return;lt=n;a^=1;tone(a?520:380,.07,'square',.045,a?380:520)}})(),
 eat:()=>{tone(660,.08,'square',.06,990);tone(990,.09,'triangle',.05,1320,.06)},
 power:()=>{tone(220,.35,'sawtooth',.06,880);tone(330,.35,'square',.03,1320,.05)},
 ghost:()=>{[523,659,784,1046].forEach((f,i)=>tone(f,.09,'square',.05,null,i*.05))},
 bonus:()=>{[784,988,1175,1568].forEach((f,i)=>tone(f,.12,'triangle',.06,null,i*.06))},
 die:()=>{tone(700,.9,'sawtooth',.07,60);noise(.5,.12,800,.1)},
 clear:()=>{[523,659,784,1046,784,1046].forEach((f,i)=>tone(f,.14,'square',.05,null,i*.1))},
 hop:()=>tone(300,.07,'square',.04,600),
 splash:()=>{noise(.35,.18,1800);tone(400,.3,'sine',.05,90)},
 bump:()=>tone(180,.06,'square',.05,140),
 brick:(p)=>tone(300+(p||0)*60,.06,'square',.05,null),
 start:()=>{[392,523,659,784].forEach((f,i)=>tone(f,.1,'triangle',.06,null,i*.08))},
 tick:()=>tone(1200,.03,'square',.02)
};
/* ---------- helpers ---------- */
const R=(a,b)=>a+Math.random()*(b-a),clamp=(v,a,b)=>v<a?a:v>b?b:v;
function rr(x,X,Y,w,h,r){x.beginPath();x.moveTo(X+r,Y);x.arcTo(X+w,Y,X+w,Y+h,r);x.arcTo(X+w,Y+h,X,Y+h,r);x.arcTo(X,Y+h,X,Y,r);x.arcTo(X,Y,X+w,Y,r);x.closePath()}
function sprite(s,fn){const d=Math.min(2,window.devicePixelRatio||1),c=DOC.createElement('canvas');c.width=c.height=Math.ceil(s*d);const x=c.getContext('2d');x.scale(d,d);x.translate(s/2,s/2);fn(x,s);return c}
function Parts(){const P=[],T=[];return{
 burst(x,y,cols,n,sp,sz){for(let i=0;i<n;i++){const a=R(0,6.283),v=R(.3,1)*(sp||160);P.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,l:R(.4,.9),m:0,c:cols[i%cols.length],s:R(1.5,3.5)*(sz||1)})}},
 pop(x,y,t,c){T.push({x,y,t,c:c||'#fff',l:1})},
 clear(){P.length=0;T.length=0},
 upd(dt){for(let i=P.length-1;i>=0;i--){const p=P[i];p.m+=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vx*=.96;p.vy=p.vy*.96+60*dt;if(p.m>p.l)P.splice(i,1)}for(let i=T.length-1;i>=0;i--){T[i].l-=dt*.9;T[i].y-=28*dt;if(T[i].l<=0)T.splice(i,1)}},
 draw(x,font){x.save();x.globalCompositeOperation='lighter';for(const p of P){const a=1-p.m/p.l;x.globalAlpha=a;const s=p.s*2.6;x.drawImage(SPK(p.c),p.x-s,p.y-s,s*2,s*2)}x.restore();
  x.save();x.textAlign='center';x.textBaseline='middle';for(const t of T){const k=clamp((1-t.l)*6,0,1),sc=.6+.4*k+(k<1?.25*Math.sin(k*3.14):0);x.globalAlpha=clamp(t.l*1.5,0,1);x.font=`${Math.round(17*sc)}px ${font}`;x.lineWidth=3.5;x.strokeStyle='rgba(0,0,0,.75)';x.lineJoin='round';x.strokeText(t.t,t.x,t.y);x.fillStyle=t.c;x.shadowColor=t.c;x.shadowBlur=12;x.fillText(t.t,t.x,t.y)}x.restore()}}}
const SPKC={};function SPK(col){if(SPKC[col])return SPKC[col];const c=DOC.createElement('canvas');c.width=c.height=32;const x=c.getContext('2d'),g=x.createRadialGradient(16,16,0,16,16,16);g.addColorStop(0,'#fff');g.addColorStop(.18,col);g.addColorStop(.5,col.length===7?col+'55':col);g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,32,32);x.globalAlpha=.7;x.fillStyle='#fff';x.fillRect(15,2,2,28);x.fillRect(2,15,28,2);return SPKC[col]=c}
const DIRS={u:[0,-1],d:[0,1],l:[-1,0],r:[1,0]};

/* ---------- shell ---------- */
let stkKill=null,stkMag=0,stk=null,stkC=null,stkV=[0,0],stkOn=false,stkDir=null,stkH=false,stkS=128;
let ov,stage,cv,ctx,msg,pad,hT,hS,hB,bP,bS,G=null,C=null,K=null,raf=0,lastT=0,paused=false,pushed=false,W=0,H=0,DPR=1,holdDir=null;
function build(){if(ov)return;const st=DOC.createElement('style');st.textContent=CSS;DOC.head.appendChild(st);
 ov=DOC.createElement('div');ov.className='cl-ov';ov.setAttribute('role','dialog');ov.setAttribute('aria-modal','true');
 ov.innerHTML=`<div class="cl-hud"><span class="cl-t" id="cl-t"></span><span class="cl-sc"><b id="cl-s">0</b><small id="cl-b">BEST 0</small></span><button id="cl-snd" aria-label="Sound">${IC.snd}</button><button id="cl-p" aria-label="Pause">${IC.pause}</button><button id="cl-r" aria-label="Restart">${IC.again}</button><button id="cl-x" aria-label="Close game">${IC.x}</button></div><div class="cl-stage" id="cl-stage"><canvas id="cl-cv"></canvas><div class="cl-msg" id="cl-msg"></div></div><div class="cl-pad" id="cl-pad" data-hint=""><button class="u" data-d="u" aria-label="Up">${IC.u}</button><button class="l" data-d="l" aria-label="Left">${IC.l}</button><button class="c" data-d="c" aria-label="Action">${IC.pause}</button><button class="r" data-d="r" aria-label="Right">${IC.r}</button><button class="d" data-d="d" aria-label="Down">${IC.d}</button><div class="cl-stick" id="cl-stick" aria-label="Joystick"><canvas></canvas></div><div class="cl-swp" id="cl-swp" aria-label="Swipe pad">swipe here too</div></div>`;
 DOC.body.appendChild(ov);const q=s=>ov.querySelector(s);stage=q('#cl-stage');cv=q('#cl-cv');ctx=cv.getContext('2d');{const f1=ctx.fillText.bind(ctx),f2=ctx.strokeText.bind(ctx);ctx.fillText=(s,a,b,m)=>m===undefined?f1(noEmo(s),a,b):f1(noEmo(s),a,b,m);ctx.strokeText=(s,a,b,m)=>m===undefined?f2(noEmo(s),a,b):f2(noEmo(s),a,b,m)}msg=q('#cl-msg');pad=q('#cl-pad');hT=q('#cl-t');hS=q('#cl-s');hB=q('#cl-b');bP=q('#cl-p');bS=q('#cl-snd');
 bS.innerHTML=sndOn?IC.snd:IC.mute;
 bS.onclick=()=>{sndOn=!sndOn;LS.setItem('cl-snd',sndOn?'1':'0');bS.innerHTML=sndOn?IC.snd:IC.mute;if(sndOn)SFX.tick()};
 bP.onclick=()=>togglePause();q('#cl-r').onclick=()=>{if(G){saveBest(G.score());hideMsg();paused=false;bP.innerHTML=IC.pause;G.reset();G.begin()}};q('#cl-x').onclick=()=>close();
 pad.addEventListener('pointerdown',e=>{const b=e.target.closest('button');if(!b)return;e.preventDefault();ac();b.classList.add('dn');const d=b.dataset.d;if(d==='c'){if(G&&G.action)G.action();else togglePause();return}holdDir=d;G&&G.input(d,true)});
 const up=e=>{pad.querySelectorAll('.dn').forEach(b=>b.classList.remove('dn'));if(holdDir){G&&G.release&&G.release(holdDir);holdDir=null}};
 pad.addEventListener('pointerup',up);pad.addEventListener('pointercancel',up);pad.addEventListener('pointerleave',up);pad.addEventListener('contextmenu',e=>e.preventDefault());
 /* arcade stick */
 stk=q('#cl-stick');stkC=stk.querySelector('canvas');
 let stkPend=null,stkPT=0;const stkCommit=d=>{stkPend=null;if(d===stkDir)return;if(stkDir&&G&&G.release)G.release(stkDir);stkDir=d;if(d&&G)G.input(d,true);stkDraw()};
 const sMove=e=>{const r=stk.getBoundingClientRect(),R=r.width/2;let vx=(e.clientX-(r.left+R))/(R*.72),vy=(e.clientY-(r.top+R))/(R*.72);if(stkH)vy=0;const m0=Math.hypot(vx,vy);if(m0>1){vx/=m0;vy/=m0}const m=Math.min(1,m0);stkV=[vx,vy];
  stkMag=m<.25?0:Math.pow((m-.25)/.75,1.25);const ax=Math.abs(vx),ay=Math.abs(vy),dom=ax>=ay?(vx>0?'r':'l'):(vy>0?'d':'u');let d;
  if(m<.25)d=null;else if(stkDir){const hz=stkDir==='l'||stkDir==='r';d=stkDir;if(hz?ay>ax*1.2:ax>ay*1.2)d=dom;else if(hz&&ax>ay*.6)d=vx>0?'r':'l';else if(!hz&&ay>ax*.6)d=vy>0?'d':'u'}else d=m>=.32?dom:null;
  if(d===stkDir){stkPend=null}else if(d===null){stkCommit(null)}else if(d!==stkPend){stkPend=d;const hold=/maze|snake/.test(K||'')?45:30;setTimeout(()=>{if(stkOn&&stkPend===d)stkCommit(d)},hold)}stkDraw()};
 stk.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();ac();stkOn=true;try{stk.setPointerCapture(e.pointerId)}catch(_){}sMove(e)});
 stk.addEventListener('pointermove',e=>{if(stkOn){e.preventDefault();sMove(e)}});
 const sUp=e=>{if(!stkOn)return;stkOn=false;stkPend=null;stkMag=0;if(stkDir&&G&&G.release)G.release(stkDir);stkDir=null;const v0=stkV.slice(),t0=performance.now();const anim=()=>{const k=Math.min(1,(performance.now()-t0)/180),ez=1-Math.pow(1-k,3);const ov2=1-ez;stkV=[v0[0]*ov2*Math.cos(k*3.2),v0[1]*ov2*Math.cos(k*3.2)];stkDraw();if(k<1&&!stkOn)requestAnimationFrame(anim);else if(!stkOn){stkV=[0,0];stkDraw()}};anim()};
 stk.addEventListener('pointerup',sUp);stk.addEventListener('pointercancel',sUp);stk.addEventListener('lostpointercapture',sUp);stkKill=sUp;

 /* SWIPE ANYWHERE (Ki 3:52 AM Oct 19, bp4r): one touch handler on the whole game stage. A swipe of 24px+ fires that direction (held until the finger lifts or turns, like the stick); a quick tap = the action button. Drag/aim games keep their own finger tracking; tap-to-act games keep their instant tap. */
 let sx=0,sy=0,down=false,moved=false,gX0=0,gY0=0,gD=null,gPid=null,gMode='swipe';
 const SW_DRAG={ev4l:1,rshoot:1,jdm:1,lick:1,breakout:1,sseeds:1,eightball:1,jdmcd:1},SW_TAP={flap:1,nland:1,rhoops:1,sstack:1,pdive:1,aorbit:1,booth:1},SW_PTTAP={sslide:1},SW_DRAGTAP={breakout:1,ev4l:1};
 const gKey=()=>K||(C&&C.key)||'';
 const swMode=()=>{const k=gKey(),k2=C&&C.key;return SW_DRAG[k]||SW_DRAG[k2]?'drag':SW_TAP[k]||SW_TAP[k2]?'tap':'swipe'};
 const PT=(e,ph)=>{const r=cv.getBoundingClientRect();G.ptouch(PXZ(e.clientX-r.left),PXZ(e.clientY-r.top),ph)};
 const swSkip=e=>!G||(e.target&&e.target.closest&&e.target.closest('button,a,input,select,.cl-go,.cl-end,.cl-card'));
 const gRel=()=>{if(gD&&G&&G.release)G.release(gD);gD=null};
 /* first tap anywhere (stage, stick, action pad) while the top how-to banner is up = start, and the same tap carries on as play */
 ov.addEventListener('pointerdown',e=>{if(msg.classList.contains('cl-howm')&&!(e.target&&e.target.closest&&e.target.closest('.cl-hud,.cl-howbar,.nwlb-sheet')))howGo()},true);
 stage.addEventListener('pointerdown',e=>{if(swSkip(e))return;ac();if(down&&gPid!==e.pointerId)return;down=true;moved=false;gPid=e.pointerId;sx=gX0=e.clientX;sy=gY0=e.clientY;gD=null;gMode=swMode();
  if(msg.classList.contains('on')){G.pdown&&G.pdown(PXZ(e.clientX-cv.getBoundingClientRect().left));return}
  e.preventDefault();try{stage.setPointerCapture(e.pointerId)}catch(_){}
  if(gMode==='swipe')return;
  if(G.pdown){G.pdown(PXZ(e.clientX-cv.getBoundingClientRect().left));if(gMode==='drag'&&!G.ptouch)return}
  if(G.ptouch)PT(e,'d')});
 stage.addEventListener('pointermove',e=>{if(!down||e.pointerId!==gPid||!G||msg.classList.contains('on'))return;
  if(gMode!=='swipe'){const rx=PXZ(e.clientX-cv.getBoundingClientRect().left);if(G.pmove)G.pmove(rx);if(G.ptouch)PT(e,'m');if(Math.hypot(e.clientX-gX0,e.clientY-gY0)>12)moved=true;return}
  const dx=e.clientX-sx,dy=e.clientY-sy;if(Math.max(Math.abs(dx),Math.abs(dy))>=24){moved=true;const d=Math.abs(dx)>Math.abs(dy)?(dx>0?'r':'l'):(dy>0?'d':'u');if(d!==gD){gRel();gD=d;G.input(d,true)}sx=e.clientX;sy=e.clientY}});
 {const hud=q('#cl-swp');let hx=0,hy=0,hd=false,hD=null;const hrel=()=>{if(hD&&G&&G.release)G.release(hD);hD=null};hud.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();ac();hd=true;hud.classList.add('on');hx=e.clientX;hy=e.clientY;try{hud.setPointerCapture(e.pointerId)}catch(_){}});hud.addEventListener('pointermove',e=>{if(!hd||!G||msg.classList.contains('on'))return;const dx=e.clientX-hx,dy=e.clientY-hy;if(Math.max(Math.abs(dx),Math.abs(dy))>26){const d=stkH?(dx>0?'r':'l'):Math.abs(dx)>Math.abs(dy)?(dx>0?'r':'l'):(dy>0?'d':'u');if(stkH&&Math.abs(dx)<Math.abs(dy))return;if(d!==hD){hrel();hD=d;G.input(d,true)}hx=e.clientX;hy=e.clientY}});const he=()=>{hd=false;hud.classList.remove('on');hrel()};hud.addEventListener('pointerup',he);hud.addEventListener('pointercancel',he);hud.addEventListener('lostpointercapture',he)}
 const pu=e=>{if(!down||(gPid!=null&&e.pointerId!==gPid))return;down=false;gPid=null;try{stage.releasePointerCapture(e.pointerId)}catch(_){}if(!G)return;if(msg.classList.contains('on')){gD=null;return}
  if(gMode!=='swipe'){if(G.ptouch)PT(e,'u');if(!moved&&G.tap&&(!G.ptouch||SW_DRAGTAP[gKey()]))G.tap();return}
  if(gD){gRel();return}
  if(moved||Math.hypot(e.clientX-gX0,e.clientY-gY0)>=24)return;
  /* a quick tap anywhere */if((G._sel&&G._sel())||SW_PTTAP[gKey()]){if(G.ptouch){PT(e,'d');PT(e,'u')}else if(G.tap)G.tap();return}
  if(G.action&&G._hasAct!==false)G.action();else if(G.tap)G.tap()};
 stage.addEventListener('pointerup',pu);stage.addEventListener('pointercancel',e=>{if(e.pointerId!==gPid)return;down=false;gPid=null;gRel();if(G&&G.ptouch&&gMode!=='swipe')PT(e,'u')});
 addEventListener('keydown',e=>{if(!G||!ov.classList.contains('on'))return;const k={ArrowUp:'u',ArrowDown:'d',ArrowLeft:'l',ArrowRight:'r',w:'u',s:'d',a:'l',d:'r',W:'u',S:'d',A:'l',D:'r'}[e.key];
  if(k){e.preventDefault();if(msg.classList.contains('on'))return;G.input(k,true);return}
  if(e.key===' '||e.key==='Enter'){e.preventDefault();const b=msg.classList.contains('on')&&msg.querySelector('.cl-go');if(b){b.click();return}if(G.action)G.action();else togglePause();return}
  if(e.key==='p'||e.key==='P'){togglePause();return}if(e.key==='Escape'){e.preventDefault();close()}});
 addEventListener('keyup',e=>{const k={ArrowLeft:'l',ArrowRight:'r',ArrowUp:'u',ArrowDown:'d',a:'l',d:'r',w:'u',s:'d',A:'l',D:'r',W:'u',S:'d'}[e.key];/* KV-505: up/down keys are released too (they stuck on in the heist) */if(k&&G&&G.release)G.release(k)});
 addEventListener('resize',refit);addEventListener('orientationchange',refit);if(window.visualViewport){visualViewport.addEventListener('resize',refit);visualViewport.addEventListener('scroll',refit)}
 DOC.addEventListener('visibilitychange',()=>{if(DOC.hidden&&G&&G.running()&&!paused)togglePause()});
 addEventListener('popstate',()=>{if(ov.classList.contains('on')){pushed=false;close(true)}});
}
function mixC(a,b,k){try{const h=s=>{s=s.replace('#','');if(s.length===3)s=s.split('').map(c=>c+c).join('');return[0,2,4].map(i=>parseInt(s.slice(i,i+2),16))};const A=h(a),B=h(b);if(A.some(isNaN)||B.some(isNaN))return b;return'#'+A.map((v,i)=>Math.round(v*(1-k)+B[i]*k).toString(16).padStart(2,'0')).join('')}catch(_){return b}}
function stkDraw(){if(!stkC||!pad||!pad.classList.contains('stk'))return;const S=stkS,d=Math.min(3,window.devicePixelRatio||1);if(stkC.width!==Math.round(S*d)||stkC.height!==Math.round(S*d)){stkC.width=Math.round(S*d);stkC.height=Math.round(S*d)}stkC.style.width=stkC.style.height=S+'px';const x=stkC.getContext('2d');x.setTransform(d,0,0,d,0,0);x.clearRect(0,0,S,S);
 /* CONTROLS v3 (Oct 19 2026, Ki: no generic joystick): each game's stick is built from its own cover palette (C.stick ball/hi/deep/rim): a cover-colour metal rim, a soft glow, a deep recessed well and a glossy ball top */
 const P=(C&&C.stick)||{},acc=P.ball||(C&&C.acc)||'#ffd21f',acc2=P.rim||acc,deep=P.deep||mixC(acc,'#000',.7),hi=P.hi||mixC(acc,'#fff',.6),plate=P.plate||mixC(acc,'#06040a',.82),c=S/2,R=S/2-7,rm=mixC(acc2,'#b4b4c0',.2);let g;
 // soft cover-colour glow behind the whole unit
 x.save();x.shadowColor=acc;x.shadowBlur=16;x.fillStyle=mixC(acc2,'#000',.55);x.beginPath();x.arc(c,c+1,R,0,6.283);x.fill();x.restore();
 // metal rim in the cover's rim colour (brushed: light top, dark bottom, bright return at the base)
 g=x.createLinearGradient(0,c-R,0,c+R);g.addColorStop(0,mixC(rm,'#fff',.62));g.addColorStop(.3,mixC(rm,'#fff',.15));g.addColorStop(.55,mixC(rm,'#000',.45));g.addColorStop(.85,mixC(rm,'#000',.2));g.addColorStop(1,mixC(rm,'#fff',.4));x.fillStyle=g;x.beginPath();x.arc(c,c,R,0,6.283);x.fill();
 x.strokeStyle='rgba(255,255,255,.35)';x.lineWidth=1;x.beginPath();x.arc(c,c,R-.5,Math.PI*1.1,Math.PI*1.9);x.stroke();
 // recessed well (inner shadow) in the cover's deep colour
 g=x.createRadialGradient(c,c-R*.35,R*.08,c,c,R*.86);g.addColorStop(0,mixC(deep,'#fff',.14));g.addColorStop(.55,mixC(deep,plate,.45));g.addColorStop(1,'#030205');x.fillStyle=g;x.beginPath();x.arc(c,c,R*.84,0,6.283);x.fill();
 x.save();x.beginPath();x.arc(c,c,R*.84,0,6.283);x.clip();x.strokeStyle='rgba(0,0,0,.75)';x.lineWidth=R*.16;x.shadowColor='#000';x.shadowBlur=R*.18;x.beginPath();x.arc(c,c-R*.05,R*.9,0,6.283);x.stroke();x.restore();
 // fine inner ring + 8-way gate dots in the highlight colour
 x.strokeStyle=mixC(acc2,'#fff',.25);x.globalAlpha=.55;x.lineWidth=1.2;x.beginPath();x.arc(c,c,R*.84,0,6.283);x.stroke();x.globalAlpha=1;
 for(let i=0;i<8;i++){if(stkH&&i%4!==0)continue;const a=i*Math.PI/4,rr=R*.71;x.fillStyle=i%2?'rgba(255,255,255,.22)':hi;x.globalAlpha=i%2?1:.6;x.beginPath();x.arc(c+Math.cos(a)*rr,c+Math.sin(a)*rr,i%2?R*.022:R*.034,0,6.283);x.fill()}x.globalAlpha=1;
 if(stkDir){const a={r:0,d:Math.PI/2,l:Math.PI,u:-Math.PI/2}[stkDir];x.save();x.strokeStyle=hi;x.shadowColor=acc;x.shadowBlur=14;x.lineWidth=3.5;x.lineCap='round';x.beginPath();x.arc(c,c,R*.71,a-.34,a+.34);x.stroke();x.restore()}
 // collar
 g=x.createRadialGradient(c,c-R*.06,0,c,c,R*.28);g.addColorStop(0,mixC(deep,'#000',.2));g.addColorStop(1,'#050407');x.fillStyle=g;x.beginPath();x.arc(c,c,R*.28,0,6.283);x.fill();x.strokeStyle=mixC(acc2,'#000',.3);x.lineWidth=1.2;x.stroke();
 const kx=c+stkV[0]*R*.42,ky=c+stkV[1]*R*.42,br=R*.37;
 // shaft (tinted metal)
 x.save();x.lineCap='round';g=x.createLinearGradient(c-R*.1,0,c+R*.1,0);g.addColorStop(0,mixC(acc2,'#000',.6));g.addColorStop(.5,mixC(acc2,'#fff',.7));g.addColorStop(1,mixC(acc2,'#000',.65));x.strokeStyle=g;x.lineWidth=R*.14;x.beginPath();x.moveTo(c,c);x.lineTo(kx,ky);x.stroke();x.restore();
 // contact shadow, then the ball top with its own glow
 x.fillStyle='rgba(0,0,0,.5)';x.beginPath();x.ellipse(kx+R*.05,ky+R*.11,br*1.02,br*.92,0,0,6.283);x.fill();
 x.save();x.shadowColor=acc;x.shadowBlur=stkDir?18:9;g=x.createRadialGradient(kx-br*.38,ky-br*.42,br*.05,kx,ky,br*1.05);g.addColorStop(0,'#ffffff');g.addColorStop(.2,hi);g.addColorStop(.64,acc);g.addColorStop(1,deep);x.fillStyle=g;x.beginPath();x.arc(kx,ky,br,0,6.283);x.fill();x.restore();
 x.save();x.beginPath();x.arc(kx,ky,br,0,6.283);x.clip();g=x.createRadialGradient(kx+br*.65,ky+br*.75,0,kx+br*.65,ky+br*.75,br*.95);g.addColorStop(0,acc2);g.addColorStop(1,'rgba(0,0,0,0)');x.globalAlpha=.6;x.fillStyle=g;x.fillRect(kx-br,ky-br,br*2,br*2);x.restore();
 x.strokeStyle=mixC(acc2,'#000',.25);x.globalAlpha=.7;x.lineWidth=1.3;x.beginPath();x.arc(kx,ky,br-.6,0,6.283);x.stroke();x.globalAlpha=1;
 x.fillStyle='rgba(255,255,255,.8)';x.beginPath();x.ellipse(kx-br*.34,ky-br*.46,br*.32,br*.16,-.6,0,6.283);x.fill();x.fillStyle='rgba(255,255,255,.95)';x.beginPath();x.arc(kx-br*.52,ky-br*.5,br*.065,0,6.283);x.fill()}
function fit(){if(!ov||!ov.classList.contains('on'))return;const vv=window.visualViewport;let w=innerWidth,h=innerHeight,t=0,l=0;
 if(vv){w=vv.width;h=Math.min(vv.height,innerHeight||vv.height);t=vv.offsetTop;l=vv.offsetLeft}
 ov.style.top=t+'px';ov.style.left=l+'px';ov.style.width=w+'px';ov.style.height=h+'px';
 const clr=Math.max(72,Math.ceil(h*.30)+3);ov.style.setProperty('--cl-clear',clr+'px');stkS=Math.round(Math.max(120,Math.min(172,h*.19,w*.42)));ov.style.setProperty('--cl-lift',Math.round(Math.max(12,h*.034))+'px');ov.classList.toggle('cl-deck',!!pad&&pad.style.display!=='none');ov.style.setProperty('--cl-stick',stkS+'px');requestAnimationFrame(stkDraw);
 ov.classList.toggle('cl-short',h<700);ov.classList.toggle('cl-tiny',h<560)}
let fitT=0;function refit(){clearTimeout(fitT);fitT=setTimeout(()=>{if(G){fit();size()}},60)}
/* fix615: on a laptop (fine pointer) a game can be shown zoomed out (C.deskZoom; EV4L 1.22 per Ki 6:17 PM "too big, zoom out a bit"): the engine gets a bigger logical field drawn into the same frame */
let ZM=1;const PXZ=v=>v*ZM;
function size(){fit();const r=stage.getBoundingClientRect();ZM=(K&&C&&matchMedia('(hover:hover) and (pointer:fine) and (min-width:700px)').matches)?(+C.deskZoom||(K==='ev4l'?1.22:1)):1;DPR=Math.min(LOWQ?LOWQ:3,window.devicePixelRatio||1)/* Ki Nov 4 12:09 PM 'pixelated': full phone sharpness, up to 3x (was capped at 2x, Android 1.5x) */;const cw=Math.floor(r.width),ch=Math.floor(r.height);W=Math.floor(cw*ZM);H=Math.floor(ch*ZM);const bd=DPR/ZM>=1?DPR:Math.min(2,DPR*ZM);/* perf: iPhone Safari fires visualViewport scroll/resize while you play; if nothing changed, keep the canvas and the game's pre-rendered layers (re-sizing wiped the canvas and rebuilt every background = the freezes) */const sk=[cw,ch,W,H,bd].join();if(G&&sk===size._k&&G===size._g&&cv.width===Math.round(W*bd)&&cv.height===Math.round(H*bd))return;size._k=sk;size._g=G;cv.width=Math.round(W*bd);cv.height=Math.round(H*bd);cv.style.width=cw+'px';cv.style.height=ch+'px';ctx.setTransform(bd,0,0,bd,0,0);ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';G&&G.resize(W,H)}
function setScore(v){/* perf (Ki 6:47 AM Oct 20 "game glitching running slow"): write the score only when it changes, as the text node's value, so the ~50 page-wide MutationObservers stop re-scanning the whole site every frame */v=String(v);const n=hS.firstChild;if(n&&n.nodeType===3&&!n.nextSibling){if(n.nodeValue!==v)n.nodeValue=v}else if(hS.textContent!==v)hS.textContent=v}
const bkey=()=>C.lsKey||('cl-best-'+C.key);
function best(){return Math.floor(+(LS.getItem(bkey())||0))}
function saveBest(v){v=Math.floor(v);const b=best();if(v>b){LS.setItem(bkey(),v);hB.textContent='BEST '+v;return true}return false}
/* bp5 tapfix (Ki 1:04 PM Oct 19 "Button struggling to click"): card buttons fire on the first finger lift (pointerup), even while another
 finger is still on the joystick (Android makes no click from a multi-touch tap); click stays as the fallback for keyboard/mouse; one fire per card;
 the stick, d-pad and swipe pad stop taking touches while a card is up; the ghost click that follows a fired tap is swallowed. */
let tapGhost=0;DOC.addEventListener('click',e=>{if(tapGhost&&performance.now()-tapGhost<450&&!(e.target&&e.target.closest&&e.target.closest('.cl-msg.on button'))){e.preventDefault();e.stopPropagation()}},true);
function tapBtn(el,fn){let pid=null,fired=false;const t0=performance.now(),tg=(C&&C.tapGuard)||0;const go=()=>{if(fired)return;if(tg&&performance.now()-t0<tg)return;fired=true;fn()};/* f805: C.tapGuard = ms a fresh card ignores taps (a jump-tap or Space at the moment of death can't hit RUN IT BACK) */
 el.addEventListener('pointerdown',e=>{pid=e.pointerId;e.stopPropagation()});
 el.addEventListener('pointerup',e=>{if(e.pointerId!==pid)return;pid=null;const r=el.getBoundingClientRect(),p=12;if(e.clientX<r.left-p||e.clientX>r.right+p||e.clientY<r.top-p||e.clientY>r.bottom+p)return;e.stopPropagation();if(e.pointerType!=='mouse')tapGhost=performance.now();go()});
 el.addEventListener('pointercancel',()=>{pid=null});el.onclick=e=>{e.stopPropagation();go()}}
function cardUp(){if(!ov)return;ov.classList.add('cl-carded');try{stkKill&&stkKill()}catch(e){}try{if(holdDir){G&&G.release&&G.release(holdDir);holdDir=null}}catch(e){}pad&&pad.querySelectorAll('.dn').forEach(x=>x.classList.remove('dn'))}
function showMsg(html,btn,fn){msg.innerHTML=`<div class="cl-card">${noEmo(html)}<button class="cl-go">${noEmo(btn)}</button></div>`;msg.classList.add('on');cardUp();const b=msg.querySelector('.cl-go');tapBtn(b,()=>{ac();hideMsg();fn()});setTimeout(()=>b.focus({preventScroll:true}),30)}
function hideMsg(){msg.classList.remove('on','cl-endm','cl-howm');msg.innerHTML='';if(ov)ov.classList.remove('cl-carded')}
function howHTML(){return `<h3>${C.title}</h3><p class="cl-sub">${C.tag||''}</p>${hintCard()}<p class="cl-sub">Best on this phone: <b>${best()}</b></p>`}
function togglePause(){if(!G||!G.running())return;paused=!paused;bP.innerHTML=paused?IC.play:IC.pause;if(paused)showMsg(`<h3>Paused</h3><p class="cl-sub">Score ${G.score()}</p>`,'Resume',()=>{paused=false;bP.innerHTML=IC.pause});else hideMsg()}

/* ===== END SCREENS + HOW-TO HINTS (bp4t). Ki 4:03 AM "Better end game screens"; Ki 4:12 AM "If it's a game where you tap to move tell them and make sure u can tap anywhere". ===== */
const ERA_OF={nland:'nudy-land',sstack:'slimerre',sslide:'slimerre-2',aorbit:'ea-monster',rshoot:'rich-shooter',pdive:'paradise',jdm:'gumbo',flap:'ea-monster',ev4l:'dr-ev4l',booth:'faded-in-the-booth',maze:'ea-monster',chase:'ea-monster',earun:'ea-monster',lick:'slimerre-2',zrun:'slimerre',runner:'slimerre',hop:'slimeball',snake:'slimeball-2',breakout:'slimeball-3',rhoops:'anyways'};
const TTL_OK={'anyways':1,'dr-ev4l':1,'ea-monster':1,'faded-in-the-booth':1,'just-doin-me':1,'nudy-land':1,'paradise':1,'rich-shooter':1,'slimeball':1,'slimerre-2':1,'slimerre':1};
const HINTS={maze:['SWIPE TO STEER','all'],chase:['SWIPE TO STEER','all'],snake:['SWIPE TO TURN','all'],hop:['SWIPE TO HOP','all'],breakout:['DRAG TO MOVE · TAP TO LAUNCH','lr'],
 earun:['SWIPE ↑ OR TAP TO JUMP · ↓ TO DUCK','ud'],zrun:['SWIPE ↑ OR TAP TO JUMP · ↓ TO DUCK','ud'],runner:['SWIPE ↑ OR TAP TO JUMP · ↓ TO DUCK','ud'],
 lick:['TAP OR DRAG TO SNEAK THERE · ★ TO HIDE','drag'],flap:['TAP ANYWHERE TO FLAP','tap'],nland:['TAP ANYWHERE TO JUMP · TAP AGAIN TO DOUBLE','tap'],
 sstack:['TAP ANYWHERE TO DROP THE STACK','tap'],sslide:['SWIPE ← → OR TAP A SIDE TO SWITCH LANES','lr'],aorbit:['TAP ANYWHERE TO FLIP DIRECTION','tap'],
 rshoot:['TAP A BOTTLE TO SHOOT \u00b7 DON\u2019T SHOOT THE MONEY','tap'],pdive:['HOLD ANYWHERE TO SWIM UP · LET GO TO SINK','hold'],jdm:['WATCH · THEN TAP THE DISHES IN ORDER','tap'],
 booth:['TAP THE PADS ON THE BEAT','tap'],ev4l:['DRAG TO MOVE · TAP TO SHOOT','drag'],rhoops:['TAP ANYWHERE TO SHOOT','tap']};
const gk=()=>K||(C&&C.key)||'';
function hintOf(){const h=(C&&C.hint)||HINTS[C&&C.key]||HINTS[K];return h?{t:h[0]||h.t,g:h[1]||h.g||'tap'}:null}
const HAND=`<svg viewBox="0 0 30 30" aria-hidden="true"><circle class="hr" cx="15" cy="6" r="7"/><g class="hf"><path d="M12.5 4.5c0-1.3 1-2.2 2.2-2.2s2.2.9 2.2 2.2v8.2l.6-.1c1.1-.2 2.1.4 2.4 1.4l.3-.1c1.1-.3 2.2.3 2.5 1.3l.2-.1c1.1-.2 2.2.5 2.4 1.6l.3 4.7c.2 3.2-1.4 6.1-4.2 7.5l-1 .5h-6.6l-5.7-7.2c-.7-.9-.6-2.2.3-2.9.8-.7 2-.6 2.8.2l1.3 1.4z" fill="#fff" stroke="#111" stroke-width="1.3" stroke-linejoin="round"/></g></svg>`;
let hintEl=null,hintT=0;
function showHint(delay){const h=hintOf();if(!h||!stage)return;clearTimeout(hintT);if(!hintEl){hintEl=DOC.createElement('div');stage.appendChild(hintEl)}hintEl.className='cl-hint g-'+h.g;hintEl.innerHTML=HAND+'<span>'+h.t+'</span>';hintEl.classList.remove('on');
 hintT=setTimeout(()=>{if(!hintEl||!G)return;hintEl.classList.add('on');hintT=setTimeout(()=>{hintEl&&hintEl.classList.remove('on')},3000)},(delay||0)*1000)}
function hideHint(){clearTimeout(hintT);if(hintEl)hintEl.classList.remove('on')}
function hintCard(){const h=hintOf();return h?`<div class="cl-hintc g-${h.g}">${HAND}<span>${h.t}</span></div>`:''}
function coverOf(){const e=(C&&C.era)||ERA_OF[C&&C.key]||ERA_OF[K];return e?{cv:C.coverImg||('img/cover-'+e+'.webp'),tt:TTL_OK[e]?'img/t/'+e+'-title.webp':null}:{cv:C&&C.coverImg||null,tt:null}}
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]))}
function showEnd(sc,extra,nb){hideHint();let st={};try{st=(G&&G.state&&G.state())||{}}catch(e){}
 let ex=String(extra||'').trim().replace(/[·\s]+$/,''),lvl=st.kitLevel||st.lvl||st.lv||st.level||null;const m=ex.match(/^(?:Level (\d+)|Haunted bonus)\s*·\s*/);if(m){if(m[1])lvl=+m[1];else lvl=11;ex=ex.slice(m[0].length)}
 let lname=st.lvName||st.name||st.spot||st.scene||null;try{if(!lname&&G&&G.lvName&&lvl)lname=G.lvName(lvl)}catch(e){}
 const why=ex.replace(/^[·\s]+|[·\s]+$/g,'');const won=/clear|all 10|champion|you beat|you won|finished/i.test(why),caught=/caught|cops|police|got you|busted|spotted|swat|chopper/i.test(why);
 const cls=nb?'best':won?'clear':caught?'over':'over',head=nb?((window.VOICE&&VOICE.best)||'New best!'):won?(lvl===11||lvl===10?'Bossed up!':'Level clear!'):caught?'Caught!':'Game over';
 const chips=[];chips.push(`<span>BEST <b>${best()}</b></span>`);if(lvl)chips.push(`<span>${lvl===11?'HAUNTED':'LEVEL '+lvl}${lname?' · <b>'+esc(String(lname).slice(0,26))+'</b>':''}</span>`);
 const cmb=st.maxCombo||st.bestCombo||st.combo;if(cmb&&+cmb>1)chips.push(`<span>COMBO <b>x${+cmb}</b></span>`);const loot=st.cash!=null?['CASH','$'+st.cash]:st.coins!=null?['COINS',st.coins]:st.eaten!=null?['EATEN',st.eaten]:st.got!=null&&st.need?['LOOT',st.got+'/'+st.need]:null;if(loot)chips.push(`<span>${loot[0]} <b>${esc(loot[1])}</b></span>`);
 const cov=coverOf();const cf=nb?Array.from({length:16},(_,i)=>`<i class="cl-cf" style="left:${(i*6.3+3)%100}%;background:${['#ffd21f','#fff','#ff5a3c','#39ff14',C.acc||'#ffd21f'][i%5]};animation-delay:${(i*.13).toFixed(2)}s;animation-duration:${(1.6+(i%4)*.25).toFixed(2)}s"></i>`).join(''):'';
 const hasSel=!!(G&&G._sel);msg.classList.add('cl-endm');
 msg.innerHTML=`<div class="cl-end ${cls}">${cf}${cov.cv?`<div class="cl-cv" style="background-image:url('${cov.cv}')"></div>`:''}${C&&C.endTitle?`<div class="cl-ttlw">${esc(C.endTitle)}</div>`:cov.tt?`<img class="cl-ttl" src="${cov.tt}" alt="" onerror="this.remove()">`:''}<div class="cl-res">${esc(noEmo(head))}</div><p class="cl-scr">${sc}</p>${why?`<p class="cl-why">${esc(noEmo(why))}</p>`:''}<div class="cl-chips">${chips.join('')}</div><button class="cl-go">${esc(noEmo((C&&C.again)||(window.VOICE&&VOICE.again)||'Play again'))}</button><div class="cl-row">${hasSel||G&&G.levels?'<button class="cl-b2" data-a="lv">Levels</button>':''}<button class="cl-b2" data-a="arc">Arcade</button></div></div>`;
 msg.classList.add('on');cardUp();const b=msg.querySelector('.cl-go');
 try{window.dispatchEvent(new CustomEvent('nw:over',{detail:{key:(C&&C.lsKey)||gk(),score:sc,el:msg.querySelector('.cl-end')}}))}catch(_){} /* f821 leaderboard */
 const done=()=>{msg.classList.remove('cl-endm');hideMsg()};
 tapBtn(b,()=>{ac();done();if(!G)return;G.reset();G.begin();try{if(lvl&&G._sel&&G._sel()&&G._pick)G._pick(Math.min(lvl,11))}catch(e){}showHint(lvl?1.9:0.2)});
 msg.querySelectorAll('.cl-b2').forEach(x=>tapBtn(x,()=>{ac();done();if(x.dataset.a==='arc'){close();return}if(G){G.reset();G.begin()}}));
 setTimeout(()=>b.focus({preventScroll:true}),30)}
function gameOver(sc,extra){sc=Math.floor(sc);const nb=saveBest(sc);SFX.die();hideHint();setTimeout(()=>{if(!G)return;showEnd(sc,extra,nb)},700)}
/* KV-505 (Ki: 'on the phone it was slow... the android'): start Android / low-core phones at 1.5x pixels, and if frames still run slow, drop to 1x and switch glow blurs off (the costliest canvas op on Android) */
 let LOWQ=(/Android/i.test(navigator.userAgent)||(navigator.hardwareConcurrency||8)<=4)?2.5:0,EMA=16,slowN=0;
 function lowFx(){try{Object.defineProperty(ctx,'shadowBlur',{configurable:true,get(){return 0},set(){}})}catch(e){}window.NWLOW=1}
 let endHeld=0;function frame(t){raf=requestAnimationFrame(frame);let dt=(t-lastT)/1000;lastT=t;if(!G)return;if(dt>0&&dt<.25&&!paused){EMA=EMA*.95+dt*1000*.05;if(EMA>24){if(++slowN>90){slowN=0;EMA=16;if(DPR>2.01){LOWQ=Math.max(2,DPR-.5);size()}else if(!window.NWLOW)lowFx()}}else slowN=0}dt=Math.min(dt,.05);if(!paused&&!msg.classList.contains('on')){let s=dt;while(s>0){const h=Math.min(s,1/90);G.update(h);s-=h}}if(msg.classList.contains('cl-endm')){if(endHeld++>1)return}else endHeld=0;ctx.clearRect(0,0,W,H);G.draw(ctx,t/1000)}
const ENG={};
function open(kind,cfg){build();if(!ENG[kind])return;close(true);C=Object.assign({key:kind,title:kind,font:'system-ui',acc:'#ffd21f',bg:'#05070a'},cfg||{});K=kind;
 ov.style.setProperty('--cl-acc',C.acc);{const _p=C.stick||{},_b=_p.ball||C.acc||'#ffd21f';ov.style.setProperty('--cl-ball',_b);ov.style.setProperty('--cl-hi',_p.hi||mixC(_b,'#fff',.6));ov.style.setProperty('--cl-deep',_p.deep||mixC(_b,'#000',.7));ov.style.setProperty('--cl-rim',_p.rim||_b)}ov.style.setProperty('--cl-bg',C.bg);ov.style.setProperty('--cl-font',C.font);stage.classList.toggle('cl-cov',!!C.cover);if(C.cover)stage.style.setProperty('--cl-cover','url("'+C.cover+'")');hT.textContent=noEmo(C.title);hB.textContent='BEST '+best();setScore(0);paused=false;bP.innerHTML=IC.pause;
 pad.classList.toggle('h2',kind==='breakout');pad.querySelector('.c').innerHTML=kind==='breakout'?'LAUNCH':IC.pause;
 try{ov.setAttribute('data-clk',String(kind||(C&&C.key)||''))}catch(_){}ov.classList.add('on');DOC.documentElement.style.overflow='hidden';DOC.body.style.overflow='hidden';
 if(!pushed){try{history.pushState({clgame:1},'')}catch(e){}pushed=true}
 G=ENG[kind](C,{setScore,gameOver,saveBest,best});if(kind!=='breakout')pad.querySelector('.c').innerHTML=G&&G.action?IC.act:IC.pause;pad.classList.toggle('h5',!!C.padAction&&!pad.classList.contains('h2'));{const useStk=C.pad!=='buttons';stkH=pad.classList.contains('h2')||!!C.stickH;pad.classList.toggle('stk',useStk);pad.classList.toggle('act',useStk&&(pad.classList.contains('h2')||!!C.padAction));stkV=[0,0];stkDir=null;pad.dataset.hint=''}pad.style.display=C.pad==='none'?'none':'';size();G.reset();[150,450,1000].forEach(d=>setTimeout(()=>{if(G){fit();size()}},d));lastT=performance.now();cancelAnimationFrame(raf);raf=requestAnimationFrame(frame);
 showHow()}
/* GAMES UX (Ki 11:10 AM Nov 4 2026: 'instructions on top of the click area... put that at the very top... after the first click erase it'): the how-to is a small banner pinned to the TOP of the stage, the play area stays visible, and the FIRST tap anywhere starts the game and counts as play. No hint pill after that. */
function showHow(){const h=hintOf();msg.innerHTML=`<div class="cl-card cl-howbar"><span class="cl-hbt${h?' g-'+h.g:''}">${h?HAND+'<span>'+h.t+'</span>':esc(noEmo(C.tag||''))}</span><button class="cl-go">${noEmo('Play')}</button></div>`;msg.classList.add('on','cl-howm');if(ov)ov.classList.remove('cl-carded');const b=msg.querySelector('.cl-go');tapBtn(b,howGo)}
function howGo(){if(!msg||!msg.classList.contains('cl-howm')||!G)return;ac();hideMsg();SFX.start();G.begin()}
function close(silent){if(!ov||!ov.classList.contains('on'))return;hideHint();cancelAnimationFrame(raf);if(G)try{saveBest(G.score())}catch(e){}G=null;ov.classList.remove('on');try{dispatchEvent(new Event('arcade:close'))}catch(_){}hideMsg();DOC.documentElement.style.overflow='';DOC.body.style.overflow='';
 if(pushed&&!silent){pushed=false;history.back()}else pushed=false;if(C&&C.onclose)try{C.onclose(best())}catch(e){}}
function stickK(){return stkOn&&stkDir?.88*(.45+.55*stkMag):.88}
window.Classics={stickK,open,close,_hint:d=>{}/* Ki Nov 4: no how-to pill over the play area once the game is going */,_over:(s,e)=>gameOver(s,e),_g:()=>G,isOpen:()=>!!(ov&&ov.classList.contains('on')),state:()=>G?G.state():null,_eng:ENG,util:{rr,sprite}};

function hex(c){c=c.replace('#','');if(c.length===3)c=c.split('').map(z=>z+z).join('');const n=parseInt(c,16);return[n>>16&255,n>>8&255,n&255]}
const MIXC={};function mix(a,b,k){k=Math.round(k*20)/20;const key=a+b+k;if(MIXC[key])return MIXC[key];const A=hex(a),B=hex(b);return MIXC[key]=`rgb(${A.map((v,i)=>Math.round(v+(B[i]-v)*k)).join(',')})`}

/* ================= MAZE CHASE ================= */
const MAZE=["###################","#........#........#","#o##.###.#.###.##o#","#.................#","#.##.#.#####.#.##.#","#....#...#...#....#","####.### # ###.####","####.#   B   #.####","####.# ##-## #.####","    .  #GGG#  .    ","####.# ##### #.####","####.#       #.####","####.# ##### #.####","#........#........#","#.##.###.#.###.##.#","#o.#.....P.....#.o#","##.#.#.#####.#.#.##","#....#...#...#....#","#.######.#.######.#","#.................#","###################"];
/* stretchCtx: maps a uniform-cell drawing onto non-uniform cells (x*sx, y*sy) while keeping line widths and blurs in real pixels */
function stretchCtx(t,sx,sy){if(Math.abs(sx-1)<1e-3&&Math.abs(sy-1)<1e-3)return t;const R4={rect:1,fillRect:1,strokeRect:1,clearRect:1};
 return new Proxy(t,{get(o,k){const v=o[k];if(typeof v!=='function')return v;
  if(k==='moveTo'||k==='lineTo'||k==='translate')return(a,b)=>o[k](a*sx,b*sy);
  if(R4[k])return(a,b,c,d)=>o[k](a*sx,b*sy,c*sx,d*sy);
  if(k==='createLinearGradient')return(a,b,c,d)=>o.createLinearGradient(a*sx,b*sy,c*sx,d*sy);
  if(k==='createRadialGradient')return(a,b,r0,c,d,r1)=>o.createRadialGradient(a*sx,b*sy,r0,c*sx,d*sy,r1);
  if(k==='arc')return(a,b,r,s,e2,cc)=>o.arc(a*sx,b*sy,r,s,e2,cc);
  if(k==='quadraticCurveTo')return(a,b,c,d)=>o.quadraticCurveTo(a*sx,b*sy,c*sx,d*sy);
  if(k==='bezierCurveTo')return(a,b,c,d,e2,f)=>o.bezierCurveTo(a*sx,b*sy,c*sx,d*sy,e2*sx,f*sy);
  return v.bind(o)},set(o,k,v){o[k]=v;return true}})}
ENG.maze=(c,api)=>{
 const MW=19,MH=21,TUN=9,P=Parts();let ts=20,tw=20,th=20,ox=0,oy=0,wallC=null,pelS=null,powS=null,bonS=null;
 let pel,left,pl,gh,lvl,lives,sc,state,stT,mode,modeT,modeI,frT,combo,bonus,bonusN,eatenTot,extra,flash,shake,wpn=null,gunK=null;
 const MODES=[7,20,7,20,5,999];
 const cell=(x,y)=>{if(y<0||y>=MH)return'#';if(x<0||x>=MW)return y===TUN?' ':'#';return MAZE[y][x]};
 const okP=(x,y)=>{const k=cell(x,y);return k!=='#'&&k!=='-'&&k!=='G'};
 const gcol=c.ghosts||['#ff2d55','#ff8ad8','#34e0ff','#ffa634'];
 function resize(w,h){/* stretch: cells fill the frame (taller cells on tall phones), sprites sized by the smaller side */
  tw=(w-4)/MW;th=(h-6-1.5*tw)/MH;if(th<tw){tw=th=Math.min(w/MW,(h-6)/(MH+1.5))}th=Math.min(th,tw*1.9);ts=Math.min(tw,th);ox=(w-tw*MW)/2;oy=Math.max(3,(h-(th*MH+1.5*ts))/2);buildWalls();
  pelS=sprite(ts*.7,(x,s)=>(c.pellet||defPel)(x,s));powS=sprite(ts*1.3,(x,s)=>(c.power||defPow)(x,s));bonS=sprite(ts*1.5,(x,s)=>(c.bonus||defBon)(x,s))}
 function defPel(x,s){x.fillStyle='#ffe9a8';x.shadowColor='#ffd21f';x.shadowBlur=s*.3;x.beginPath();x.arc(0,0,s*.13,0,6.283);x.fill()}
 function defPow(x,s){x.fillStyle='#fff';x.shadowColor='#fff';x.shadowBlur=s*.3;x.beginPath();x.arc(0,0,s*.25,0,6.283);x.fill()}
 function defBon(x,s){x.fillStyle='#ff3b3b';x.beginPath();x.arc(0,0,s*.3,0,6.283);x.fill()}
 function buildWalls(){const d=Math.min(2,window.devicePixelRatio||1);wallC=DOC.createElement('canvas');wallC.width=Math.ceil(tw*MW*d);wallC.height=Math.ceil(th*MH*d);const x0=wallC.getContext('2d');x0.scale(d,d);const x=stretchCtx(x0,tw/ts,th/ts);
  const wc=c.wall||'#2b8be6',fill=c.wallFill||'rgba(43,139,230,.10)';
  for(let y=0;y<MH;y++)for(let X=0;X<MW;X++){if(MAZE[y][X]!=='#')continue;x.fillStyle=fill;x.fillRect(X*ts,y*ts,ts,ts)}
  const segs=[];for(let y=0;y<MH;y++)for(let X=0;X<MW;X++){if(MAZE[y][X]!=='#')continue;const o=(a,b)=>{const k=cell(a,b);return k!=='#'&&!(b===TUN&&(a<0||a>=MW))&&!(a<0||a>=MW||b<0||b>=MH)};
   const L=X*ts,T=y*ts,r=ts;if(o(X,y-1))segs.push([L,T,L+r,T]);if(o(X,y+1))segs.push([L,T+r,L+r,T+r]);if(o(X-1,y))segs.push([L,T,L,T+r]);if(o(X+1,y))segs.push([L+r,T,L+r,T+r])}
  const path=()=>{x.beginPath();for(const s of segs){x.moveTo(s[0],s[1]);x.lineTo(s[2],s[3])}};if(c.wallsDraw){c.wallsDraw(x,segs,ts,MW,MH,MAZE);return}
  x.lineCap='round';x.strokeStyle=wc;x.shadowColor=wc;x.shadowBlur=ts*.6;x.lineWidth=Math.max(2,ts*.14);path();x.stroke();x.shadowBlur=0;x.strokeStyle=c.wallCore||'rgba(255,255,255,.85)';x.lineWidth=Math.max(1,ts*.05);path();x.stroke();
  x.fillStyle=c.door||'#ff8ad8';x.fillRect(9*ts+2,8*ts+ts*.42,ts-4,ts*.16)}
 function newLevel(){pel=[];left=0;for(let y=0;y<MH;y++){pel.push([]);for(let x=0;x<MW;x++){const k=MAZE[y][x];const v=k==='.'?1:k==='o'?2:0;pel[y].push(v);if(v)left++}}eatenTot=0;bonus=null;bonusN=0;wpn=null;gunK=null;resetPos()}
 function resetPos(){pl={x:9,y:15,tx:9,ty:15,dir:[0,0],want:null,mouth:0,face:0};
  gh=gcol.map((col,i)=>({i,col,x:i===0?9:[9,8,10][i-1]||9,y:i===0?7:9,tx:0,ty:0,dir:[i%2?1:-1,0],st:i===0?'out':'house',rel:[0,1.2,4.5,8][i],fr:false}));
  gh.forEach(g=>{g.tx=g.x+(g.st==='out'?g.dir[0]:0);g.ty=g.y});mode=0;modeT=0;modeI=0;frT=0;state='ready';stT=0;P.clear()}
 function reset(){lvl=1;lives=3;sc=0;extra=false;api.setScore(0);newLevel()}
 function begin(){state='ready';stT=0}
 const spd=()=>{const k=c.spdMul||1;return{pl:k*Math.min(8.4,6.6+.3*(lvl-1)),gh:k*Math.min(8,5.7+.38*(lvl-1)),fr:3.6*k,eye:13}};
 function adv(e,s,dt,decide){let rem=s*dt,g=0;while(rem>1e-6&&g++<5){const dx=e.tx-e.x,dy=e.ty-e.y,d=Math.abs(dx)+Math.abs(dy);if(d<=rem){e.x=e.tx;e.y=e.ty;rem-=d;if(e.x<0){e.x=MW-1}else if(e.x>MW-1){e.x=0}const nd=decide(e);if(!nd){e.dir=[0,0];e.tx=e.x;e.ty=e.y;break}e.dir=nd;e.tx=e.x+nd[0];e.ty=e.y+nd[1];if(e.tx<-1)e.tx=-1;}else{e.x+=Math.sign(dx)*rem;e.y+=Math.sign(dy)*rem;rem=0}}}
 function input(d){if(state==='over')return;const v=DIRS[d];if(!v)return;pl.want=v;if(pl.dir[0]===-v[0]&&pl.dir[1]===-v[1]&&(v[0]||v[1])){pl.tx-=pl.dir[0];pl.ty-=pl.dir[1];if(pl.tx<-1)pl.tx=MW-1;pl.dir=v}}
 function plDecide(e){const x=Math.round(e.x),y=Math.round(e.y);if(e.want&&okP(x+e.want[0],y+e.want[1]))return e.want;if((e.dir[0]||e.dir[1])&&okP(x+e.dir[0],y+e.dir[1]))return e.dir;return null}
 function target(g){const px=Math.round(pl.x),py=Math.round(pl.y);if(g.st==='eyes')return[9,7];if(modeI%2===0&&mode<6&&MODES[modeI]<999&&isScatter())return[[17,-2],[1,-2],[18,22],[0,22]][g.i];
  if(g.i===0)return[px,py];if(g.i===1)return[px+pl.dir[0]*4,py+pl.dir[1]*4];if(g.i===2){const b=gh[0];const ax=px+pl.dir[0]*2,ay=py+pl.dir[1]*2;return[ax*2-Math.round(b.x),ay*2-Math.round(b.y)]}
  const dd=Math.hypot(g.x-px,g.y-py);return dd>8?[px,py]:[0,22]}
 function isScatter(){return modeI%2===0}
 function ghDecide(g){const x=Math.round(g.x),y=Math.round(g.y);if(g.st==='eyes'&&x===9&&y===7){g.st='enter';return null}
  const opts=[];for(const k of ['u','l','d','r']){const v=DIRS[k];if(v[0]===-g.dir[0]&&v[1]===-g.dir[1])continue;const nx=x+v[0],ny=y+v[1];if(okP(nx,ny))opts.push(v)}
  if(!opts.length)return[-g.dir[0],-g.dir[1]];if(g.fr&&g.st==='out')return opts[Math.floor(Math.random()*opts.length)];const t=target(g);let bst=opts[0],bd=1e9;for(const v of opts){const d=(x+v[0]-t[0])**2+(y+v[1]-t[1])**2;if(d<bd){bd=d;bst=v}}return bst}
 function rev(g){const od=g.dir;if(!od[0]&&!od[1])return;g.dir=[-od[0],-od[1]];if(g.x!==g.tx||g.y!==g.ty){g.tx-=od[0];g.ty-=od[1]}}
 function moveTo(e,X,Y,s,dt){const dx=X-e.x,dy=Y-e.y,d=Math.hypot(dx,dy),m=s*dt;if(d<=m){e.x=X;e.y=Y;return true}e.x+=dx/d*m;e.y+=dy/d*m;return false}
 function eat(x,y){const v=pel[y]&&pel[y][x];if(!v)return;pel[y][x]=0;left--;eatenTot++;const cx=ox+(x+.5)*tw,cy=oy+(y+.5)*th;
  if(v===1){sc+=10;SFX.chomp();if(Math.random()<.35)P.burst(cx,cy,c.crumbs||['#ffd21f','#fff3c4'],3,60,.6)}else{sc+=50;SFX.power();frT=Math.max(2.2,7.5-lvl*.7);combo=0;gh.forEach(g=>{if(g.st==='out'||g.st==='house'||g.st==='leave'){g.fr=true;if(g.st==='out')rev(g)}});P.burst(cx,cy,c.powCols||['#ff3b1f','#ffb21f','#fff'],22,220);P.pop(cx,cy-10,c.powWord||'POWER!',c.acc);flash=.25}
  if((eatenTot===70||eatenTot===150)&&!bonus){bonus={t:9}}   if(c.weapons&&(eatenTot===30||eatenTot===100||eatenTot===170)&&!wpn){const sp=[];for(let y=0;y<MH;y++)for(let X=0;X<MW;X++)if(pel[y][X]===1&&Math.abs(X-pl.x)+Math.abs(y-pl.y)>6)sp.push([X,y]);if(sp.length){const q=sp[Math.floor(Math.random()*sp.length)];wpn={x:q[0],y:q[1],t:11,k:Math.floor(Math.random()*c.weapons.length)}}}
  if(!extra&&sc>=10000){extra=true;lives++;SFX.bonus();P.pop(ox+tw*9.5,oy+th*11,'+1 LIFE',c.acc)}
  api.setScore(sc);if(left<=0){state='clear';stT=0;SFX.clear()}}
 function update(dt){P.upd(dt);if(shake>0)shake-=dt;if(flash>0)flash-=dt;stT+=dt;
  if(state==='ready'){if(stT>1.6)state='play';return}
  if(state==='dying'){if(stT>1.6){lives--;if(lives<=0){state='over';api.gameOver(sc,`Level ${lvl} · `)}else resetPos()}return}
  if(state==='clear'){if(stT>2.2){lvl++;newLevel()}return}
  if(state!=='play')return;
  if(frT>0){frT-=dt;if(frT<=0)gh.forEach(g=>g.fr=false)}else{modeT+=dt;if(modeT>MODES[modeI]&&modeI<MODES.length-1){modeT=0;modeI++;gh.forEach(g=>{if(g.st==='out')rev(g)})}}
  const S=spd();if(!pl.dir[0]&&!pl.dir[1]&&pl.want){const nd=plDecide(pl);if(nd){pl.dir=nd;pl.tx=pl.x+nd[0];pl.ty=pl.y+nd[1]}}
  if(pl.dir[0]||pl.dir[1]){adv(pl,S.pl*(frT>0?1.08:1),dt,plDecide);pl.mouth+=dt*14;if(pl.dir[0]>0)pl.face=0;else if(pl.dir[0]<0)pl.face=Math.PI;else if(pl.dir[1]<0)pl.face=-Math.PI/2;else if(pl.dir[1]>0)pl.face=Math.PI/2}
  const rx=Math.round(pl.x),ry=Math.round(pl.y);if(Math.abs(pl.x-rx)+Math.abs(pl.y-ry)<.45)eat(((rx%MW)+MW)%MW,ry);
  if(wpn){wpn.t-=dt;if(wpn.t<=0)wpn=null;else if(Math.abs(pl.x-wpn.x)<.6&&Math.abs(pl.y-wpn.y)<.6){const W0=c.weapons[wpn.k];gunK=wpn.k;sc+=100;api.setScore(sc);SFX.power();frT=6;combo=0;gh.forEach(g=>{if(g.st==='out'||g.st==='house'||g.st==='leave'){g.fr=true;if(g.st==='out')rev(g)}});const wx=ox+(wpn.x+.5)*tw,wy=oy+(wpn.y+.5)*th;P.burst(wx,wy,c.powCols||['#ff3b1f','#ffb21f','#fff'],26,240);P.pop(wx,wy-10,W0.word||'STRAPPED!',c.acc);flash=.3;shake=.15;wpn=null}}   if(bonus){bonus.t-=dt;if(bonus.t<=0)bonus=null;else if(Math.abs(pl.x-9)<.6&&Math.abs(pl.y-11)<.6){const v=c.bonusPts||[300,500,700,1000,2000][Math.min(4,lvl-1)];const val=Array.isArray(v)?v[0]:v;sc+=val;api.setScore(sc);SFX.bonus();P.burst(ox+9.5*tw,oy+11.5*th,c.bonusCols||['#ff3b3b','#fff','#ffd21f'],26,220);P.pop(ox+9.5*tw,oy+11*th,'+'+val,'#fff');bonus=null}}
  const tot=state;
  for(const g of gh){
   if(g.st==='house'){g.rel-=dt;g.y=9+Math.sin(stT*6+g.i)*.18;if(g.rel<=0){g.st='leave';}continue}
   if(g.st==='leave'){if(Math.abs(g.x-9)>.01){moveTo(g,9,g.y,3,dt)}else if(moveTo(g,9,7,3,dt)){g.st='out';g.dir=[Math.random()<.5?-1:1,0];g.tx=g.x+g.dir[0];g.ty=7}continue}
   if(g.st==='enter'){if(moveTo(g,9,9,S.eye*.5,dt)){g.st='leave';g.fr=false}continue}
   const s=g.st==='eyes'?S.eye:g.fr?S.fr:(Math.round(g.y)===TUN&&(g.x<4||g.x>14))?S.gh*.55:S.gh;adv(g,s,dt,ghDecide);
   if(g.st==='out'&&Math.abs(g.x-pl.x)<.62&&Math.abs(g.y-pl.y)<.62){if(g.fr){combo++;const v=200*2**(combo-1);sc+=v;api.setScore(sc);g.fr=false;g.st='eyes';SFX.ghost();P.burst(ox+(g.x+.5)*tw,oy+(g.y+.5)*th,[g.col,'#fff'],18,200);P.pop(ox+(g.x+.5)*tw,oy+(g.y+.2)*th,'+'+v,c.acc)}else{state='dying';stT=0;shake=.4;SFX.die();P.burst(ox+(pl.x+.5)*tw,oy+(pl.y+.5)*th,c.dieCols||[c.acc,'#fff'],30,240)}}
  }}
 function drawGhost(x,g,t){if(c.ghostDraw){c.ghostDraw(x,g,t,{cx:ox+(g.x+.5)*tw,cy:oy+(g.y+.5)*th,ts,frT,state});return}const cx=ox+(g.x+.5)*tw,cy=oy+(g.y+.5)*th,r=ts*.5;x.save();x.translate(cx,cy);
  if(g.st!=='eyes'){const fl=g.fr&&frT<2&&(Math.floor(t*6)%2===0);const col=g.fr?(fl?'#ffffff':(c.fright||'#2741ff')):g.col;x.fillStyle=col;x.shadowColor=col;x.shadowBlur=ts*.5;
   x.beginPath();x.arc(0,-r*.1,r*.86,Math.PI,0);const n=6,ph=Math.floor(t*8)%2;x.lineTo(r*.86,r*.82);for(let i=1;i<=n;i++){const xx=r*.86-i*(1.72*r/n);x.lineTo(xx,r*.82-((i+ph)%2?r*.28:0))}x.closePath();x.fill();x.shadowBlur=0;
   if(c.ghostHat&&!g.fr)c.ghostHat(x,r,g.i);
   if(g.fr){x.fillStyle=fl?'#ff2d55':'#ffd7c2';x.beginPath();x.arc(-r*.3,-r*.2,r*.13,0,6.283);x.arc(r*.3,-r*.2,r*.13,0,6.283);x.fill();x.strokeStyle=x.fillStyle;x.lineWidth=r*.1;x.beginPath();for(let i=0;i<=6;i++){x.lineTo(-r*.5+i*r/6,r*.3+(i%2?-r*.1:r*.08))}x.stroke();x.restore();return}}
  const ex=g.dir[0]*r*.13,ey=g.dir[1]*r*.13;x.fillStyle='#fff';x.beginPath();x.ellipse(-r*.32,-r*.18,r*.24,r*.3,0,0,6.283);x.ellipse(r*.32,-r*.18,r*.24,r*.3,0,0,6.283);x.fill();x.fillStyle=c.pupil||'#1b2cff';x.beginPath();x.arc(-r*.32+ex,-r*.18+ey,r*.13,0,6.283);x.arc(r*.32+ex,-r*.18+ey,r*.13,0,6.283);x.fill();x.restore()}
 function drawPl(x,X,Y,r,mouth,face,t,ph,kind){if(c.playerDraw){c.playerDraw(x,X,Y,r,{mouth,face,t,ph:ph||0,kind:kind||'play',moving:!!(pl&&(pl.dir[0]||pl.dir[1]))&&state==='play'});return}x.save();x.translate(X,Y);if(face===Math.PI)x.scale(-1,1);else x.rotate(face);(c.player||defPlayer)(x,r,mouth,t);x.restore()}
 function defPlayer(x,r,m){x.fillStyle=c.acc;x.beginPath();x.moveTo(0,0);x.arc(0,0,r,m,6.283-m);x.closePath();x.fill()}
 function draw(x,t){if(c.bgDraw)c.bgDraw(x,W,H,t,{ox,oy,ts,tw,th,MW,MH,frT,state});else{const bg=x.createRadialGradient(W/2,H*.45,10,W/2,H*.45,Math.max(W,H)*.7);bg.addColorStop(0,c.bg2||'#0d1424');bg.addColorStop(1,c.bg||'#05070a');x.fillStyle=bg;x.fillRect(0,0,W,H)}
  x.save();if(shake>0)x.translate(R(-4,4),R(-4,4));
  if(state==='clear'&&Math.floor(stT*5)%2)x.globalAlpha=.35;x.drawImage(wallC,ox,oy,tw*MW,th*MH);x.globalAlpha=1;
  if(flash>0){x.fillStyle=`rgba(${c.flashRGB||'255,120,40'},${flash*.6})`;x.fillRect(0,0,W,H)}
  const ps=ts*.7,qs=ts*1.3;for(let y=0;y<MH;y++)for(let X=0;X<MW;X++){const v=pel[y][X];if(!v)continue;const cx=ox+(X+.5)*ts,cy=oy+(y+.5)*th;if(v===1)x.drawImage(pelS,cx-ps/2,cy-ps/2,ps,ps);else{const k=1+Math.sin(t*6)*.12;x.drawImage(powS,cx-qs*k/2,cy-qs*k/2,qs*k,qs*k)}}
  if(wpn&&(wpn.t>2.5||Math.floor(t*8)%2)){x.save();x.translate(ox+(wpn.x+.5)*tw,oy+(wpn.y+.5)*th+Math.sin(t*4)*ts*.08);const gl=x.createRadialGradient(0,0,1,0,0,ts*1.1);gl.addColorStop(0,'rgba(255,230,120,.55)');gl.addColorStop(1,'rgba(255,230,120,0)');x.fillStyle=gl;x.beginPath();x.arc(0,0,ts*1.1,0,6.283);x.fill();c.weapons[wpn.k].draw(x,ts*2.1,t);x.restore()}   if(bonus&&(bonus.t>2||Math.floor(t*8)%2)){const bs=ts*1.5,b=Math.sin(t*4)*2;x.drawImage(bonS,ox+9.5*tw-bs/2,oy+11.5*th-bs/2+b,bs,bs)}
  if(state!=='over'){for(const g of gh)drawGhost(x,g,t)}
  const px=ox+(pl.x+.5)*tw,py=oy+(pl.y+.5)*th;   const gunOn=gunK!=null&&frT>0&&state==='play';
  if(state==='dying'){const k=Math.min(1,stT/1.2);if(k<1||c.playerDraw)drawPl(x,px,py,c.playerDraw?ts*.62:ts*.62*(1-k*.4),c.playerDraw?k:Math.min(3.1,.2+k*3),c.playerDraw?pl.face:-Math.PI/2,t,pl.mouth,'dying')}else if(state!=='over')drawPl(x,px,py,ts*.62,(Math.abs(Math.sin(pl.mouth))*.75)+.05,pl.face,t,pl.mouth,'play');
  if(gunOn){x.save();x.translate(px+ts*.62*(pl.face===Math.PI?-1:1),py+ts*.18);if(pl.face===Math.PI)x.scale(-1,1);c.weapons[gunK].draw(x,ts*1.5,t,1);x.restore();x.fillStyle='#fff';x.font=`${Math.round(ts*.62)}px ${c.font}`;x.textAlign='center';x.fillText((c.weapons[gunK].name||'')+' '+Math.ceil(frT)+'s',px,py-ts*1.05)}
  P.draw(x,c.font);
  x.restore();
  const by=oy+th*MH+ts*.75;for(let i=0;i<Math.min(lives-1,5);i++)drawPl(x,ox+tw*.5+ts*(.5+i*1.4),by,ts*.48,.5,0,t,0,'life');
  x.fillStyle='#fff';x.font=`${Math.round(ts*.8)}px ${c.font}`;x.textAlign='right';x.textBaseline='middle';x.fillText('LVL '+lvl,ox+tw*MW-4,by);
  if(state==='ready'||state==='clear'){x.textAlign='center';x.font=`${Math.round(ts*1.05)}px ${c.font}`;x.fillStyle=c.acc;x.shadowColor=c.acc;x.shadowBlur=12;x.fillText(state==='ready'?(c.ready||'READY!'):(c.clearWord||'LEVEL CLEAR!'),ox+tw*9.5,oy+th*11.55);x.shadowBlur=0}}
 return{_fr:()=>{frT=6;gh.forEach(g=>{if(g.st!=='eyes')g.fr=true})},_gun:k=>{gunK=k;frT=6;gh.forEach(g=>{if(g.st!=='eyes')g.fr=true})},_wdrop:k=>{let b=null,bd=1e9;for(let y=0;y<MH;y++)for(let X=0;X<MW;X++)if(pel[y][X]===1){const dd=Math.abs(X-pl.x-4)+Math.abs(y-pl.y);if(dd<bd){bd=dd;b=[X,y]}}if(b)wpn={x:b[0],y:b[1],t:11,k:k||0}},_die:()=>{state='dying';stT=0},resize,reset,begin,input,update,draw,score:()=>sc,running:()=>state==='play'||state==='ready',state:()=>({kind:'maze',score:sc,x:pl.x,y:pl.y,state,lives,lvl,left})};
};

/* ================= SNAKE ================= */
ENG.snake=(c,api)=>{
 const P=Parts();let N=16,M=20,cs=20,ox=0,oy=0,body,prev,dir,q,acc,iv,food,bon,sc,state,eaten,shake,foodS=null,bonS=null,deadT=0;
 function resize(w,h){cs=Math.floor(Math.min(w/16.4,h/21));N=Math.floor((w-8)/cs);M=Math.floor((h-8)/cs);ox=Math.floor((w-N*cs)/2);oy=Math.floor((h-M*cs)/2);foodS=sprite(cs*1.5,(x,s)=>(c.food||defFood)(x,s));bonS=sprite(cs*1.8,(x,s)=>(c.bonus||defBon)(x,s));if(body)body.forEach(b=>{b.x=clamp(b.x,0,N-1);b.y=clamp(b.y,0,M-1)})}
 function defFood(x,s){x.fillStyle='#ff3b3b';x.shadowColor='#ff3b3b';x.shadowBlur=s*.3;x.beginPath();x.arc(0,0,s*.25,0,6.283);x.fill()}
 function defBon(x,s){x.fillStyle='#ffd21f';x.shadowColor='#ffd21f';x.shadowBlur=s*.3;x.beginPath();x.arc(0,0,s*.28,0,6.283);x.fill()}
 function free(){let p,g=0;do{p={x:Math.floor(Math.random()*N),y:Math.floor(Math.random()*M)};g++}while(g<500&&(body.some(b=>b.x===p.x&&b.y===p.y)||(food&&food.x===p.x&&food.y===p.y)));return p}
 function reset(){const y=Math.floor(M/2);body=[{x:5,y},{x:4,y},{x:3,y},{x:2,y}];prev=body.map(b=>({...b}));dir=[1,0];q=[];acc=0;iv=.15;food=null;food=free();bon=null;sc=0;eaten=0;state='wait';shake=0;P.clear();api.setScore(0)}
 function begin(){state='play';acc=0}
 function input(d){const v=DIRS[d];if(!v)return;const l=q.length?q[q.length-1]:dir;if(v[0]===-l[0]&&v[1]===-l[1])return;if(v[0]===l[0]&&v[1]===l[1])return;if(q.length<3)q.push(v)}
 function step(){prev=body.map(b=>({...b}));if(q.length)dir=q.shift();const h={x:body[0].x+dir[0],y:body[0].y+dir[1]};
  if(c.walls!==true){h.x=(h.x+N)%N;h.y=(h.y+M)%M}
  if(h.x<0||h.y<0||h.x>=N||h.y>=M||body.slice(0,-1).some(b=>b.x===h.x&&b.y===h.y)){state='dead';deadT=0;shake=.4;P.burst(ox+(body[0].x+.5)*cs,oy+(body[0].y+.5)*cs,c.dieCols||[c.acc,'#fff'],34,260);api.gameOver(sc,`${eaten} eaten · `);return}
  body.unshift(h);let grow=false;
  if(h.x===food.x&&h.y===food.y){grow=true;eaten++;sc+=10+Math.floor(eaten/5)*5;SFX.eat();P.burst(ox+(h.x+.5)*cs,oy+(h.y+.5)*cs,c.foodCols||['#ffd21f','#ff7b1f','#fff'],16,170);food=free();iv=Math.max(.08,.15-eaten*.0035);if(eaten%5===0)bon={...free(),t:6}}
  if(bon&&h.x===bon.x&&h.y===bon.y){grow=true;const v=c.bonusPts||50;sc+=v;SFX.bonus();P.burst(ox+(h.x+.5)*cs,oy+(h.y+.5)*cs,c.bonusCols||['#ffd21f','#fff'],28,230);P.pop(ox+(h.x+.5)*cs,oy+h.y*cs,'+'+v,c.acc);bon=null}
  if(!grow)body.pop();else prev.push({...prev[prev.length-1]});api.setScore(sc)}
 function update(dt){P.upd(dt);if(shake>0)shake-=dt;if(bon){bon.t-=dt;if(bon.t<=0)bon=null}if(state!=='play')return;acc+=dt;while(acc>=iv&&state==='play'){acc-=iv;step()}}
 function draw(x,t){x.fillStyle=c.bg||'#05070a';x.fillRect(0,0,W,H);x.save();if(shake>0)x.translate(R(-5,5),R(-5,5));
  const bw=N*cs,bh=M*cs;const g=x.createLinearGradient(ox,oy,ox+bw,oy+bh);g.addColorStop(0,c.board1||'#0e1626');g.addColorStop(1,c.board2||'#070b14');x.fillStyle=g;rr(x,ox-3,oy-3,bw+6,bh+6,12);x.fill();
  x.strokeStyle=c.acc;x.lineWidth=2;x.shadowColor=c.acc;x.shadowBlur=14;x.stroke();x.shadowBlur=0;
  x.fillStyle=c.dot||'rgba(255,255,255,.06)';for(let i=0;i<N;i++)for(let j=0;j<M;j++)if((i+j)%2===0)x.fillRect(ox+i*cs,oy+j*cs,cs,cs);
  if(c.boardArt)c.boardArt(x,ox,oy,bw,bh,t);
  const fb=Math.sin(t*5)*cs*.08,fs=cs*1.5;x.drawImage(foodS,ox+(food.x+.5)*cs-fs/2,oy+(food.y+.5)*cs-fs/2+fb,fs,fs);
  if(bon&&(bon.t>1.5||Math.floor(t*8)%2)){const bs=cs*1.8*(1+Math.sin(t*7)*.06);x.drawImage(bonS,ox+(bon.x+.5)*cs-bs/2,oy+(bon.y+.5)*cs-bs/2,bs,bs);x.strokeStyle=c.acc;x.lineWidth=2;x.beginPath();x.arc(ox+(bon.x+.5)*cs,oy+(bon.y+.5)*cs,cs*.95,-Math.PI/2,-Math.PI/2+6.283*bon.t/6);x.stroke()}
  const f=state==='play'?clamp(acc/iv,0,1):1;const pts=body.map((b,i)=>{const p=prev[i]||prev[prev.length-1];let dx=b.x-p.x,dy=b.y-p.y;if(dx>1)dx-=N;if(dx<-1)dx+=N;if(dy>1)dy-=M;if(dy<-1)dy+=M;let px=b.x-dx+dx*f,py=b.y-dy+dy*f;return[ox+(px+.5)*cs,oy+(py+.5)*cs]});const nr=(a,b)=>Math.abs(a[0]-b[0])<cs*1.6&&Math.abs(a[1]-b[1])<cs*1.6;
  x.save();x.beginPath();x.rect(ox-2,oy-2,N*cs+4,M*cs+4);x.clip();
  const cols=c.body||['#39ff7a','#0a8f3c'];x.lineCap='round';x.lineJoin='round';
  x.shadowColor=cols[0];x.shadowBlur=cs*.7;x.strokeStyle=cols[1];x.lineWidth=cs*.84;x.beginPath();pts.forEach((p,i)=>i&&nr(p,pts[i-1])?x.lineTo(p[0],p[1]):x.moveTo(p[0],p[1]));x.stroke();x.shadowBlur=0;
  for(let i=pts.length-1;i>=1;i--){const k=i/pts.length;x.fillStyle=mix(cols[0],cols[1],k);x.beginPath();x.arc(pts[i][0],pts[i][1],cs*(.42-.1*k),0,6.283);x.fill();if(c.pattern)c.pattern(x,pts[i][0],pts[i][1],cs,i)}
  for(let i=1;i<pts.length;i++){const a=pts[i-1],b=pts[i];if(!nr(a,b))continue;x.fillStyle=mix(cols[0],cols[1],i/pts.length);x.beginPath();x.arc((a[0]+b[0])/2,(a[1]+b[1])/2,cs*(.4-.1*i/pts.length),0,6.283);x.fill()}
  if(c.shine!==false){x.strokeStyle='rgba(255,255,255,.28)';x.lineWidth=cs*.14;x.beginPath();pts.forEach((p,i)=>i&&nr(p,pts[i-1])?x.lineTo(p[0]-cs*.12,p[1]-cs*.14):x.moveTo(p[0]-cs*.12,p[1]-cs*.14));x.stroke()}
  const h=pts[0];x.save();x.translate(h[0],h[1]);x.rotate(Math.atan2(dir[1],dir[0]));(c.head||defHead)(x,cs,t,state);x.restore();x.restore();
  P.draw(x,c.font);x.restore()}
 function defHead(x,s,t,st){x.fillStyle=(c.body||['#39ff7a'])[0];x.beginPath();x.ellipse(0,0,s*.56,s*.5,0,0,6.283);x.fill();
  if(Math.sin(t*3)>.6&&st==='play'){x.strokeStyle='#ff2d55';x.lineWidth=s*.08;x.beginPath();x.moveTo(s*.5,0);x.lineTo(s*.85,0);x.lineTo(s*.98,-s*.1);x.moveTo(s*.85,0);x.lineTo(s*.98,s*.1);x.stroke()}
  x.fillStyle='#fff';x.beginPath();x.arc(s*.18,-s*.24,s*.15,0,6.283);x.arc(s*.18,s*.24,s*.15,0,6.283);x.fill();x.fillStyle='#000';x.beginPath();x.arc(s*.24,-s*.24,s*.08,0,6.283);x.arc(s*.24,s*.24,s*.08,0,6.283);x.fill();
  if(st==='dead'){x.strokeStyle='#000';x.lineWidth=2;[[-1],[1]].forEach(([k])=>{x.beginPath();x.moveTo(s*.1,k*s*.24-s*.08);x.lineTo(s*.26,k*s*.24+s*.08);x.moveTo(s*.26,k*s*.24-s*.08);x.lineTo(s*.1,k*s*.24+s*.08);x.stroke()})}}
 return{resize,reset,begin,input,update,draw,score:()=>sc,running:()=>state==='play',state:()=>({kind:'snake',score:sc,x:body[0].x,y:body[0].y,len:body.length,state,fx:food.x,fy:food.y,dir})};
};
/* ================= HOP (road + river crossing) ================= */
ENG.hop=(c,api)=>{
 const P=Parts(),COLS=11,ROWS=13;let air=[],ts=30,ox=0,oy=0,lanes,fr,slots,lvl,lives,sc,state,stT,maxRow,timer,shake,heroS=null,bgC=null;
 const SLOTX=[1,3,5,7,9];
 function mkLanes(){const sp=1+(lvl-1)*.16,L={};
  const road=c.cars||['#ff2d55','#ffd21f','#34e0ff','#ff8a1f','#b06bff'];
  const def=c.lanes?c.lanes(road):[[11,1.3,'car',3,1,road[0]],[10,-1.9,'car',3,1,road[1]],[9,1.0,'truck',2,2,road[2]],[8,-2.6,'car',2,1,road[3]],[7,1.7,'car',3,1,road[4]],
   [5,-1.2,'log',3,3],[4,1.5,'pads',3,3],[3,-2.0,'log',2,4],[2,1.1,'log',3,2],[1,-1.7,'pads',4,2]];
  return def.map(([row,s,type,n,len,col])=>{const objs=[],gap=(COLS+4)/n;for(let i=0;i<n;i++)objs.push({x:i*gap+R(0,gap*.35),len,col:col||null,sink:0});return{row,speed:s*sp*(row<6?1:1),type,objs}})}
 function resize(w,h){ts=Math.floor(Math.min(w/COLS,(h-8)/(ROWS+.9)));ox=Math.floor((w-ts*COLS)/2);oy=Math.max(4,Math.floor((h-ts*(ROWS+.9))/2));heroS=null;buildBg()}
 function buildBg(){const d=Math.min(2,window.devicePixelRatio||1);bgC=DOC.createElement('canvas');bgC.width=ts*COLS*d;bgC.height=ts*ROWS*d;const x=bgC.getContext('2d');x.scale(d,d);const w=ts*COLS;
  x.fillStyle=c.hedge||'#0f3d1e';x.fillRect(0,0,w,ts);for(const sx of SLOTX){x.fillStyle=c.water||'#062a3a';x.fillRect(sx*ts,ts*.15,ts,ts*.85)}
  const wg=x.createLinearGradient(0,ts,0,ts*6);wg.addColorStop(0,c.water||'#062a3a');wg.addColorStop(1,c.water2||'#0a4258');x.fillStyle=wg;x.fillRect(0,ts,w,ts*5);
  x.fillStyle=c.median||'#3a2a5a';x.fillRect(0,ts*6,w,ts);x.fillStyle=c.median2||'rgba(255,255,255,.08)';for(let i=0;i<COLS;i+=2)x.fillRect(i*ts,ts*6,ts,ts);
  x.fillStyle=c.road||'#16161c';x.fillRect(0,ts*7,w,ts*5);x.strokeStyle='rgba(255,255,255,.35)';x.setLineDash([ts*.5,ts*.4]);x.lineWidth=2;for(let r=8;r<12;r++){x.beginPath();x.moveTo(0,r*ts);x.lineTo(w,r*ts);x.stroke()}x.setLineDash([]);
  x.fillStyle=c.side||'#3a2a5a';x.fillRect(0,ts*12,w,ts);x.fillStyle=c.median2||'rgba(255,255,255,.08)';for(let i=1;i<COLS;i+=2)x.fillRect(i*ts,ts*12,ts,ts);
  if(c.medianText){x.fillStyle='rgba(255,255,255,.55)';x.font=`${Math.round(ts*.48)}px ${c.font}`;x.textAlign='center';x.textBaseline='middle';x.fillText(c.medianText,w/2,ts*6.52)}
  if(c.sideText){x.fillStyle='rgba(255,255,255,.4)';x.font=`${Math.round(ts*.4)}px ${c.font}`;x.textAlign='center';x.textBaseline='middle';x.fillText(c.sideText,w/2,ts*12.52)}
  if(c.bgExtra)c.bgExtra(x,w,ts,COLS)}
 function mkAir(){air=[];if(!c.airPick)return;for(const r of[7,8,10,11]){if(Math.random()<.85)air.push({x:Math.floor(R(0,COLS)),row:r})}}
 function reset(){lvl=1;lives=3;sc=0;slots=[0,0,0,0,0];lanes=mkLanes();mkAir();newHero();state='wait';P.clear();api.setScore(0)}
 function newHero(){fr={x:5,y:12,fx:5,fy:12,tx:5,ty:12,hop:0,face:0};maxRow=12;timer=30}
 function begin(){state='play';stT=0}
 function input(d){if(state!=='play'||fr.hop>0)return;const v=DIRS[d];const nx=fr.x+v[0],ny=fr.y+v[1];if(nx<-.4||nx>COLS-.6||ny>12)return;fr.fx=fr.x;fr.fy=fr.y;fr.tx=Math.round(nx*2)/2===nx?nx:nx;fr.ty=ny;fr.hop=1;fr.face=Math.atan2(v[1],v[0])+Math.PI/2;SFX.hop()}
 function die(kind){if(state!=='play')return;state='dying';stT=0;shake=.35;const cx=ox+(fr.x+.5)*ts,cy=oy+(fr.y+.5)*ts;if(kind==='w'){SFX.splash();P.burst(cx,cy,c.splashCols||['#7fe9ff','#fff','#39ff7a'],28,180)}else{SFX.die();P.burst(cx,cy,c.dieCols||['#39ff7a','#fff',c.acc],28,220)}}
 function under(){const L=lanes.find(l=>l.row===fr.y);if(!L)return null;for(const o of L.objs){if(o.sink>.75)continue;if(fr.x+.5>o.x+.15&&fr.x+.5<o.x+o.len-.15)return L}return null}
 function update(dt){P.upd(dt);if(shake>0)shake-=dt;stT+=dt;
  const W2=COLS+4;for(const L of lanes)for(const o of L.objs){o.x+=L.speed*dt;if(L.speed>0&&o.x>COLS+1)o.x-=W2+o.len-1;if(L.speed<0&&o.x+o.len<-1)o.x+=W2+o.len-1;if(L.type==='pads'&&lvl>1){o.sink=(Math.sin(stT*.9+o.x)+1)/2*(lvl>2?1:.8)}}
  if(state==='dying'){if(stT>1.2){lives--;if(lives<=0){state='over';api.gameOver(sc,`Level ${lvl} · `)}else{newHero();state='play'}}return}
  if(state==='goal'){if(stT>.9){if(slots.every(v=>v)){lvl++;slots=[0,0,0,0,0];lanes=mkLanes();mkAir();SFX.clear();P.pop(ox+ts*5.5,oy+ts*6.5,c.levelWord||'LEVEL UP!',c.acc)}newHero();state='play'}return}
  if(state!=='play')return;timer-=dt;if(timer<=0){die('t');return}
  if(fr.hop>0){fr.hop-=dt/.13;const k=1-Math.max(0,fr.hop);fr.x=fr.fx+(fr.tx-fr.fx)*k;fr.y=fr.ty;fr.drawY=fr.fy+(fr.ty-fr.fy)*k;if(fr.hop<=0){fr.hop=0;fr.x=fr.tx;fr.drawY=fr.y;
    if(fr.y<maxRow){sc+=10*(maxRow-fr.y);maxRow=fr.y;api.setScore(sc)}
    if(air.length){const ai=air.findIndex(a=>a.row===fr.y&&Math.abs(a.x-fr.x)<.6);if(ai>=0){const a=air.splice(ai,1)[0],pts=c.airPts||25;sc+=pts;api.setScore(sc);SFX.bonus();P.burst(ox+(a.x+.5)*ts,oy+(a.row+.3)*ts,['#ffb36b','#ffe6c0','#fff'],18,160);P.pop(ox+(a.x+.5)*ts,oy+(a.row-.2)*ts,'PEACH +'+pts,'#ffb36b');if(!air.length)setTimeout(mkAir,1500)}}
    if(fr.y===0){const i=SLOTX.findIndex(s=>Math.abs(fr.x-s)<.55);if(i<0||slots[i]){die('h');return}slots[i]=1;const b=50+Math.floor(timer)*2;sc+=b;api.setScore(sc);SFX.bonus();P.burst(ox+(SLOTX[i]+.5)*ts,oy+ts*.5,c.goalCols||[c.acc,'#fff','#39ff7a'],30,200);P.pop(ox+(SLOTX[i]+.5)*ts,oy+ts*1.3,(c.goalWord?c.goalWord(i)+' ':'')+'+'+b,c.acc);state='goal';stT=0;return}}}
  else fr.drawY=fr.y;
  if(fr.hop===0){if(fr.y>=1&&fr.y<=5){const L=under();if(!L){die('w');return}fr.x+=L.speed*dt;if(fr.x<-.5||fr.x>COLS-.5){die('w');return}}
   if(fr.y>=7&&fr.y<=11){const L=lanes.find(l=>l.row===fr.y);for(const o of L.objs){if(fr.x+.5>o.x+.12&&fr.x+.5<o.x+o.len-.12){die('c');return}}}}}
 function car(x,o,L){const X=ox+o.x*ts,Y=oy+L.row*ts,w=o.len*ts,h=ts;const right=L.speed>0;(c.drawCar||defCar)(x,X,Y,w,h,o.col||'#ff2d55',right,L.type)}
 function defCar(x,X,Y,w,h,col,right,type){x.save();x.shadowColor=col;x.shadowBlur=h*.4;x.fillStyle=col;rr(x,X+3,Y+h*.18,w-6,h*.64,h*.2);x.fill();x.shadowBlur=0;
  x.fillStyle='rgba(0,0,0,.45)';if(type==='truck'){rr(x,right?X+w-h*.75:X+h*.15,Y+h*.26,h*.55,h*.48,4);x.fill();x.fillStyle='rgba(255,255,255,.12)';rr(x,right?X+6:X+h*.85,Y+h*.24,w-h-6,h*.52,3);x.fill()}else{rr(x,X+w*.3,Y+h*.26,w*.4,h*.48,4);x.fill()}
  x.fillStyle='#fff8c8';x.shadowColor='#fff8c8';x.shadowBlur=h*.5;const hx=right?X+w-5:X+3;x.fillRect(hx,Y+h*.24,3,h*.12);x.fillRect(hx,Y+h*.64,3,h*.12);x.shadowBlur=0;x.fillStyle='#ff2020';const tx=right?X+3:X+w-5;x.fillRect(tx,Y+h*.24,2,h*.12);x.fillRect(tx,Y+h*.64,2,h*.12);x.restore()}
 function defLog(x,X,Y,w,h){x.fillStyle='#6b3f1d';rr(x,X+2,Y+h*.16,w-4,h*.68,h*.3);x.fill();x.fillStyle='#8a5a2b';rr(x,X+4,Y+h*.2,w-8,h*.22,h*.1);x.fill();x.strokeStyle='#4a2a10';x.lineWidth=2;for(let i=1;i<w/h;i++){x.beginPath();x.moveTo(X+i*h,Y+h*.2);x.lineTo(X+i*h-4,Y+h*.8);x.stroke()}x.fillStyle='#c8955a';x.beginPath();x.ellipse(X+w-6,Y+h/2,4,h*.3,0,0,6.283);x.fill()}
 function defPad(x,X,Y,s,sink,t){x.globalAlpha=1-sink*.8;x.fillStyle='#1fae4b';x.beginPath();x.arc(X+s/2,Y+s/2,s*.42,.3,6.0);x.lineTo(X+s/2,Y+s/2);x.fill();x.fillStyle='#38d86a';x.beginPath();x.arc(X+s/2-2,Y+s/2-2,s*.22,0,6.283);x.fill();x.globalAlpha=1}
 function defHero(x,s,hop,t){const st=hop>0?1.25:1;x.fillStyle=c.hero||'#39ff7a';x.shadowColor=c.hero||'#39ff7a';x.shadowBlur=s*.4;
  x.beginPath();x.ellipse(0,s*.05,s*.3,s*.36,0,0,6.283);x.fill();x.shadowBlur=0;x.strokeStyle=c.hero2||'#13b84a';x.lineWidth=s*.12;x.lineCap='round';
  x.beginPath();x.moveTo(-s*.22,s*.22);x.lineTo(-s*.4,s*.3*st+s*.1);x.lineTo(-s*.32,s*.45*st);x.moveTo(s*.22,s*.22);x.lineTo(s*.4,s*.3*st+s*.1);x.lineTo(s*.32,s*.45*st);x.moveTo(-s*.2,-s*.12);x.lineTo(-s*.38,-s*.3);x.moveTo(s*.2,-s*.12);x.lineTo(s*.38,-s*.3);x.stroke();
  x.fillStyle='#fff';x.beginPath();x.arc(-s*.14,-s*.26,s*.11,0,6.283);x.arc(s*.14,-s*.26,s*.11,0,6.283);x.fill();x.fillStyle='#000';x.beginPath();x.arc(-s*.14,-s*.29,s*.055,0,6.283);x.arc(s*.14,-s*.29,s*.055,0,6.283);x.fill()}
 function draw(x,t){x.fillStyle=c.bg||'#05070a';x.fillRect(0,0,W,H);if(c.drawBack)c.drawBack(x,W,H,ox,oy,ts,COLS,ROWS,t);x.save();if(shake>0)x.translate(R(-4,4),R(-4,4));x.drawImage(bgC,ox,oy,ts*COLS,ts*ROWS);
  x.save();x.beginPath();x.rect(ox,oy,ts*COLS,ts*ROWS);x.clip();
  x.strokeStyle='rgba(255,255,255,.08)';x.lineWidth=1.5;for(let r=1;r<=5;r++){for(let i=0;i<4;i++){const xx=ox+((t*20*(r%2?1:-1)+i*ts*3+r*17)%(ts*COLS+40)+ts*COLS+40)%(ts*COLS+40)-20;x.beginPath();x.moveTo(xx,oy+r*ts+ts*.5);x.quadraticCurveTo(xx+8,oy+r*ts+ts*.4,xx+16,oy+r*ts+ts*.5);x.stroke()}}
  for(const L of lanes)for(const o of L.objs){const X=ox+o.x*ts,Y=oy+L.row*ts;if(L.type==='log')(c.drawLog||defLog)(x,X,Y,o.len*ts,ts,t);else if(L.type==='pads'){for(let i=0;i<o.len;i++)(c.drawPad||defPad)(x,X+i*ts,Y,ts,o.sink,t)}else car(x,o,L)}
  if(c.airPick)for(const a of air)c.airPick(x,ox+(a.x+.5)*ts,oy+(a.row+.5)*ts,ts*.95,t);
  x.restore();
  for(let i=0;i<5;i++){const X=ox+SLOTX[i]*ts,Y=oy;if(slots[i]){x.save();x.translate(X+ts/2,Y+ts*.58);(c.heroDraw||defHero)(x,ts*.8,0,t);x.restore()}else if(c.goalIcon){c.goalIcon(x,X+ts/2,Y+ts*.58,ts,t)}}
  if(state!=='over'&&state!=='wait'||state==='wait'){const dy=fr.drawY===undefined?fr.y:fr.drawY;const cx=ox+(fr.x+.5)*ts,cy=oy+(dy+.5)*ts;if(state==='dying'){x.globalAlpha=Math.max(0,1-stT);x.save();x.translate(cx,cy);x.rotate(stT*6);x.scale(1-stT*.5,1-stT*.5);(c.heroDraw||defHero)(x,ts*.9,0,t);x.restore();x.globalAlpha=1}else{x.save();x.translate(cx,cy);x.rotate(fr.face);const k=fr.hop>0?1+Math.sin((1-fr.hop)*Math.PI)*.25:1;x.scale(k,k);(c.heroDraw||defHero)(x,ts*.9,fr.hop,t);x.restore()}}
  P.draw(x,c.font);x.restore();
  const by=oy+ts*ROWS+ts*.45,bw=ts*COLS*.5;x.fillStyle='rgba(255,255,255,.12)';rr(x,ox+ts*COLS-bw-4,by-5,bw,10,5);x.fill();const tk=clamp(timer/30,0,1);x.fillStyle=tk<.3?'#ff2d55':c.acc;rr(x,ox+ts*COLS-bw-4,by-5,bw*tk,10,5);x.fill();
  for(let i=0;i<Math.min(lives-1,5);i++){x.save();x.translate(ox+ts*(.5+i*.8),by);(c.heroDraw||defHero)(x,ts*.55,0,t);x.restore()}
  x.fillStyle='#fff';x.font=`${Math.round(ts*.45)}px ${c.font}`;x.textAlign='center';x.textBaseline='middle';x.fillText('LVL '+lvl,ox+ts*COLS*.4,by)}
 return{resize,reset,begin,input,update,draw,score:()=>sc,running:()=>state==='play'||state==='goal'||state==='dying',state:()=>({kind:'hop',score:sc,x:fr.x,y:fr.y,state,lives,lvl})};
};

/* ================= BRICK BREAKER ================= */
ENG.breakout=(c,api)=>{
 const P=Parts();let pdl,balls,bricks,drops,lvl,lives,sc,state,shake,keyL=false,keyR=false,wideT=0,bw,bh,top,cols=8;
 const LV=c.levels||[["########","########","##oooo##","########","########"],["#o#o#o#o","########","o######o","########","#o#o#o#o","########"],["oo####oo","o######o","###oo###","########","#o####o#","########","oo####oo"]];
 function layout(){const L=LV[(lvl-1)%LV.length];cols=L[0].length;const pad=8;bw=(W-pad*2)/cols;bh=Math.max(16,Math.min(26,H*.034));top=Math.max(40,H*.09);bricks=[];
  L.forEach((row,r)=>[...row].forEach((k,i)=>{if(k===' ')return;bricks.push({x:pad+i*bw,y:top+r*(bh+5),w:bw-5,h:bh,hp:k==='o'?2:1,max:k==='o'?2:1,r,glow:0})}))}
 function resize(w,h){if(pdl){pdl.y=H-Math.max(24,Math.min(34,H*.06));pdl.x=clamp(pdl.x,pdl.w/2,W-pdl.w/2);if(state==='wait')layout()}}
 function reset(){lvl=1;lives=3;sc=0;wideT=0;drops=[];pdl={x:W/2,y:H-Math.max(24,Math.min(34,H*.06)),w:Math.max(70,W*.22),h:14};layout();serve();state='wait';P.clear();api.setScore(0)}
 function serve(){balls=[{x:pdl.x,y:pdl.y-16,vx:0,vy:0,r:Math.max(6,W*.017),stuck:true,trail:[]}]}
 function begin(){state='play'}
 function spd(){return Math.min(H*.95,(H*.62)*(1+(lvl-1)*.1))}
 function launch(){if(state!=='play')return;for(const b of balls)if(b.stuck){b.stuck=false;const a=R(-.5,.5);const s=spd();b.vx=Math.sin(a)*s;b.vy=-Math.cos(a)*s;SFX.bump()}}
 function input(d,press){if(d==='l')keyL=true;if(d==='r')keyR=true;if(d==='u')launch()}
 function release(d){if(d==='l')keyL=false;if(d==='r')keyR=false}
 function pmove(x){pdl.x=clamp(x,pdl.w/2,W-pdl.w/2)}
 function pdown(x){pmove(x)}
 function update(dt){P.upd(dt);if(shake>0)shake-=dt;if(state!=='play')return;
  const pv=W*1.3*stickK();if(keyL)pdl.x-=pv*dt;if(keyR)pdl.x+=pv*dt;if(wideT>0){wideT-=dt;pdl.w=Math.max(70,W*.22)*1.6}else pdl.w=Math.max(70,W*.22);pdl.x=clamp(pdl.x,pdl.w/2,W-pdl.w/2);
  for(const b of balls){if(b.stuck){b.x=pdl.x;b.y=pdl.y-pdl.h/2-b.r-1;continue}
   b.trail.push([b.x,b.y]);if(b.trail.length>8)b.trail.shift();
   const steps=Math.ceil(Math.hypot(b.vx,b.vy)*dt/(b.r*.6));for(let s=0;s<steps;s++){b.x+=b.vx*dt/steps;b.y+=b.vy*dt/steps;
    if(b.x<b.r){b.x=b.r;b.vx=Math.abs(b.vx);SFX.bump()}if(b.x>W-b.r){b.x=W-b.r;b.vx=-Math.abs(b.vx);SFX.bump()}if(b.y<b.r){b.y=b.r;b.vy=Math.abs(b.vy);SFX.bump()}
    if(b.vy>0&&b.y+b.r>=pdl.y-pdl.h/2&&b.y<pdl.y+pdl.h/2&&b.x>pdl.x-pdl.w/2-b.r&&b.x<pdl.x+pdl.w/2+b.r){const k=clamp((b.x-pdl.x)/(pdl.w/2),-1,1);const s2=Math.hypot(b.vx,b.vy);b.vx=s2*Math.sin(k*1.05);b.vy=-s2*Math.cos(k*1.05);b.y=pdl.y-pdl.h/2-b.r;SFX.bump();P.burst(b.x,b.y+b.r,[c.acc],5,90,.6)}
    for(const k of bricks){if(k.hp<=0)continue;const nx=clamp(b.x,k.x,k.x+k.w),ny=clamp(b.y,k.y,k.y+k.h),dx=b.x-nx,dy=b.y-ny;if(dx*dx+dy*dy<=b.r*b.r){
      const ox2=Math.min(b.x+b.r-k.x,k.x+k.w-(b.x-b.r)),oy2=Math.min(b.y+b.r-k.y,k.y+k.h-(b.y-b.r));if(ox2<oy2)b.vx=-b.vx;else b.vy=-b.vy;b.x+=Math.sign(b.vx)*1;b.y+=Math.sign(b.vy)*1;
      k.hp--;k.glow=1;SFX.brick(k.r);if(k.hp<=0){sc+=k.max===2?50:10*(1+Math.floor(lvl/2));const col=(c.bricks||['#ffd21f'])[k.r%(c.bricks||['#ffd21f']).length];P.burst(k.x+k.w/2,k.y+k.h/2,[col,'#fff'],12,180);if(Math.random()<.13)drops.push({x:k.x+k.w/2,y:k.y+k.h/2,t:Math.random()<.5?'W':'M'})}else sc+=5;api.setScore(sc);break}}}}
  for(let i=balls.length-1;i>=0;i--)if(balls[i].y>H+20)balls.splice(i,1);
  if(!balls.length){lives--;shake=.35;SFX.die();if(lives<=0){state='over';api.gameOver(sc,`Level ${lvl} · `);return}serve()}
  for(let i=drops.length-1;i>=0;i--){const d=drops[i];d.y+=H*.28*dt;if(d.y>pdl.y-pdl.h&&d.y<pdl.y+pdl.h&&Math.abs(d.x-pdl.x)<pdl.w/2+10){drops.splice(i,1);SFX.bonus();if(d.t==='W'){wideT=10;P.pop(pdl.x,pdl.y-24,c.wideWord||'WIDE!',c.acc)}else{const b0=balls[0];if(b0){for(let j=0;j<2;j++){const a=R(-.7,.7),s=spd();balls.push({x:b0.x,y:b0.y,vx:Math.sin(a)*s,vy:-Math.cos(a)*s,r:b0.r,stuck:false,trail:[]})}P.pop(pdl.x,pdl.y-24,c.multiWord||'MULTI!',c.acc)}}}else if(d.y>H+20)drops.splice(i,1)}
  for(const k of bricks)if(k.glow>0)k.glow-=dt*3;
  if(bricks.every(k=>k.hp<=0)){lvl++;SFX.clear();P.pop(W/2,H*.5,c.levelWord||'LEVEL UP!',c.acc);layout();serve()}}
 function draw(x,t){const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,c.bg2||'#101a2e');g.addColorStop(1,c.bg||'#05070a');x.fillStyle=g;x.fillRect(0,0,W,H);if(c.backdrop)c.backdrop(x,W,H,t);
  x.save();if(shake>0)x.translate(R(-4,4),R(-4,4));const BC=c.bricks||['#ffd21f','#ff8a1f','#ff2d55','#b06bff','#34e0ff'];
  for(const k of bricks){if(k.hp<=0)continue;const col=k.max===2?(c.strong||'#ffe08a'):BC[k.r%BC.length];if(c.brick)c.brick(x,k,col,t);else{x.save();x.shadowColor=col;x.shadowBlur=8+k.glow*14;const gg=x.createLinearGradient(0,k.y,0,k.y+k.h);gg.addColorStop(0,'#fff');gg.addColorStop(.18,col);gg.addColorStop(1,mix(col.length===7?col:'#888888','#000000',.45));x.fillStyle=gg;rr(x,k.x,k.y,k.w,k.h,5);x.fill();x.restore();}
   if(k.max===2&&c.brick&&c.strongArt){c.strongArt(x,k,t)}else if(k.max===2){x.strokeStyle=k.hp===2?'rgba(255,255,255,.9)':'rgba(255,255,255,.35)';x.lineWidth=1.5;rr(x,k.x+2,k.y+2,k.w-4,k.h-4,4);x.stroke();if(c.strongMark){x.fillStyle='rgba(0,0,0,.55)';x.font=`${Math.round(k.h*.62)}px ${c.font}`;x.textAlign='center';x.textBaseline='middle';x.fillText(c.strongMark,k.x+k.w/2,k.y+k.h/2+1)}}}
  for(const d of drops){x.save();x.translate(d.x,d.y);x.fillStyle=d.t==='W'?c.acc:'#34e0ff';x.shadowColor=x.fillStyle;x.shadowBlur=12;rr(x,-16,-9,32,18,9);x.fill();x.fillStyle='#111';x.font=`13px ${c.font}`;x.textAlign='center';x.textBaseline='middle';x.fillText(d.t==='W'?'⟷':'×3',0,1);x.restore()}
  (c.paddle||defPaddle)(x,pdl.x,pdl.y,pdl.w,pdl.h,t);
  for(const b of balls){b.trail.forEach((p,i)=>{x.globalAlpha=i/b.trail.length*.35;x.fillStyle=c.ball||'#fff';x.beginPath();x.arc(p[0],p[1],b.r*(i/b.trail.length),0,6.283);x.fill()});x.globalAlpha=1;(c.drawBall||defBall)(x,b.x,b.y,b.r,t)}
  P.draw(x,c.font);x.restore();
  for(let i=0;i<Math.min(lives-1,5);i++){x.fillStyle=c.ball||'#fff';x.beginPath();x.arc(14+i*16,H-10,5,0,6.283);x.fill()}x.fillStyle='rgba(255,255,255,.8)';x.font=`14px ${c.font}`;x.textAlign='right';x.fillText('LVL '+lvl,W-10,H-8);
  if(state==='play'&&balls.some(b=>b.stuck)){x.textAlign='center';x.fillStyle=c.acc;x.font=`18px ${c.font}`;x.shadowColor=c.acc;x.shadowBlur=10;x.fillText(c.launchWord||'TAP TO LAUNCH',W/2,H*.62);x.shadowBlur=0}}
 function defPaddle(x,X,Y,w,h){x.save();x.shadowColor=c.acc;x.shadowBlur=16;const g=x.createLinearGradient(0,Y-h/2,0,Y+h/2);g.addColorStop(0,'#fff');g.addColorStop(.3,c.acc);g.addColorStop(1,mix(c.acc,'#000000',.5));x.fillStyle=g;rr(x,X-w/2,Y-h/2,w,h,h/2);x.fill();x.restore()}
 function defBall(x,X,Y,r){x.save();x.shadowColor=c.ball||'#fff';x.shadowBlur=14;x.fillStyle=c.ball||'#fff';x.beginPath();x.arc(X,Y,r,0,6.283);x.fill();x.restore()}
 return{resize,reset,begin,input,release,pmove,pdown,tap:launch,action:launch,update,draw,score:()=>sc,running:()=>state==='play',state:()=>({kind:'breakout',score:sc,x:pdl.x,state,lives,lvl,left:bricks.filter(b=>b.hp>0).length,bx:balls[0]?balls[0].x:null})};
};
})();

/* ===== LUX ART · hand-built canvas sprites for the Websites by Ki arcade (games glow-up v4). Original drawings, no emoji, no logos, no people. ===== */
(()=>{
const DOC=document,TAU=Math.PI*2;
const dpr=()=>Math.min(2,window.devicePixelRatio||1);
const MEM=new Map();
function cache(key,w,h,fn){let c=MEM.get(key);if(c)return c;const d=dpr();c=DOC.createElement('canvas');c.width=Math.max(1,Math.ceil(w*d));c.height=Math.max(1,Math.ceil(h*d));const x=c.getContext('2d');x.scale(d,d);x.translate(w/2,h/2);fn(x,w,h);c._w=w;c._h=h;MEM.set(key,c);if(MEM.size>500)MEM.delete(MEM.keys().next().value);return c}
function blit(x,c,X,Y,rot,s){x.save();x.translate(X,Y);if(rot)x.rotate(rot);if(s&&s!==1)x.scale(s,s);x.drawImage(c,-c._w/2,-c._h/2,c._w,c._h);x.restore()}
function rgb(c){c=c.replace('#','');if(c.length===3)c=c.split('').map(z=>z+z).join('');const n=parseInt(c,16);return[n>>16&255,n>>8&255,n&255]}
function shade(c,k){const[r,g,b]=rgb(c),t=k<0?0:255,p=Math.abs(k);return'rgb('+Math.round(r+(t-r)*p)+','+Math.round(g+(t-g)*p)+','+Math.round(b+(t-b)*p)+')'}
function alpha(c,a){const[r,g,b]=rgb(c);return`rgba(${r},${g},${b},${a})`}
function rr(x,X,Y,w,h,r){r=Math.min(r,w/2,h/2);x.beginPath();x.moveTo(X+r,Y);x.arcTo(X+w,Y,X+w,Y+h,r);x.arcTo(X+w,Y+h,X,Y+h,r);x.arcTo(X,Y+h,X,Y,r);x.arcTo(X,Y,X+w,Y,r);x.closePath()}
function seeded(s){return()=>{s=(s*16807)%2147483647;return(s-1)/2147483646}}
function chrome(x,x0,y0,x1,y1){const g=x.createLinearGradient(x0,y0,x1,y1);g.addColorStop(0,'#fdfeff');g.addColorStop(.2,'#a7afbd');g.addColorStop(.42,'#ffffff');g.addColorStop(.52,'#5a6372');g.addColorStop(.78,'#e3e8f0');g.addColorStop(1,'#7d8696');return g}
function goldG(x,x0,y0,x1,y1){const g=x.createLinearGradient(x0,y0,x1,y1);g.addColorStop(0,'#fff6cf');g.addColorStop(.25,'#e8b93a');g.addColorStop(.5,'#fff1b0');g.addColorStop(.62,'#b07a12');g.addColorStop(.85,'#f3cf62');g.addColorStop(1,'#8a5a08');return g}
function softShadow(x,w,h,a,ox,oy){x.save();x.translate(ox||0,oy||0);x.scale(1,h/w);const g=x.createRadialGradient(0,0,0,0,0,w);g.addColorStop(0,`rgba(0,0,0,${a==null?.55:a})`);g.addColorStop(.6,`rgba(0,0,0,${(a==null?.55:a)*.45})`);g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.beginPath();x.arc(0,0,w,0,TAU);x.fill();x.restore()}
/* four-point glint */
function glint(x,s,a){x.save();x.globalAlpha*=a==null?1:a;x.globalCompositeOperation='lighter';const g=x.createRadialGradient(0,0,0,0,0,s*.5);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.25,'rgba(255,255,255,.55)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.beginPath();x.arc(0,0,s*.5,0,TAU);x.fill();
 x.fillStyle='#fff';x.beginPath();x.moveTo(0,-s);x.quadraticCurveTo(s*.06,-s*.06,s,0);x.quadraticCurveTo(s*.06,s*.06,0,s);x.quadraticCurveTo(-s*.06,s*.06,-s,0);x.quadraticCurveTo(-s*.06,-s*.06,0,-s);x.fill();x.restore()}
/* brilliant-cut gem, side view, centred */
function gem(x,s,col,o){o=o||{};const w=s*.5,top=-s*.32,gir=-s*.08,bot=s*.42,tw=w*.55;x.save();
 if(o.glow!==false){x.shadowColor=col;x.shadowBlur=s*.35}
 x.beginPath();x.moveTo(-tw,top);x.lineTo(tw,top);x.lineTo(w,gir);x.lineTo(0,bot);x.lineTo(-w,gir);x.closePath();x.fillStyle=shade(col,-.25);x.fill();x.shadowBlur=0;
 const F=(pts,c)=>{x.beginPath();x.moveTo(pts[0],pts[1]);for(let i=2;i<pts.length;i+=2)x.lineTo(pts[i],pts[i+1]);x.closePath();x.fillStyle=c;x.fill()};
 F([-tw,top,tw,top,tw*.62,gir-s*.05,-tw*.62,gir-s*.05],shade(col,.55));
 F([-tw,top,-tw*.62,gir-s*.05,-w,gir],shade(col,.15));F([tw,top,tw*.62,gir-s*.05,w,gir],shade(col,-.1));
 F([-tw*.62,gir-s*.05,tw*.62,gir-s*.05,w,gir,-w,gir],shade(col,.3));
 F([-w,gir,-w*.35,gir,0,bot],shade(col,.05));F([-w*.35,gir,0,gir,0,bot],shade(col,.4));F([0,gir,w*.35,gir,0,bot],shade(col,-.35));F([w*.35,gir,w,gir,0,bot],shade(col,-.15));
 x.strokeStyle='rgba(255,255,255,.55)';x.lineWidth=Math.max(.6,s*.015);x.beginPath();x.moveTo(-tw,top);x.lineTo(tw,top);x.lineTo(w,gir);x.lineTo(0,bot);x.lineTo(-w,gir);x.closePath();x.moveTo(-w,gir);x.lineTo(w,gir);x.stroke();
 x.restore();if(o.spark!==false){x.save();x.translate(-tw*.4,top+s*.04);glint(x,s*.28,.9);x.restore()}}
/* faceted round diamond seen from above (brilliant top) */
function diamondTop(x,s,col){col=col||'#dff6ff';const r=s/2;x.save();x.shadowColor=col;x.shadowBlur=s*.4;x.fillStyle=shade(col,-.2);x.beginPath();for(let i=0;i<8;i++){const a=i/8*TAU-Math.PI/8;x.lineTo(Math.cos(a)*r,Math.sin(a)*r)}x.closePath();x.fill();x.shadowBlur=0;
 for(let i=0;i<8;i++){const a0=i/8*TAU-Math.PI/8,a1=(i+1)/8*TAU-Math.PI/8;x.beginPath();x.moveTo(Math.cos(a0)*r,Math.sin(a0)*r);x.lineTo(Math.cos(a1)*r,Math.sin(a1)*r);x.lineTo(Math.cos((a0+a1)/2)*r*.5,Math.sin((a0+a1)/2)*r*.5);x.closePath();x.fillStyle=shade(col,(i%2?.45:-.15)+(i<4?.1:-.1));x.fill()}
 x.beginPath();for(let i=0;i<8;i++){const a=i/8*TAU;x.lineTo(Math.cos(a)*r*.5,Math.sin(a)*r*.5)}x.closePath();x.fillStyle=shade(col,.6);x.fill();x.strokeStyle='rgba(255,255,255,.6)';x.lineWidth=.8;x.stroke();x.restore();x.save();x.translate(-r*.3,-r*.3);glint(x,s*.35,.9);x.restore()}
/* top-down candy-painted lowrider slab: chrome, swangas, flake, pinstripes, glass reflections */
function slabBody(x,w,h,o){const P=o.paint||'#ff2f93',bw=w*.43,L=h/2;
 softShadow(x,bw*1.25,L*1.08,.6,w*.05,h*.03);
 if(o.under){x.save();x.globalCompositeOperation='lighter';const g=x.createRadialGradient(0,0,0,0,0,L*1.1);g.addColorStop(0,alpha(o.under,.55));g.addColorStop(1,alpha(o.under,0));x.fillStyle=g;x.scale(bw*1.5/L,1.05);x.beginPath();x.arc(0,0,L*1.1,0,TAU);x.fill();x.restore()}
 /* tyres */
 for(const yy of[-L*.56,L*.56])for(const s of[-1,1]){x.fillStyle='#0b0b10';rr(x,s>0?bw-w*.1:-bw-w*.02,yy-h*.085,w*.12,h*.17,w*.03);x.fill();x.fillStyle='rgba(255,255,255,.08)';x.fillRect(s>0?bw-w*.08:-bw,yy-h*.07,w*.02,h*.14)}
 /* body */
 const path=()=>{x.beginPath();x.moveTo(-bw*.72,-L);x.bezierCurveTo(-bw*.2,-L-h*.012,bw*.2,-L-h*.012,bw*.72,-L);x.quadraticCurveTo(bw,-L+h*.005,bw,-L+h*.1);x.bezierCurveTo(bw*1.02,-L+h*.3,bw*.97,L-h*.3,bw,L-h*.09);x.quadraticCurveTo(bw,L,bw*.7,L);x.bezierCurveTo(bw*.2,L+h*.01,-bw*.2,L+h*.01,-bw*.7,L);x.quadraticCurveTo(-bw,L,-bw,L-h*.09);x.bezierCurveTo(-bw*.97,L-h*.3,-bw*1.02,-L+h*.3,-bw,-L+h*.1);x.quadraticCurveTo(-bw,-L+h*.005,-bw*.72,-L);x.closePath()};
 path();let g=x.createLinearGradient(-bw,0,bw,0);g.addColorStop(0,shade(P,-.62));g.addColorStop(.12,shade(P,-.25));g.addColorStop(.3,P);g.addColorStop(.47,shade(P,.55));g.addColorStop(.53,shade(P,.42));g.addColorStop(.7,P);g.addColorStop(.88,shade(P,-.28));g.addColorStop(1,shade(P,-.65));x.fillStyle=g;x.fill();
 x.save();path();x.clip();g=x.createLinearGradient(0,-L,0,L);g.addColorStop(0,'rgba(255,255,255,.22)');g.addColorStop(.35,'rgba(255,255,255,0)');g.addColorStop(.75,'rgba(0,0,0,.05)');g.addColorStop(1,'rgba(0,0,0,.3)');x.fillStyle=g;x.fillRect(-bw,-L,bw*2,h);
 const rnd=seeded(7);for(let i=0;i<Math.round(w*h/40);i++){x.fillStyle=`rgba(255,255,255,${(rnd()*.55).toFixed(2)})`;const s=rnd()*1.1+.3;x.fillRect((rnd()*2-1)*bw,(rnd()*2-1)*L,s,s)}
 /* hood crease + pinstripes */
 x.strokeStyle='rgba(255,255,255,.45)';x.lineWidth=1;x.beginPath();x.moveTo(0,-L+h*.03);x.lineTo(0,-L+h*.27);x.stroke();
 x.strokeStyle=o.stripe||'#ffd77a';x.lineWidth=.9;x.globalAlpha=.9;for(const s of[-1,1]){x.beginPath();x.moveTo(s*bw*.12,-L+h*.06);x.bezierCurveTo(s*bw*.55,-L+h*.08,s*bw*.6,-L+h*.18,s*bw*.3,-L+h*.22);x.bezierCurveTo(s*bw*.12,-L+h*.24,s*bw*.18,-L+h*.15,s*bw*.34,-L+h*.16);x.stroke();
  x.beginPath();x.moveTo(s*bw*.15,L-h*.05);x.bezierCurveTo(s*bw*.6,L-h*.06,s*bw*.55,L-h*.15,s*bw*.3,L-h*.16);x.stroke()}x.globalAlpha=1;
 /* side chrome trim */
 x.fillStyle=chrome(x,-bw,0,bw,0);for(const s of[-1,1]){x.fillRect(s>0?bw-w*.045:-bw+w*.02,-L+h*.22,w*.025,h*.5)}
 x.restore();
 /* glass + roof */
 const wy0=-L+h*.3,wy1=-L+h*.43,ry1=L-h*.3,rw0=bw*.82,rw1=bw*.7;
 g=x.createLinearGradient(0,wy0,0,wy1);g.addColorStop(0,'#05060c');g.addColorStop(1,'#232a44');x.fillStyle=g;x.beginPath();x.moveTo(-rw0,wy0);x.lineTo(rw0,wy0);x.lineTo(rw1,wy1);x.lineTo(-rw1,wy1);x.closePath();x.fill();
 x.save();x.clip();x.globalCompositeOperation='lighter';x.fillStyle='rgba(190,220,255,.28)';x.beginPath();x.moveTo(-rw0*.7,wy0);x.lineTo(-rw0*.25,wy0);x.lineTo(-rw1*.55,wy1);x.lineTo(-rw1*.95,wy1);x.closePath();x.fill();x.fillStyle=alpha(o.neon||P,.25);x.fillRect(rw0*.2,wy0,rw0*.15,wy1-wy0);x.restore();
 const roofC=o.roof||shade(P,-.12);g=x.createLinearGradient(-rw1,0,rw1,0);g.addColorStop(0,shade(roofC,-.45));g.addColorStop(.35,roofC);g.addColorStop(.5,shade(roofC,.35));g.addColorStop(.65,roofC);g.addColorStop(1,shade(roofC,-.45));x.fillStyle=g;rr(x,-rw1,wy1,rw1*2,ry1-wy1,w*.08);x.fill();
 x.strokeStyle=chrome(x,-rw1,0,rw1,0);x.lineWidth=1.3;rr(x,-rw1,wy1,rw1*2,ry1-wy1,w*.08);x.stroke();
 if(o.landau){x.fillStyle='rgba(255,255,255,.12)';for(let i=0;i<5;i++)x.fillRect(-rw1*.8,wy1+(ry1-wy1)*(.15+i*.16),rw1*1.6,.6)}
 x.fillStyle='rgba(255,255,255,.18)';x.beginPath();x.ellipse(-rw1*.35,wy1+(ry1-wy1)*.35,rw1*.25,(ry1-wy1)*.3,-.2,0,TAU);x.fill();
 g=x.createLinearGradient(0,ry1,0,ry1+h*.08);g.addColorStop(0,'#1d2238');g.addColorStop(1,'#04050a');x.fillStyle=g;x.beginPath();x.moveTo(-rw1,ry1);x.lineTo(rw1,ry1);x.lineTo(rw1*.88,ry1+h*.08);x.lineTo(-rw1*.88,ry1+h*.08);x.closePath();x.fill();
 /* mirrors */
 for(const s of[-1,1]){x.fillStyle=chrome(x,s*bw,wy1-4,s*bw*1.2,wy1+4);x.beginPath();x.ellipse(s*(bw+w*.05),wy1-h*.01,w*.06,h*.018,0,0,TAU);x.fill()}
 /* continental kit: chrome-ringed spare behind the trunk */
 if(o.conti!==false){const cy=L+h*.035,cr=bw*.3;x.fillStyle='#0c0c12';x.beginPath();x.ellipse(0,cy,cr,cr*.55,0,0,TAU);x.fill();x.lineWidth=cr*.28;x.strokeStyle=chrome(x,-cr,cy,cr,cy);x.beginPath();x.ellipse(0,cy,cr*.78,cr*.42,0,0,TAU);x.stroke();x.fillStyle=o.stripe||'#ffd77a';x.beginPath();x.ellipse(0,cy,cr*.18,cr*.1,0,0,TAU);x.fill()}
 /* bumpers + grille */
 x.fillStyle=chrome(x,0,-L-h*.02,0,-L+h*.025);rr(x,-bw*.86,-L-h*.018,bw*1.72,h*.035,h*.017);x.fill();
 x.fillStyle=chrome(x,0,L-h*.015,0,L+h*.025);rr(x,-bw*.84,L-h*.014,bw*1.68,h*.032,h*.016);x.fill();
 x.fillStyle='rgba(20,20,28,.85)';x.fillRect(-bw*.4,-L+h*.02,bw*.8,h*.025);x.fillStyle=chrome(x,-bw*.4,0,bw*.4,0);for(let i=0;i<7;i++)x.fillRect(-bw*.38+i*bw*.125,-L+h*.022,bw*.03,h*.021);
 /* lamps */
 for(const s of[-1,1]){x.fillStyle='#fffbe8';rr(x,s>0?bw*.55:-bw*.85,-L+h*.012,bw*.3,h*.02,3);x.fill();x.fillStyle='#ff1e3c';rr(x,s>0?bw*.52:-bw*.82,L-h*.03,bw*.3,h*.022,3);x.fill()}
 /* hood specular */
 x.save();x.globalCompositeOperation='lighter';g=x.createRadialGradient(-bw*.3,-L+h*.15,0,-bw*.3,-L+h*.15,bw*.6);g.addColorStop(0,'rgba(255,255,255,.35)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(-bw,-L,bw*2,h*.35);x.restore()}
function slab(x,w,h,o){o=o||{};const key='slab|'+Math.round(w)+'|'+Math.round(h)+'|'+(o.paint||'')+(o.roof||'')+(o.under||'')+(o.landau?1:0);
 const pad=Math.max(w,h)*.25,c=cache(key,w+pad*2,h+pad,(cx)=>slabBody(cx,w,h,o));x.drawImage(c,-c._w/2,-c._h/2,c._w,c._h);
 /* live swangas: chrome elbows poking from the rims, spinning stripes */
 const bw=w*.43,L=h/2,t=o.t||0;for(const yy of[-L*.56,L*.56])for(const s of[-1,1]){x.save();x.translate(s*(bw+w*.02),yy);const len=w*.2,r=h*.045;
  const g=x.createLinearGradient(0,-r,0,r);g.addColorStop(0,'#ffffff');g.addColorStop(.3,'#b9c1cf');g.addColorStop(.55,'#ffffff');g.addColorStop(.75,'#5a6372');g.addColorStop(1,'#d9dfe8');x.fillStyle=g;
  x.beginPath();x.moveTo(0,-r);x.lineTo(s*len,-r*.25);x.lineTo(s*len,r*.25);x.lineTo(0,r);x.closePath();x.fill();
  x.fillStyle='rgba(30,34,44,.55)';const ph=((t*14)%1);for(let k=0;k<3;k++){const p=(k+ph)/3;x.fillRect(s*len*p-0.6,-r*(1-p*.75),1.2,r*(1-p*.75)*2)}
  x.fillStyle=o.cap||'#ffd77a';x.beginPath();x.arc(s*len,0,r*.3,0,TAU);x.fill();x.restore()}
 if(o.lights){x.save();x.globalCompositeOperation='lighter';for(const s of[-1,1]){const g=x.createLinearGradient(0,-L,0,-L-h*.75);g.addColorStop(0,'rgba(255,244,214,.26)');g.addColorStop(.5,'rgba(255,214,236,.08)');g.addColorStop(1,'rgba(255,214,236,0)');x.fillStyle=g;x.beginPath();x.moveTo(s*bw*.55,-L);x.lineTo(s*bw*.85,-L);x.lineTo(s*bw*1.6,-L-h*.75);x.lineTo(s*bw*-.1,-L-h*.75);x.closePath();x.fill()}x.restore()}}
/* top-down modern traffic car (same direction, tail lights facing the player) */
function trafficBody(x,w,h,o){const P=o.paint||'#7fd7ff',bw=w*.44,L=h/2,suv=o.type==='suv',cp=o.type==='coupe';
 softShadow(x,bw*1.2,L*1.05,.55,w*.05,h*.03);
 for(const yy of[-L*.55,L*.55])for(const s of[-1,1]){x.fillStyle='#08080c';rr(x,s>0?bw-w*.08:-bw-w*.02,yy-h*.08,w*.1,h*.16,w*.03);x.fill()}
 const path=()=>{rr(x,-bw,-L,bw*2,h,cp?w*.3:suv?w*.12:w*.22)};
 path();let g=x.createLinearGradient(-bw,0,bw,0);g.addColorStop(0,shade(P,-.6));g.addColorStop(.18,shade(P,-.15));g.addColorStop(.45,shade(P,.45));g.addColorStop(.55,shade(P,.3));g.addColorStop(.82,shade(P,-.15));g.addColorStop(1,shade(P,-.6));x.fillStyle=g;x.fill();
 x.save();path();x.clip();g=x.createLinearGradient(0,-L,0,L);g.addColorStop(0,'rgba(255,255,255,.2)');g.addColorStop(.5,'rgba(255,255,255,0)');g.addColorStop(1,'rgba(0,0,0,.3)');x.fillStyle=g;x.fillRect(-bw,-L,bw*2,h);x.restore();
 const a=-L+h*(suv?.2:.28),b=L-h*(suv?.12:.24),rw=bw*.8;
 g=x.createLinearGradient(0,a,0,b);g.addColorStop(0,'#0b0f1c');g.addColorStop(.5,'#1b2236');g.addColorStop(1,'#07090f');x.fillStyle=g;rr(x,-rw,a,rw*2,b-a,w*.1);x.fill();
 x.fillStyle=suv?shade(P,-.35):shade(P,-.05);rr(x,-rw*.86,a+(b-a)*.22,rw*1.72,(b-a)*.56,w*.08);x.fill();
 if(suv){x.fillStyle=chrome(x,-rw,0,rw,0);x.fillRect(-rw*.7,a+(b-a)*.25,1.4,(b-a)*.5);x.fillRect(rw*.7-1.4,a+(b-a)*.25,1.4,(b-a)*.5)}
 x.save();x.globalCompositeOperation='lighter';x.fillStyle='rgba(200,225,255,.22)';x.beginPath();x.moveTo(-rw*.6,a);x.lineTo(-rw*.1,a);x.lineTo(-rw*.5,a+(b-a)*.2);x.lineTo(-rw*.95,a+(b-a)*.2);x.closePath();x.fill();x.restore();
 for(const s of[-1,1]){x.fillStyle=shade(P,-.4);x.beginPath();x.ellipse(s*(bw+w*.03),a+h*.02,w*.05,h*.015,0,0,TAU);x.fill()}
 for(const s of[-1,1]){x.fillStyle='#e9f3ff';rr(x,s>0?bw*.5:-bw*.9,-L+h*.01,bw*.4,h*.018,2);x.fill()}
 x.fillStyle='#2a0006';rr(x,-bw*.92,L-h*.035,bw*1.84,h*.026,3);x.fill();
 for(const s of[-1,1]){x.fillStyle='#ff2340';rr(x,s>0?bw*.45:-bw*.88,L-h*.033,bw*.43,h*.022,3);x.fill()}}
function traffic(x,w,h,o){o=o||{};const pad=Math.max(w,h)*.2,c=cache('tr|'+Math.round(w)+'|'+Math.round(h)+'|'+o.paint+'|'+o.type,w+pad*2,h+pad,(cx)=>trafficBody(cx,w,h,o));x.drawImage(c,-c._w/2,-c._h/2,c._w,c._h);
 const bw=w*.44,L=h/2;x.save();x.globalCompositeOperation='lighter';for(const s of[-1,1]){const g=x.createRadialGradient(s*bw*.6,L-h*.02,0,s*bw*.6,L,h*.2);g.addColorStop(0,'rgba(255,40,70,.6)');g.addColorStop(1,'rgba(255,40,70,0)');x.fillStyle=g;x.beginPath();x.arc(s*bw*.6,L,h*.2,0,TAU);x.fill()}x.restore()}
/* reflective construction barrel, seen from above */
function barrel(x,s){const c=cache('barrel|'+Math.round(s),s*1.6,s*1.6,(x)=>{const r=s/2;softShadow(x,r*1.15,r*1.15,.55,r*.12,r*.15);
 const rings=['#ff6a13','#f4f4f2','#ff6a13','#f4f4f2','#e2540a'];for(let i=0;i<rings.length;i++){const rr2=r*(1-i*.17);const g=x.createRadialGradient(-rr2*.35,-rr2*.35,rr2*.1,0,0,rr2);g.addColorStop(0,shade(rings[i].length===7?rings[i]:'#ffffff',.35));g.addColorStop(1,shade(rings[i],-.3));x.fillStyle=g;x.beginPath();x.arc(0,0,rr2,0,TAU);x.fill()}
 x.fillStyle='#1a1a1e';x.beginPath();x.arc(0,0,r*.18,0,TAU);x.fill();x.fillStyle='#ffe066';x.beginPath();x.arc(0,0,r*.1,0,TAU);x.fill();
 x.globalCompositeOperation='lighter';x.fillStyle='rgba(255,255,255,.35)';x.beginPath();x.ellipse(-r*.35,-r*.4,r*.28,r*.12,-.7,0,TAU);x.fill()});x.drawImage(c,-c._w/2,-c._h/2,c._w,c._h)}
/* premium lotus: three petal layers, veins, gold stamens */
function lotusBody(x,s,o){const deep=o.deep||'#c2125f',mid=o.mid||'#ff5fae',tip=o.tip||'#fff3fa';
 const petal=(a,len,wid,dy,dark)=>{x.save();x.translate(0,dy);x.rotate(a);const g=x.createLinearGradient(0,s*.05,0,-len);g.addColorStop(0,dark?shade(deep,-.25):deep);g.addColorStop(.55,mid);g.addColorStop(1,tip);x.fillStyle=g;x.beginPath();x.moveTo(0,s*.06);x.bezierCurveTo(wid*1.05,-len*.15,wid*.8,-len*.78,0,-len);x.bezierCurveTo(-wid*.8,-len*.78,-wid*1.05,-len*.15,0,s*.06);x.fill();
  x.strokeStyle='rgba(255,255,255,.35)';x.lineWidth=Math.max(.5,s*.008);x.beginPath();x.moveTo(0,s*.02);x.quadraticCurveTo(wid*.08,-len*.5,0,-len*.9);x.stroke();
  x.strokeStyle=alpha('#000000',.18);x.beginPath();x.moveTo(wid*.3,-len*.1);x.quadraticCurveTo(wid*.45,-len*.5,wid*.15,-len*.85);x.stroke();x.restore()};
 x.save();x.shadowColor=mid;x.shadowBlur=s*.25;
 [-1.45,1.45,-1.05,1.05].forEach(a=>petal(a,s*.36,s*.13,s*.1,1));x.shadowBlur=0;
 [-.62,.62].forEach(a=>petal(a,s*.44,s*.15,s*.08));[-.25,.25].forEach(a=>petal(a,s*.48,s*.15,s*.06));petal(0,s*.5,s*.16,s*.05);
 const g=x.createRadialGradient(0,s*.04,0,0,s*.04,s*.11);g.addColorStop(0,'#fff6c8');g.addColorStop(.6,'#ffcc4d');g.addColorStop(1,'rgba(255,170,40,0)');x.fillStyle=g;x.beginPath();x.arc(0,s*.04,s*.11,0,TAU);x.fill();
 x.fillStyle='#ffe58a';for(let i=0;i<7;i++){const a=-Math.PI*.9+i*Math.PI*.8/6;x.beginPath();x.arc(Math.cos(a)*s*.07,s*.04+Math.sin(a)*s*.05,s*.012,0,TAU);x.fill()}
 x.restore();x.save();x.translate(s*.12,-s*.3);glint(x,s*.12,.85);x.restore()}
function lotus(x,s,o){o=o||{};const c=cache('lotus|'+Math.round(s)+(o.mid||''),s*1.3,s*1.3,(cx)=>{cx.translate(0,s*.12);lotusBody(cx,s,o)});x.drawImage(c,-c._w/2,-c._h/2,c._w,c._h)}
/* diamond ring: platinum band, prongs, brilliant stone */
function ringArt(x,s,col){const c=cache('ring|'+Math.round(s)+(col||''),s*1.3,s*1.4,(x)=>{x.translate(0,s*.12);x.save();x.lineWidth=s*.075;x.strokeStyle=chrome(x,-s*.3,0,s*.3,0);x.beginPath();x.ellipse(0,s*.12,s*.3,s*.26,0,0,TAU);x.stroke();
 x.lineWidth=s*.02;x.strokeStyle='rgba(255,255,255,.7)';x.beginPath();x.ellipse(0,s*.12,s*.31,s*.27,0,Math.PI*1.1,Math.PI*1.6);x.stroke();x.restore();
 x.fillStyle=chrome(x,-s*.1,0,s*.1,0);x.beginPath();x.moveTo(-s*.12,-s*.1);x.lineTo(s*.12,-s*.1);x.lineTo(s*.06,-s*.15);x.lineTo(-s*.06,-s*.15);x.closePath();x.fill();
 x.save();x.translate(0,-s*.29);gem(x,s*.42,col||'#ffd3ea');x.restore();
 x.fillStyle='#eef2f8';[-1,1].forEach(k=>{x.beginPath();x.arc(k*s*.15,-s*.33,s*.022,0,TAU);x.fill()})});x.drawImage(c,-c._w/2,-c._h/2,c._w,c._h)}
/* tufted leather (album casket satin): diamond tufts + chrome buttons */
function tufted(x,X,Y,w,h,col,o){o=o||{};x.save();rr(x,X,Y,w,h,o.r==null?6:o.r);x.clip();let g=x.createLinearGradient(0,Y,0,Y+h);g.addColorStop(0,shade(col,.35));g.addColorStop(.5,col);g.addColorStop(1,shade(col,-.4));x.fillStyle=g;x.fillRect(X,Y,w,h);
 const cell=Math.max(10,h*.9);for(let i=-1;i<=w/cell+1;i++){const cx=X+i*cell+((o.off||0)%cell);const cy=Y+h/2;
  const gg=x.createRadialGradient(cx,cy-h*.2,1,cx,cy,cell*.7);gg.addColorStop(0,'rgba(255,255,255,.28)');gg.addColorStop(.6,'rgba(255,255,255,0)');gg.addColorStop(1,'rgba(0,0,0,.28)');x.fillStyle=gg;x.beginPath();x.moveTo(cx,cy-h*.62);x.lineTo(cx+cell/2,cy);x.lineTo(cx,cy+h*.62);x.lineTo(cx-cell/2,cy);x.closePath();x.fill();
  x.strokeStyle='rgba(60,0,25,.35)';x.lineWidth=1;x.stroke()}
 for(let i=0;i<=w/cell+1;i++){const bx=X+cell/2+i*cell+((o.off||0)%cell)-cell/2,by=Y+h/2;if(bx<X-2||bx>X+w+2)continue;x.fillStyle=chrome(x,bx-2,by-2,bx+2,by+2);x.beginPath();x.arc(bx,by,Math.max(1.6,h*.1),0,TAU);x.fill()}
 x.restore();x.save();rr(x,X+.5,Y+.5,w-1,h-1,o.r==null?6:o.r);x.strokeStyle='rgba(255,255,255,.35)';x.lineWidth=1;x.stroke();x.restore()}
/* glossy candy brick (lacquer + specular) */
function candyBrick(x,X,Y,w,h,col,o){o=o||{};x.save();if(o.glow){x.shadowColor=col;x.shadowBlur=o.glow}const g=x.createLinearGradient(0,Y,0,Y+h);g.addColorStop(0,shade(col,.5));g.addColorStop(.35,col);g.addColorStop(1,shade(col,-.45));x.fillStyle=g;rr(x,X,Y,w,h,Math.min(7,h*.4));x.fill();x.shadowBlur=0;
 x.fillStyle='rgba(255,255,255,.42)';rr(x,X+3,Y+2,w-6,h*.32,h*.16);x.fill();x.strokeStyle='rgba(255,255,255,.3)';x.lineWidth=1;rr(x,X+.5,Y+.5,w-1,h-1,Math.min(7,h*.4));x.stroke();x.restore()}
/* blurred real-cover backdrop drawn into a canvas (image already pre-blurred on disk) */
const IMG={};function img(src){if(!src)return null;let i=IMG[src];if(!i){i=new Image();i.decoding='async';i.src=src;IMG[src]=i}return i.complete&&i.naturalWidth?i:null}
function coverBg(x,W,H,src,o){o=o||{};const i=img(src);if(!i)return false;const s=Math.max(W/i.naturalWidth,H/i.naturalHeight)*(o.zoom||1.12),t=o.t||0;const dw=i.naturalWidth*s,dh=i.naturalHeight*s;x.drawImage(i,(W-dw)/2+Math.sin(t*.13)*W*.03,(H-dh)/2+(o.scrollY||0)%1+Math.cos(t*.11)*H*.02,dw,dh);
 if(o.dark!==0){const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,`rgba(0,0,0,${o.top==null?.35:o.top})`);g.addColorStop(1,`rgba(0,0,0,${o.dark==null?.6:o.dark})`);x.fillStyle=g;x.fillRect(0,0,W,H)}return true}
window.LUX={cache,blit,shade,alpha,rr,chrome,goldG,softShadow,glint,gem,diamondTop,slab,traffic,barrel,lotus,ring:ringArt,tufted,candyBrick,img,coverBg,seeded};
})();
