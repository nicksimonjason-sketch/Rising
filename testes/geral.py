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
  g=novo(1);U='http://localhost:8123/';g.goto(U);g.wait_for_selector('.palco h1');shot=lambda n:g.screenshot(path=f'testes/saida/{n}.png');g.wait_for_timeout(300);shot('1')
  over=lambda n:print(n,'larg',g.evaluate("[tela.scrollWidth,tela.clientWidth].join()" .replace('tela',"document.querySelector('#tela')")))
  g.click('text=Começar a lição');g.wait_for_timeout(200);shot('2');over('licao')
  g.click('[data-a=quiz][data-i="0"]');g.click('#brel');g.wait_for_timeout(1300);g.click('#brel');print('rel',g.inner_text('#rel'))
  g.fill('#txt','Então, sou advogado, né, e organizei o fluxo de contratações do setor neste ano, né.');g.click('#bav');g.wait_for_selector('#sai .nota');g.wait_for_timeout(200);shot('3');print(g.inner_text('#sai')[-150:])
  g.click('[data-a=concluir]');g.wait_for_timeout(300);print(g.inner_text('.palco h1'));shot('4')
  g.click('[data-a=missao]');g.goto(U+'#trilhas');g.wait_for_timeout(200);shot('5');g.goto(U+'#trilha-ch');g.wait_for_timeout(100);g.click('[data-a=gerar]');g.wait_for_timeout(300);print(g.url,g.inner_text('h1'))
  g.goto(U+'#simular-dpe');g.wait_for_timeout(200);g.fill('#tema','Tutela coletiva');g.click('[data-a=cena]');g.wait_for_selector('#msg')
  for i in range(6):
    g.fill('#msg',f'Resposta {i}');g.click('[data-a=falar]');g.wait_for_timeout(150)
  g.wait_for_selector('.nota');shot('6');over('sim');print('links',g.evaluate("document.querySelectorAll('#tela a').length"))
  g.goto(U+'#preparar');g.wait_for_timeout(100);g.fill('#quem','Presidenta');g.fill('#obj','Pauta');g.click('[data-a=roteiro]');g.wait_for_selector('#sai .fala');
  g.goto(U+'#diario');g.wait_for_timeout(100);g.fill('#d1','Falei na reunião');g.click('[data-a=conf][data-v="4"]');g.click('[data-a=anotar]');g.wait_for_timeout(200);shot('7');over('diario')
  g.click('text=Falei na reunião');g.click('[data-a=apagar]');g.click('[data-a=apagasim]');g.wait_for_timeout(200);print('apagou',g.locator('text=Falei na reunião').count()==0)
  g.evaluate("()=>{const o=JSON.parse(localStorage.mockdb);for(const k in o)if(o[k].k=='carta')o[k].vence='2026-01-01';localStorage.mockdb=JSON.stringify(o)}");g.goto(U+'#revisao');g.reload();g.wait_for_selector('.carta');g.click('.carta');shot('8');g.click('text=Lembrei');g.wait_for_timeout(200);print(g.inner_text('#tela')[:80])
  print('persist',g.evaluate("Object.keys(JSON.parse(localStorage.mockdb)).length"),'XSS',g.evaluate('window.XSS'),'erros',g.errs)
  g=novo(0,True,360);g.goto(U);g.wait_for_selector('.palco h1');g.wait_for_timeout(300);shot('9');g.goto(U+'#licao-ch2');g.wait_for_timeout(200);g.click('[data-a=quiz]');g.click('[data-a=auto]')
  for k in ['clareza','estrutura','concisao','seguranca','adequacao']:g.click(f'[data-k={k}][data-v="3"]')
  g.click('[data-a=fechauto]');g.click('[data-a=concluir]');g.reload();g.wait_for_timeout(400);g.goto(U+'#licao-ch2');g.wait_for_timeout(200);print('local',g.locator('text=Lição concluída').count());shot('10');over('360')
  g.goto(U+'#simular');g.wait_for_timeout(200);shot('11');print('erros',g.errs)
