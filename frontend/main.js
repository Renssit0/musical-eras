const API = 'http://localhost:3001';

async function loadTimeline() {
  const res = await fetch(`${API}/api/composers`);
  const composers = await res.json();

  // Group by era, preserving order
  const eras = [];
  const eraMap = {};
  for (const c of composers) {
    if (!eraMap[c.era]) {
      eraMap[c.era] = [];
      eras.push(c.era);
    }
    eraMap[c.era].push(c);
  }

  const container = document.getElementById('timelineContent');
  container.innerHTML = '';

  eras.forEach((era, i) => {
    // Era block
    const block = document.createElement('div');
    block.className = 'era-block';

    const label = document.createElement('div');
    label.className = 'era-label';
    label.textContent = era.toUpperCase();

    const composersRow = document.createElement('div');
    composersRow.className = 'era-composers';

    eraMap[era].forEach(composer => {
      composersRow.appendChild(makeCard(composer));
    });

    block.appendChild(label);
    block.appendChild(composersRow);
    container.appendChild(block);

    // Divider between eras
    if (i < eras.length - 1) {
      const div = document.createElement('div');
      div.className = 'era-divider';
      container.appendChild(div);
    }
  });

  drawBrushLine();
}

function makeCard(composer) {
  const card = document.createElement('div');
  card.className = 'composer-card';
  card.addEventListener('click', () => {
    window.location.href = `/composer.html?id=${composer.id}`;
  });

  const preview = composer.biography
    ? composer.biography.slice(0, 220) + (composer.biography.length > 220 ? '…' : '')
    : '';

  const deathDisplay = composer.death_year ?? 'present';

  card.innerHTML = `
    <div class="card-inner">
      <img class="composer-photo" src="${API}/${composer.photo}" alt="${composer.name}" />
      <div class="composer-name">${composer.name}</div>
      <div class="composer-years">${composer.birth_year} – ${deathDisplay}</div>
      <div class="composer-bio-preview">${preview}</div>
      <div class="card-hint">click to explore →</div>
    </div>
  `;
  return card;
}

// Draw a wobbly hand-painted brush stroke as SVG
function drawBrushLine() {
  const svg = document.getElementById('brushLine');
  const wrapper = document.querySelector('.timeline-track');
  const W = wrapper.scrollWidth;
  const H = 28;

  svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
  svg.style.width = W + 'px';

  // Build a wavy path with slight vertical wobble
  const mid = H / 2;
  let d = `M 0 ${mid}`;
  const step = 18;
  for (let x = step; x <= W; x += step) {
    const wobble = (Math.sin(x * 0.04) * 2.5) + (Math.random() * 1.5 - 0.75);
    d += ` L ${x} ${mid + wobble}`;
  }

  // Thick brush stroke = multiple overlapping paths with varying opacity/width
  svg.innerHTML = `
    <path d="${d}" stroke="#6b3f1f" stroke-width="9"  fill="none" stroke-linecap="round" stroke-linejoin="round" opacity="0.18"/>
    <path d="${d}" stroke="#6b3f1f" stroke-width="5"  fill="none" stroke-linecap="round" stroke-linejoin="round" opacity="0.35"/>
    <path d="${d}" stroke="#3b2410" stroke-width="2.5" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity="0.55"/>
  `;
}

// Drag-to-scroll
const wrapper = document.querySelector('.timeline-wrapper');
let isDown = false, startX, scrollLeft;
wrapper.addEventListener('mousedown', e => {
  isDown = true;
  startX = e.pageX - wrapper.offsetLeft;
  scrollLeft = wrapper.scrollLeft;
});
wrapper.addEventListener('mouseleave', () => isDown = false);
wrapper.addEventListener('mouseup', () => isDown = false);
wrapper.addEventListener('mousemove', e => {
  if (!isDown) return;
  e.preventDefault();
  const x = e.pageX - wrapper.offsetLeft;
  wrapper.scrollLeft = scrollLeft - (x - startX);
});

loadTimeline();
