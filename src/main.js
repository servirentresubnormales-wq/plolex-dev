// Textos en inglés. Los españoles están en index.html.
const en = {
  saltar: 'Skip to the work', nav1: 'Work', nav2: 'Services', nav3: 'Servers', nav4: 'Contact',
  h1: 'Minecraft, built for your stream',
  sub: 'Custom events, story series, hardcore and servers for streamers and creators.',
  copiar: 'Copy my Discord', ver: 'See the work', pausa: 'Pause video',
  t_h: 'See it in action', t_p: 'Three clips recorded in game, with Spanish captions. Press play, they have sound.',
  c1_h: 'The world falls apart', c1_p: 'When you die, the world breaks block by block, the attempt counter goes up and a new one starts with a fresh seed. All automatic.',
  c2_h: 'A dragon takes your dog', c2_p: 'A hardcore run with a reason to finish it: go to the End to get him back, and if you die you start over.',
  c3_h: 'Three portals, three worlds', c3_p: 'Portals that build themselves stone by stone and lead to worlds with their own guardian, armor and music.',
  m1: 'The Sea Before', m2: 'The Eternal Storm', m3: "The Pharaoh's Night",
  q_h: 'What I can make for you',
  e_h: 'Minecraft events', e_p: 'To play with other creators or with your community. I set up the world, the rules, the challenges and what has to happen at each moment.',
  e_h2: 'What if chat plays against you?', e_p2: 'ChatControl is a mod I made that links Twitch chat to Minecraft. Your viewers type a number and it changes your game.',
  ch1: 'A zombie appears', ch2: 'A creeper appears', ch3: 'A thunderstorm starts', ch4: 'You get teleported somewhere else', ch5: 'It rains chickens',
  s1_h: 'Story series', s1_p: 'Chapters, quests and characters, so every stream has something to tell.',
  s2_h: 'Custom hardcore', s2_p: 'Death cutscene, attempt counter and an automatic new world.',
  s3_h: 'Bosses and portals', s3_p: 'Original models, animations and attacks, not the usual ones.',
  s4_h: 'Menus and camera frame', s4_p: 'The game menu and your stream frame, with your name and one shared style.',
  s5_h: 'Servers and networks', s5_p: 'Plugins, permissions, economy and proxies to join several servers.',
  sv_h: 'Servers I have worked on', sv_p: 'Over 3 years setting up servers: Survival, Gens, FullPvP and BoxPvP.',
  v1: 'Proxy network with a Gens mode: generators, ranks and economy. It ran 24/7 and passed 10 players at once.',
  v2: 'Survival with progression plugins', v3: 'Survival with custom systems', v4: 'Survival built from scratch', v5: 'Survival with full progression', v6: 'Survival focused on performance',
  k_h: 'Shall we make yours?', k_p: 'Message me on Discord with these three things and I will tell you the price and deadline before starting:',
  k1: 'Your idea, even one sentence', k2: 'Your Minecraft version', k3: 'When you need it',
  f1: 'I use AI tools for part of the work.', f2: 'Not an official Minecraft product. Not approved by or associated with Mojang or Microsoft.',
}
const extra = {
  es: { ok: 'Copiado. Búscame en Discord: plolex', mal: 'Mi Discord es: plolex', seguir: 'Reproducir vídeo', titulo: document.title },
  en: { ok: 'Copied. Find me on Discord: plolex', mal: 'My Discord is: plolex', seguir: 'Play video', titulo: 'Plolex Dev | Custom Minecraft for streamers' },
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
  let mensaje = extra[idioma].ok
  try { await navigator.clipboard.writeText('plolex') } catch { mensaje = extra[idioma].mal }
  aviso.textContent = mensaje
  aviso.classList.add('ver')
  clearTimeout(reloj)
  reloj = setTimeout(() => aviso.classList.remove('ver'), 3500)
}))

if (matchMedia('(prefers-reduced-motion: reduce)').matches) { fondo.removeAttribute('autoplay'); fondo.pause() }
pausa.addEventListener('click', () => { fondo.paused ? fondo.play() : fondo.pause() })
fondo.addEventListener('play', pintarPausa)
fondo.addEventListener('pause', pintarPausa)

// Al poner un clip se paran los demás.
const clips = [...document.querySelectorAll('.clips video')]
clips.forEach((v) => v.addEventListener('play', () => clips.forEach((o) => { if (o !== v) o.pause() })))
