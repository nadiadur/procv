let images = [];
let current = 0;

// ================= FETCH API =================
fetch("http://127.0.0.1:8000/api/cv/")
  .then(res => res.json())
  .then(data => {
    const cv = data[0];
    if (!cv) return;

    // ===== PROFILE =====
    document.getElementById("name").innerText = cv.name;
    document.getElementById("profession").innerText = cv.profession;
    document.getElementById("summary").innerText = cv.summary;
    document.getElementById("email").innerText = cv.email;
    document.getElementById("phone").innerText = cv.phone;
    
    const img = document.getElementById("profile-image");
    if (cv.photo) {
    img.src = cv.photo;   // ⬅️ LANGSUNG
    img.style.display = "block";
    } else {
    img.style.display = "none";
    }



    // ===== EDUCATION =====
    const eduList = document.getElementById("education-list");
    eduList.innerHTML = "";
    cv.educations?.forEach(e => {
      eduList.innerHTML += `
        <li>
          <strong>${e.degree}</strong> – ${e.institution}
          <br><small>${e.start_year} - ${e.end_year}</small>
        </li>
      `;
    });

    // ===== SKILLS =====
    const skillList = document.getElementById("skill-list");
    skillList.innerHTML = "";
    cv.skills?.forEach(s => {
      skillList.innerHTML += `<li>${s.name}</li>`;
    });

    // ===== PROJECTS =====
    const projectList = document.getElementById("project-list");
    projectList.innerHTML = "";

    cv.projects?.forEach(p => {
      projectList.innerHTML += `
        <div class="project-card">
          ${p.image1 ? `<img src="${p.image1}" alt="${p.title}">` : ""}
          <div class="content">
            <h3>${p.title}</h3>
            <p>${p.tech_stack ?? ""}</p>
            <button onclick='openModal(${JSON.stringify(p)})'>
              Lihat
            </button>
          </div>
        </div>
      `;
    });
  })
  .catch(err => console.error("API ERROR:", err));


// ================= MODAL + SLIDER =================
function openModal(project) {
  images = [project.image1, project.image2, project.image3].filter(Boolean);
  current = 0;

  document.getElementById("modal-title").innerText = project.title;
  document.getElementById("modal-description").innerText = project.description;
  document.getElementById("modal-image").src = images[current];

  document.getElementById("projectModal").style.display = "flex";
}

function closeModal() {
  document.getElementById("projectModal").style.display = "none";
}

function nextSlide() {
  if (!images.length) return;
  current = (current + 1) % images.length;
  document.getElementById("modal-image").src = images[current];
}

function prevSlide() {
  if (!images.length) return;
  current = (current - 1 + images.length) % images.length;
  document.getElementById("modal-image").src = images[current];
}
