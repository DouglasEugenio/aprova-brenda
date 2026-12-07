const root=document.querySelector('#app');
const key='aprova-brenda-2027';
let state={nights:{},attempts:[]};
try { const saved=JSON.parse(localStorage.getItem(key)); if(saved?.nights&&Array.isArray(saved.attempts))state=saved; } catch {}
function save(){
  try { localStorage.setItem(key,JSON.stringify(state)); }
  catch { alert('O navegador não conseguiu salvar. O progresso desta sessão continua disponível até fechar o app.'); }
}
const series=[0,10,1,11,2,12,13,3,10,4,11,5,12,13,6,10,7,11,8,12,13,9,10,0,11,1,12,13,2,10,3,11,4,5,13,6,7,8,9,12,14];
const plan=series.map((topic,i)=>({topic,date:new Date(Date.UTC(2026,11,7+i)).toISOString().slice(0,10)}));
const day=date=>date.split('-').reverse().slice(0,2).join('/');
const today=()=>new Intl.DateTimeFormat('en-CA',{timeZone:'America/Sao_Paulo',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
const names=['Específicos A','Específicos B','Conhecimentos gerais da prova','Revisão mista'];
const tests=[[0,1,2,3,4],[5,6,7,8,9],[10,11,12,13],[0,4,7,10,11,12,13]];
const source='https://portal.alphaselecoes.com.br/edital/ver/91';
let correction=null;
function lesson(i){const [title,body,exercise]=modules[i];return '<h2>'+title+'</h2><p>'+body+'</p><p><strong>Prática</strong> · '+exercise+'</p>';}
function session(topic){return topic===14?'Revisão final':modules[topic][0];}
function render(){
 const route=location.hash.slice(1)||'inicio';
 document.querySelectorAll('nav a').forEach(a=>a.toggleAttribute('aria-current',a.hash==='#'+route));
 const completed=plan.filter(p=>state.nights[p.date]).length;
 const next=plan.find(p=>p.date===today())||plan.find(p=>!state.nights[p.date]);
 const attempts=state.attempts;
 const total=attempts.reduce((sum,a)=>sum+a.total,0);
 const correct=attempts.reduce((sum,a)=>sum+a.correct,0);
 const title=text=>'<h1>'+text+'</h1>';
 if(route==='inicio')root.innerHTML='<section class="hero"><small>CONCURSO DE LUTÉCIA · 1 HORA POR NOITE</small>'+title('Boa noite, Brenda.')+'<p>Seu plano de estudos até 16 de janeiro de 2027.</p>'+(next?'<a class="cta" href="#noite-'+next.date+'">'+day(next.date)+' · '+session(next.topic)+'</a>':'<p>Você concluiu o cronograma.</p>')+'</section><p class="notice">Material autoral, parcial e provisório. <a href="#fontes">Consulte a conferência do edital</a>.</p><div class="grid"><div class="card"><div class="stat">'+completed+'/41</div>Noites concluídas<progress value="'+completed+'" max="41" aria-label="Noites concluídas"></progress></div><div class="card"><div class="stat">'+attempts.length+'</div>Tentativas corrigidas</div><div class="card"><div class="stat">'+(total?Math.round(correct/total*100)+'%':'—')+'</div>Acerto acumulado</div></div><h2 style="margin-top:24px">Histórico</h2>'+(attempts.length?'<ul>'+attempts.slice().reverse().map(a=>'<li>'+day(a.date)+' · '+names[a.test]+' · '+a.correct+'/'+a.total+'</li>').join('')+'</ul>':'<p>Seu primeiro simulado aparecerá aqui.</p>')+'<p>O progresso fica salvo neste navegador e dispositivo.</p>';
 else if(route==='plano')root.innerHTML=title('Cronograma')+'<p>41 noites de 60 minutos. Abra uma sessão para ver as tarefas e registrar a conclusão.</p>'+plan.map(p=>'<div class="card"><label><input type="checkbox" data-night="'+p.date+'" '+(state.nights[p.date]?'checked':'')+' aria-label="Concluir '+day(p.date)+'"> </label><a href="#noite-'+p.date+'">'+day(p.date)+' · '+session(p.topic)+'</a></div>').join('');
 else if(route.startsWith('noite-')){
  const p=plan.find(x=>'noite-'+x.date===route);
  if(!p){root.innerHTML='<p>Sessão indisponível. <a href="#plano">Abrir cronograma</a></p>';return;}
  root.innerHTML=title(day(p.date)+' · '+session(p.topic))+(p.topic<14?'<div class="card">'+lesson(p.topic)+'</div><ol><li>25 min para estudar o tema e consultar a fonte oficial.</li><li>20 min para fazer a atividade prática.</li><li>15 min para relembrar três pontos e registrar dúvidas.</li></ol>':'<ol><li>20 min para refazer erros.</li><li>20 min para revisar fichas e explicar conceitos em voz alta.</li><li>20 min para revisar a convocação e organizar documentos e deslocamento.</li></ol>')+'<label><input type="checkbox" data-night="'+p.date+'" '+(state.nights[p.date]?'checked':'')+'> Concluir noite</label><p><a href="#plano">Voltar ao cronograma</a></p>';
 }
 else if(route==='aulas')root.innerHTML=title('Aulas')+'<p>Aulas curtas com prática de recuperação. Material provisório.</p>'+modules.map(([name],i)=>'<details><summary>'+name+'</summary>'+lesson(i)+'</details>').join('');
 else if(route==='apostilas')root.innerHTML=title('Apostilas')+'<p class="no-print">Use Imprimir e selecione Salvar como PDF para guardar o caderno completo.</p><button id="print">Imprimir / salvar PDF</button>'+[['Biblioteconomia',0,10],['Conhecimentos gerais da prova',10,14]].map(([name,first,end])=>'<section class="card"><h2>'+name+'</h2>'+modules.slice(first,end).map(([name,body,exercise])=>'<h3>'+name+'</h3><p>'+body+'</p><p><strong>Exercício</strong> · '+exercise+'</p>').join('')+'</section>').join('');
 else if(route==='simulados')root.innerHTML=title('Simulados autorais')+'<p>Minissimulado de treino com quatro alternativas. A correção explica cada resposta. Material provisório.</p><div class="grid">'+names.map((n,i)=>'<div class="card"><h2>'+n+'</h2><p>'+tests[i].length+' questões</p><a href="#teste-'+i+'" class="cta">Começar</a></div>').join('')+'</div>';
 else if(/^teste-[0-3]$/.test(route)){
  const test=Number(route.slice(-1));
  root.innerHTML=title(names[test])+'<form id="quiz" data-test="'+test+'">'+tests[test].map((id,i)=>{
   const item=modules[id];const options=item.slice(4);
   const order=[0,1,2,3].map((_,position)=>(position+i+test+1)%4);
   return '<fieldset><legend>'+(i+1)+'. '+item[3]+'</legend>'+order.map(j=>'<label><input required type="radio" name="q'+i+'" value="'+j+'"> '+options[j]+'</label>').join('')+'</fieldset>';
  }).join('')+'<button>Corrigir e salvar</button></form><section id="result" tabindex="-1"></section>';
 }
 else if(route==='tutoria')root.innerHTML=title('Tutoria no ChatGPT')+'<p>A conversa abre no ChatGPT e usa internet. Edite o texto, copie e cole na conversa. O andamento do app fica neste dispositivo.</p><label for="prompt">Mensagem para a tutoria</label><textarea id="prompt">Estou estudando para Bibliotecário de Lutécia (Concurso 002/2026). Quero uma sessão de tutoria em português. Pergunte qual tema estou estudando, faça uma questão por vez, aguarde minha resposta e depois explique o raciocínio. Se houver dúvida sobre uma regra ou lei, indique como consultar a fonte oficial.</textarea><p><button id="copy">Copiar mensagem</button> <a class="cta" href="https://chatgpt.com/" target="_blank" rel="noopener noreferrer">Abrir ChatGPT</a></p><p id="copy-status" role="status"></p>';
 else if(route==='fontes')root.innerHTML=title('Edital e fontes')+'<p class="notice">Material autoral, parcial e provisório. Conferência realizada em 07/12/2026.</p><p>O portal da Alpha identifica o concurso como 002/2026 e lista a primeira errata em 24/11/2026. O edital consultado prevê prova para 17/01/2027 às 9h. Consulte a convocação da banca para confirmar local e horário.</p><ul><li><a href="'+source+'">Página oficial da Alpha · edital e primeira errata</a></li><li><a href="https://www.acheconcursos.com.br/imagens/anexo/65378/edital-concurso-prefeitura-de-lutecia-sp-02-2026.pdf">Cópia do edital · capítulos 4 e Anexo II</a></li><li><a href="https://imprensaoficialmunicipal.com.br/lutecia">Diário Oficial de Lutécia</a></li></ul><p>Os temas de estudo foram selecionados do Anexo II. Os downloads da banca não puderam ser lidos na conferência inicial. A cobertura e os efeitos completos da errata sobre o programa precisam de conferência diretamente na banca.</p>';
 else root.innerHTML='<p>Página indisponível. <a href="#inicio">Voltar ao painel</a></p>';
}
root.addEventListener('change',event=>{
 if(event.target.dataset.night){state.nights[event.target.dataset.night]=event.target.checked;save();}
});
root.addEventListener('submit',event=>{
 if(event.target.id!=='quiz')return;
 event.preventDefault();
 if(correction===event.target)return;
 const form=event.target;
 const test=Number(form.dataset.test);
 const answers=new FormData(form);
 let correct=0;
 const feedback=tests[test].map((id,i)=>{
  const chosen=answers.get('q'+i)==='0';
  correct+=Number(chosen);
  return '<div class="card"><strong>'+(i+1)+'. '+(chosen?'Acertou':'Errou')+' · '+modules[id][4]+'</strong><p>'+modules[id][1]+'</p></div>';
 }).join('');
 state.attempts.push({date:today(),test,correct,total:tests[test].length});
 save();
 correction=form;
 form.querySelectorAll('input,button').forEach(el=>el.disabled=true);
 const result=document.querySelector('#result');
 result.innerHTML='<h2>Resultado · '+correct+'/'+tests[test].length+'</h2>'+feedback+'<a href="#simulados">Voltar aos simulados</a>';
 result.focus();
});
root.addEventListener('click',async event=>{
 if(event.target.id==='print')window.print();
 if(event.target.id==='copy'){
  const field=document.querySelector('#prompt');
  try {await navigator.clipboard.writeText(field.value);document.querySelector('#copy-status').textContent='Mensagem copiada.';}
  catch {field.focus();field.select();document.querySelector('#copy-status').textContent='Texto selecionado. Use a opção Copiar do dispositivo.';}
 }
});
let installPrompt;
const install=document.querySelector('#install');
window.addEventListener('beforeinstallprompt',event=>{event.preventDefault();installPrompt=event;install.hidden=false;});
install.addEventListener('click',async()=>{if(installPrompt){await installPrompt.prompt();installPrompt=null;install.hidden=true;}});
window.addEventListener('appinstalled',()=>{install.hidden=true;});
window.addEventListener('hashchange',()=>{render();window.scrollTo(0,0);});
if('serviceWorker' in navigator&&location.protocol!=='file:')navigator.serviceWorker.register('./sw.js').catch(console.warn);
render();
