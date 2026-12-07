import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import {fileURLToPath} from 'node:url';
const root=path.dirname(fileURLToPath(import.meta.url));
const read=p=>fs.readFileSync(path.join(root,p),'utf8');
const write=(p,s)=>{const f=path.join(root,p);fs.mkdirSync(path.dirname(f),{recursive:true});fs.writeFileSync(f,s)};
const P=JSON.parse(read('src/project-order.json')).map(id=>JSON.parse(read(`src/projects/${id}.json`)));
const runtime=read('src/runtime.js');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const elements=new Map();const get=id=>{if(!elements.has(id))elements.set(id,{innerHTML:'',querySelectorAll:()=>[]});return elements.get(id)};
get('data').textContent=JSON.stringify(P);
const ctx=vm.createContext({document:{getElementById:get},console});
vm.runInContext(runtime,ctx);
const links=s=>s.replace(/href="(#(?:home|design|automation|contact))"/g,'href="/$1"');
const dataTag=items=>`<script id="data" type="application/json">${JSON.stringify(items).replace(/</g,'\\u003c')}</script>`;
const site=process.env.SITE_URL?.replace(/\/$/,'');
if(site && !/^https:\/\/[^/]+$/.test(site))throw new Error('SITE_URL must be an HTTPS origin without a path.');
function page({title,desc,body,items,project,url}){
 const chrome=read('src/header.html');
 return `<!doctype html>\n<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><base href="/"><title>${esc(title)}</title><meta name="description" content="${esc(desc)}"><meta name="robots" content="index,follow">${site?`<link rel="canonical" href="${esc(site+url)}">`:''}<link rel="stylesheet" href="/styles.css"></head><body${project?` data-project="${esc(project)}"`:''}>${project?links(chrome):chrome}<main class="wrap">${body}</main>${read('src/footer.html')}${read('src/dialog.html')}${dataTag(items)}<script defer src="/script.js"></script></body></html>`;
}
let home=read('src/home.html');
for(const cat of ['design','automation']){const cards=vm.runInContext(`renderCards(${JSON.stringify(cat)})`,ctx);const re=new RegExp(`(<div[^>]*id="${cat}grid"[^>]*>)</div>`);if(!re.test(home))throw new Error('Home grid missing: '+cat);home=home.replace(re,(_,a)=>a+cards+'</div>');}
write('public/index.html',page({title:'Jane. — Web & Product Design | AI Automation',desc:'Jane — Web & Product Designer and AI Automation Specialist. Selected B2B websites, SaaS product design, AI workflows and CRM integrations.',body:home,items:P,url:'/'}));
for(const p of P){vm.runInContext(`render(P.find(p=>p.id===${JSON.stringify(p.id)}))`,ctx);const content=get('caseview').innerHTML;if(!content.includes('<h1>'))throw new Error('Missing case: '+p.id);write(`public/projects/${p.id}/index.html`,page({title:`${p.title} | Jane.`,desc:p.body,body:`<div id="caseview">${links(content)}</div>`,items:P,project:p.id,url:`/projects/${p.id}/`}));}
write('public/styles.css',read('src/styles.css'));write('public/script.js',runtime);
write('public/robots.txt',`User-agent: *\nAllow: /\n${site?`Sitemap: ${site}/sitemap.xml\n`:''}`);
if(site){write('public/sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${['/',...P.map(p=>`/projects/${p.id}/`)].map(u=>`<url><loc>${esc(site+u)}</loc></url>`).join('')}</urlset>\n`)}else{fs.rmSync(path.join(root,'public/sitemap.xml'),{force:true})}
for(const p of P)for(const m of JSON.stringify(p).matchAll(/assets\/[a-f0-9]+\.[a-z]+/g)){if(!fs.existsSync(path.join(root,'public',m[0])))throw new Error('Missing asset: '+m[0]);}
console.log(`Built homepage and ${P.length} case studies.`);
