// ── DATA ──



const partners = ['Premier League','La Liga','UEFA','Serie A','Bundesliga','Ligue 1','CAF','Girabola','MLS','Eredivisie','Liga Portugal','Champions League','Premier League','La Liga','UEFA','Serie A','Bundesliga','Ligue 1','CAF','FAF Angola','MLS','Eredivisie','Liga Portugal','Champions League'];

const athletes = [
  {id:1,name:'Adama Jatta',pos:'Médio Centro',cat:'medio',club:'Desportivo da Huíla',age:18,nat:'Gâmbia',height:'1.72m',foot:'Esquerdo',img:'Foto05.jpeg',goals:9,assists:6,apps:22,rating:7.8,attrs:[{n:'Velocidade',v:91},{n:'Drible',v:88},{n:'Finalização',v:82},{n:'Cruzamento',v:79},{n:'Pressing',v:80}]},
  {id:2,name:'Natan Elioteiro',pos:'Defesa Central',cat:'defesa',club:'Projecto Brincando com a Bola',age:21,nat:'Brasil',height:'1.77m',foot:'Direito',img:'Foto04.jpeg',goals:7,assists:11,apps:24,rating:7.9,attrs:[{n:'Criatividade',v:89},{n:'Passe',v:87},{n:'Drible',v:84},{n:'Finalização',v:75},{n:'Visão de Jogo',v:86}]},
  {id:3,name:'Gabriel Santos',pos:'Médio Centro',cat:'medio',club:'Jaraf (Senegal)',age:21,nat:'Brasil',height:'1.85m',foot:'Direito',img:'Foto03.jpeg',goals:2,assists:1,apps:26,rating:7.7,attrs:[{n:'Marcação',v:88},{n:'Jogo Aéreo',v:90},{n:'Leitura',v:85},{n:'Força',v:87},{n:'Saída a Jogar',v:76}]},
  {id:4,name:'Rúben',pos:'Médio Defensivo',cat:'medio',club:'FC Luanda',age:20,nat:'Angola',height:'1.80m',foot:'Direito',img:'https://images.unsplash.com/photo-1543326727-cf6c39e8f84c?w=500&q=80&fit=crop&crop=faces,top',goals:3,assists:4,apps:20,rating:7.6,attrs:[{n:'Intercepção',v:87},{n:'Marcação',v:85},{n:'Passe',v:80},{n:'Força',v:84},{n:'Liderança',v:78}]},
  {id:5,name:'Alex Ndoye',pos:'Defesa Central',cat:'defesa',club:'Luanda City',age:19,nat:'Gâmbia',height:'1.83m',foot:'Direito',img:'https://images.unsplash.com/photo-1511886929837-354d827aae26?w=500&q=80&fit=crop&crop=faces,top',goals:1,assists:2,apps:18,rating:7.5,attrs:[{n:'Marcação',v:86},{n:'Jogo Aéreo',v:84},{n:'Velocidade',v:82},{n:'Leitura',v:80},{n:'Força',v:85}]},
  {id:6,name:'Leonardo Gama',pos:'Médio Ofensivo',cat:'medio',club:'Interclube',age:19,nat:'Angola',height:'1.76m',foot:'Esquerdo',img:'https://images.unsplash.com/photo-1511886929837-354d827aae26?w=500&q=80&fit=crop&crop=faces,top',goals:5,assists:8,apps:21,rating:7.7,attrs:[{n:'Visão de Jogo',v:88},{n:'Passe',v:86},{n:'Drible',v:83},{n:'Finalização',v:77},{n:'Pressing',v:79}]},
  {id:7,name:'Catcho',pos:'Extremo',cat:'avancado',club:'FC Luanda',age:17,nat:'Angola',height:'1.70m',foot:'Direito',img:'https://images.unsplash.com/photo-1511886929837-354d827aae26?w=500&q=80&fit=crop&crop=faces,top',goals:6,assists:5,apps:15,rating:7.4,attrs:[{n:'Velocidade',v:93},{n:'Drible',v:90},{n:'Finalização',v:78},{n:'Cruzamento',v:80},{n:'Pressing',v:77}]},
  {id:8,name:'Luís',pos:'Lateral Esquerdo',cat:'defesa',club:'FC Luanda',age:21,nat:'Angola',height:'1.78m',foot:'Esquerdo',img:'https://images.unsplash.com/photo-1511886929837-354d827aae26?w=500&q=80&fit=crop&crop=faces,top',goals:3,assists:7,apps:23,rating:7.8,attrs:[{n:'Ataque',v:86},{n:'Defesa',v:84},{n:'Velocidade',v:88},{n:'Cruzamento',v:83},{n:'Resistência',v:82}]},
  /*
  {id:9,name:'Mamadu Sané',pos:'Ponta de Lança',cat:'avancado',club:'Desportivo da Huíla',age:22,nat:'Guiné-Bissau',height:'1.81m',foot:'Direito',img:'https://images.unsplash.com/photo-1624526267942-ab0ff8a3e972?w=500&q=80&fit=crop&crop=faces,top&sig=9',goals:14,assists:4,apps:28,rating:8.0,attrs:[{n:'Finalização',v:90},{n:'Posicionamento',v:88},{n:'Cabeceamento',v:85},{n:'Velocidade',v:80},{n:'Protecção de Bola',v:83}]},
  {id:10,name:'José "Jo"',pos:'Extremo / Lateral',cat:'avancado',club:'Desportivo da Huíla',age:21,nat:'Guiné-Bissau',height:'1.74m',foot:'Esquerdo',img:'https://images.unsplash.com/photo-1566577739112-5180d4bf9390?w=500&q=80&fit=crop&crop=faces,top&sig=10',goals:8,assists:9,apps:25,rating:7.9,attrs:[{n:'Drible',v:91},{n:'Velocidade',v:89},{n:'Cruzamento',v:85},{n:'Finalização',v:79},{n:'Pressing',v:82}]},
  {id:11,name:'Adulai Jalo',pos:'Ponta de Lança',cat:'avancado',club:'Desportivo da Huíla',age:19,nat:'Guiné-Bissau',height:'1.79m',foot:'Direito',img:'https://images.unsplash.com/photo-1575361204480-aadea25e6e68?w=500&q=80&fit=crop&crop=faces,top&sig=11',goals:11,assists:3,apps:22,rating:7.8,attrs:[{n:'Finalização',v:88},{n:'Velocidade',v:87},{n:'Posicionamento',v:84},{n:'Força',v:80},{n:'Drible',v:78}]},
  {id:12,name:'Zidane Na Fafe',pos:'Médio Ofensivo',cat:'medio',club:'FC Luanda',age:22,nat:'Guiné-Bissau',height:'1.76m',foot:'Esquerdo',img:'https://images.unsplash.com/photo-1543326727-cf6c39e8f84c?w=500&q=80&fit=crop&crop=faces,top&sig=12',goals:6,assists:10,apps:24,rating:7.9,attrs:[{n:'Criatividade',v:90},{n:'Passe',v:88},{n:'Drible',v:85},{n:'Finalização',v:76},{n:'Visão de Jogo',v:87}]},
  {id:13,name:'Edmundo Monteiro',pos:'Ponta de Lança',cat:'avancado',club:'FC Luanda',age:19,nat:'Guiné-Bissau',height:'1.80m',foot:'Direito',img:'https://images.unsplash.com/photo-1526232761638-5074489421a4?w=500&q=80&fit=crop&crop=faces,top&sig=13',goals:10,assists:2,apps:20,rating:7.7,attrs:[{n:'Finalização',v:87},{n:'Posicionamento',v:85},{n:'Cabeceamento',v:82},{n:'Velocidade',v:83},{n:'Força',v:80}]},
  {id:14,name:'Natan Elioterio',pos:'Defesa Central',cat:'defesa',club:'Cerrado Sport Clube',age:19,nat:'Brasil',height:'1.84m',foot:'Direito',img:'https://images.unsplash.com/photo-1517649763962-0c623066013b?w=500&q=80&fit=crop&crop=faces,top&sig=14',goals:1,assists:1,apps:16,rating:7.4,attrs:[{n:'Marcação',v:85},{n:'Jogo Aéreo',v:87},{n:'Força',v:86},{n:'Leitura',v:81},{n:'Saída a Jogar',v:77}]},
  {id:15,name:'Miguel Nzau',pos:'Extremo',cat:'avancado',club:'Guelson FC',age:19,nat:'Angola',height:'1.73m',foot:'Direito',img:'https://images.unsplash.com/photo-1511886929837-354d827aae26?w=500&q=80&fit=crop&crop=faces,top&sig=15',goals:7,assists:6,apps:18,rating:7.5,attrs:[{n:'Velocidade',v:90},{n:'Drible',v:88},{n:'Finalização',v:80},{n:'Cruzamento',v:82},{n:'Pressing',v:78}]},
  {id:16,name:'Gabriel Santos',pos:'Extremo',cat:'avancado',club:'Guelson FC',age:19,nat:'Brasil',height:'1.75m',foot:'Esquerdo',img:'https://images.unsplash.com/photo-1612872087959-10b9c0c1b7f3?w=500&q=80&fit=crop&crop=faces,top&sig=16',goals:8,assists:7,apps:19,rating:7.6,attrs:[{n:'Drible',v:89},{n:'Velocidade',v:88},{n:'Finalização',v:81},{n:'Cruzamento',v:83},{n:'Pressing',v:80}]},
   */

  ];

const testimonials = [
  {text:'A Ango Elite Soccer mudou a minha vida. Graças ao Gésio e à sua equipa consegui a minha transferência para o Desportivo da Huíla com contrato profissional. Profissionalismo e dedicação sem igual.',name:'Juni',role:'Extremo · Desportivo da Huíla',img:'https://images.unsplash.com/photo-1624526267942-ab0ff8a3e972?w=150&q=80&fit=crop&crop=faces',stars:5},
  {text:'Uma agência séria e de confiança. Trataram de toda a negociação da minha transferência para a Estrela da Amadora com total transparência. Recomendo a qualquer jogador africano.',name:'Buba Jammeh',role:'Médio · Estrela da Amadora (Portugal)',img:'https://images.unsplash.com/photo-1566577739112-5180d4bf9390?w=150&q=80&fit=crop&crop=faces',stars:5},
  {text:'Fui negociado do Livingston FC da Escócia para o Petro de Luanda pela Ango Elite Soccer. Todo o processo foi tratado com profissionalismo e rapidez. Uma agência de topo em África.',name:'Dolly Menga',role:'Avançado · Petro de Luanda',img:'https://images.unsplash.com/photo-1612872087959-10b9c0c1b7f3?w=150&q=80&fit=crop&crop=faces',stars:5},
  {text:'Profissionais de alto nível que conhecem o mercado angolano e internacional como poucos. A minha transferência para o FC Serpa em Portugal foi um sonho tornado realidade.',name:'João Mucuia',role:'Avançado · FC Serpa (Portugal)',img:'https://images.unsplash.com/photo-1575361204480-aadea25e6e68?w=150&q=80&fit=crop&crop=faces',stars:5},
];

// ── NEWS DATA ──
const news = [
  {
    featured:true,
    cat:'Transferência',
    title:'Rui Tavares assina pelo Recreativo de Huelva após negociação da Ango Elite Soccer',
    excerpt:'A Ango Elite Soccer concluiu mais uma transferência internacional de sucesso. O avançado Rui Tavares, com 22 golos na última época, rumou ao futebol espanhol num negócio histórico para o futebol angolano.',
    date:'15 Abril 2025',
    img:'Foto04.jpeg',
  },
  {
    cat:'Licenciamento',
    title:'Ango Elite Soccer renova licença FAF para o biénio 2025–2026',
    excerpt:'A Federação Angolana de Futebol confirmou a renovação do estatuto de intermediário licenciado da agência, reforçando o compromisso com a legalidade e transparência.',
    date:'2 Março 2025',
    img:'Foto07.jpeg',
  },
  {
    cat:'Talentos',
    title:'Lucas Baptista convocado pela selecção sub-23 de Angola',
    excerpt:'O extremo Lucas Baptista, representado pela Ango Elite Soccer, foi chamado à selecção angolana de sub-23 para o torneio de qualificação para os Jogos Africanos.',
    date:'18 Fevereiro 2025',
    img:'Foto09.jpeg',
  },
  {
    cat:'Parceria',
    title:'Ango Elite Soccer formaliza parceria com academia europeia de topo',
    excerpt:'Nova parceria estratégica abre portas a jovens talentos angolanos para formação em academias de referência no continente europeu.',
    date:'5 Janeiro 2025',
    img:'Foto10.jpeg',
  },
  {
    cat:'Evento',
    title:'CEO Gésio Rodrigues presente na Cimeira de Agentes da CAF no Cairo',
    excerpt:'O fundador e CEO da Ango Elite Soccer representou Angola na cimeira continental de agentes desportivos organizada pela Confederação Africana de Futebol.',
    date:'10 Dezembro 2024',
    img:'Foto11.jpeg',
  },
];

// ── BUILD NEWS ──
const newsFullContent = {
  0: `<p>A Ango Elite Soccer Athletes concluiu mais uma transferência internacional de sucesso que marca um momento histórico para o futebol angolano. O avançado Rui Tavares, com 22 golos e 5 assistências na última época pela Kabuscorp SP, assinou um contrato de dois anos com o Recreativo de Huelva, clube da segunda divisão espanhola.</p><p>A negociação, liderada pelo CEO Gésio Rodrigues, decorreu ao longo de três meses e envolveu conversações com cinco clubes europeus antes da decisão final. "Este é o resultado de anos de trabalho consistente e da confiança que os clubes europeus depositam na seriedade da nossa agência", afirmou Gésio Rodrigues.</p><p>Rui Tavares torna-se assim o quarto atleta representado pela Ango Elite Soccer a ingressar no futebol espanhol nos últimos dois anos, consolidando a presença da agência no mercado ibérico. A transferência inclui uma cláusula de recompra a favor da Kabuscorp SP.</p><p>O jogador, de 28 anos, é considerado um dos avançados mais completos do futebol angolano e deverá juntar-se ao plantel do Recreativo de Huelva para a pré-temporada em Julho de 2025.</p>`,
  1: `<p>A Federação Angolana de Futebol confirmou oficialmente a renovação do estatuto de intermediário licenciado da Ango Elite Soccer Athletes para o biénio 2025–2026, reforçando o compromisso contínuo da empresa com a legalidade e transparência no futebol angolano.</p><p>A renovação foi processada após auditoria completa às operações da agência, verificando o cumprimento integral dos regulamentos da FIFA e da FAF em todas as transferências intermediadas durante o período 2023–2024. A Ango Elite Soccer foi uma das poucas agências a obter renovação imediata sem condicionantes.</p><p>"Manter o licenciamento actualizado é uma prioridade absoluta para nós. É a garantia que damos aos atletas, aos clubes e às famílias de que trabalhamos sempre dentro da lei", declarou o CEO Gésio Rodrigues em comunicado.</p>`,
  2: `<p>O extremo Lucas Baptista, representado pela Ango Elite Soccer Athletes, recebeu a primeira convocatória para a selecção angolana de sub-23, que vai disputar a fase de qualificação para os Jogos Africanos em Agosto de 2025.</p><p>Lucas Baptista, de 21 anos, destacou-se na última época pelo Recreativo do Libolo com 12 golos e 10 assistências em 25 jogos, sendo considerado um dos jovens mais promissores do futebol angolano. A sua velocidade, drible e capacidade de finalização têm atraído a atenção de vários clubes europeus.</p><p>"Estamos muito orgulhosos da convocatória do Lucas. É o reconhecimento do trabalho que ele tem feito e do acompanhamento próximo que a nossa equipa tem dado à sua carreira", referiu a Ango Elite Soccer em nota oficial.</p>`,
  3: `<p>A Ango Elite Soccer Athletes formalizou uma parceria estratégica com uma academia de futebol de referência no continente europeu, abrindo novas oportunidades para jovens talentos angolanos acederem a formação de alto nível fora do país.</p><p>O acordo prevê a realização de estágios de curta e longa duração para atletas entre os 16 e os 21 anos representados pela agência, com avaliação técnica por parte de treinadores certificados UEFA. Os melhores perfis poderão ser integrados nas equipas de formação da academia parceira.</p><p>Os detalhes da academia parceira serão divulgados em breve por questões de confidencialidade contratual. A parceria entra em vigor a partir de Setembro de 2025.</p>`,
  4: `<p>O CEO Gésio Rodrigues representou Angola na Cimeira de Agentes Desportivos organizada pela Confederação Africana de Futebol (CAF) no Cairo, Egipto, a 10 de Dezembro de 2024. O evento reuniu mais de 150 agentes e intermediários de todo o continente africano.</p><p>Durante a cimeira, Gésio Rodrigues participou num painel de discussão sobre "O Papel dos Intermediários no Desenvolvimento do Futebol Africano", onde partilhou a experiência da Ango Elite Soccer no mercado angolano e as estratégias adoptadas para projecção internacional dos atletas.</p><p>A presença neste tipo de fóruns internacionais reflecte o reconhecimento crescente da Ango Elite Soccer como agência de referência em Angola e o trabalho contínuo de networking que tem permitido abrir portas em mercados como Portugal, Espanha, França e países do Golfo.</p>`,
};
(function(){
  const grid = document.getElementById('newsGrid');
  news.forEach((n,i) => {
    const card = document.createElement('div');
    card.className = 'news-card reveal' + (n.featured?' featured':'') + (i>0?' reveal-d'+(Math.min(i,5)):' ');
    card.innerHTML = `
      <div class="news-card-img-wrap">
        <img class="news-card-img" src="${n.img}" alt="${n.title}" loading="lazy">
      </div>
      <div class="news-card-body">
        <span class="news-card-cat">${n.cat}</span>
        <div class="news-card-title">${n.title}</div>
        <p class="news-card-excerpt">${n.excerpt}</p>
        <div class="news-card-footer">
          <span>📅 ${n.date}</span>
          <span class="news-card-read">Ler mais →</span>
        </div>
      </div>`;
    // Apenas o botão "Ler mais" abre o modal
    card.querySelector('.news-card-read').addEventListener('click', () => openNewsModal(i));
    grid.appendChild(card);
  });
})();

// ── NEWS MODAL ──
function openNewsModal(idx){
  const n = news[idx];
  document.getElementById('newsModalImg').src = n.img;
  document.getElementById('newsModalCat').textContent = n.cat;
  document.getElementById('newsModalTitle').textContent = n.title;
  document.getElementById('newsModalMeta').innerHTML = `<span>📅 ${n.date}</span><span>🏷️ ${n.cat}</span><span>✍️ Ango Elite Soccer</span>`;
  document.getElementById('newsModalContent').innerHTML = newsFullContent[idx] || `<p>${n.excerpt}</p>`;
  document.getElementById('newsModal').classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeNewsModal(){
  document.getElementById('newsModal').classList.remove('open');
  document.body.style.overflow = '';
}
document.getElementById('newsModal').addEventListener('click', e => { if(e.target===e.currentTarget) closeNewsModal(); });

// ── BUILD PARTNERS ──
(function(){
  const track = document.getElementById('partnersTrack');
  const items = [...partners,...partners];
  items.forEach(p=>{
    const el=document.createElement('div');
    el.className='partner-item';el.textContent=p;
    track.appendChild(el);
  });
})();

// ── BUILD ATHLETES ──
(function(){
  const grid=document.getElementById('athletesGrid');
  athletes.forEach(a=>{
    const card=document.createElement('div');
    card.className='athlete-card';card.dataset.cat=a.cat;
    card.innerHTML=`
      <img class="athlete-card-img" src="${a.img}" alt="${a.name}" loading="lazy">
      <span class="athlete-pos-badge">${a.pos.split(' ')[0]}</span>
      <div class="athlete-card-overlay">
        <div class="athlete-name">${a.name}</div>
        <div class="athlete-club">${a.club}</div>
        <button class="athlete-view-btn" onclick="openModal(${a.id})">Ver Perfil →</button>
      </div>`;
    grid.appendChild(card);
  });
})();

// ── FILTERS ──
document.querySelectorAll('.filter-btn').forEach(btn=>{
  btn.addEventListener('click',()=>{
    document.querySelectorAll('.filter-btn').forEach(b=>b.classList.remove('active'));
    btn.classList.add('active');
    const f=btn.dataset.filter;
    document.querySelectorAll('.athlete-card').forEach(c=>{
      c.classList.toggle('hidden', f!=='all' && c.dataset.cat!==f);
    });
  });
});

// ── BUILD TESTIMONIALS — carrossel 2 colunas, sem botões ──
(function(){
  const slider = document.getElementById('testimonialsSlider');
  if (!slider || !testimonials.length) return;
  const PER_PAGE = 2;
  const pages = [];
  for (let i = 0; i < testimonials.length; i += PER_PAGE)
    pages.push(testimonials.slice(i, i + PER_PAGE));
  const track = document.createElement('div');
  track.className = 'testimonials-track';
  pages.forEach(page => {
    const pg = document.createElement('div');
    pg.className = 'testimonials-page';
    pg.innerHTML = page.map(t => `
      <div class="testimonial-card">
        <div class="testimonial-stars">${'★'.repeat(t.stars)}</div>
        <p class="testimonial-text">"${t.text}"</p>
        <div class="testimonial-author">
          <img class="testimonial-avatar" src="${t.img}" alt="${t.name}">
          <div><div class="testimonial-name">${t.name}</div><div class="testimonial-role">${t.role}</div></div>
        </div>
      </div>`).join('');
    track.appendChild(pg);
  });
  slider.appendChild(track);
  let cur = 0, autoTimer = null;
  const total = pages.length;
  function go(idx){
    cur = ((idx % total) + total) % total;
    track.style.transform = `translateX(-${cur * 100}%)`;
    resetAuto();
  }
  function resetAuto(){
    clearTimeout(autoTimer);
    autoTimer = setTimeout(() => go(cur + 1), 6000);
  }
  slider.addEventListener('mouseenter', () => clearTimeout(autoTimer));
  slider.addEventListener('mouseleave', resetAuto);
  let touchX = 0;
  slider.addEventListener('touchstart', e => { touchX = e.touches[0].clientX; }, {passive:true});
  slider.addEventListener('touchend', e => {
    const diff = touchX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) go(diff > 0 ? cur + 1 : cur - 1);
  }, {passive:true});
  go(0);
})();

// ── MODAL ──
let currentAthleteId = null;
function openModal(id){
  const a=athletes.find(x=>x.id===id);if(!a)return;
  currentAthleteId=id;
  document.getElementById('modalImg').src=a.img;
  document.getElementById('modalPos').textContent=a.pos;
  document.getElementById('modalName').textContent=a.name;
  document.getElementById('modalClub').textContent=a.club+' · Angola';
  document.getElementById('modalMeta').innerHTML=`
    <div class="modal-meta-item"><label>Idade</label><span>${a.age} anos</span></div>
    <div class="modal-meta-item"><label>Altura</label><span>${a.height}</span></div>
    <div class="modal-meta-item"><label>Nacionalidade</label><span>${a.nat}</span></div>
    <div class="modal-meta-item"><label>Pé Preferido</label><span>${a.foot}</span></div>`;
  document.getElementById('playerModal').classList.add('open');
  document.body.style.overflow='hidden';
}
function closeModal(){
  document.getElementById('playerModal').classList.remove('open');
  document.body.style.overflow='';
}
document.getElementById('playerModal').addEventListener('click',e=>{if(e.target===e.currentTarget)closeModal()});

// ── EXPRESS INTEREST (modal → contact form pre-fill) ──
function expressInterest(){
  const a=athletes.find(x=>x.id===currentAthleteId);if(!a)return;
  closeModal();
  setTimeout(()=>{
    // pre-fill subject
    const subjectEl=document.getElementById('fsubject');
    subjectEl.value='Transferência / Negociação';
    // pre-fill message
    const msgEl=document.getElementById('fmsg');
    msgEl.value=`Olá,\n\nTenho interesse no atleta ${a.name} (${a.pos} · ${a.club}).\n\nGostaria de receber mais informações sobre a disponibilidade e condições de transferência.\n\nAguardo o vosso contacto.`;
    // store athlete in hidden field
    document.getElementById('fathlete').value=a.name;
    // show banner
    const banner=document.getElementById('athlete-interest-banner');
    const text=document.getElementById('athlete-interest-text');
    banner.style.display='block';
    text.textContent=`${a.name} · ${a.pos} · ${a.club}`;
    // scroll to contacts
    document.getElementById('contacts').scrollIntoView({behavior:'smooth'});
    showToast(`Interesse em ${a.name} registado! Formulário pré-preenchido. ⚽`);
  },500);
}
function clearAthleteInterest(){
  document.getElementById('fathlete').value='';
  document.getElementById('athlete-interest-banner').style.display='none';
  document.getElementById('fmsg').value='';
  document.getElementById('fsubject').value='';
}
// also wire up management panel interest button
function expressInterestById(id){
  currentAthleteId=id;
  closeMgmt();
  expressInterest();
}

// ── PLAYER MANAGEMENT PANEL ──
let mgmtViewMode = 'grid';

function openMgmt(){
  document.getElementById('player-mgmt').classList.add('open');
  document.body.style.overflow='hidden';
  renderMgmtGrid();
}
function closeMgmt(){
  document.getElementById('player-mgmt').classList.remove('open');
  document.body.style.overflow='';
}
function setMgmtView(mode){
  mgmtViewMode = mode;
  document.getElementById('mgmtViewGrid').classList.toggle('active', mode==='grid');
  document.getElementById('mgmtViewList').classList.toggle('active', mode==='list');
  renderMgmtGrid();
}
function renderMgmtGrid(){
  const search=document.getElementById('mgmtSearch').value.toLowerCase();
  const pos=document.getElementById('mgmtPos').value;
  const sortKey=document.getElementById('mgmtSort').value;
  let list=[...athletes];
  if(pos) list=list.filter(a=>a.cat===pos);
  if(search) list=list.filter(a=>
    a.name.toLowerCase().includes(search)||
    a.club.toLowerCase().includes(search)||
    a.pos.toLowerCase().includes(search)
  );
  const sortMap={name:(a,b)=>a.name.localeCompare(b.name),rating:(a,b)=>b.rating-a.rating,goals:(a,b)=>b.goals-a.goals,age:(a,b)=>a.age-b.age};
  list.sort(sortMap[sortKey]||sortMap.name);
  const container=document.getElementById('mgmtGrid');
  document.getElementById('mgmtCount').textContent=list.length+' jogador'+(list.length!==1?'es':'');
  if(!list.length){
    container.innerHTML='<div class="pmgmt-empty" style="grid-column:1/-1">Nenhum jogador encontrado.</div>';
    return;
  }
  if(mgmtViewMode==='grid'){
    container.className='pmgmt-grid';
    container.innerHTML=list.map(a=>`
      <div class="pmgmt-card">
        <div class="pmgmt-card-photo-wrap">
          <img class="pmgmt-card-photo" src="${a.img}" alt="${a.name}" loading="lazy">
          <span class="pmgmt-card-pos">${a.pos.split(' ')[0]}</span>
          <div class="pmgmt-card-overlay">
            <div class="pmgmt-card-name">${a.name}</div>
            <div class="pmgmt-card-club">${a.club}</div>
          </div>
        </div>
        <div class="pmgmt-card-body">
          <div style="font-family:'Oswald',sans-serif;font-size:.68rem;letter-spacing:.1em;color:var(--grey);margin-bottom:.7rem">${a.nat} · ${a.age} anos · ${a.pos}</div>
          <div class="pmgmt-card-actions">
            <button class="pmgmt-btn" onclick="closeMgmt();setTimeout(()=>openModal(${a.id}),200)">Ver Perfil</button>
            <button class="pmgmt-btn interest" onclick="expressInterestById(${a.id})">⚡ Interesse</button>
          </div>
        </div>
      </div>`).join('');
  } else {
    container.className='';
    container.innerHTML=`
      <div class="bp-list">
        <div class="bp-list-header" style="grid-template-columns:50px 1fr 120px 60px 60px 60px 70px 130px">
          <div></div><div>Jogador</div><div>Clube</div>
          <div>Idade</div><div>Golos</div><div>Assist.</div><div>Rating</div><div>Ações</div>
        </div>
        ${list.map(a=>`
        <div class="bp-list-row" style="grid-template-columns:50px 1fr 120px 60px 60px 60px 70px 130px" onclick="closeMgmt();setTimeout(()=>openModal(${a.id}),200)">
          <img class="bp-list-avatar" src="${a.img}" alt="${a.name}" loading="lazy">
          <div class="bp-list-info"><div class="name">${a.name}</div><div class="pos">${a.pos}</div></div>
          <div class="bp-list-clubs">${a.club}</div>
          <div class="bp-list-stat"><div class="n">${a.age}</div><div class="l">anos</div></div>
          <div class="bp-list-stat"><div class="n">${a.goals}</div><div class="l">Golos</div></div>
          <div class="bp-list-stat"><div class="n">${a.assists}</div><div class="l">Assist.</div></div>
          <div class="bp-list-stat"><div class="n">${a.rating}</div><div class="l">Rating</div></div>
          <div onclick="event.stopPropagation()" style="display:flex;gap:.4rem">
            <button class="pmgmt-btn" onclick="closeMgmt();setTimeout(()=>openModal(${a.id}),200)">Perfil</button>
            <button class="pmgmt-btn interest" onclick="expressInterestById(${a.id})">⚡</button>
          </div>
        </div>`).join('')}
      </div>`;
  }
}
function resetMgmtFilters(){
  document.getElementById('mgmtSearch').value='';
  document.getElementById('mgmtPos').value='';
  document.getElementById('mgmtSort').value='name';
  renderMgmtGrid();
}

document.getElementById('mgmtSearch').addEventListener('input',renderMgmtGrid);
document.getElementById('mgmtPos').addEventListener('change',renderMgmtGrid);
document.getElementById('mgmtSort').addEventListener('change',renderMgmtGrid);

// ── TEAM PANEL ──
const teamMembers = [
  
  {name:'Shachar Greenberg',role:'Agente FIFA',img:'Foto02.jpeg', bio:'Proprietário Agente FIFA Israelita de nacionalidade agente FIFA um portfólio de negócios muito grande, considerado um dos empresários mais influentes de Israel, responsável pelas maiores transferências do mercado de Israel para fora, dono da Multi internacional israelita SG Management é o principal parceiro da agência',hls:['10+ anos em gestão desportiva','Coordenação de 60+ transferências','Fluente em PT, EN e FR']},
 // {name:'Marta Lopes',role:'Assistente de Direcção',img:'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=500&q=80',bio:'Suporte operacional à direcção da agência. Gere a agenda do CEO, coordena eventos e representa a agência em iniciativas de responsabilidade social no desporto angolano.',hls:['Gestão de agenda executiva','Coordenação de eventos','RSE e comunicação institucional']},

];

function openTeamPanel(){
  const grid=document.getElementById('teamPanelGrid');
  grid.innerHTML=teamMembers.map(m=>`
    <div class="team-card">
      <div class="team-card-img-wrap">
        <img class="team-card-img" src="${m.img}" alt="${m.name}" loading="lazy" style="object-position:top">
      </div>
      <div class="team-card-body">
        <div class="team-card-role">${m.role}</div>
        <div class="team-card-name">${m.name}</div>
        <p class="team-card-bio">${m.bio}</p>
        <div class="team-card-hls">${m.hls.map(h=>`<div class="team-card-hl">${h}</div>`).join('')}</div>
      </div>
    </div>`).join('');
  document.getElementById('team-panel').classList.add('open');
  document.body.style.overflow='hidden';
}
function closeTeamPanel(){
  document.getElementById('team-panel').classList.remove('open');
  document.body.style.overflow='';
}

// ── COUNTERS ──
let countersDone=false;
function runCounters(){
  if(countersDone)return;countersDone=true;
  document.querySelectorAll('[data-target]').forEach(el=>{
    const target=+el.dataset.target;let cur=0;
    const step=Math.max(1,Math.floor(target/60));
    const t=setInterval(()=>{
      cur=Math.min(cur+step,target);
      el.textContent=cur+(target>100?'+':'');
      if(cur>=target)clearInterval(t);
    },25);
  });
}

// ── NAVBAR ──
window.addEventListener('scroll',()=>{
  document.getElementById('navbar').classList.toggle('scrolled',window.scrollY>60);
});

// ── HAMBURGER ──
const ham=document.getElementById('hamburger');
const mob=document.getElementById('mobileMenu');
ham.addEventListener('click',()=>{ham.classList.toggle('open');mob.classList.toggle('open')});
document.querySelectorAll('.mob-link').forEach(l=>l.addEventListener('click',()=>{ham.classList.remove('open');mob.classList.remove('open')}));

// ── REVEAL ──
const revObs=new IntersectionObserver(entries=>{
  entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');revObs.unobserve(e.target)}});
},{threshold:.1});
document.querySelectorAll('.reveal').forEach(el=>revObs.observe(el));
// observe dynamically added news cards
document.querySelectorAll('#newsGrid .news-card').forEach(el=>revObs.observe(el));

// ── STATS COUNTER TRIGGER ──
const statsObs=new IntersectionObserver(entries=>{entries.forEach(e=>{if(e.isIntersecting)runCounters()})},{threshold:.3});
const statsEl=document.getElementById('stats');if(statsEl)statsObs.observe(statsEl);

// ── TOAST ──
// ── MODAL DE CONTACTO ──
function openContactModal(){
  document.getElementById('contactModal').classList.add('open');
  document.body.style.overflow='hidden';
}
function closeContactModal(){
  document.getElementById('contactModal').classList.remove('open');
  document.body.style.overflow='';
}
document.getElementById('contactModal').addEventListener('click',function(e){
  if(e.target===this) closeContactModal();
});
document.addEventListener('keydown',function(e){
  if(e.key==='Escape') closeContactModal();
});
function handleContactModalSubmit(e){
  e.preventDefault();
  var name=document.getElementById('cm-fname').value.trim();
  var email=document.getElementById('cm-femail').value.trim();
  var subject=document.getElementById('cm-fsubject').value;
  var msg=document.getElementById('cm-fmsg').value.trim();
  if(!name||!email||!subject||!msg){showToast('Por favor preencha todos os campos obrigatórios.','error');return;}
  if(!/\S+@\S+\.\S+/.test(email)){showToast('Email inválido. Verifique o endereço.','error');return;}
  closeContactModal();
  e.target.reset();
  showToast('Mensagem enviada com sucesso! Responderemos em breve. ⚽');
}

function showToast(msg,type='success'){
  const c=document.getElementById('toastContainer');
  const t=document.createElement('div');
  t.className=`toast ${type}`;
  t.innerHTML=`<span class="toast-icon">${type==='success'?'✅':'❌'}</span><span class="toast-msg">${msg}</span>`;
  c.appendChild(t);
  requestAnimationFrame(()=>{requestAnimationFrame(()=>t.classList.add('show'))});
  setTimeout(()=>{t.classList.remove('show');setTimeout(()=>t.remove(),400)},4000);
}

// ── FORM ──
function handleFormSubmit(e){
  e.preventDefault();
  const name=document.getElementById('fname').value.trim();
  const email=document.getElementById('femail').value.trim();
  const subject=document.getElementById('fsubject').value;
  const msg=document.getElementById('fmsg').value.trim();
  let valid=true;
  [['fname',name],['femail',email],['fsubject',subject],['fmsg',msg]].forEach(([id,val])=>{
    const el=document.getElementById(id);
    if(!val){el.classList.add('error');valid=false}else el.classList.remove('error');
  });
  if(!valid){showToast('Por favor preencha todos os campos obrigatórios.','error');return}
  if(!/\S+@\S+\.\S+/.test(email)){document.getElementById('femail').classList.add('error');showToast('Email inválido.','error');return}
  showToast('Mensagem enviada com sucesso! Entraremos em contacto brevemente. ⚽');
  e.target.reset();
}

// ── HERO CAROUSEL ──
(function(){
  const slides   = document.querySelectorAll('.hero-slide');
  const bgItems  = document.querySelectorAll('.hero-bg-item');
  const dotsEl   = document.getElementById('heroDots');
  const counterEl= document.getElementById('heroCounter');
  const progress = document.getElementById('heroProgress');
  const total    = slides.length;
  let current = 0, autoTimer = null;

  // build dots & side ticks
  slides.forEach((_,i)=>{
    const d = document.createElement('button');
    d.className = 'hero-dot'+(i===0?' active':'');
    d.setAttribute('aria-label','Slide '+(i+1));
    d.addEventListener('click',()=>goTo(i));
    dotsEl.appendChild(d);

    const t = document.createElement('div');
    t.className = 'hero-counter-item'+(i===0?' active':'');
    t.addEventListener('click',()=>goTo(i));
    counterEl.appendChild(t);
  });

  function startProgress(){
    progress.style.transition = 'none';
    progress.style.width = '0';
    requestAnimationFrame(()=>requestAnimationFrame(()=>{
      progress.style.transition = 'width 7s linear';
      progress.style.width = '100%';
    }));
  }

  function goTo(idx){
    if(idx === current) return;
    clearTimeout(autoTimer);

    const prev = current;
    current = (idx + total) % total;

    // ── BG: swap active on images (crossfade) ──
    bgItems[prev].classList.remove('active');
    bgItems[current].classList.add('active');

    // ── CONTENT: mark old slide as leaving, remove after animation ──
    slides[prev].classList.add('leaving');
    slides[prev].classList.remove('active');
    setTimeout(()=> slides[prev].classList.remove('leaving'), 450);

    // ── CONTENT: activate new slide ──
    slides[current].classList.add('active');

    // ── CONTROLS ──
    dotsEl.children[prev].classList.remove('active');
    dotsEl.children[current].classList.add('active');
    counterEl.children[prev].classList.remove('active');
    counterEl.children[current].classList.add('active');

    startProgress();
    autoTimer = setTimeout(()=>goTo(current+1), 7000);
  }

  document.getElementById('heroNext').addEventListener('click',()=>goTo(current+1));
  document.getElementById('heroPrev').addEventListener('click',()=>goTo(current-1));

  // keyboard
  document.addEventListener('keydown',e=>{
    if(document.activeElement.tagName==='INPUT'||document.activeElement.tagName==='TEXTAREA') return;
    if(e.key==='ArrowRight') goTo(current+1);
    if(e.key==='ArrowLeft')  goTo(current-1);
  });

  // touch swipe
  let touchX = 0;
  const heroEl = document.getElementById('hero');
  heroEl.addEventListener('touchstart',e=>{ touchX=e.touches[0].clientX; },{passive:true});
  heroEl.addEventListener('touchend',e=>{
    const diff = touchX - e.changedTouches[0].clientX;
    if(Math.abs(diff)>50) goTo(diff>0 ? current+1 : current-1);
  },{passive:true});

  // pause on hover
  heroEl.addEventListener('mouseenter',()=> clearTimeout(autoTimer));
  heroEl.addEventListener('mouseleave',()=>{
    clearTimeout(autoTimer);
    autoTimer = setTimeout(()=>goTo(current+1), 7000);
  });

  // kick off
  startProgress();
  autoTimer = setTimeout(()=>goTo(1), 7000);
})();

// ── BUSINESS PROFILE DATA ──
const bizPlayers = [
  {id:"b1",name:"Jacques Tuyisenge",pos:"Avançado",cat:"avancado",
   img:"Foto03.jpeg",
   status:"completed",statusLabel:"Concluído",
   nat:"Ruanda",fromClub:"Gor Mahia (Quénia)",toClub:"Petro de Luanda",country:"Angola",
   year:2019,fee:"150.000 USD",contract:"Definitivo",
   goals:18,assists:5,apps:34,rating:8.1,mins:2890,
   attrs:[{n:"Finalização",v:91},{n:"Velocidade",v:88},{n:"Posicionamento",v:86},{n:"Drible",v:82},{n:"Força",v:79}],
   timeline:[{date:"18/07/2019",text:"Transferência de Gor Mahia (Quénia) para Petro de Luanda por 150.000 USD"}]},
  
   {id:"b2",name:"Sesugh Dennis",pos:"Avançado",cat:"avancado",
   img:"Foto04.jpeg",
   status:"completed",statusLabel:"Concluído",
   nat:"Nigéria",fromClub:"Kaduna United",toClub:"Petro de Luanda",country:"Angola",
   year:2017,fee:"8 Milhões KZ",contract:"Definitivo",
   goals:12,assists:4,apps:28,rating:7.8,mins:2240,
   attrs:[{n:"Finalização",v:88},{n:"Velocidade",v:86},{n:"Força",v:85},{n:"Drible",v:80},{n:"Pressing",v:78}],
   timeline:[{date:"14/08/2017",text:"Transferência de Kaduna United (Nigéria) para Petro de Luanda — 8 Milhões KZ"}]},

  {id:"b3",name:"Isaac Mensah",pos:"Médio",cat:"medio",
   img:"Foto05.jpeg",
   status:"completed",statusLabel:"Concluído",
   nat:"Gana",fromClub:"Hearts of Oak",toClub:"Petro de Luanda",country:"Angola",
   year:2018,fee:"Transferência Livre",contract:"Definitivo",
   goals:5,assists:9,apps:26,rating:7.6,mins:2080,
   attrs:[{n:"Passe",v:87},{n:"Visão de Jogo",v:85},{n:"Controlo",v:83},{n:"Pressing",v:80},{n:"Velocidade",v:76}],
   timeline:[{date:"15/09/2018",text:"Transferência livre de Hearts of Oak (Gana) para Petro de Luanda"}]},

  {id:"b4",name:"Inusah Musah",pos:"Médio",cat:"medio",
   img:"https://images.unsplash.com/photo-1543326727-cf6c39e8f84c?w=500&q=80&fit=crop&crop=faces,top&sig=biz4",
   status:"completed",statusLabel:"Concluído",
   nat:"Gana",fromClub:"Hearts of Oak",toClub:"Petro de Luanda",country:"Angola",
   year:2018,fee:"Transferência Livre",contract:"Definitivo",
   goals:4,assists:7,apps:24,rating:7.5,mins:1920,
   attrs:[{n:"Passe",v:86},{n:"Controlo",v:84},{n:"Pressing",v:82},{n:"Velocidade",v:79},{n:"Liderança",v:77}],
   timeline:[{date:"15/09/2018",text:"Transferência livre de Hearts of Oak (Gana) para Petro de Luanda"}]},

  {id:"b5",name:"Picas Sengi",pos:"Avançado",cat:"avancado",
   img:"https://images.unsplash.com/photo-1526232761638-5074489421a4?w=500&q=80&fit=crop&crop=faces,top&sig=biz5",
   status:"active",statusLabel:"Em Actividade",
   nat:"Angola",fromClub:"Petro de Luanda (Juniores)",toClub:"Petro de Luanda",country:"Angola",
   year:2019,fee:"Contrato Profissional",contract:"Promoção Interna",
   goals:16,assists:6,apps:30,rating:7.9,mins:2480,
   attrs:[{n:"Finalização",v:87},{n:"Posicionamento",v:85},{n:"Velocidade",v:83},{n:"Drible",v:80},{n:"Cabeceamento",v:78}],
   timeline:[{date:"2019",text:"Promoção dos juniores para os seniores do Petro de Luanda"}]},

  {id:"b6",name:"Rui Janota",pos:"Médio",cat:"medio",
   img:"https://images.unsplash.com/photo-1517649763962-0c623066013b?w=500&q=80&fit=crop&crop=faces,top&sig=biz6",
   status:"completed",statusLabel:"Concluído",
   nat:"Portugal",fromClub:"Real Massamá",toClub:"Estrela de Maio (Benguela)",country:"Angola",
   year:2017,fee:"Transferência Livre",contract:"Definitivo",
   goals:3,assists:8,apps:22,rating:7.4,mins:1760,
   attrs:[{n:"Passe",v:85},{n:"Visão de Jogo",v:83},{n:"Técnica",v:82},{n:"Pressing",v:78},{n:"Liderança",v:76}],
   timeline:[{date:"15/08/2017",text:"Transferência livre de Real Massamá (Portugal) para Estrela de Maio, Benguela"}]},
  
  {id:"b7",name:"Kingsley Koffi Kissy",pos:"Avançado",cat:"avancado",
   img:"https://images.unsplash.com/photo-1511886929837-354d827aae26?w=500&q=80&fit=crop&crop=faces,top&sig=biz7",
   status:"completed",statusLabel:"Concluído",
   nat:"Gana",fromClub:"Hearts of Oak",toClub:"Desportivo da Huíla",country:"Angola",
   year:2017,fee:"Transferência Livre",contract:"Definitivo",
   goals:10,assists:3,apps:25,rating:7.6,mins:2000,
   attrs:[{n:"Finalização",v:86},{n:"Velocidade",v:85},{n:"Drible",v:83},{n:"Posicionamento",v:80},{n:"Força",v:78}],
   timeline:[{date:"13/08/2017",text:"Transferência livre de Hearts of Oak (Gana) para Desportivo da Huíla"}]},

  {id:"b8",name:"Frederick Boateng",pos:"Avançado",cat:"avancado",
   img:"https://images.unsplash.com/photo-1612872087959-10b9c0c1b7f3?w=500&q=80&fit=crop&crop=faces,top&sig=biz8",
   status:"completed",statusLabel:"Concluído",
   nat:"Gana",fromClub:"Asante Kotoko",toClub:"Desportivo da Huíla",country:"Angola",
   year:2019,fee:"Transferência Livre",contract:"Definitivo",
   goals:13,assists:4,apps:27,rating:7.7,mins:2160,
   attrs:[{n:"Finalização",v:88},{n:"Força",v:86},{n:"Posicionamento",v:84},{n:"Cabeceamento",v:82},{n:"Velocidade",v:79}],
   timeline:[{date:"13/08/2019",text:"Transferência livre de Asante Kotoko (Gana) para Desportivo da Huíla"}]},

  {id:"b9",name:"Dolly Menga",pos:"Avançado",cat:"avancado",
   img:"https://images.unsplash.com/photo-1624526267942-ab0ff8a3e972?w=500&q=80&fit=crop&crop=faces,top&sig=biz9",
   status:"completed",statusLabel:"Concluído",
   nat:"Bélgica/Angola",fromClub:"Livingston FC (Escócia)",toClub:"Petro de Luanda",country:"Angola",
   year:2020,fee:"Empréstimo 40.000 USD",contract:"Empréstimo 2 anos",
   goals:20,assists:7,apps:38,rating:8.3,mins:3220,
   attrs:[{n:"Finalização",v:91},{n:"Força",v:89},{n:"Cabeceamento",v:87},{n:"Posicionamento",v:85},{n:"Velocidade",v:80}],
   timeline:[{date:"31/01/2020",text:"Empréstimo de 2 anos de Livingston FC (Escócia) para Petro de Luanda — 40.000 USD"}]},
  
  {id:"b10",name:"Buba Jammeh",pos:"Médio",cat:"medio",
   img:"https://images.unsplash.com/photo-1566577739112-5180d4bf9390?w=500&q=80&fit=crop&crop=faces,top&sig=biz10",
   status:"completed",statusLabel:"Concluído",
   nat:"Gâmbia",fromClub:"Interclube",toClub:"Estrela da Amadora (Portugal)",country:"Portugal",
   year:2023,fee:"125.000 USD",contract:"Definitivo",
   goals:8,assists:11,apps:32,rating:8.0,mins:2700,
   attrs:[{n:"Passe",v:89},{n:"Visão de Jogo",v:87},{n:"Controlo",v:85},{n:"Pressing",v:82},{n:"Liderança",v:80}],
   timeline:[{date:"03/08/2022",text:"BK Milan → Interclube: 45 Milhões KZ / 75% passe"},{date:"14/05/2023",text:"Interclube → Estrela da Amadora (Portugal): 125.000 USD"}]},

  {id:"b11",name:"Modou Lamin Marong",pos:"Médio",cat:"medio",
   img:"https://images.unsplash.com/photo-1575361204480-aadea25e6e68?w=500&q=80&fit=crop&crop=faces,top&sig=biz11",
   status:"loan",statusLabel:"Cedência",
   nat:"Gâmbia",fromClub:"Steve Biko",toClub:"Interclube",country:"Angola",
   year:2022,fee:"Empréstimo c/ opção",contract:"Cedência",
   goals:5,assists:7,apps:24,rating:7.7,mins:1920,
   attrs:[{n:"Passe",v:86},{n:"Controlo",v:84},{n:"Pressing",v:82},{n:"Velocidade",v:80},{n:"Visão de Jogo",v:83}],
   timeline:[{date:"04/08/2022",text:"Empréstimo com opção de compra de Steve Biko para Interclube"}]},

  {id:"b12",name:"Mimitcha",pos:"Médio",cat:"medio",
   img:"https://images.unsplash.com/photo-1543326727-cf6c39e8f84c?w=500&q=80&fit=crop&crop=faces,top&sig=biz12",
   status:"completed",statusLabel:"Concluído",
   nat:"Cabo Verde",fromClub:"Mindelense",toClub:"Desportivo da Huíla",country:"Angola",
   year:2022,fee:"15 Milhões KZ",contract:"Definitivo",
   goals:6,assists:8,apps:26,rating:7.8,mins:2080,
   attrs:[{n:"Criatividade",v:88},{n:"Passe",v:86},{n:"Drible",v:84},{n:"Técnica",v:82},{n:"Pressing",v:78}],
   timeline:[{date:"09/08/2022",text:"Transferência de Mindelense (Cabo Verde) para Desportivo da Huíla — 15 Milhões KZ"}]},
  
  {id:"b13",name:"João Mucuia",pos:"Avançado",cat:"avancado",
   img:"https://images.unsplash.com/photo-1526232761638-5074489421a4?w=500&q=80&fit=crop&crop=faces,top&sig=biz13",
   status:"active",statusLabel:"Em Actividade",
   nat:"Angola",fromClub:"Desportivo da Huíla",toClub:"FC Serpa (Portugal)",country:"Portugal",
   year:2023,fee:"Transferência Livre",contract:"Definitivo",
   goals:9,assists:3,apps:25,rating:7.7,mins:2000,
   attrs:[{n:"Finalização",v:86},{n:"Velocidade",v:84},{n:"Posicionamento",v:82},{n:"Drible",v:79},{n:"Força",v:78}],
   timeline:[{date:"09/08/2023",text:"Transferência livre de Desportivo da Huíla para FC Serpa — Portugal"}]},
  
   {id:"b14",name:"Mamadou Sadio",pos:"Defesa Central",cat:"defesa",
   img:"https://images.unsplash.com/photo-1517649763962-0c623066013b?w=500&q=80&fit=crop&crop=faces,top&sig=biz14",
   status:"active",statusLabel:"Em Actividade",
   nat:"Senegal",fromClub:"Desportivo da Huíla",toClub:"Sagrada Esperança",country:"Angola",
   year:2023,fee:"Empréstimo 1 ano",contract:"Cedência 1 ano",
   goals:2,assists:1,apps:28,rating:7.8,mins:2350,
   attrs:[{n:"Marcação",v:89},{n:"Jogo Aéreo",v:91},{n:"Leitura",v:86},{n:"Força",v:88},{n:"Saída a Jogar",v:78}],
   timeline:[{date:"07/08/2023",text:"Empréstimo de 1 ano de Desportivo da Huíla para Sagrada Esperança"},{date:"2025",text:"Agenciado — Jaraf (Senegal), Contrato 2 anos"}]},
  
   {id:"b15",name:"Ismaila Gibba",pos:"Defesa",cat:"defesa",
   img:"https://images.unsplash.com/photo-1511886929837-354d827aae26?w=500&q=80&fit=crop&crop=faces,top&sig=biz15",
   status:"active",statusLabel:"Em Actividade",
   nat:"Gâmbia",fromClub:"Brikama United",toClub:"Luanda City",country:"Angola",
   year:2024,fee:"7.000 USD / 65% passe",contract:"Definitivo",
   goals:1,assists:2,apps:20,rating:7.5,mins:1600,
   attrs:[{n:"Marcação",v:85},{n:"Velocidade",v:83},{n:"Leitura",v:81},{n:"Força",v:84},{n:"Jogo Aéreo",v:80}],
   timeline:[{date:"13/07/2024",text:"Transferência de Brikama United (Gâmbia) para Luanda City — 7.000 USD / 65% passe"}]},
  
   {id:"b16",name:"Alex Ndoye",pos:"Defesa Central",cat:"defesa",
   img:"https://images.unsplash.com/photo-1612872087959-10b9c0c1b7f3?w=500&q=80&fit=crop&crop=faces,top&sig=biz16",
   status:"active",statusLabel:"Em Actividade",
   nat:"Gâmbia",fromClub:"TMT Academy",toClub:"Luanda City",country:"Angola",
   year:2024,fee:"15.000 USD / 75% passe",contract:"Definitivo",
   goals:1,assists:3,apps:18,rating:7.6,mins:1440,
   attrs:[{n:"Marcação",v:86},{n:"Jogo Aéreo",v:84},{n:"Velocidade",v:82},{n:"Leitura",v:80},{n:"Força",v:85}],
   timeline:[{date:"13/08/2024",text:"Transferência de TMT Academy (Gâmbia) para Luanda City — 15.000 USD / 75% passe"}]},
  
   {id:"b17",name:"Ebrima Jaiteh",pos:"Avançado",cat:"avancado",
   img:"https://images.unsplash.com/photo-1624526267942-ab0ff8a3e972?w=500&q=80&fit=crop&crop=faces,top&sig=biz17",
   status:"loan",statusLabel:"Cedência",
   nat:"Gâmbia",fromClub:"TMT Academy",toClub:"Luanda City",country:"Angola",
   year:2024,fee:"Empréstimo c/ opção",contract:"Cedência",
   goals:7,assists:3,apps:19,rating:7.6,mins:1520,
   attrs:[{n:"Finalização",v:86},{n:"Velocidade",v:88},{n:"Drible",v:84},{n:"Posicionamento",v:81},{n:"Força",v:79}],
   timeline:[{date:"10/08/2024",text:"Empréstimo com opção de compra de TMT Academy (Gâmbia) para Luanda City"}]},
  
   {id:"b18",name:"Alieu Jammeh",pos:"Defesa",cat:"defesa",
   img:"https://images.unsplash.com/photo-1566577739112-5180d4bf9390?w=500&q=80&fit=crop&crop=faces,top&sig=biz18",
   status:"loan",statusLabel:"Cedência",
   nat:"Gâmbia",fromClub:"Falcons FC",toClub:"Luanda City",country:"Angola",
   year:2024,fee:"Empréstimo c/ opção",contract:"Cedência",
   goals:0,assists:2,apps:16,rating:7.4,mins:1280,
   attrs:[{n:"Marcação",v:84},{n:"Força",v:83},{n:"Leitura",v:81},{n:"Jogo Aéreo",v:82},{n:"Velocidade",v:79}],
   timeline:[{date:"13/08/2024",text:"Empréstimo com opção de compra de Falcons FC (Gâmbia) para Luanda City"}]},
  
   {id:"b19",name:"Mamadu Sané",pos:"Ponta de Lança",cat:"avancado",
   img:"https://images.unsplash.com/photo-1575361204480-aadea25e6e68?w=500&q=80&fit=crop&crop=faces,top&sig=biz19",
   status:"active",statusLabel:"Em Actividade",
   nat:"Guiné-Bissau",fromClub:"Sporting de Bissau",toClub:"Desportivo da Huíla",country:"Angola",
   year:2024,fee:"20 Milhões KZ / 75% passe",contract:"Definitivo",
   goals:14,assists:4,apps:28,rating:8.0,mins:2240,
   attrs:[{n:"Finalização",v:90},{n:"Posicionamento",v:88},{n:"Cabeceamento",v:85},{n:"Velocidade",v:80},{n:"Força",v:84}],
   timeline:[{date:"12/11/2024",text:"Sporting de Bissau → Desportivo da Huíla: 20 Milhões KZ / 75% passe"},{date:"2025",text:"Agenciado — Contrato 2 anos"}]},
  
   {id:"b20",name:"Adulai Jalo",pos:"Ponta de Lança",cat:"avancado",
   img:"https://images.unsplash.com/photo-1543326727-cf6c39e8f84c?w=500&q=80&fit=crop&crop=faces,top&sig=biz20",
   status:"active",statusLabel:"Em Actividade",
   nat:"Guiné-Bissau",fromClub:"Royan Sports Club (Ruanda)",toClub:"Desportivo da Huíla",country:"Angola",
   year:2025,fee:"Transferência Livre",contract:"Definitivo",
   goals:11,assists:3,apps:22,rating:7.8,mins:1760,
   attrs:[{n:"Finalização",v:88},{n:"Velocidade",v:87},{n:"Posicionamento",v:84},{n:"Força",v:80},{n:"Drible",v:78}],
   timeline:[{date:"13/07/2025",text:"Transferência livre de Royan Sports Club (Ruanda) para Desportivo da Huíla"}]},
  
   {id:"b21",name:"José Jo",pos:"Extremo / Lateral",cat:"avancado",
   img:"https://images.unsplash.com/photo-1526232761638-5074489421a4?w=500&q=80&fit=crop&crop=faces,top&sig=biz21",
   status:"active",statusLabel:"Em Actividade",
   nat:"Guiné-Bissau",fromClub:"Sport Bissau e Benfica",toClub:"Desportivo da Huíla",country:"Angola",
   year:2025,fee:"75% passe",contract:"Definitivo",
   goals:8,assists:9,apps:25,rating:7.9,mins:2000,
   attrs:[{n:"Drible",v:91},{n:"Velocidade",v:89},{n:"Cruzamento",v:85},{n:"Finalização",v:79},{n:"Pressing",v:82}],
   timeline:[{date:"17/07/2025",text:"Sport Bissau e Benfica → Desportivo da Huíla — 75% passe"}]},
  
   {id:"b22",name:"Zidane Na Fafe",pos:"Médio Ofensivo",cat:"medio",
   img:"https://images.unsplash.com/photo-1517649763962-0c623066013b?w=500&q=80&fit=crop&crop=faces,top&sig=biz22",
   status:"active",statusLabel:"Em Actividade",
   nat:"Guiné-Bissau",fromClub:"Sport Bissau e Benfica",toClub:"FC Luanda",country:"Angola",
   year:2025,fee:"100% direitos",contract:"Definitivo",
   goals:6,assists:10,apps:24,rating:7.9,mins:1920,
   attrs:[{n:"Criatividade",v:90},{n:"Passe",v:88},{n:"Drible",v:85},{n:"Finalização",v:76},{n:"Visão de Jogo",v:87}],
   timeline:[{date:"12/09/2025",text:"Sport Bissau e Benfica → FC Luanda — 100% direitos"}]},
 
   {id:"b23",name:"Edmundo Monteiro",pos:"Ponta de Lança",cat:"avancado",
   img:"https://images.unsplash.com/photo-1511886929837-354d827aae26?w=500&q=80&fit=crop&crop=faces,top&sig=biz23",
   status:"active",statusLabel:"Em Actividade",
   nat:"Guiné-Bissau",fromClub:"Sport Bissau e Benfica",toClub:"FC Luanda",country:"Angola",
   year:2025,fee:"100% direitos",contract:"Definitivo",
   goals:10,assists:2,apps:20,rating:7.7,mins:1600,
   attrs:[{n:"Finalização",v:87},{n:"Posicionamento",v:85},{n:"Cabeceamento",v:82},{n:"Velocidade",v:83},{n:"Força",v:80}],
   timeline:[{date:"27/09/2025",text:"Sport Bissau e Benfica → FC Luanda — 100% direitos"}]},
  
   {id:"b24",name:"Alieu Barry",pos:"Defesa",cat:"defesa",
   img:"https://images.unsplash.com/photo-1612872087959-10b9c0c1b7f3?w=500&q=80&fit=crop&crop=faces,top&sig=biz24",
   status:"loan",statusLabel:"Cedência",
   nat:"Gâmbia",fromClub:"Fortune FC",toClub:"Desportivo da Huíla",country:"Angola",
   year:2023,fee:"Empréstimo c/ opção",contract:"Cedência",
   goals:1,assists:1,apps:22,rating:7.5,mins:1760,
   attrs:[{n:"Marcação",v:85},{n:"Força",v:84},{n:"Leitura",v:82},{n:"Jogo Aéreo",v:83},{n:"Velocidade",v:80}],
   timeline:[{date:"15/07/2023",text:"Empréstimo com opção de compra de Fortune FC (Gâmbia) para Desportivo da Huíla"}]},
  
   {id:"b25",name:"Juni",pos:"Extremo",cat:"avancado",
   img:"https://images.unsplash.com/photo-1624526267942-ab0ff8a3e972?w=500&q=80&fit=crop&crop=faces,top&sig=biz25",
   status:"active",statusLabel:"Em Actividade",
   nat:"Angola",fromClub:"Projecto Brincando com a Bola",toClub:"Desportivo da Huíla",country:"Angola",
   year:2025,fee:"2 Milhões KZ / 70% direitos",contract:"2 anos",
   goals:9,assists:6,apps:22,rating:7.8,mins:1760,
   attrs:[{n:"Velocidade",v:91},{n:"Drible",v:88},{n:"Finalização",v:82},{n:"Cruzamento",v:79},{n:"Pressing",v:80}],
   timeline:[{date:"08/09/2025",text:"Projecto Brincando com a Bola → Desportivo da Huíla — 2 Milhões KZ / 70% direitos"}]},
];

// ── BUSINESS PROFILE PANEL ──
let bpViewMode = 'grid';
let bpCurrentPlayer = null;

function openBusinessProfile(){
  document.getElementById('biz-profile').classList.add('open');
  document.body.style.overflow = 'hidden';
  renderBpSummary();
  renderBpContainer();
}
function closeBusinessProfile(){
  document.getElementById('biz-profile').classList.remove('open');
  document.body.style.overflow = '';
}
function setBpView(mode){
  bpViewMode = mode;
  document.getElementById('bpViewGrid').classList.toggle('active', mode==='grid');
  document.getElementById('bpViewList').classList.toggle('active', mode==='list');
  renderBpContainer();
}
function renderBpSummary(){
  const total = bizPlayers.length;
  const active = bizPlayers.filter(p=>p.status==='active').length;
  const countries = [...new Set(bizPlayers.map(p=>p.country))].length;
  const totalFees = bizPlayers.filter(p=>p.fee.includes('€')).length;
  document.getElementById('bpSummary').innerHTML = `
    <div class="bp-sum-item"><div class="bp-sum-num">${total}</div><div class="bp-sum-lbl">Total de Jogadores</div></div>
    <div class="bp-sum-item"><div class="bp-sum-num">${active}</div><div class="bp-sum-lbl">Em Actividade</div></div>
    <div class="bp-sum-item"><div class="bp-sum-num">${bizPlayers.filter(p=>p.status==='completed').length}</div><div class="bp-sum-lbl">Concluídos</div></div>
    <div class="bp-sum-item"><div class="bp-sum-num">${bizPlayers.filter(p=>p.status==='loan').length}</div><div class="bp-sum-lbl">Cedências</div></div>
    <div class="bp-sum-item"><div class="bp-sum-num">${countries}</div><div class="bp-sum-lbl">Países</div></div>
    <div class="bp-sum-item"><div class="bp-sum-num">${totalFees}</div><div class="bp-sum-lbl">Com Valor de Mercado</div></div>`;
}
function renderBpContainer(){
  const search = document.getElementById('bpSearch').value.toLowerCase();
  const pos    = document.getElementById('bpPos').value;
  const status = document.getElementById('bpStatus').value;
  const sort   = document.getElementById('bpSort').value;
  let list = [...bizPlayers];
  if(pos)    list = list.filter(p=>p.cat===pos);
  if(status) list = list.filter(p=>p.status===status);
  if(search) list = list.filter(p=>
    p.name.toLowerCase().includes(search) ||
    p.fromClub.toLowerCase().includes(search) ||
    p.toClub.toLowerCase().includes(search) ||
    p.country.toLowerCase().includes(search)
  );
  const sortMap = {
    year:(a,b)=>b.year-a.year,
    name:(a,b)=>a.name.localeCompare(b.name),
    fee:(a,b)=>{
      const va=parseFloat(a.fee.replace(/[^0-9.]/g,''))||0;
      const vb=parseFloat(b.fee.replace(/[^0-9.]/g,''))||0;
      return vb-va;
    },
    rating:(a,b)=>b.rating-a.rating
  };
  list.sort(sortMap[sort]||sortMap.year);
  document.getElementById('bpCount').textContent = list.length + ' jogador' + (list.length!==1?'es':'');
  const container = document.getElementById('bpContainer');
  if(!list.length){
    container.innerHTML = '<div class="bp-empty">Nenhum jogador encontrado.</div>';
    return;
  }
  if(bpViewMode === 'grid'){
    container.innerHTML = `<div class="bp-grid">${list.map(p=>renderBpCard(p)).join('')}</div>`;
  } else {
    container.innerHTML = `
      <div class="bp-list">
        <div class="bp-list-header">
          <div></div><div>Jogador</div><div>Transferência</div>
          <div>Golos</div><div>Assist.</div><div>Jogos</div><div>Rating</div><div>Estado</div>
        </div>
        ${list.map(p=>renderBpRow(p)).join('')}
      </div>`;
  }

}
function statusBadge(p){
  return `<span class="bp-card-status ${p.status}">${p.status==='active'?'● ':p.status==='loan'?'⟳ ':'✓ '}${p.statusLabel}</span>`;
}
function renderBpCard(p){
  return `
    <div class="bp-card" onclick="openBpDetail('${p.id}')">
      <div class="bp-card-top">
        <img class="bp-card-photo" src="${p.img}" alt="${p.name}" loading="lazy">
        <div class="bp-card-hero">
          ${statusBadge(p)}
          <div class="bp-card-name">${p.name}</div>
          <div class="bp-card-pos">${p.pos}</div>
          <div class="bp-card-transfer">
            <strong>${p.fromClub}</strong><br>
            ↓ ${p.toClub}<br>
            <span>${p.country} · ${p.year} · ${p.fee}</span>
          </div>
        </div>
      </div>
    </div>`;
}
function renderBpRow(p){
  return `
    <div class="bp-list-row" onclick="openBpDetail('${p.id}')">
      <img class="bp-list-avatar" src="${p.img}" alt="${p.name}" loading="lazy">
      <div class="bp-list-info">
        <div class="name">${p.name}</div>
        <div class="pos">${p.pos}</div>
      </div>
      <div class="bp-list-clubs">
        <strong>${p.toClub}</strong><br>${p.country} · ${p.year}
      </div>
      <div class="bp-list-stat"><div class="n">${p.goals}</div><div class="l">Golos</div></div>
      <div class="bp-list-stat"><div class="n">${p.assists}</div><div class="l">Assist.</div></div>
      <div class="bp-list-stat"><div class="n">${p.apps}</div><div class="l">Jogos</div></div>
      <div class="bp-list-stat"><div class="n">${p.rating}</div><div class="l">Rating</div></div>
      ${statusBadge(p)}
    </div>`;
}

// detail modal
function openBpDetail(id){
  const p = bizPlayers.find(x=>x.id===id);
  if(!p) return;
  bpCurrentPlayer = p;
  document.getElementById('bpDetailImg').src = p.img;
  document.getElementById('bpDetailStatusRow').innerHTML = statusBadge(p)+`<span style="font-family:'Oswald',sans-serif;font-size:.65rem;letter-spacing:.2em;text-transform:uppercase;color:var(--grey)">${p.country} · ${p.year}</span>`;
  document.getElementById('bpDetailName').textContent = p.name;
  document.getElementById('bpDetailPos').textContent  = p.pos;
  document.getElementById('bpDetailTransfer').innerHTML = `
    <div class="lbl">Historial de Transferência</div>
    <div class="val">
      <strong>${p.fromClub}</strong> → <strong>${p.toClub}</strong><br>
      Valor: <strong style="color:var(--orange)">${p.fee}</strong> &nbsp;·&nbsp;
      Contrato: <strong>${p.contract}</strong> &nbsp;·&nbsp;
      Épocas: <strong>${p.apps} jogos / ${p.mins} min</strong>
    </div>`;
  document.getElementById('bpDetailTimeline').innerHTML = p.timeline.map(t=>`
    <div class="bp-timeline-item">
      <div class="bp-timeline-dot"></div>
      <div class="bp-timeline-date">${t.date}</div>
      <div class="bp-timeline-text">${t.text}</div>
    </div>`).join('');
  document.getElementById('bpDetailContactBtn').onclick = ()=>{
    closeBpDetail();
    closeBusinessProfile();
    currentAthleteId = null;
    setTimeout(()=>{
      document.getElementById('fsubject').value = 'Transferência / Negociação';
      document.getElementById('fmsg').value = `Olá,\n\nTenho interesse no jogador ${p.name} (${p.pos}).\nTransferência: ${p.fromClub} → ${p.toClub} (${p.year}).\n\nGostaria de mais informações. Aguardo contacto.`;
      document.getElementById('fathlete').value = p.name;
      const banner = document.getElementById('athlete-interest-banner');
      banner.style.display = 'block';
      document.getElementById('athlete-interest-text').textContent = `${p.name} · ${p.pos} · Perfil de Negócio`;
      document.getElementById('contacts').scrollIntoView({behavior:'smooth'});
      showToast(`Interesse em ${p.name} registado! ⚽`);
    },400);
  };
  document.getElementById('bpDetailOverlay').classList.add('open');
  setTimeout(()=>{
    document.querySelectorAll('.bp-attr-fill').forEach(el=>{el.style.width=el.dataset.v+'%'});
  },300);
}
function closeBpDetail(){
  document.getElementById('bpDetailOverlay').classList.remove('open');
}
document.getElementById('bpDetailOverlay').addEventListener('click',e=>{ if(e.target===e.currentTarget) closeBpDetail(); });

// ── RESET BUSINESS PROFILE FILTERS ──
function resetBpFilters(){
  document.getElementById('bpSearch').value='';
  document.getElementById('bpPos').value='';
  document.getElementById('bpStatus').value='';
  document.getElementById('bpSort').value='year';
  renderBpContainer();
}

// live filter events
document.getElementById('bpSearch').addEventListener('input', renderBpContainer);
document.getElementById('bpPos').addEventListener('change', renderBpContainer);
document.getElementById('bpStatus').addEventListener('change', renderBpContainer);
document.getElementById('bpSort').addEventListener('change', renderBpContainer);

// ── ALL NEWS PANEL ──
function openAllNews(){
  document.getElementById('all-news-panel').classList.add('open');
  document.body.style.overflow='hidden';
  renderAnpGrid();
}
function closeAllNews(){
  document.getElementById('all-news-panel').classList.remove('open');
  document.body.style.overflow='';
}
function renderAnpGrid(){
  const search = document.getElementById('anpSearch').value.toLowerCase();
  const cat    = document.getElementById('anpCat').value;
  const sort   = document.getElementById('anpSort').value;
  let list = [...news];
  if(cat)    list = list.filter(n=>n.cat===cat);
  if(search) list = list.filter(n=>
    n.title.toLowerCase().includes(search) ||
    n.excerpt.toLowerCase().includes(search) ||
    n.cat.toLowerCase().includes(search)
  );
  if(sort==='titulo') list.sort((a,b)=>a.title.localeCompare(b.title));
  document.getElementById('anpCount').textContent = list.length + ' notícia' + (list.length!==1?'s':'');
  const grid = document.getElementById('anpGrid');
  if(!list.length){
    grid.innerHTML='<div class="anp-empty">Nenhuma notícia encontrada.</div>';
    return;
  }
  grid.innerHTML = list.map((n,i)=>{
    const idx = news.indexOf(n);
    return `
    <div class="anp-card">
      <div class="anp-card-img-wrap">
        <img class="anp-card-img" src="${n.img}" alt="${n.title}" loading="lazy">
      </div>
      <div class="anp-card-body">
        <span class="anp-card-cat">${n.cat}</span>
        <div class="anp-card-title">${n.title}</div>
        <p class="anp-card-excerpt">${n.excerpt}</p>
        <div class="anp-card-footer">
          <span>📅 ${n.date}</span>
          <span class="anp-card-read" onclick="openAllNewsArticle(${idx})">Ler mais →</span>
        </div>
      </div>
    </div>`;
  }).join('');
}
function openAllNewsArticle(idx){
  closeAllNews();
  setTimeout(()=>openNewsModal(idx), 200);
}
function resetAnpFilters(){
  document.getElementById('anpSearch').value='';
  document.getElementById('anpCat').value='';
  document.getElementById('anpSort').value='recente';
  renderAnpGrid();
}
document.getElementById('anpSearch').addEventListener('input', renderAnpGrid);
document.getElementById('anpCat').addEventListener('change', renderAnpGrid);
document.getElementById('anpSort').addEventListener('change', renderAnpGrid);

window.addEventListener('resize',()=>goSlide(currentSlide));

document.addEventListener("DOMContentLoaded", function(){
    console.log("Site")
})

