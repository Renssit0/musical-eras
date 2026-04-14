const API = 'http://localhost:3001';

async function loadComposer() {
  const params = new URLSearchParams(window.location.search);
  const id = params.get('id');
  if (!id) { window.location.href = '/'; return; }

  const res = await fetch(`${API}/api/composers/${id}`);
  if (!res.ok) { window.location.href = '/'; return; }
  const data = await res.json();

  document.title = data.name;

  const deathDisplay = data.death_year ?? 'present';

  const piecesHTML = data.pieces.length
    ? data.pieces.map(p => `
        <div class="piece-item">
          <div class="piece-title">${p.title}</div>
          ${p.year_composed ? `<div class="piece-year">${p.year_composed}</div>` : ''}
          ${p.description ? `<div class="piece-desc">${p.description}</div>` : ''}
        </div>
      `).join('')
    : '<p style="color:var(--brown-light);font-style:italic">No pieces recorded.</p>';

  document.getElementById('composerDetail').innerHTML = `
    <div class="detail-header">
      <img class="detail-photo" src="${API}/${data.photo}" alt="${data.name}" />
      <div class="detail-meta">
        <h1>${data.name}</h1>
        <span class="detail-era">${data.era}</span>
        <div class="detail-years">${data.birth_year} – ${deathDisplay}</div>
      </div>
    </div>
    <p class="detail-biography">${data.biography ?? ''}</p>
    <div class="pieces-section">
      <h2>Notable Works</h2>
      <div class="pieces-list">${piecesHTML}</div>
    </div>
  `;
}

loadComposer();
