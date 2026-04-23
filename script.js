let students = [];
let reflectionCounts = { good: 0, query: 0, bad: 0 };

function initApp() {
    const text = document.getElementById('namesInput').value;
    students = text.split(/[,\n]/).map(s => s.trim()).filter(s => s !== "").slice(0, 30);
    
    if (students.length === 0) {
        alert("Оқушы есімдерін енгізіңіз!");
        return;
    }

    document.getElementById('setup-panel').classList.add('hidden');
    document.getElementById('top-nav').classList.remove('hidden');
    showSection('split');
    createVillagePlaceholders();
}

function showSection(id) {
    document.querySelectorAll('.section').forEach(s => s.classList.add('hidden'));
    document.getElementById(id + '-section').classList.remove('hidden');
    
    if(id === 'group-eval') renderGroupEval();
    if(id === 'individual-eval') renderIndividualEval();
}

function createVillagePlaceholders() {
    const container = document.getElementById('village-container');
    const count = document.getElementById('groupCount').value;
    container.innerHTML = '';
    for(let i=1; i<=count; i++) {
        container.innerHTML += `
            <div class="village-box main-card" style="padding:20px; min-width:200px">
                <h3 style="color:var(--primary)"><i class="fas fa-tent"></i> ${i}-Ауыл</h3>
                <ul id="v-${i}" style="list-style:none; padding:0; line-height:2"></ul>
            </div>`;
    }
}

function distributeGroups() {
    const count = document.getElementById('groupCount').value;
    let shuffled = [...students].sort(() => Math.random() - 0.5);
    for(let i=1; i<=count; i++) document.getElementById('v-'+i).innerHTML = '';
    
    shuffled.forEach((name, i) => {
        let vId = (i % count) + 1;
        let li = document.createElement('li');
        li.innerHTML = `<i class="fas fa-user-check" style="color:var(--success)"></i> ${name}`;
        document.getElementById('v-'+vId).appendChild(li);
    });
}

function renderGroupEval() {
    const container = document.getElementById('group-tracks');
    const count = document.getElementById('groupCount').value;
    container.innerHTML = '';
    for(let i=1; i<=count; i++) {
        let row = `<div class="track-row">
            <div style="width:120px; font-weight:bold; color:var(--primary)">${i}-Ауыл</div>
            <div class="horse" id="gh-${i}">🐎</div>
            <div style="display:flex; gap:8px; flex-wrap:wrap">`;
        for(let j=1; j<=20; j++) {
            row += `<div class="score-box" onclick="moveHorse('gh', ${i}, ${j}, this)">${j}</div>`;
        }
        container.innerHTML += row + `</div></div>`;
    }
}

function renderIndividualEval() {
    const container = document.getElementById('individual-tracks');
    container.innerHTML = '';
    students.forEach((name, i) => {
        let row = `<div class="track-row">
            <div style="width:150px; font-weight:bold">${name}</div>
            <div class="horse" id="ih-${i}">🐎</div>
            <div style="display:flex; gap:8px">`;
        for(let j=1; j<=10; j++) {
            row += `<div class="score-box" onclick="moveHorse('ih', ${i}, ${j}, this)">${j}</div>`;
        }
        container.innerHTML += row + `</div></div>`;
    });
}

function moveHorse(prefix, id, step, el) {
    const horse = document.getElementById(`${prefix}-${id}`);
    const boxes = el.parentElement.querySelectorAll('.score-box');
    
    boxes.forEach((b, idx) => {
        if(idx < step) b.classList.add('active');
        else b.classList.remove('active');
    });

    // Атты жылжыту (әр қадам сайын 45px)
    const moveX = step * 45;
    horse.style.transform = `translateX(${moveX}px) scaleX(-1)`;
    
    if(step === boxes.length) {
        horse.innerHTML = '🏆';
        confettiEffect();
    }
}

function addReflect(type) {
    reflectionCounts[type]++;
    document.getElementById('count-' + type).textContent = reflectionCounts[type];
    // Кішкене анимация қосу
    const card = document.querySelector(`.v-${type}`);
    card.style.transform = 'scale(0.95)';
    setTimeout(() => card.style.transform = 'translateY(-10px)', 100);
}

function confettiEffect() {
    // Жеңімпаз шыққанда эффект (қалауыңызша)
    console.log("ЖЕҢІС!");
}