// Form element references
const form = document.getElementById('resumeForm');
const experienceContainer = document.getElementById('experienceContainer');
const projectsContainer = document.getElementById('projectsContainer');
const addExperienceBtn = document.getElementById('addExperience');
const addProjectBtn = document.getElementById('addProject');
const downloadBtn = document.getElementById('downloadBtn');

// Preview element references
const previewName = document.getElementById('previewName');
const previewDegree = document.getElementById('previewDegree');
const previewInstitution = document.getElementById('previewInstitution');
const previewEducationYear = document.getElementById('previewEducationYear');
const previewSkills = document.getElementById('previewSkills');
const previewExperience = document.getElementById('previewExperience');
const previewProjects = document.getElementById('previewProjects');
const previewAchievements = document.getElementById('previewAchievements');
const achievementsSection = document.getElementById('achievementsSection');

// Initialize event listeners
function init() {
    // Add event listeners to all form inputs for live preview
    setupFormListeners();
    
    // Setup dynamic item management
    addExperienceBtn.addEventListener('click', addExperienceItem);
    addProjectBtn.addEventListener('click', addProjectItem);
    
    // Setup PDF download
    downloadBtn.addEventListener('click', downloadPDF);
    
    // Initial preview update
    updatePreview();
}

// Setup event listeners for all form inputs
function setupFormListeners() {
    // Personal information
    document.getElementById('fullName').addEventListener('input', updatePreview);
    document.getElementById('email').addEventListener('input', updatePreview);
    document.getElementById('phone').addEventListener('input', updatePreview);
    document.getElementById('linkedin').addEventListener('input', updatePreview);
    document.getElementById('github').addEventListener('input', updatePreview);
    document.getElementById('portfolio').addEventListener('input', updatePreview);
    
    // Education
    document.getElementById('degree').addEventListener('input', updatePreview);
    document.getElementById('institution').addEventListener('input', updatePreview);
    document.getElementById('educationYear').addEventListener('input', updatePreview);
    
    // Skills
    document.getElementById('skills').addEventListener('input', updatePreview);
    
    // Achievements
    document.getElementById('achievements').addEventListener('input', updatePreview);
    
    // Setup listeners for existing dynamic items
    setupDynamicItemListeners();
}

// Setup listeners for dynamically added items
function setupDynamicItemListeners() {
    // Experience items
    const experienceItems = experienceContainer.querySelectorAll('.experience-item');
    experienceItems.forEach(item => {
        const roleInput = item.querySelector('.exp-role');
        const companyInput = item.querySelector('.exp-company');
        const durationInput = item.querySelector('.exp-duration');
        const descriptionInput = item.querySelector('.exp-description');
        
        [roleInput, companyInput, durationInput, descriptionInput].forEach(input => {
            if (input && !input.hasAttribute('data-listener')) {
                input.addEventListener('input', updatePreview);
                input.setAttribute('data-listener', 'true');
            }
        });
    });
    
    // Project items
    const projectItems = projectsContainer.querySelectorAll('.project-item');
    projectItems.forEach(item => {
        const titleInput = item.querySelector('.project-title');
        const descriptionInput = item.querySelector('.project-description');
        
        [titleInput, descriptionInput].forEach(input => {
            if (input && !input.hasAttribute('data-listener')) {
                input.addEventListener('input', updatePreview);
                input.setAttribute('data-listener', 'true');
            }
        });
    });
}

// Update the live preview with current form values
function updatePreview() {
    // Personal Information
    const fullName = document.getElementById('fullName').value || 'Your Name';
    previewName.textContent = fullName;
    
    // Build contact information array
    const contactItems = [];
    const email = document.getElementById('email').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const linkedin = document.getElementById('linkedin').value.trim();
    const github = document.getElementById('github').value.trim();
    const portfolio = document.getElementById('portfolio').value.trim();
    
    if (email) contactItems.push(email);
    if (phone) contactItems.push(phone);
    if (linkedin) contactItems.push('LinkedIn');
    if (github) contactItems.push('GitHub');
    if (portfolio) contactItems.push('Portfolio');
    
    // Update contact display
    const previewContact = document.getElementById('previewContact');
    if (contactItems.length > 0) {
        previewContact.innerHTML = contactItems.map((item, index) => {
            let content = item;
            if (item === 'LinkedIn' && linkedin) {
                content = `<a href="${linkedin}" target="_blank">LinkedIn</a>`;
            } else if (item === 'GitHub' && github) {
                content = `<a href="${github}" target="_blank">GitHub</a>`;
            } else if (item === 'Portfolio' && portfolio) {
                content = `<a href="${portfolio}" target="_blank">Portfolio</a>`;
            }
            return `<span class="contact-item">${content}</span>`;
        }).join('<span class="contact-separator">•</span>');
    } else {
        previewContact.innerHTML = '';
    }
    
    // Education
    const degree = document.getElementById('degree').value || 'Degree';
    previewDegree.textContent = degree;
    
    const institution = document.getElementById('institution').value || 'Institution';
    previewInstitution.textContent = institution;
    
    const educationYear = document.getElementById('educationYear').value || 'Year';
    previewEducationYear.textContent = educationYear;
    
    // Skills
    const skills = document.getElementById('skills').value;
    if (skills) {
        previewSkills.textContent = skills.split(',').map(s => s.trim()).join(', ');
    } else {
        previewSkills.textContent = 'Skills will appear here';
    }
    
    // Experience
    updateExperiencePreview();
    
    // Projects
    updateProjectsPreview();
    
    // Achievements
    updateAchievementsPreview();
}

// Update experience section in preview
function updateExperiencePreview() {
    const experienceItems = experienceContainer.querySelectorAll('.experience-item');
    previewExperience.innerHTML = '';
    
    experienceItems.forEach(item => {
        const role = item.querySelector('.exp-role').value;
        const company = item.querySelector('.exp-company').value;
        const duration = item.querySelector('.exp-duration').value;
        const description = item.querySelector('.exp-description').value;
        
        // Only show if at least role or company is filled
        if (role || company || duration || description) {
            const experienceHTML = `
                <div class="resume-item">
                    <div class="item-header">
                        <span class="item-title">${role || 'Role'}</span>
                        <span class="item-meta">${company || 'Company'}</span>
                    </div>
                    ${duration ? `<div class="item-meta-secondary">${duration}</div>` : ''}
                    ${description ? `<div class="item-description">${description}</div>` : ''}
                </div>
            `;
            previewExperience.innerHTML += experienceHTML;
        }
    });
    
    if (previewExperience.innerHTML === '') {
        previewExperience.innerHTML = '<div class="resume-item"><div class="item-title">Experience will appear here</div></div>';
    }
}

// Update projects section in preview
function updateProjectsPreview() {
    const projectItems = projectsContainer.querySelectorAll('.project-item');
    previewProjects.innerHTML = '';
    
    projectItems.forEach(item => {
        const title = item.querySelector('.project-title').value;
        const description = item.querySelector('.project-description').value;
        
        // Only show if at least title is filled
        if (title || description) {
            const projectHTML = `
                <div class="preview-project">
                    <div class="project-title-preview">${title || 'Project Title'}</div>
                    ${description ? `<div class="project-description-preview">${description}</div>` : ''}
                </div>
            `;
            previewProjects.innerHTML += projectHTML;
        }
    });
    
    if (previewProjects.innerHTML === '') {
        previewProjects.innerHTML = '<div class="preview-project"><div class="project-title-preview">Projects will appear here</div></div>';
    }
}

// Update achievements section in preview
function updateAchievementsPreview() {
    const achievements = document.getElementById('achievements').value;
    
    if (achievements.trim()) {
        const achievementLines = achievements.split('\n').filter(line => line.trim());
        previewAchievements.innerHTML = achievementLines.map(line => 
            `<div class="achievement-item">${line.trim()}</div>`
        ).join('');
        achievementsSection.style.display = 'block';
    } else {
        previewAchievements.innerHTML = '';
        achievementsSection.style.display = 'none';
    }
}

// Add a new experience item
function addExperienceItem() {
    const experienceHTML = `
        <div class="experience-item">
            <div class="form-field">
                <label>Role</label>
                <input type="text" class="exp-role" placeholder="Software Engineer">
            </div>
            <div class="form-field">
                <label>Company</label>
                <input type="text" class="exp-company" placeholder="Company Name">
            </div>
            <div class="form-field">
                <label>Duration</label>
                <input type="text" class="exp-duration" placeholder="Jan 2022 - Present">
            </div>
            <div class="form-field">
                <label>Description</label>
                <textarea class="exp-description" rows="3" placeholder="• Developed features using React and Node.js&#10;• Collaborated with cross-functional teams"></textarea>
            </div>
        </div>
    `;
    
    experienceContainer.insertAdjacentHTML('beforeend', experienceHTML);
    setupDynamicItemListeners();
    updatePreview();
}

// Add a new project item
function addProjectItem() {
    const projectHTML = `
        <div class="project-item">
            <div class="form-field">
                <label>Project Title</label>
                <input type="text" class="project-title" placeholder="Project Name">
            </div>
            <div class="form-field">
                <label>Description</label>
                <textarea class="project-description" rows="3" placeholder="Brief description of the project, technologies used, and key achievements."></textarea>
            </div>
        </div>
    `;
    
    projectsContainer.insertAdjacentHTML('beforeend', projectHTML);
    setupDynamicItemListeners();
    updatePreview();
}

// Download resume as PDF
function downloadPDF() {
    const resumeContent = document.getElementById('resumeContent');
    const fullName = document.getElementById('fullName').value || 'Resume';
    const filename = `${fullName.replace(/\s+/g, '_')}_Resume.pdf`;
    
    // Configure PDF options
    const options = {
        margin: 0.5,
        filename: filename,
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { 
            scale: 2,
            useCORS: true,
            letterRendering: true
        },
        jsPDF: { 
            unit: 'in', 
            format: 'letter', 
            orientation: 'portrait' 
        }
    };
    
    // Generate and download PDF
    html2pdf().set(options).from(resumeContent).save();
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', init);

