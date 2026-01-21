let state = {
    mode: 'nominal', // 'nominal' | 'real'
    data: [] // Aquí cargaremos datosGasto.items
};

document.addEventListener('DOMContentLoaded', () => {
    // Cargar datos
    if (typeof datosGasto !== 'undefined') {
        state.data = datosGasto.items;
        renderTableRows(state.data.slice(0, 100)); // Carga inicial tabla
    }
    
    // Listeners
    document.getElementById('searchInput').addEventListener('input', (e) => search(e.target.value));
});

function switchView(view) {
    document.querySelectorAll('.main-container').forEach(el => el.classList.add('hidden'));
    document.querySelectorAll('.view-btn').forEach(el => el.classList.remove('active'));
    
    document.getElementById(`view-${view}`).classList.remove('hidden');
    // Activar botón (simple index logic)
    const btns = document.querySelectorAll('.view-btn');
    if(view === 'cards') btns[0].classList.add('active');
    else btns[1].classList.add('active');
}

function setMode(mode) {
    state.mode = mode;
    document.getElementById('btn-nom').classList.toggle('active', mode === 'nominal');
    document.getElementById('btn-real').classList.toggle('active', mode === 'real');
    document.getElementById('inflacion-tag').classList.toggle('hidden', mode === 'nominal');
    
    // Refrescar búsqueda actual
    const term = document.getElementById('searchInput').value;
    if(term) search(term);
}

function quickSearch(term) {
    document.getElementById('searchInput').value = term;
    search(term);
}

function search(term) {
    const grid = document.getElementById('cards-grid');
    const empty = document.getElementById('empty-state');
    
    if (!term || term.length < 2) {
        grid.innerHTML = '';
        empty.style.display = 'block';
        return;
    }
    empty.style.display = 'none';
    grid.innerHTML = '';
    
    term = term.toLowerCase();
    
    const results = state.data.filter(item => 
        item.n.toLowerCase().includes(term) || 
        item.id.toLowerCase().includes(term) ||
        item.c.toLowerCase().includes(term) ||
        (item.sub && item.sub.toLowerCase().includes(term))
    ).slice(0, 15);

    results.forEach(item => {
        grid.appendChild(createCard(item));
    });
}

function createCard(item) {
    // 1. Cálculos
    let vNow = item.v;
    let vOld = item.v_ant || vNow;
    
    if (state.mode === 'real' && datosGasto.meta.inflacion) {
        vOld = vOld * (1 + (datosGasto.meta.inflacion / 100));
    }
    
    const diff = vNow - vOld;
    const pct = vOld > 0 ? ((diff / vOld) * 100) : 0;
    const isPos = diff >= 0;
    
    // 2. ADN
    const total = vNow || 1;
    const pC = Math.round((item.d.c / total) * 100);
    const pP = Math.round((item.d.p / total) * 100);
    const pI = Math.round((item.d.i / total) * 100);

    // 3. HTML
    const div = document.createElement('div');
    div.className = 'b-card';
    div.innerHTML = `
        <div class="card-top">
            <span class="sade-id">${item.id}</span>
            <button style="border:none;background:none;cursor:pointer;color:var(--gold)" onclick="share('${item.n}', ${vNow}, ${pct.toFixed(1)})"><i class="fas fa-share-alt"></i></button>
        </div>
        <div class="card-title">${item.n} <br><small style="color:#888;font-weight:400;font-size:0.8rem">${item.sub}</small></div>
        <div class="card-finance">
            <div class="amount">$${(vNow/1000000).toLocaleString('es-MX', {maximumFractionDigits:1})} M</div>
            <div class="badge ${isPos ? 'bg-pos' : 'bg-neg'}">
                ${isPos ? '▲' : '▼'} ${Math.abs(pct).toFixed(1)}%
            </div>
        </div>
        <div class="dna-bar">
            <div class="dna-corr" style="width:${pC}%"></div>
            <div class="dna-pens" style="width:${pP}%"></div>
            <div class="dna-inv" style="width:${pI}%"></div>
        </div>
        <div class="dna-legend">
            <span><span class="dot dna-corr"></span>${pC}% Op.</span>
            <span><span class="dot dna-pens"></span>${pP}% Pens.</span>
            <span><span class="dot dna-inv"></span>${pI}% Inv.</span>
        </div>
    `;
    return div;
}

function share(name, amount, varia) {
    const txt = `📊 *PEF 2026*\n📌 ${name}\n💰 $${(amount/1000000).toLocaleString('es-MX')} MDP\n📉 Var: ${varia}%\n🔗 SADE MX`;
    navigator.clipboard.writeText(txt).then(() => alert('Ficha copiada!'));
}

// Render simple de tabla para vista 2
function renderTableRows(items) {
    const tbody = document.getElementById('table-body');
    let html = '';
    items.forEach(i => {
        html += `<tr>
            <td><small>${i.id}</small></td>
            <td><b>${i.n}</b><br><span style="color:#888;font-size:0.8em">${i.sub}</span></td>
            <td>$${(i.v/1000000).toLocaleString('es-MX', {maximumFractionDigits:1})}</td>
            <td>${(( (i.v - i.v_ant)/i.v_ant )*100).toFixed(1)}%</td>
            <td>C:${Math.round((i.d.c/i.v)*100)}% I:${Math.round((i.d.i/i.v)*100)}%</td>
        </tr>`;
    });
    tbody.innerHTML = html;
}