# Uso: na raiz do projeto, rode "python3 -m http.server 8123" em outro terminal e depois este arquivo.
# Requer: pip install playwright, e o Google Chrome instalado. A IA e o banco sao simulados.
import os; os.makedirs("testes/saida",exist_ok=True)
from playwright.sync_api import sync_playwright as P
MOCK='''(()=>{const K='mockdb';const rd=()=>JSON.parse(localStorage.getItem(K)||'{}');let cbs=[];
const snap=()=>{const o=rd();return{metadata:{fromCache:false},docs:Object.keys(o).map(i=>({id:i,data:()=>Object.freeze(o[i])}))}};
const em=()=>cbs.forEach(f=>f(snap()));
const col={doc:i=>({set:async v=>{const chk=(x,a)=>{if(x===undefined)throw Error('undef');if(Array.isArray(x)){if(a)throw Error('nested');x.forEach(y=>chk(y,1))}else if(x&&typeof x=='object')Object.values(x).forEach(y=>chk(y,0))};chk(v,0);const o=rd();o[i]=v;localStorage.setItem(K,JSON.stringify(o));setTimeout(em,5)},delete:async()=>{const o=rd();delete o[i];localStorage.setItem(K,JSON.stringify(o));setTimeout(em,5)}}),onSnapshot:f=>{cbs.push(f);setTimeout(()=>f(snap()),30)}};
const s=async()=>({text:'Boa tarde. Tenho dois minutos. O que o senhor precisa?'});s.limits=async()=>({webSearch:true});
s.json=async p=>{window.lastP=p;if(p.includes('Crie uma lição'))return{nome:'Chefe <b>novo</b>',tec:'t',fraco:'f',forte:'F',porque:'p',treino:'tr',missao:'m',quiz:['q',['a','b','c'],'e'],carta:['x','y']};
if(p.includes('Prepare uma'))return{abertura:'Doutora, preciso de um minuto.',pontos:['a','b','c'],objecoes:[{objecao:'Custa?',resposta:'Nada.'}],fim:'Posso contar com a autorização?'};
if(p.includes('Avalie como a banca'))return{notas:{conhecimento:7.5,linguagem:8,raciocinio:6,argumentacao:7,vernaculo:9},forte:'a',fraco:'b',reescrita:'c',proximo:'d',juridico:'ok',fontes:[]};return{notas:{clareza:4,estrutura:3,concisao:5,seguranca:3,adequacao:4},forte:'Abriu com <img src=x onerror=window.XSS=1> o resultado.',fraco:'f',reescrita:'r',proximo:'p',juridico:'ok',fontes:[{titulo:'Planalto',url:'https://www.planalto.gov.br'},{titulo:'m',url:'javascript:1'}]}};
window.claude={use:async n=>({db:{collection:()=>col},user:{id:async()=>'u1'},sample:s,tts:{speak:async()=>{},stop(){}}}[n]||null)}})()'''
with P() as p:
  b=p.chromium.launch(channel='chrome')
  def novo(mock,dark=False,w=390):
    c=b.new_context(viewport={'width':w,'height':800},color_scheme='dark' if dark else 'light',locale='pt-BR');g=c.new_page();g.errs=[]
    g.on('pageerror',lambda e:g.errs.append(str(e)));
    if mock:g.add_init_script(MOCK)
    return g
  g=novo(1);U='http://localhost:8123/';shot=lambda n:g.screenshot(path=f'testes/saida/{n}.png')
  g.goto(U+'#licao-re1');g.wait_for_selector('#arq',state='attached');g.set_input_files('#arq','testes/video.webm');g.wait_for_timeout(600)
  print('video',g.evaluate("[vid.readyState,vid.videoWidth].join()"));
  for k in ['olhar','postura','maos','pausas','ritmo','volume']:g.click(f'[data-a=obs][data-k={k}][data-v="{int(k!="ritmo")}"]')
  g.locator('#video').scroll_into_view_if_needed();shot('1');g.fill('#ajuste','Falar mais devagar');g.click('[data-a=salvavid]')
  g.fill('#pse','Quando abrirem para dúvidas');g.fill('#pvou','perguntar o prazo');g.click('[data-a=planejar]');g.wait_for_timeout(100);shot('2')
  g.goto(U+'#hoje');g.wait_for_timeout(200);g.evaluate("document.querySelector('#tela').scrollTop=400");shot('3');g.click('[data-a=missao]');g.wait_for_timeout(150);print(repr(g.input_value('#d1')));g.click('[data-a=anotar]');g.wait_for_timeout(100);print('rasc',repr(g.input_value('#d1')))
  g.goto(U+'#simular-juiz');g.wait_for_timeout(200);g.fill('#pts','Prescrição\nTutela\n\nTutela\nProvas');g.click('[data-a=guardapts]');v=[]
  for i in range(4):g.click('[data-a=sortear]');v.append(g.input_value('#tema'))
  print(v);g.click('[data-a=lim][data-v="60"]');shot('4');g.click('[data-a=cena]');g.wait_for_selector('#msg');g.wait_for_timeout(1400);print('tempo',g.inner_text('#tsim'));shot('5')
  g.fill('#msg','A prescrição atinge a pretensão.');g.click('[data-a=falar]');g.wait_for_selector('#msg');g.click('[data-a=julgar]');g.wait_for_selector('.global');print(g.inner_text('.global'),'60s' in g.evaluate('lastP'));g.locator('.global').scroll_into_view_if_needed();shot('6')
  g.goto(U+'#diario');g.wait_for_timeout(150);shot('7');g.click('text=Vídeo: Entre');g.wait_for_timeout(100);print(g.inner_text('#tela')[:60].replace(chr(10),' '));print('larg',g.evaluate("[document.querySelector('#tela').scrollWidth,innerWidth].join()"));print('erros',g.errs)
