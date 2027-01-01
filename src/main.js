// Textos en inglés. Los españoles están en index.html.
const en = {
  saltar: 'Skip to the work', nav1: 'Work', nav6: 'Renders', nav2: 'Services', nav5: 'Price', nav4: 'Contact',
  h1: 'Minecraft events and series for your channel',
  sub: 'I am Plolex. I build the world, the bosses and the cutscenes, and make the renders to announce it. I have been working with Minecraft for over three years.',
  copiar: 'Copy my Discord: plolex', copiar2: 'Copy the message', copiar3: 'Copy username', pausa: 'Pause video',
  l_p: 'My own modpack. A desert that was a sea three thousand years ago, three keys to find and three portals nobody should have opened.',
  l_v: 'Watch the trailer on YouTube (2 minutes, in Spanish)',
  l1: 'Made by me', l1d: 'Worlds, bosses, portals, story and trailer', l2: 'Status', l2d: 'Free, coming very soon',
  m1: 'The Sea Before', m2: 'The Eternal Storm', m3: "The Pharaoh's Night",
  d_h: 'A hardcore that falls apart when you die',
  d_p: 'Commissioned by a streamer. You die and the world breaks block by block, the life counter goes up and another one appears with a fresh seed. Nobody has to touch anything.',
  d_p2: 'It needed a reason to finish it, so a dragon takes your dog and you have to go to the End to get him back.',
  c1_h: 'The death', c2_h: 'The dog gets taken',
  r_h: 'Renders and posters',
  r_p: 'With your skin and your title, to announce a series, an event or a stream. You get them with and without lettering, in the sizes you use.',
  r_ep: '“Hasta encontrarte”, season 2. Poster for ErDanieehh and EliiPocoyoo in landscape, Instagram and story sizes.',
  r_c: 'The colossus from Lost Sands, with its title and clean.', r_si: 'With title', r_no: 'Without title',
  q_h: 'What you can ask me for',
  e_h: 'An event', e_p: 'World, rules, challenges and what happens at each moment. I set up the server just for that day and your guests, and test it beforehand.',
  s1_h: 'A series', s1_p: 'With chapters, quests and characters. Each stream ends on something that carries into the next one.',
  s2_h: 'A hardcore', s2_p: 'With its death cutscene, its counter and a new world on every attempt.',
  s3_h: 'A boss or a portal', s3_p: 'Model, animations, attacks and sound, to drop into what you already have.',
  s4_h: 'A menu or a camera frame', s4_p: 'With your name, and both in the same style.',
  s6_h: 'A render', s6_p: 'Just one, or the full set for the whole season.',
  p_h: 'Price and payment',
  p1: 'How much is it?', p1d: 'You decide. Tell me how much you want to spend and I reply in writing with what fits and by what day. Once you accept, that price does not go up.',
  p2: 'What if my budget is small?', p2d: 'We do one thing and do it well, like a render or a cutscene. If it is not enough even for that, I tell you before you pay.',
  p3: 'How do I pay?', p3d: 'Half to start and the other half when it is finished, before you get the final file. By PayPal, Bizum or bank transfer.',
  p4: 'Can I ask for changes?', p4d: 'Yes, two rounds are included. I send you videos and images along the way. If you want to add something new, we talk about it separately.',
  p5: 'What do I get?', p5d: 'The file ready to install, and I explain how to set it up. For renders, the full quality images.',
  p6: 'Who do I talk to?', p6d: 'Me, on Discord, from the first message until you have it installed.',
  k_h: 'Message me on Discord', k1: 'On Discord, go to Friends, click Add Friend and paste it. If you are not sure where to start, send me this:',
  k_m: 'Hi, I come from your website. I want a Minecraft event, series or render. My idea is: ___. My budget: ___. My version: ___. I need it by: ___. My channel: ___.',
  f1: 'I use AI tools for part of the work.', f2: 'Not an official Minecraft product. Not approved by or associated with Mojang or Microsoft.',
}
const extra = {
  es: { ok: 'Copiado. Búscame en Discord: plolex', mal: 'Mi Discord es: plolex', ok2: 'Mensaje copiado. Mándamelo por Discord: plolex', mal2: 'No se ha podido copiar. Selecciona el texto a mano', seguir: 'Reproducir vídeo', titulo: document.title },
  en: { ok: 'Copied. Find me on Discord: plolex', mal: 'My Discord is: plolex', ok2: 'Message copied. Send it to me on Discord: plolex', mal2: 'Could not copy it. Select the text by hand', seguir: 'Play video', titulo: 'Plolex Dev | Minecraft events, series and renders' },
}
const textos = [...document.querySelectorAll('[data-t]')]
const es = Object.fromEntries(textos.map((n) => [n.dataset.t, n.textContent]))
let idioma = 'es'

const boton = document.getElementById('idioma')
const fondo = document.getElementById('bucle')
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

// El vídeo de Lost Sands solo se mueve cuando se ve, y se respeta a quien lo para o prefiere menos movimiento.
let parado = matchMedia('(prefers-reduced-motion: reduce)').matches
new IntersectionObserver(([e]) => {
  if (!e.isIntersecting) fondo.pause()
  else if (!parado) fondo.play().catch(() => {})
}, { threshold: 0.25 }).observe(fondo)
pausa.addEventListener('click', () => { parado = !fondo.paused; parado ? fondo.pause() : fondo.play() })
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
const clips = [...document.querySelectorAll('.hardcore video')]
clips.forEach((v) => v.addEventListener('play', () => clips.forEach((o) => { if (o !== v) o.pause() })))
pintarPausa()
