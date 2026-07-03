import{c as m,j as s,B as r,p as o,a as d}from"./index-DuqKeQAc.js";/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const h=m("ChevronLeft",[["path",{d:"m15 18-6-6 6-6",key:"1wnfg3"}]]);/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const v=m("Tag",[["path",{d:"M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z",key:"vktsd0"}],["circle",{cx:"7.5",cy:"7.5",r:".5",fill:"currentColor",key:"kqv944"}]]);function f({currentPage:a,totalPages:e,onPageChange:l,className:x}){const c=[];let n=Math.max(1,a-Math.floor(2.5));const t=Math.min(e,n+5-1);t-n+1<5&&(n=Math.max(1,t-5+1));for(let i=n;i<=t;i++)c.push(i);return s.jsxs("nav",{className:d("flex items-center justify-center gap-1",x),"aria-label":"Pagination",children:[s.jsx(r,{variant:"outline",size:"sm",onClick:()=>l(a-1),disabled:a===1,"aria-label":"Previous page",children:s.jsx(h,{className:"h-4 w-4"})}),n>1&&s.jsxs(s.Fragment,{children:[s.jsx(r,{variant:"ghost",size:"sm",onClick:()=>l(1),className:"min-w-[40px]",children:"1"}),n>2&&s.jsx("span",{className:"px-2 text-foreground-muted",children:"..."})]}),c.map(i=>s.jsx(r,{variant:i===a?"primary":"ghost",size:"sm",onClick:()=>l(i),className:"min-w-[40px]","aria-current":i===a?"page":void 0,children:i},i)),t<e&&s.jsxs(s.Fragment,{children:[t<e-1&&s.jsx("span",{className:"px-2 text-foreground-muted",children:"..."}),s.jsx(r,{variant:"ghost",size:"sm",onClick:()=>l(e),className:"min-w-[40px]",children:e})]}),s.jsx(r,{variant:"outline",size:"sm",onClick:()=>l(a+1),disabled:a===e,"aria-label":"Next page",children:s.jsx(o,{className:"h-4 w-4"})})]})}export{f as P,v as T};
