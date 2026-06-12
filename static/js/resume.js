const stored = sessionStorage.getItem('resumeData');

if (!stored) {
  document.getElementById('resume-output').innerHTML = `
    <div style="text-align:center; padding:80px 24px; font-family:Inter,sans-serif;">
      <h2 style="color:#555;">No resume data found.</h2>
      <p style="color:#999; margin-top:8px;">Please <a href="/" style="color:#7c3aed;">fill the form</a> first.</p>
    </div>
  `;
} else {
  const result = JSON.parse(stored);
  const d = result.data;
  const ai = result.ai;

  const contacts = [];
  if (d.email) contacts.push(`<a href="mailto:${d.email}">📧 ${d.email}</a>`);
  if (d.phone) contacts.push(`<span>📱 ${d.phone}</span>`);
  if (d.location) contacts.push(`<span>📍 ${d.location}</span>`);
  if (d.linkedin) contacts.push(`<a href="https://${d.linkedin}" target="_blank">🔗 ${d.linkedin}</a>`);
  if (d.github) contacts.push(`<a href="https://${d.github}" target="_blank">💻 ${d.github}</a>`);
  if (d.portfolio) contacts.push(`<a href="https://${d.portfolio}" target="_blank">🌐 ${d.portfolio}</a>`);

  const expBullets = (ai.experience_bullets || [])
    .map(b => `<li>${b.replace(/^[•\-]\s*/, '')}</li>`)
    .join('');

  const projectItems = (ai.projects_formatted || [])
    .map(p => {
      const clean = p.replace(/^[•\-]\s*/, '');
      const dashIdx = clean.indexOf(' — ');
      const colonIdx = clean.indexOf(': ');
      let name = clean, desc = '';
      if (dashIdx > -1) { name = clean.slice(0, dashIdx); desc = clean.slice(dashIdx + 3); }
      else if (colonIdx > -1) { name = clean.slice(0, colonIdx); desc = clean.slice(colonIdx + 2); }
      return `<div class="project-item">
        <div class="project-name">▸ ${name}</div>
        ${desc ? `<div class="project-desc">${desc}</div>` : ''}
      </div>`;
    }).join('');

  const skillTags = (ai.skills_formatted || [])
    .map(s => `<span class="skill-tag">${s}</span>`)
    .join('');

  const html = `
    <div class="resume-header">
      <div class="resume-name">${d.name || 'Your Name'}</div>
      <div class="resume-role">${d.role || 'Developer'}</div>
      <div class="resume-contacts">${contacts.join('')}</div>
    </div>

    <div class="resume-body">
      <div class="main-col">

        <div class="resume-section">
          <h3>Professional Summary</h3>
          <p class="summary-text">${ai.summary || ''}</p>
        </div>

        ${d.experience ? `
        <div class="resume-section">
          <h3>Experience</h3>
          <div class="exp-item">
            <div class="exp-header">
              <div>
                <div class="exp-title">${d.role}</div>
                <div class="exp-company">Freelance</div>
              </div>
              <div class="exp-date">2024 — Present</div>
            </div>
            <ul class="exp-bullets">${expBullets}</ul>
          </div>
        </div>` : ''}

        <div class="resume-section">
          <h3>Projects</h3>
          <div class="projects-grid">${projectItems}</div>
        </div>

      </div>

      <div class="sidebar">

        <div class="resume-section">
          <h3>Skills</h3>
          <div class="skills-list">${skillTags}</div>
        </div>

        <div class="resume-section">
          <h3>Education</h3>
          <div class="edu-degree">${ai.education_formatted || d.education}</div>
          <div class="edu-school" style="margin-top:4px; font-size:0.8rem; color:#888;">${d.location || ''}</div>
        </div>

        ${d.extra ? `
        <div class="resume-section">
          <h3>Certifications</h3>
          <div style="font-size:0.83rem; color:#555; line-height:1.7;">${d.extra.replace(/\n/g, '<br/>')}</div>
        </div>` : ''}

      </div>
    </div>
  `;

  document.getElementById('resume-output').innerHTML = html;
}