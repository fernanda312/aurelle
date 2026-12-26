if(window.IMG&&window.PRODUTOS)PRODUTOS.forEach(function(p){p.imgs=p.imgs.map(function(s){return IMG[s]||s;});});document.querySelectorAll('[data-img]').forEach(function(e){e.src=(window.IMG||{})[e.dataset.img]||'';});
function carrinho(){try{return JSON.parse(localStorage.aurelle_cart||'[]')}catch(e){return[]}}
function guardar(c){localStorage.aurelle_cart=JSON.stringify(c);contar();}
function contar(){let n=carrinho().reduce((a,i)=>a+i.q,0);document.querySelectorAll('#encCount').forEach(e=>{e.textContent=n>0?' ('+n+')':'';});let l=document.getElementById('loginBtn');if(l&&logado())l.textContent='Conta';}
function adicionar(id,tam,q){let c=carrinho();let i=c.find(x=>x.id===id&&(x.tam||'')===(tam||''));if(i)i.q+=(q||1);else c.push({id:id,q:q||1,tam:tam||''});guardar(c);aviso('Adicionado à encomenda.');let m=document.getElementById('addMsg');if(m)m.innerHTML='Adicionado. <a href="encomenda.html" style="text-decoration:underline">Ver encomenda</a>';}
function aviso(t){let a=document.getElementById('aviso');if(!a)return;a.textContent=t;a.classList.add('show');clearTimeout(a._t);a._t=setTimeout(()=>a.classList.remove('show'),2600);}
function precoHTML(p){return p.antigo?'<s>'+fmt(p.antigo)+'</s><b>'+fmt(p.preco)+'</b>':'<b>'+fmt(p.preco)+'</b>';}
function cardHTML(p){let off=p.antigo?Math.round((1-p.preco/p.antigo)*100):0;let b=p.imgs[1]?'<img class="b" src="'+p.imgs[1]+'" alt="" loading="lazy">':'';
return '<article class="card rv"><a class="ph" href="produto.html?id='+p.id+'" style="display:block">'+(off?'<span class="badge">-'+off+'%</span>':'')+'<img class="a" src="'+p.imgs[0]+'" alt="'+p.nome+'" loading="lazy">'+b+'</a><div class="cat" style="margin-top:12px">'+p.cat+'</div><h3><a href="produto.html?id='+p.id+'">'+p.nome+'</a></h3><p class="price">'+precoHTML(p)+'</p></article>';}
document.addEventListener('DOMContentLoaded',function(){
 contar();
 let io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}}),{threshold:.08});
 window.observar=function(){document.querySelectorAll('.rv:not(.in)').forEach(e=>io.observe(e));};observar();
 let b=document.getElementById('burger'),m=document.getElementById('menu');
 if(b&&m){let fechar=()=>{m.classList.remove('open');b.setAttribute('aria-expanded','false')};b.onclick=()=>{m.classList.add('open');b.setAttribute('aria-expanded','true')};m.querySelector('.fechar').onclick=fechar;m.querySelectorAll('a').forEach(a=>a.onclick=fechar);addEventListener('keydown',e=>{if(e.key==='Escape')fechar()});}
 // hero slideshow
 let slides=document.querySelectorAll('.hero .slide');
 if(slides.length>1){let cur=0;let hc=document.querySelector('.hero-copy');let go=i=>{slides[cur].classList.remove('on');cur=i;slides[cur].classList.add('on');if(hc){hc.classList.remove('go');void hc.offsetWidth;hc.classList.add('go');}};if(hc)requestAnimationFrame(()=>hc.classList.add('go'));
  setInterval(()=>go((cur+1)%slides.length),5000);}
 // loja / filtros
 let grid=document.getElementById('grid');
 if(grid){let cats=['Todos',...new Set(PRODUTOS.map(p=>p.cat))];let catAtiva=localStorage.aurelle_cat||'Todos';if(!cats.includes(catAtiva))catAtiva='Todos';
  let filtros=document.getElementById('filtros');
  filtros.innerHTML=cats.map(c=>'<button type="button" class="chip'+(c===catAtiva?' on':'')+'" data-c="'+c+'">'+c+'</button>').join('');
  let render=()=>{let q=(document.getElementById('busca').value||'').toLowerCase();let ord=document.getElementById('ordem').value;
   let lista=PRODUTOS.filter(p=>(catAtiva==='Todos'||p.cat===catAtiva)&&(p.nome+' '+p.cat).toLowerCase().includes(q));
   if(ord==='menor')lista.sort((a,b)=>a.preco-b.preco);if(ord==='maior')lista.sort((a,b)=>b.preco-a.preco);if(ord==='nome')lista.sort((a,b)=>a.nome.localeCompare(b.nome));
   grid.innerHTML=lista.map(cardHTML).join('');document.getElementById('semRes').style.display=lista.length?'none':'block';observar();};
  filtros.onclick=e=>{let btn=e.target.closest('[data-c]');if(!btn)return;catAtiva=btn.dataset.c;filtros.querySelectorAll('.chip').forEach(x=>x.classList.toggle('on',x===btn));render();};
  document.getElementById('busca').addEventListener('input',render);document.getElementById('ordem').addEventListener('change',render);
  document.getElementById('limpar').onclick=()=>{catAtiva='Todos';document.getElementById('busca').value='';filtros.querySelectorAll('.chip').forEach(x=>x.classList.toggle('on',x.dataset.c==='Todos'));render();};
  render();
  let row=document.getElementById('rowAcc');if(row){row.innerHTML=PRODUTOS.filter(p=>['Acessórios','Casa e beleza','Calçado e malas'].includes(p.cat)).map(cardHTML).join('');observar();}
 }
 document.querySelectorAll('[data-cat]').forEach(a=>a.addEventListener('click',()=>{localStorage.aurelle_cat=a.dataset.cat;let f=document.querySelector('#filtros [data-c="'+a.dataset.cat+'"]');if(f)f.click();}));
 let news=document.getElementById('newsForm');
 if(news)news.onsubmit=e=>{e.preventDefault();document.getElementById('newsMsg').textContent='Obrigado. Ficas dentro do círculo AURELLE.';news.reset();};
 // produto
 let pImg=document.getElementById('pImg');
 if(pImg){let id=+new URLSearchParams(location.search).get('id');let p=PRODUTOS.find(x=>x.id===id)||PRODUTOS[0];
  document.title=p.nome+' · AURELLE';pImg.src=p.imgs[0];pImg.alt=p.nome;
  document.getElementById('pCat').textContent=p.cat;document.getElementById('pNome').textContent=p.nome;
  document.getElementById('pDesc').textContent=p.desc;document.getElementById('pPreco').innerHTML=precoHTML(p);
  document.getElementById('pMat').textContent='Material: '+p.material+'. '+p.desc+' Cuidados: limpar a seco ou conforme etiqueta da peça.';
  let th=document.getElementById('thumbs');th.innerHTML=p.imgs.map((s,i)=>'<button type="button" class="'+(i===0?'on':'')+'" data-i="'+i+'" aria-label="Foto '+(i+1)+'"><img src="'+s+'" alt=""></button>').join('');
  th.onclick=e=>{let btn=e.target.closest('[data-i]');if(!btn)return;pImg.style.opacity=0;setTimeout(()=>{pImg.src=p.imgs[+btn.dataset.i];pImg.style.opacity=1;},180);th.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===btn));};
  let opcoes=p.tipo==='calcado'?['36','37','38','39','40','41','42']:p.tipo==='unico'?['Tamanho único']:['XS','S','M','L','XL'];
  let tam=opcoes[Math.min(2,opcoes.length-1)],q=1;let sizes=document.getElementById('sizes');
  sizes.innerHTML=opcoes.map(s=>'<button type="button" data-s="'+s+'"'+(s===tam?' class="on"':'')+'>'+s+'</button>').join('');
  sizes.onclick=e=>{let btn=e.target.closest('[data-s]');if(!btn)return;tam=btn.dataset.s;sizes.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===btn));};
  let qv=document.getElementById('qVal');
  document.getElementById('qMais').onclick=()=>{q=Math.min(9,q+1);qv.textContent=q;};
  document.getElementById('qMenos').onclick=()=>{q=Math.max(1,q-1);qv.textContent=q;};
  document.getElementById('addBtn').onclick=()=>adicionar(p.id,tam,q);
  let rel=PRODUTOS.filter(x=>x.id!==p.id&&x.cat===p.cat).concat(PRODUTOS.filter(x=>x.id!==p.id&&x.cat!==p.cat)).slice(0,4);
  document.getElementById('rel').innerHTML=rel.map(cardHTML).join('');observar();}
 // conta
 let auth=document.getElementById('authForm');
 if(auth){let msg=document.getElementById('authMsg'),estado=document.getElementById('estado'),acoes=document.getElementById('acoes'),hist=document.getElementById('hist');
  let mostrar=async()=>{if(!logado())return;document.getElementById('titulo').textContent='A minha conta';estado.textContent='Sessão iniciada como '+(localStorage.aurelle_email||'');auth.style.display='none';acoes.style.display='flex';
   try{let rows=await api('/rest/v1/site_orders?site=eq.aurelle&email=eq.'+encodeURIComponent(localStorage.aurelle_email||'')+'&order=created_at.desc','GET',null,localStorage.aurelle_token);
   hist.innerHTML='<h2 style="font-size:24px;margin-bottom:8px;text-transform:uppercase">Histórico</h2>'+((rows||[]).map(r=>'<div class="line"><span>'+r.order_number+'</span><b>'+fmt(r.total)+' · '+r.status+'</b></div>').join('')||'<p>Sem encomendas ainda.</p>');}catch(e){hist.innerHTML='<p>Histórico indisponível de momento.</p>';}};
  mostrar();
  document.getElementById('sair').onclick=()=>{localStorage.removeItem('aurelle_token');localStorage.removeItem('aurelle_email');location.href='index.html';};
  auth.onsubmit=async e=>{e.preventDefault();let modo=e.submitter&&e.submitter.dataset.modo;let fd=new FormData(auth);
   let email=fd.get('email').toString().trim(),senha=fd.get('senha').toString();
   msg.textContent=modo==='criar'?'A criar conta…':'A entrar…';
   try{let r;
    if(modo==='criar'){r=await api('/auth/v1/signup','POST',{email:email,password:senha,data:{nome:fd.get('nome').toString()}});
     if(!r||!r.access_token){msg.textContent='Conta criada. Confirma o e-mail e depois entra.';return;}}
    else r=await api('/auth/v1/token?grant_type=password','POST',{email:email,password:senha});
    localStorage.aurelle_token=r.access_token;localStorage.aurelle_email=email;
    let next=new URLSearchParams(location.search).get('next');location.href=next||'conta.html';
   }catch(err){msg.textContent='Não foi possível: '+err.message;}};}
 // encomenda
 let encForm=document.getElementById('encForm');
 if(encForm){let itens=document.getElementById('itens'),totalEl=document.getElementById('total');
  let render=()=>{let c=carrinho();let total=0;
   itens.innerHTML=c.length?c.map((i,idx)=>{let p=PRODUTOS.find(x=>x.id===i.id);if(!p)return '';total+=p.preco*i.q;
    return '<div class="line"><span><b>'+p.nome+'</b><br><small style="color:#777">Tamanho '+(i.tam||'M')+' · '+fmt(p.preco)+'</small></span><span style="display:flex;gap:8px;align-items:center"><button type="button" class="chip" data-menos="'+idx+'">−</button><b>'+i.q+'</b><button type="button" class="chip" data-mais="'+idx+'">+</button><button type="button" class="chip" data-rem="'+idx+'">Remover</button></span></div>'}).join(''):'<p style="margin:20px 0">A encomenda está vazia. <a href="index.html#loja" style="text-decoration:underline">Ver a coleção</a></p>';
   totalEl.textContent=fmt(total);return total;};
  let total=render();
  itens.onclick=e=>{let c=carrinho();let mais=e.target.closest('[data-mais]'),menos=e.target.closest('[data-menos]'),rem=e.target.closest('[data-rem]');
   if(mais)c[+mais.dataset.mais].q++;else if(menos){c[+menos.dataset.menos].q--;if(c[+menos.dataset.menos].q<1)c.splice(+menos.dataset.menos,1);}else if(rem)c.splice(+rem.dataset.rem,1);else return;
   guardar(c);total=render();};
  encForm.onsubmit=async e=>{e.preventDefault();let msg=document.getElementById('msg');let c=carrinho();
   if(!c.length){msg.textContent='Adiciona uma peça primeiro.';return;}
   if(!logado()){pedirLogin('encomenda.html');return;}
   let fd=new FormData(encForm);msg.textContent='A registar encomenda…';
   let items=c.map(i=>{let p=PRODUTOS.find(x=>x.id===i.id);return {id:p.id,nome:p.nome,tamanho:i.tam||'M',q:i.q,preco:p.preco};});
   try{let n=await saveOrder(items,fd.get('nome').toString(),fd.get('telefone').toString(),fd.get('email').toString()||localStorage.aurelle_email||'',total,fd.get('pagamento').toString(),fd.get('notas').toString(),fd.get('morada').toString());
    guardar([]);total=render();encForm.reset();msg.textContent='Encomenda '+n+' registada. Pagamento pendente, sem cobrança — confirmamos disponibilidade e entrega contigo antes do PIN.';
   }catch(err){msg.textContent='Não foi possível registar: '+err.message;}};}
 // admin
 let painel=document.getElementById('painel');
 if(painel){(async()=>{let estado=document.getElementById('estado');
   if(localStorage.aurelle_email!=='rafaelcosta.884@outlook.com'){estado.textContent='Acesso reservado ao admin. Entra com a conta admin.';return;}
   try{let o=await api('/rest/v1/site_orders?site=eq.aurelle&order=created_at.desc&limit=50','GET',null,localStorage.aurelle_token);
    let chat=await api('/rest/v1/site_chat_messages?site=eq.aurelle&order=created_at.desc&limit=50','GET',null,localStorage.aurelle_token).catch(()=>[]);
    estado.textContent='Encomendas: '+(o||[]).length+' · Mensagens: '+(chat||[]).length;
    painel.innerHTML='<h2 style="font-size:26px;margin:26px 0 8px;text-transform:uppercase">Encomendas</h2>'+((o||[]).map(r=>'<div class="line"><span><b>'+r.order_number+'</b><br><small>'+r.customer_name+' · '+r.phone+'</small></span><span style="display:flex;gap:10px;align-items:center"><b>'+fmt(r.total)+'</b><select class="stSel" data-ord="'+r.order_number+'">'+['pendente','confirmada','enviada','entregue','cancelada'].map(s=>'<option'+(s===r.status?' selected':'')+'>'+s+'</option>').join('')+'</select></span></div>').join('')||'<p>Sem encomendas.</p>')
    +'<h2 style="font-size:26px;margin:34px 0 8px;text-transform:uppercase">Chat</h2>'+((chat||[]).map(r=>'<div class="line"><span>'+String(r.message).replace(/</g,'&lt;')+'</span><small>'+r.sender+'</small></div>').join('')||'<p>Sem mensagens.</p>');
    painel.querySelectorAll('.stSel').forEach(sel=>sel.onchange=async()=>{sel.disabled=true;try{await api('/rest/v1/site_orders?site=eq.aurelle&order_number=eq.'+encodeURIComponent(sel.dataset.ord),'PATCH',{status:sel.value},localStorage.aurelle_token);estado.textContent='Encomenda '+sel.dataset.ord+': '+sel.value;}catch(err){estado.textContent='Erro: '+err.message;}finally{sel.disabled=false;}});
   }catch(err){estado.textContent='Erro: '+err.message;}})();}
});
