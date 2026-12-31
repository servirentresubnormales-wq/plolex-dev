// Textos en inglés. Los españoles están en index.html.
const en = {
  saltar: 'Skip to the work', nav1: 'Work', nav6: 'Renders', nav2: 'Services', nav3: 'How I work', nav5: 'Budget', nav4: 'Contact',
  h1: 'Minecraft, built for your stream',
  sub: 'I make custom events and series for streamers and YouTubers, with story, bosses and cutscenes, plus the renders to announce them. All you have to do is play.',
  copiar: 'Copy my Discord: plolex', copiar2: 'Copy the message', ver: 'See the work', pausa: 'Pause video',
  t_h: 'See it in action', t_p: 'Three clips recorded in game, with Spanish captions. Press play, they have sound.',
  c1_h: 'The world falls apart', c1_p: 'When you die, the world breaks block by block, the attempt counter goes up and a new one starts with a fresh seed. All automatic.',
  c2_h: 'A dragon takes your dog', c2_p: 'A hardcore run with a reason to finish it: go to the End to get him back, and if you die you start over.',
  c3_h: 'Three portals, three worlds', c3_p: 'Portals that build themselves stone by stone and lead to worlds with their own guardian, armor and music.',
  r_h: 'Renders for your socials', r_p: 'Images with your skin to announce your series, event or stream. These are from Lost Sands, my own modpack.',
  r_si: 'With title', r_no: 'Without title',
  r_eh: 'A real commission', r_ep: 'The poster for “Hasta encontrarte”, the series by ErDanieehh and EliiPocoyoo. The same render for X, Instagram and stories.',
  r_a: 'With and without the title, so you can use it anywhere', r_b: 'In landscape, for Instagram and for stories', r_c: 'With its own lettering, matched to your project',
  m1: 'The Sea Before', m2: 'The Eternal Storm', m3: "The Pharaoh's Night",
  q_h: 'What I do', q_p: 'Over 3 years working with Minecraft, now on events, series and renders.',
  e_h: 'Minecraft events', e_p: 'To play with other creators or with your community. I set up the world, the rules, the challenges and what has to happen at each moment.',
  s1_h: 'Story series', s1_p: 'Chapters, quests and characters, so every stream has something to tell.',
  s2_h: 'Custom hardcore', s2_p: 'Death cutscene, attempt counter and an automatic new world.',
  s3_h: 'Bosses and portals', s3_p: 'Original models, animations and attacks, not the usual ones.',
  s4_h: 'Menus and camera frame', s4_p: 'The game menu and your stream frame, with your name and one shared style.',
  s6_h: 'Renders', s6_p: 'Images with your skin and your title to announce your series, event or stream.',
  s5_h: 'The event server', s5_p: 'Set up just for that day and your guests, with everything tested beforehand.',
  w_h: 'How I work', w_p: 'From your first message to the stream, in five steps.',
  w1_h: 'You tell me your idea and your budget', w1_p: 'On Discord. One sentence, how much you want to spend, your Minecraft version and the date of the stream are enough.',
  w2_h: 'I work within your budget', w2_p: 'I tell you in writing what I can make for that money and by when. If it does not suit you, you pay nothing.',
  w3_h: 'You pay half and I start', w3_p: 'I show you how it is going, on video or in images, so there are no surprises.',
  w4_h: 'You ask for changes', w4_p: 'Two rounds of changes are included in the price.',
  w5_h: 'You pay the rest and I deliver it', w5_p: 'You get the file ready to install, and I explain how to set it up. If it is a render, you get the full quality images.',
  p_h: 'You set the budget', p_p: 'Tell me how much you want to spend and I will suggest the best I can make with it. What we agree is what you pay: it does not go up halfway through.',
  p1_h: 'How I fit your budget', p1_a: 'If it is small, we do one thing and do it well, like a render, a cutscene or a menu', p1_b: 'If it is bigger, we add bosses, worlds or a whole story', p1_c: 'If your idea does not fit, I tell you what to cut or how to do it in parts', p1_d: 'If it is not enough to do it well, I tell you before you pay',
  p2_h: 'How you pay', p2_a: 'Half before I start', p2_b: 'The other half when it is finished, before you get the final file', p2_c: 'By PayPal, Bizum or bank transfer, whatever we agree on Discord', p2_d: 'If you want to add something new later, we talk about it before I make it',
  k_h: 'Message me', k1: 'On Discord, open Friends and click Add Friend', k2: 'Paste my username: plolex', k3: 'Send me this message with your details',
  k_m: 'Hi, I come from your website. I want a Minecraft event, series or render. My idea is: ___. My budget: ___. My version: ___. I need it by: ___. My channel: ___.',
  k_c: 'No Discord?', k_y: 'See my YouTube',
  f1: 'I use AI tools for part of the work.', f2: 'Not an official Minecraft product. Not approved by or associated with Mojang or Microsoft.',
}
const extra = {
  es: { ok: 'Copiado. Búscame en Discord: plolex', mal: 'Mi Discord es: plolex', ok2: 'Mensaje copiado. Mándamelo por Discord: plolex', mal2: 'No se ha podido copiar. Selecciona el texto a mano', seguir: 'Reproducir vídeo', titulo: document.title },
  en: { ok: 'Copied. Find me on Discord: plolex', mal: 'My Discord is: plolex', ok2: 'Message copied. Send it to me on Discord: plolex', mal2: 'Could not copy it. Select the text by hand', seguir: 'Play video', titulo: 'Plolex Dev | Custom Minecraft for streamers' },
}
const textos = [...document.querySelectorAll('[data-t]')]
const es = Object.fromEntries(textos.map((n) => [n.dataset.t, n.textContent]))
let idioma = 'es'

const boton = document.getElementById('idioma')
const fondo = document.getElementById('fondo')
const pausa = document.getElementById('pausa')

function pintarPausa() {
  pausa.textContent = fondo.paused ? extra[idioma].seguir : (idioma === 'en' ? en : es).pausa
}
function poner(nuevo) {
  idioma = nuevo
  const t = nuevo === 'en' ? en : es
  textos.forEach((n) => { n.textContent = t[n.dataset.t] })
  document.documentElement.lang = nuevo
  document.title = extra[nuevo].titulo
  boton.textContent = nuevo === 'en' ? 'Español' : 'English'
  boton.lang = nuevo === 'en' ? 'es' : 'en'
  boton.setAttribute('aria-label', nuevo === 'en' ? 'Cambiar a español' : 'Switch to English')
  pintarPausa()
}
boton.addEventListener('click', () => {
  poner(idioma === 'es' ? 'en' : 'es')
  history.replaceState(null, '', idioma === 'en' ? '?lang=en' : location.pathname)
})
const pedido = new URLSearchParams(location.search).get('lang')
if (pedido ? pedido === 'en' : !navigator.language.toLowerCase().startsWith('es')) poner('en')

const aviso = document.getElementById('aviso')
let reloj
document.querySelectorAll('[data-copiar]').forEach((b) => b.addEventListener('click', async () => {
  const esMensaje = b.dataset.copiar.startsWith('#')
  const texto = esMensaje ? document.querySelector(b.dataset.copiar).textContent : b.dataset.copiar
  let mensaje = esMensaje ? extra[idioma].ok2 : extra[idioma].ok
  try { await navigator.clipboard.writeText(texto) } catch { mensaje = esMensaje ? extra[idioma].mal2 : extra[idioma].mal }
  aviso.textContent = mensaje
  aviso.classList.add('ver')
  clearTimeout(reloj)
  reloj = setTimeout(() => aviso.classList.remove('ver'), 3500)
}))

if (matchMedia('(prefers-reduced-motion: reduce)').matches) { fondo.removeAttribute('autoplay'); fondo.pause() }
pausa.addEventListener('click', () => { fondo.paused ? fondo.play() : fondo.pause() })
fondo.addEventListener('play', pintarPausa)
fondo.addEventListener('pause', pintarPausa)

// Ver el render grande con letras o sin ellas.
const render = document.getElementById('render')
const cambios = [...document.querySelectorAll('[data-letras]')]
cambios.forEach((b) => b.addEventListener('click', () => {
  render.classList.toggle('sin', b.dataset.letras === 'no')
  cambios.forEach((o) => o.setAttribute('aria-pressed', String(o === b)))
}))

// Al poner un clip se paran los demás.
const clips = [...document.querySelectorAll('.clips video')]
clips.forEach((v) => v.addEventListener('play', () => clips.forEach((o) => { if (o !== v) o.pause() })))
