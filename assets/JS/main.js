document.addEventListener('DOMContentLoaded', () => {
  renderExperiencePage();
});

function renderExperiencePage() {
  const expGrid = document.getElementById('experience-grid');
  const projGrid = document.getElementById('projects-grid');
  const hackGrid = document.getElementById('hackathons-grid');

  // If these grids don't exist on the current page, skip execution
  if (!expGrid || !projGrid || !hackGrid) return;

  // Filter items by type
  const experiences = projectsData.filter(item => item.type === 'experience');
  const projects = projectsData.filter(item => item.type === 'project');
  const hackathons = projectsData.filter(item => item.type === 'hackathon');

  // Inject rendered HTML into glass grids
  expGrid.innerHTML = experiences.map(createGlassCard).join('');
  projGrid.innerHTML = projects.map(createGlassCard).join('');
  hackGrid.innerHTML = hackathons.map(createGlassCard).join('');
}

// Function to generate Glass Card Markup
function createGlassCard(item) {
  return `
    <div class="glass-card" onclick="openProjectModal('${item.id}')">
      <img src="${item.thumbnail}" alt="${item.title}">
      <span class="category-tag">${item.organization}</span>
      <h3>${item.title}</h3>
      <p>${item.shortDesc}</p>
    </div>
  `;
}

// Open Detailed View Modal
function openProjectModal(id) {
  const p = projectsData.find(item => item.id === id);
  if (!p) return;

  document.getElementById('modal-title').innerText = p.title;
  document.getElementById('modal-org').innerText = p.organization;
  document.getElementById('modal-desc').innerText = p.fullDesc;

  // Render Horizontal Image Scroller
  const galleryBox = document.getElementById('modal-gallery');
  galleryBox.innerHTML = p.gallery && p.gallery.length > 0 
    ? p.gallery.map(imgSrc => `<img src="${imgSrc}" alt="${p.title}">`).join('')
    : `<img src="${p.thumbnail}" alt="${p.title}">`;

  // Render Tech Pills
  const techBox = document.getElementById('modal-tech');
  techBox.innerHTML = p.techStack.map(tech => `<span class="tech-pill">${tech}</span>`).join(' ');

  // Render Action Buttons
  const linksBox = document.getElementById('modal-links');
  let linksHTML = '';

  if (p.githubLink) linksHTML += `<a href="${p.githubLink}" target="_blank" class="btn-connect1">GitHub</a> `;
  if (p.linkedinPost) linksHTML += `<a href="${p.linkedinPost}" target="_blank" class="btn-connect1">LinkedIn Post</a> `;
  if (p.docLink) linksHTML += `<a href="${p.docLink}" target="_blank" class="btn-connect1">Documentation</a> `;
  if (p.liveDemo) linksHTML += `<a href="${p.liveDemo}" target="_blank" class="btn-connect1">Live Demo</a>`;

  linksBox.innerHTML = linksHTML;

  document.getElementById('detail-modal').style.display = 'flex';
}

function closeProjectModal() {
  document.getElementById('detail-modal').style.display = 'none';
}
function toggleMenu() {
  const navMenu = document.getElementById('navMenu');
  const hamburgerBtn = document.getElementById('hamburgerBtn');

  navMenu.classList.toggle('active');
  hamburgerBtn.classList.toggle('active');
}

// Automatically close mobile menu when a navigation link is clicked
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    const navMenu = document.getElementById('navMenu');
    const hamburgerBtn = document.getElementById('hamburgerBtn');

    if (navMenu && hamburgerBtn) {
      navMenu.classList.remove('active');
      hamburgerBtn.classList.remove('active');
    }
  });
});
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-links a');
    let current = '';

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 120; // Header offset
        if (window.scrollY >= sectionTop) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});
    