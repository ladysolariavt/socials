// Cambia el nombre y añade tus enlaces reales aquí.
const nombre = 'Lady Solaria';
const redes = [
 ['Twitch','Directos y buenos momentos','#bd94ff','M4 2h18v13l-6 6h-5l-3 3v-3H4V2zm2 2v15h4v2l2-2h4l4-4V4H6zm5 3h2v6h-2zm5 0h2v6h-2z','https://www.twitch.tv/ladysolariavt'],
 ['YouTube','Vídeos y mejores clips','#ff9aa9','M21 5c-2-1-16-1-18 0-2 1-2 13 0 14 2 1 16 1 18 0 2-1 2-13 0-14zM10 8l6 4-6 4z','https://www.youtube.com/@ladysolariavt'],
 ['TikTok','Pequeños momentos','#a6f5ee','M14 2h4c0 3 2 5 5 5v4c-2 0-4-1-5-2v8a7 7 0 1 1-7-7v4a3 3 0 1 0 3 3z','https://www.tiktok.com/@ladysolariavt'],
 ['X / Twitter','Noticias y pensamientos','#e6dbff','M3 3h5l5 7 6-7h2l-7 9 8 9h-5l-6-7-6 7H3l7-9zm4 2H6l12 14h1z','https://x.com/LadySolaria_'],
 ['Discord','Nuestro pequeño universo','#aab4ff','M7 4l3-1 1 2h2l1-2 3 1c3 3 5 7 5 13l-5 3-2-3 2-1c-3 2-7 2-10 0l2 1-2 3-5-3c0-6 2-10 5-13zm1 6a2 2 0 1 0 0 4 2 2 0 0 0 0-4zm8 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4z','https://discord.gg/AhUdq5Heh5']
];
document.querySelector('h1').firstChild.textContent=nombre+' ';document.title=nombre+' • Mis redes';
for(const [name,desc,color,path,url] of redes){const a=document.createElement('a');a.className='social';a.href=url||'#';a.style.setProperty('--accent',color);a.innerHTML=`<span class="symbol"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill-rule="evenodd" d="${path}"/></svg></span><span><strong>${name}</strong><small>${desc}</small></span><span class="arrow">↗</span>`;if(url){a.target='_blank';a.rel='noopener noreferrer'}else{a.addEventListener('click',e=>{e.preventDefault();document.querySelector('#note').textContent='El enlace de '+name+' todavía no está configurado.'})}document.querySelector('#links').append(a)}
for(let i=0;i<55;i++){const s=document.createElement('span');s.className='star';s.textContent=['✦','✧','♡','☾','·'][i%5];s.style.cssText=`left:${Math.random()*100}%;top:${Math.random()*100}%;font-size:${8+Math.random()*18}px;--duration:${4+Math.random()*8}s;animation-delay:-${Math.random()*8}s`;document.querySelector('#sky').append(s)}
