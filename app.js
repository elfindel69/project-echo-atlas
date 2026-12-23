const appScript=document.currentScript.src;
const colors={Alliance:'#65c5e9',Coalition:'#efbc75',Entente:'#80d0b3',Pacte:'#b9a1e3',Syndicat:'#e37da1'};
const labels={Pacte:'Pact',Syndicat:'Syndicate'};
const grid=document.querySelector('#nation-grid');
const count=document.querySelector('#result-count');
const empty=document.querySelector('#no-results');
const search=document.querySelector('#nation-search');
let nations=[];let bloc='All';let pendingCardAnchor=location.hash==='#ossarion-card';
function el(tag,className,text){const node=document.createElement(tag);if(className)node.className=className;if(text!==undefined)node.textContent=text;return node}
function fact(label,value){const div=el('div');div.append(el('span','',label),el('b','',value));return div}
function card(n){
 const article=el('article','nation-card');article.style.setProperty('--bloc',colors[n.bloc]);
 const dossier=n.sourceName==='Ossarion'?{href:'ossarion.html',id:'ossarion-card',label:'Ossarion — open the Ossar Empire dossier',cta:'Explore the Ossar Empire dossier →'}:n.sourceName==='TF'?{href:'terran-federation.html',id:'terran-federation-card',label:'Terran Federation — open the country dossier',cta:'Explore the Terran Federation dossier →'}:n.sourceName==='Keitheas'?{href:'keitheas.html',id:'keitheas-card',label:'Keitheas — open the republic dossier',cta:'Explore the Keitheas dossier →'}:n.sourceName==='Thrandingar'?{href:'thrandingar.html',id:'thrandingar-card',label:'Thrandingar — open the kingdom dossier',cta:'Explore the Thrandingar dossier →'}:n.sourceName==='Fleocia'?{href:'fleocia.html',id:'fleocia-card',label:'Fleocia — open the duchy dossier',cta:'Explore the Fleocia dossier →'}:n.sourceName==='Krasnodar'?{href:'krasnodar.html',id:'krasnodar-card',label:'Krasnodar — open the kingdom dossier',cta:'Explore the Krasnodar dossier →'}:null;
 if(dossier){article.id=dossier.id;article.classList.add('linked-card')}
 const body=dossier?el('a','nation-card-action'):article;
 if(dossier){body.href=dossier.href;body.setAttribute('aria-label',dossier.label)}
 const top=el('div','card-top');const title=el('div');title.append(el('span','bloc-tag',labels[n.bloc]||n.bloc),el('h3','',n.name));top.append(title,el('span','tier',n.tier));
 body.append(top,el('p','',n.description));const facts=el('div','facts');facts.append(fact('People',n.people),fact('Population',n.population==='Under review'?n.population:`${n.estimate?'†':'≈'} ${n.population}`),fact('Leader',n.leader),fact('Sector',n.sector));body.append(facts);
 if(dossier){body.append(el('span','country-card-link',dossier.cta));article.append(body)}
 return article
}
function render(){const query=search.value.trim().toLocaleLowerCase();const selected=nations.filter(n=>(bloc==='All'||n.bloc===bloc)&&[n.name,n.people,n.leader,n.description,n.sourceName].join(' ').toLocaleLowerCase().includes(query));grid.replaceChildren(...selected.map(card));count.textContent=`${selected.length} ${selected.length===1?'state':'states'}`;empty.hidden=selected.length!==0;if(pendingCardAnchor){requestAnimationFrame(()=>{const target=document.querySelector('#ossarion-card .nation-card-action');if(target){pendingCardAnchor=false;target.focus({preventScroll:true});target.scrollIntoView({block:'center',behavior:'instant'})}})}}
if(grid){document.querySelectorAll('[data-bloc]').forEach(button=>button.addEventListener('click',()=>{bloc=button.dataset.bloc;document.querySelectorAll('[data-bloc]').forEach(b=>{const selected=b===button;b.classList.toggle('selected',selected);b.setAttribute('aria-pressed',String(selected))});render()}));search.addEventListener('input',render);
fetch('nations.json').then(response=>{if(!response.ok)throw Error('Data unavailable');return response.json()}).then(data=>{nations=data;render()}).catch(()=>{count.textContent='Nation index unavailable';empty.textContent='The nation index could not be loaded. Please try again when online.';empty.hidden=false});}
if('serviceWorker' in navigator)window.addEventListener('load',()=>navigator.serviceWorker.register(new URL('sw.js',appScript)).catch(()=>{}));
