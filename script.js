// Muscle group IDs — prefixed f=front, b=back
const exercises = {
  'press-banca':      { name:'Press de Banca',      sub:'Ejercicio compuesto · Empuje horizontal', cat:'Pecho',          diff:'Intermedio', sets:'3-5', reps:'5-12',  pF:['fPectorals'],                         sF:['fDeltoids','fTriceps'],                  pB:[],                             sB:['bDeltoids','bTriceps'],                        pN:['Pectoral Mayor','Pectoral Menor'],                               sN:['Deltoides Anterior','Tríceps Braquial'], tips:['Retrae los omóplatos contra el banco','Pies firmes en el suelo','Barra sobre los pezones','Descenso controlado 2-3 segundos'], int:90, cal:'8-12 kcal/min' },
  'press-inclinado':  { name:'Press Inclinado',      sub:'Ejercicio compuesto · Empuje inclinado',  cat:'Pecho Superior',  diff:'Intermedio', sets:'3-4', reps:'8-12',  pF:['fPectorals'],                         sF:['fDeltoids','fTriceps'],                  pB:[],                             sB:['bTriceps'],                                    pN:['Pectoral Mayor (clavicular)'],                                   sN:['Deltoides Anterior','Tríceps'], tips:['Inclinación 30-45°','Mayor activación del pectoral superior','Controla el descenso'], int:80, cal:'7-10 kcal/min' },
  'flexion':          { name:'Flexiones (Push-Up)',  sub:'Ejercicio compuesto · Peso corporal',     cat:'Pecho & Core',    diff:'Básico',     sets:'3-5', reps:'10-20', pF:['fPectorals'],                         sF:['fDeltoids','fAbs','fTriceps'],           pB:[],                             sB:['bLowerBack','bTriceps'],                        pN:['Pectoral Mayor'],                                                sN:['Deltoides Anterior','Tríceps','Core'], tips:['Cuerpo en línea recta','Manos a la anchura de hombros','Codos a 45° del tronco','Activa el core'], int:70, cal:'6-9 kcal/min' },
  'press-militar':    { name:'Press Militar',        sub:'Ejercicio compuesto · Empuje vertical',   cat:'Hombros',         diff:'Intermedio', sets:'3-5', reps:'6-10',  pF:['fDeltoids'],                          sF:['fPectorals','fTriceps'],                 pB:['bDeltoids'],                  sB:['bTrapezius','bTriceps'],                        pN:['Deltoides (3 porciones)'],                                       sN:['Tríceps','Trapecio Superior','Pectoral Superior'], tips:['Empuja la barra en línea vertical','Cabeza hacia adelante al pasar','Core firme','Evita arquear la espalda'], int:85, cal:'8-11 kcal/min' },
  'dominadas':        { name:'Dominadas',            sub:'Ejercicio compuesto · Tirón vertical',    cat:'Espalda & Bíceps', diff:'Avanzado',  sets:'3-5', reps:'5-12',  pF:['fBiceps'],                            sF:['fForearms'],                             pB:['bLats'],                      sB:['bTrapezius','bDeltoids'],                       pN:['Dorsal Ancho (Latissimus Dorsi)','Bíceps Braquial'],             sN:['Trapecio','Romboides','Redondo Mayor'], tips:['Escápulas deprimidas y retraídas','Tirar hacia el pecho','Cuerpo levemente inclinado','Bajar completamente'], int:95, cal:'9-13 kcal/min' },
  'remo':             { name:'Remo con Barra',       sub:'Ejercicio compuesto · Tirón horizontal',  cat:'Espalda',         diff:'Intermedio', sets:'3-5', reps:'6-12',  pF:[],                                     sF:['fBiceps'],                               pB:['bLats','bTrapezius'],         sB:['bDeltoids','bLowerBack','bForearms'],           pN:['Dorsal Ancho','Romboides','Trapecio Medio'],                     sN:['Bíceps','Deltoides Post.','Erectores'], tips:['Espalda paralela al suelo','Barra hacia el ombligo','Retrae escápulas al final','Mantén la espalda neutra'], int:88, cal:'8-12 kcal/min' },
  'curl-bicep':       { name:'Curl de Bíceps',       sub:'Ejercicio de aislamiento · Flexión codo', cat:'Bíceps',          diff:'Básico',     sets:'3-4', reps:'10-15', pF:['fBiceps'],                            sF:['fForearms'],                             pB:[],                             sB:[],                                               pN:['Bíceps Braquial','Braquial Anterior'],                           sN:['Braquiorradial','Supinador'], tips:['Codos pegados al cuerpo','Sube supinando la muñeca','No balancees el torso','Aprieta el bíceps en la cima'], int:60, cal:'4-7 kcal/min' },
  'sentadilla':       { name:'Sentadilla',           sub:'Ejercicio compuesto · Patrón de rodilla', cat:'Piernas',         diff:'Intermedio', sets:'3-5', reps:'5-12',  pF:['fQuads','fAdductors'],                sF:['fAbs'],                                  pB:['bGlutes'],                    sB:['bHamstrings','bLowerBack','bCalves'],           pN:['Cuádriceps (4 porciones)','Glúteo Mayor'],                       sN:['Isquiotibiales','Aductores','Gemelos','Erectores'], tips:['Rodillas alineadas con los pies','Espalda recta y pecho arriba','Bajar hasta paralelo','Peso en talones y mediopié'], int:100, cal:'10-15 kcal/min' },
  'peso-muerto':      { name:'Peso Muerto',          sub:'Ejercicio compuesto · Patrón de cadera',  cat:'Cadena Posterior', diff:'Avanzado',  sets:'3-5', reps:'3-8',   pF:['fQuads'],                             sF:['fAdductors'],                            pB:['bGlutes','bHamstrings','bLowerBack'], sB:['bTrapezius','bLats','bCalves'],            pN:['Glúteo Mayor','Isquiotibiales','Erectores Espinales'],           sN:['Cuádriceps','Trapecio','Dorsal Ancho','Aductores'], tips:['Barra sobre el mediopié','Espalda neutra, nunca redondeada','Empuja el suelo, no jales','Bloquea cadera al final'], int:100, cal:'11-16 kcal/min' },
  'zancada':          { name:'Zancadas',             sub:'Ejercicio compuesto · Unilateral',        cat:'Piernas',         diff:'Básico',     sets:'3-4', reps:'10-15/lado', pF:['fQuads'],                        sF:['fAdductors'],                            pB:['bGlutes'],                    sB:['bHamstrings','bCalves'],                        pN:['Cuádriceps','Glúteo Mayor'],                                     sN:['Isquiotibiales','Aductores','Gemelos'], tips:['Rodilla delantera sobre tobillo','Tronco vertical','Bajar la rodilla sin golpear','Igual trabajo en ambas piernas'], int:75, cal:'7-10 kcal/min' },
  'leg-press':        { name:'Leg Press',            sub:'Ejercicio compuesto · Máquina',           cat:'Cuádriceps',      diff:'Básico',     sets:'3-4', reps:'10-15', pF:['fQuads','fAdductors'],                sF:[],                                        pB:['bGlutes'],                    sB:['bHamstrings'],                                 pN:['Cuádriceps (4 porciones)'],                                      sN:['Glúteo Mayor','Isquiotibiales','Aductores'], tips:['Pies en la parte media de la plataforma','No bloquees las rodillas','Espalda pegada al respaldo','Descenso controlado'], int:80, cal:'7-11 kcal/min' },
  'plancha':          { name:'Plancha',              sub:'Ejercicio isométrico · Core',             cat:'Core',            diff:'Básico',     sets:'3-4', reps:'30-60 seg', pF:['fAbs','fObliques'],              sF:['fDeltoids'],                             pB:['bLowerBack'],                 sB:['bGlutes'],                                     pN:['Recto Abdominal','Transverso del Abdomen'],                      sN:['Oblicuos','Erectores','Glúteos','Deltoides'], tips:['Cuerpo recto de cabeza a talones','No dejes caer las caderas','Activa glúteos y abdomen','Respiración constante'], int:65, cal:'4-8 kcal/min' },
  'crunch':           { name:'Crunch Abdominal',     sub:'Ejercicio de aislamiento · Flexión columna', cat:'Abdomen',      diff:'Básico',     sets:'3-4', reps:'15-25', pF:['fAbs'],                               sF:['fObliques'],                             pB:[],                             sB:[],                                               pN:['Recto Abdominal (superior)'],                                    sN:['Oblicuos','Recto Inferior'], tips:['No jales el cuello con las manos','Solo los hombros del suelo','Exhala al subir, inhala al bajar','Contrae el abdomen siempre'], int:55, cal:'4-6 kcal/min' },
  'mountain-climber': { name:'Mountain Climber',     sub:'Ejercicio dinámico · Peso corporal',      cat:'Core & Cardio',   diff:'Básico',     sets:'3-4', reps:'20-40', pF:['fAbs','fObliques','fQuads'],          sF:['fDeltoids'],                             pB:['bLowerBack'],                 sB:['bGlutes'],                                     pN:['Recto Abdominal','Flexores de Cadera'],                          sN:['Cuádriceps','Oblicuos','Deltoides','Glúteos'], tips:['Caderas alineadas, no levantadas','Movimiento rápido y controlado','Activa el core antes de empezar','Ideal para cardio + fuerza'], int:78, cal:'9-14 kcal/min' },
  'fondos':           { name:'Fondos en Paralelas',  sub:'Ejercicio compuesto · Empuje',            cat:'Tríceps & Pecho', diff:'Avanzado',   sets:'3-5', reps:'6-15',  pF:[],                                     sF:['fPectorals','fDeltoids'],                pB:['bTriceps'],                   sB:[],                                               pN:['Tríceps Braquial (3 porciones)'],                                sN:['Pectoral Mayor','Deltoides Anterior'], tips:['Cuerpo recto para más tríceps','Inclina al frente para más pecho','Desciende hasta 90° en codos','Controla el descenso'], int:85, cal:'7-11 kcal/min' },
  'extension-tricep': { name:'Extensión de Tríceps', sub:'Ejercicio de aislamiento',                cat:'Tríceps',         diff:'Básico',     sets:'3-4', reps:'10-15', pF:[],                                     sF:[],                                        pB:['bTriceps'],                   sB:[],                                               pN:['Tríceps Braquial (cabeza larga, lateral, medial)'],              sN:['Ancóneo'], tips:['Codos fijos, no se mueven','Extiende completamente el codo','Contrae al final del movimiento','Cargas moderadas para buen rango'], int:60, cal:'4-7 kcal/min' }
};

let currentView = 'front';
let currentExercise = null;

// Map exercise group IDs → display labels for tooltips
const muscleLabels = {
  fDeltoids:'Deltoides',fBiceps:'Bíceps Braquial',fPectorals:'Pectoral Mayor',
  fObliques:'Oblicuos',fAbs:'Recto Abdominal',fQuads:'Cuádriceps',
  fAdductors:'Aductores',fTriceps:'Tríceps',fForearms:'Antebrazo',fCalves:'Gemelos',
  bTrapezius:'Trapecio',bLats:'Dorsal Ancho',bDeltoids:'Deltoides Posterior',
  bTriceps:'Tríceps Braquial',bForearms:'Antebrazo',bGlutes:'Glúteo Mayor',
  bHamstrings:'Isquiotibiales',bCalves:'Gemelos/Sóleo',bLowerBack:'Erector Espinal'
};

function clearHighlights() {
  document.querySelectorAll('.hp, .hs').forEach(el => el.classList.remove('hp','hs'));
}

function highlight(id, type) {
  const el = document.getElementById(id);
  if (!el) return;
  el.classList.remove('hp','hs');
  el.classList.add(type === 'p' ? 'hp' : 'hs');
}

function applyHighlights(key) {
  clearHighlights();
  const ex = exercises[key];
  ex.pF.forEach(id => highlight(id,'p'));
  ex.sF.forEach(id => highlight(id,'s'));
  ex.pB.forEach(id => highlight(id,'p'));
  ex.sB.forEach(id => highlight(id,'s'));
}

function setView(v) {
  currentView = v;
  ['front','back','both'].forEach(k =>
    document.getElementById('btn-'+k).classList.toggle('active', k===v)
  );
  document.getElementById('wrap-front').style.display = (v==='back')  ? 'none' : 'flex';
  document.getElementById('wrap-back').style.display  = (v==='front') ? 'none' : 'flex';
}

function selectExercise(key, btn) {
  currentExercise = key;
  document.querySelectorAll('.exercise-btn').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');

  const ex = exercises[key];
  applyHighlights(key);

  const hasBack  = ex.pB.length > 0 || ex.sB.length > 0;
  const hasFront = ex.pF.length > 0 || ex.sF.length > 0;
  setView(hasBack && hasFront ? 'both' : hasBack ? 'back' : 'front');

  document.getElementById('no-selection').style.display = 'none';
  const info = document.getElementById('exercise-info');
  const ic = ex.int >= 90 ? '#ff4d1c' : ex.int >= 75 ? '#ff8c42' : ex.int >= 60 ? '#ffb347' : '#4de8b0';

  info.style.display = 'flex';
  info.innerHTML = `
    <div>
      <div class="exercise-title">${ex.name}</div>
      <div class="exercise-subtitle">${ex.sub}</div>
    </div>
    <div class="divider"></div>
    <div class="muscle-section">
      <div class="muscle-section-title"><div class="dot dot-primary"></div>Músculos Principales</div>
      <div class="muscle-tags">${ex.pN.map(m=>`<span class="muscle-tag muscle-tag-p">● ${m}</span>`).join('')}</div>
    </div>
    ${ex.sN.length ? `
    <div class="muscle-section">
      <div class="muscle-section-title"><div class="dot dot-secondary"></div>Músculos Secundarios</div>
      <div class="muscle-tags">${ex.sN.map(m=>`<span class="muscle-tag muscle-tag-s">◌ ${m}</span>`).join('')}</div>
    </div>` : ''}
    <div class="divider"></div>
    <div class="stats-grid">
      <div class="stat-card"><div class="stat-label">Dificultad</div><div class="stat-value" style="font-size:1rem;color:var(--text)">${ex.diff}</div></div>
      <div class="stat-card"><div class="stat-label">Categoría</div><div class="stat-value" style="font-size:0.88rem;color:var(--accent)">${ex.cat}</div></div>
      <div class="stat-card"><div class="stat-label">Series × Reps</div><div class="stat-value" style="font-size:0.95rem">${ex.sets} × ${ex.reps}</div></div>
      <div class="stat-card"><div class="stat-label">Calorías</div><div class="stat-value" style="font-size:0.82rem;color:#ffb347">${ex.cal}</div></div>
    </div>
    <div class="stat-card">
      <div class="stat-label">Intensidad muscular</div>
      <div style="display:flex;align-items:center;gap:10px;margin-top:5px">
        <div class="ibar" style="flex:1"><div class="ifill" style="width:${ex.int}%;background:${ic}"></div></div>
        <span style="font-family:'Space Mono',monospace;font-size:0.7rem;color:${ic}">${ex.int}%</span>
      </div>
    </div>
    <div class="tips-box">
      <div class="tips-title">⚡ Claves técnicas</div>
      ${ex.tips.map(t=>`<div class="tip-item">${t}</div>`).join('')}
    </div>
  `;
}

// Tooltips on highlighted muscles
const tooltip = document.getElementById('tooltip');
Object.keys(muscleLabels).forEach(id => {
  const el = document.getElementById(id);
  if (!el) return;
  el.addEventListener('mousemove', e => {
    if (!el.classList.contains('hp') && !el.classList.contains('hs')) return;
    const isP = el.classList.contains('hp');
    tooltip.style.display = 'block';
    tooltip.style.left  = (e.clientX+14)+'px';
    tooltip.style.top   = (e.clientY-32)+'px';
    tooltip.style.borderColor = isP ? 'rgba(255,77,28,0.5)' : 'rgba(255,179,71,0.4)';
    tooltip.style.color       = isP ? '#ff7a52' : '#ffc46a';
    tooltip.textContent = (isP ? '● ' : '◌ ') + muscleLabels[id];
  });
  el.addEventListener('mouseleave', () => { tooltip.style.display = 'none'; });
});
