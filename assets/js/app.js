// util nav active
(function setActive(){
  const path = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link').forEach(a=>{
    if(a.getAttribute('href')===path){ a.classList.add('active'); }
  });
})();

// EDUKASI
(function initEdukasi(){
  const list = document.getElementById('moduleList');
  if(!list) return;
  const render = (items)=>{
    list.innerHTML = items.map(m=>`
      <div class="col-md-4">
        <div class="card h-100 shadow-sm">
          <div class="card-body">
            <span class="badge text-bg-light border mb-2">${m.level}</span>
            <h5 class="card-title">${m.title}</h5>
            <p class="text-muted">${m.desc}</p>
            <button class="btn btn-outline-panca btn-sm" onclick="alert('Kuis demo untuk: ${m.title}')">
              <i class="bi bi-question-circle me-1"></i>Kuis
            </button>
          </div>
        </div>
      </div>
    `).join('');
  };
  render(MODULES);
  const input = document.getElementById('searchModule');
  input.addEventListener('input', e=>{
    const q = e.target.value.toLowerCase();
    const filtered = MODULES.filter(m=>m.title.toLowerCase().includes(q) || m.desc.toLowerCase().includes(q));
    render(filtered);
  });
})();

// AKSI SOSIAL (localStorage)
(function initAksi(){
  const list = document.getElementById('aksiList');
  const form = document.getElementById('aksiForm');
  if(!list || !form) return;
  const KEY = 'sipanca_aksi_posts';
  const load = ()=> JSON.parse(localStorage.getItem(KEY) || '[]');
  const save = (d)=> localStorage.setItem(KEY, JSON.stringify(d));
  const render = ()=>{
    const data = load().reverse();
    list.innerHTML = data.length? data.map((p,i)=>`
      <div class="card shadow-sm">
        <div class="card-body">
          <div class="d-flex justify-content-between">
            <h5 class="card-title">${p.nama}</h5>
            <span class="badge text-bg-light border">${p.kategori}</span>
          </div>
          <p class="mb-2 text-muted">${p.deskripsi}</p>
          <small class="text-secondary">Diposting ${new Date(p.ts).toLocaleString()}</small>
        </div>
      </div>
    `).join('') : '<div class="alert alert-light border">Belum ada aksi. Jadilah yang pertama!</div>';
  };
  render();
  form.addEventListener('submit', e=>{
    e.preventDefault();
    const data = load();
    data.push({
      nama: document.getElementById('aksiNama').value.trim(),
      deskripsi: document.getElementById('aksiDeskripsi').value.trim(),
      kategori: document.getElementById('aksiKategori').value,
      ts: Date.now()
    });
    save(data);
    form.reset();
    render();
  });
})();

// TANTANGAN & POIN (localStorage)
(function initTantangan(){
  const wrap = document.getElementById('challengeList');
  const scoreEl = document.getElementById('userPoints');
  if(!wrap) return;
  const KEY = 'sipanca_points';
  const CK = 'sipanca_completed';
  const getPts = ()=> parseInt(localStorage.getItem(KEY)||'0',10);
  const setPts = v=> localStorage.setItem(KEY, String(v));
  const getComp = ()=> JSON.parse(localStorage.getItem(CK)||'[]');
  const setComp = v=> localStorage.setItem(CK, JSON.stringify(v));
  const completed = new Set(getComp());
  const render = ()=>{
    wrap.innerHTML = DEFAULT_CHALLENGES.map(c=>`
      <div class="form-check p-3 bg-white border rounded-3 d-flex justify-content-between align-items-center">
        <div>
          <input class="form-check-input me-2" type="checkbox" value="" id="${c.id}" ${completed.has(c.id)?'checked':''}>
          <label class="form-check-label" for="${c.id}">${c.text}</label>
        </div>
        <span class="badge text-bg-light border">+${c.points} pts</span>
      </div>
    `).join('');
    if(scoreEl) scoreEl.textContent = getPts();
    wrap.querySelectorAll('input[type="checkbox"]').forEach(cb=>{
      cb.addEventListener('change', (e)=>{
        const id = e.target.id;
        const item = DEFAULT_CHALLENGES.find(x=>x.id===id);
        let pts = getPts();
        if(e.target.checked){
          completed.add(id); pts += item.points;
        }else{
          completed.delete(id); pts = Math.max(0, pts - item.points);
        }
        setPts(pts); setComp([...completed]);
        if(scoreEl) scoreEl.textContent = pts;
      });
    });
  };
  render();
})();

// LEADERBOARD (gabung mock users + user local)
(function initLeader(){
  const body = document.getElementById('leaderBody');
  const btn = document.getElementById('resetDemo');
  if(!body) return;
  const KEY = 'sipanca_points';
  function rank(){
    const me = {name:'Kamu', points: parseInt(localStorage.getItem(KEY)||'0',10)};
    const all = [...DEFAULT_USERS, me].sort((a,b)=>b.points-a.points).slice(0,20);
    body.innerHTML = all.map((u,i)=>{
      const level = u.points>=120? 'Pejuang' : u.points>=80? 'Aktif' : u.points>=40? 'Pemula' : 'Baru';
      return `<tr><td>${i+1}</td><td>${u.name}</td><td>${u.points}</td><td>${level}</td></tr>`;
    }).join('');
  }
  rank();
  if(btn){
    btn.addEventListener('click', ()=>{
      localStorage.removeItem(KEY);
      localStorage.removeItem('sipanca_completed');
      rank();
    });
  }
})();

// CONTACT form demo
(function initContact(){
  const form = document.getElementById('contactForm');
  const alertBox = document.getElementById('cfAlert');
  if(!form) return;
  form.addEventListener('submit', (e)=>{
    e.preventDefault();
    alertBox.classList.remove('d-none');
    form.reset();
    setTimeout(()=>alertBox.classList.add('d-none'), 2000);
  });
})();