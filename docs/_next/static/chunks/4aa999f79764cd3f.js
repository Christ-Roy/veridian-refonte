(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,8327,e=>{"use strict";var t=e.i(43476),n=e.i(86427),i=e.i(71645),a=e.i(37806),r=e.i(47414);function o(e){let t=(0,r.useConstant)(()=>(0,n.motionValue)(e)),{isStatic:o}=(0,i.useContext)(a.MotionConfigContext);if(o){let[,n]=(0,i.useState)(e);(0,i.useEffect)(()=>t.on("change",n),[])}return t}var s=e.i(46932),c=e.i(83411),l=e.i(87022),u=e.i(74008);function p(e,...t){var n,i;let a,r,s=e.length;return n=t.filter(c.isMotionValue),a=o((i=function(){let n="";for(let i=0;i<s;i++){n+=e[i];let a=t[i];a&&(n+=(0,c.isMotionValue)(a)?a.get():a)}return n})()),(r=()=>a.set(i()))(),(0,u.useIsomorphicLayoutEffect)(()=>{let e=()=>l.frame.preRender(r,!1,!0),t=n.map(t=>t.on("change",e));return()=>{t.forEach(e=>e()),(0,l.cancelFrame)(r)}}),a}e.s(["BackgroundDots",0,({children:e})=>{let n=o(0),i=o(0),a=e=>({backgroundImage:`radial-gradient(circle, ${e} 1px, transparent 1px)`,backgroundSize:"16px 16px"});return(0,t.jsxs)("div",{className:"relative min-h-screen w-full group",onMouseMove:function({currentTarget:e,clientX:t,clientY:a}){if(!e)return;let{left:r,top:o}=e.getBoundingClientRect();n.set(t-r),i.set(a-o)},children:[(0,t.jsx)("div",{className:"fixed inset-0 pointer-events-none opacity-70 z-0",style:a("rgb(212 212 212)")}),(0,t.jsx)("div",{className:"fixed inset-0 dark:opacity-70 opacity-0 pointer-events-none z-0",style:a("rgb(38 38 38)")}),(0,t.jsx)(s.motion.div,{className:"pointer-events-none fixed inset-0 opacity-0 transition duration-300 group-hover:opacity-100 z-0",style:{...a("rgb(132 204 22)"),WebkitMaskImage:p`
            radial-gradient(
              200px circle at ${n}px ${i}px,
              black 0%,
              transparent 100%
            )
          `,maskImage:p`
            radial-gradient(
              200px circle at ${n}px ${i}px,
              black 0%,
              transparent 100%
            )
          `}}),(0,t.jsx)("div",{className:"relative z-10",children:e})]})}],8327)}]);