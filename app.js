// 3D Portfolio Website - JavaScript
class Portfolio3D {
  constructor() {
    this.scene = null;
    this.camera = null;
    this.renderer = null;
    this.controls = null;
    this.objects = [];
    this.currentSection = 'home';
    this.isInitialized = false;
    this.particles = [];
    
    this.init();
    this.setupEventListeners();
    this.setupModal();
    this.setupResumeModal();
    this.createFloatingParticles();
  }

  init() {
    // Initialize Three.js scene
    this.scene = new THREE.Scene();
    
    // Setup camera
    this.camera = new THREE.PerspectiveCamera(
      75,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    this.camera.position.set(0, 0, 5);

    // Setup renderer
    this.renderer = new THREE.WebGLRenderer({
      canvas: document.getElementById('scene'),
      antialias: true,
      alpha: true
    });
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.setClearColor(0x0a0f1a, 0.8);

    // Setup controls
    this.controls = new THREE.OrbitControls(this.camera, this.renderer.domElement);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.05;
    this.controls.enableZoom = false;
    this.controls.enablePan = false;
    this.controls.autoRotate = true;
    this.controls.autoRotateSpeed = 0.3;

    this.create3DObjects();
    this.animate();
    this.isInitialized = true;
  }

  create3DObjects() {
    // Create floating technology tiles
    const techData = [
      { name: 'Python', color: 0x3776AB, position: [-4, 2, 0] },
      { name: 'SQL', color: 0x4479A1, position: [4, 2, 0] },
      { name: 'Power BI', color: 0xF2C811, position: [0, 3, 2] },
      { name: 'Excel', color: 0x217346, position: [-3, -1, 1] },
      { name: 'PostgreSQL', color: 0x4169E1, position: [3, -1, 1] },
      { name: 'Azure', color: 0x0078D4, position: [0, -2, 3] },
      { name: 'Databricks', color: 0xFF3621, position: [-2, 1, -1] },
      { name: 'DAX', color: 0x00C1D4, position: [2, 1, -1] }
    ];

    techData.forEach((tech, index) => {
      const geometry = new THREE.BoxGeometry(1, 1, 0.1);
      const material = new THREE.MeshPhongMaterial({
        color: tech.color,
        transparent: true,
        opacity: 0.8,
        shininess: 100
      });
      
      const cube = new THREE.Mesh(geometry, material);
      cube.position.set(...tech.position);
      cube.userData = { name: tech.name, type: 'tech' };
      
      this.scene.add(cube);
      this.objects.push(cube);
    });

    // Create floating project cards
    const projectData = [
      { name: 'Amazon Prime Pipeline', color: 0x64ffda, position: [-3, 0, -2] },
      { name: 'Business Insight Hub', color: 0x4cd6b3, position: [3, 0, -2] },
      { name: 'Churn Analysis', color: 0xff6b6b, position: [-1, -1, -3] },
      { name: 'ETL Pipeline', color: 0x4ecdc4, position: [1, -1, -3] }
    ];

    projectData.forEach((project, index) => {
      const geometry = new THREE.PlaneGeometry(2, 1.5);
      const material = new THREE.MeshPhongMaterial({
        color: project.color,
        transparent: true,
        opacity: 0.6,
        side: THREE.DoubleSide
      });
      
      const plane = new THREE.Mesh(geometry, material);
      plane.position.set(...project.position);
      plane.userData = { name: project.name, type: 'project' };
      
      this.scene.add(plane);
      this.objects.push(plane);
    });

    // Add enhanced lighting
    const ambientLight = new THREE.AmbientLight(0x404040, 0.6);
    this.scene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
    directionalLight.position.set(10, 10, 5);
    directionalLight.castShadow = true;
    this.scene.add(directionalLight);

    // Add multiple point lights for dramatic effect
    const pointLight1 = new THREE.PointLight(0x64ffda, 1, 15);
    pointLight1.position.set(-5, 5, 5);
    this.scene.add(pointLight1);

    const pointLight2 = new THREE.PointLight(0x4cd6b3, 1, 15);
    pointLight2.position.set(5, -5, 5);
    this.scene.add(pointLight2);

    const pointLight3 = new THREE.PointLight(0xff6b6b, 0.8, 12);
    pointLight3.position.set(0, 8, -3);
    this.scene.add(pointLight3);

    // Add subtle fog for depth
    this.scene.fog = new THREE.Fog(0x0a0f1a, 10, 50);
  }

  createFloatingParticles() {
    const particleContainer = document.createElement('div');
    particleContainer.className = 'floating-particles';
    document.body.appendChild(particleContainer);

    // Create particles
    for (let i = 0; i < 50; i++) {
      const particle = document.createElement('div');
      particle.className = 'particle';
      particle.style.left = Math.random() * 100 + '%';
      particle.style.animationDelay = Math.random() * 8 + 's';
      particle.style.animationDuration = (Math.random() * 4 + 6) + 's';
      particleContainer.appendChild(particle);
    }
  }

  animate() {
    requestAnimationFrame(() => this.animate());

    // Enhanced floating object animations
    this.objects.forEach((obj, index) => {
      const time = Date.now() * 0.001;
      const speed = 0.5 + (index * 0.1);
      
      // Rotate objects with different speeds
      obj.rotation.y = Math.sin(time * speed + index) * 0.1;
      obj.rotation.x = Math.cos(time * speed * 0.7 + index) * 0.05;
      
      // Floating motion
      obj.position.y += Math.sin(time * speed + index * 0.5) * 0.002;
      obj.position.x += Math.cos(time * speed * 0.8 + index) * 0.001;
      
      // Scale breathing effect
      if (obj.userData.originalScale) {
        const scale = 1 + Math.sin(time * 2 + index) * 0.05;
        obj.scale.set(
          obj.userData.originalScale[0] * scale,
          obj.userData.originalScale[1] * scale,
          obj.userData.originalScale[2] * scale
        );
      }
      
      // Hover effect for technology cubes
      if (obj.userData.type === 'tech') {
        const hover = Math.sin(time * 3 + index) * 0.1;
        obj.position.z = obj.position.z + hover;
      }
    });

    this.controls.update();
    this.renderer.render(this.scene, this.camera);
  }

  setupEventListeners() {
    // Handle window resize
    window.addEventListener('resize', () => {
      this.camera.aspect = window.innerWidth / window.innerHeight;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(window.innerWidth, window.innerHeight);
    });

    // Enhanced mouse interactions with 3D objects
    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2();

    // Mouse move for hover effects
    window.addEventListener('mousemove', (event) => {
      mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
      mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;

      raycaster.setFromCamera(mouse, this.camera);
      const intersects = raycaster.intersectObjects(this.objects);

      // Reset all objects
      this.objects.forEach(obj => {
        if (obj.userData.originalScale) {
          obj.scale.set(...obj.userData.originalScale);
        }
        obj.material.opacity = 0.6;
      });

      // Highlight hovered object
      if (intersects.length > 0) {
        const object = intersects[0].object;
        if (object.userData.originalScale) {
          object.scale.set(
            object.userData.originalScale[0] * 1.2,
            object.userData.originalScale[1] * 1.2,
            object.userData.originalScale[2] * 1.2
          );
        }
        object.material.opacity = 0.9;
        document.body.style.cursor = 'pointer';
      } else {
        document.body.style.cursor = 'default';
      }
    });

    window.addEventListener('click', (event) => {
      mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
      mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;

      raycaster.setFromCamera(mouse, this.camera);
      const intersects = raycaster.intersectObjects(this.objects);

      if (intersects.length > 0) {
        const object = intersects[0].object;
        this.handleObjectClick(object);
        
        // Add click animation
        object.scale.set(
          object.scale.x * 0.9,
          object.scale.y * 0.9,
          object.scale.z * 0.9
        );
        setTimeout(() => {
          if (object.userData.originalScale) {
            object.scale.set(...object.userData.originalScale);
          }
        }, 150);
      }
    });

    // Smooth scrolling for navigation
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', (e) => {
        e.preventDefault();
        const target = document.querySelector(anchor.getAttribute('href'));
        if (target) {
          target.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
        }
      });
    });

    // Technology grid interactions
    document.querySelectorAll('.tech').forEach(tech => {
      tech.addEventListener('click', () => {
        const techName = tech.dataset.tech;
        this.showTechnologyModal(techName);
      });
    });

    // Add parallax effect to hero section
    window.addEventListener('scroll', () => {
      const scrolled = window.pageYOffset;
      const hero = document.querySelector('.hero');
      if (hero) {
        hero.style.transform = `translateY(${scrolled * 0.1}px)`;
      }
    });
  }

  handleObjectClick(object) {
    if (object.userData.type === 'tech') {
      this.showTechnologyModal(object.userData.name);
    } else if (object.userData.type === 'project') {
      this.scrollToSection('projects');
    }
  }

  showTechnologyModal(techName) {
    const modal = document.getElementById('modal');
    const modalTitle = document.getElementById('modalTitle');
    const modalSubtitle = document.getElementById('modalSubtitle');
    const modalContent = document.getElementById('modalContent');

    modalTitle.textContent = techName;
    modalSubtitle.textContent = 'Relevant experience, projects, and certifications';

    // Technology-specific content with detailed project information
    const techData = {
      'Python': {
        experience: [
          'Edulyt India: Developed and executed hypothesis testing and statistical models',
          'ETL Pipeline: Processed raw data using Pandas for data preprocessing'
        ],
        projects: [
          {
            name: 'ETL Pipeline',
            description: 'Designed an ETL process from REST API and processed raw data using Pandas for data preprocessing. Set up and optimized a PostgreSQL database.',
            technologies: ['Python', 'REST API', 'PostgreSQL']
          }
        ],
        certifications: []
      },
      'SQL': {
        experience: [
          'Parth Pharmacy: Developed and automated weekly/monthly sales and purchase reports',
          'Edulyt India: Developed and executed hypothesis testing and statistical models'
        ],
        projects: [
          {
            name: 'Churn Data Analysis',
            description: 'Leveraged analytical problem-solving skills to examine HR data, focusing on gender-related KPIs, and identified root causes for gender balance issues.',
            technologies: ['Microsoft Power BI', 'Excel', 'SQL', 'Power Query']
          },
          {
            name: 'Business Insight Hub',
            description: 'Designed a star schema data model connecting sales, procurement, vendor, and product datasets with DAX measures for dynamic KPIs.',
            technologies: ['Power BI', 'DAX', 'Power Query', 'SQL', 'Excel']
          }
        ],
        certifications: ['SQL – HackerRank (5-Star, 100+ questions solved, 50-day challenge)']
      },
      'Power BI': {
        experience: [
          'Sandor Mediciades: Built dashboards with data connected across multiple sources'
        ],
        projects: [
          {
            name: 'Churn Data Analysis',
            description: 'Leveraged analytical problem-solving skills to examine HR data, focusing on gender-related KPIs, and identified root causes for gender balance issues.',
            technologies: ['Microsoft Power BI', 'Excel', 'SQL', 'Power Query']
          },
          {
            name: 'Business Insight Hub',
            description: 'Designed a star schema data model connecting sales, procurement, vendor, and product datasets with DAX measures for dynamic KPIs.',
            technologies: ['Power BI', 'DAX', 'Power Query', 'SQL', 'Excel']
          },
          {
            name: 'Amazon Prime Data Pipeline',
            description: 'Connected Azure Databricks notebooks to Power BI, enabling dynamic dashboards and data visualization through Direct Lake connectivity.',
            technologies: ['Azure Data Factory', 'Azure Databricks', 'PySpark', 'ADLS', 'Power BI']
          }
        ],
        certifications: ['Power BI for Data Analysis - Microsoft Learn']
      },
      'Excel': {
        experience: [
          'Parth Pharmacy: Developed and automated weekly/monthly sales and purchase reports'
        ],
        projects: [
          {
            name: 'Churn Data Analysis',
            description: 'Leveraged analytical problem-solving skills to examine HR data, focusing on gender-related KPIs, and identified root causes for gender balance issues.',
            technologies: ['Microsoft Power BI', 'Excel', 'SQL', 'Power Query']
          },
          {
            name: 'Business Insight Hub',
            description: 'Designed a star schema data model connecting sales, procurement, vendor, and product datasets with DAX measures for dynamic KPIs.',
            technologies: ['Power BI', 'DAX', 'Power Query', 'SQL', 'Excel']
          }
        ],
        certifications: ['Excel Skills for Business - Coursera']
      },
      'PostgreSQL': {
        experience: [],
        projects: [
          {
            name: 'ETL Pipeline',
            description: 'Designed an ETL process from REST API and processed raw data using Pandas for data preprocessing. Set up and optimized a PostgreSQL database.',
            technologies: ['Python', 'REST API', 'PostgreSQL']
          }
        ],
        certifications: []
      },
      'PySpark': {
        experience: [],
        projects: [
          {
            name: 'Amazon Prime Data Pipeline',
            description: 'Applied Medallion Architecture for structured data organization and layered transformation in ADLS Gen2 using PySpark.',
            technologies: ['Azure Data Factory', 'Azure Databricks', 'PySpark', 'ADLS', 'Power BI']
          }
        ],
        certifications: []
      },
      'VBA': {
        experience: [],
        projects: [],
        certifications: []
      },
      'MySQL': {
        experience: [],
        projects: [],
        certifications: []
      },
      'HTML/CSS': {
        experience: [],
        projects: [],
        certifications: []
      },
      'Generative AI': {
        experience: [],
        projects: [],
        certifications: []
      },
      'Linux': {
        experience: [],
        projects: [],
        certifications: []
      },
      'Jupyter': {
        experience: [],
        projects: [],
        certifications: []
      },
      'Databricks': {
        experience: [],
        projects: [
          {
            name: 'Amazon Prime Data Pipeline',
            description: 'Connected Azure Databricks notebooks to Power BI, enabling dynamic dashboards and data visualization through Direct Lake connectivity.',
            technologies: ['Azure Data Factory', 'Azure Databricks', 'PySpark', 'ADLS', 'Power BI']
          }
        ],
        certifications: []
      },
      'Microsoft Azure': {
        experience: [],
        projects: [
          {
            name: 'Amazon Prime Data Pipeline',
            description: 'Designed and implemented a complete ETL pipeline ingesting data from a public HTTP API into Azure Data Lake Storage (ADLS) using cloud storage redundancy models.',
            technologies: ['Azure Data Factory', 'Azure Databricks', 'PySpark', 'ADLS', 'Power BI']
          }
        ],
        certifications: []
      },
      'DAX': {
        experience: [],
        projects: [
          {
            name: 'Business Insight Hub',
            description: 'Defined DAX measures for dynamic KPIs and time intelligence for threshold alerts in the sales and procurement dashboard.',
            technologies: ['Power BI', 'DAX', 'Power Query', 'SQL', 'Excel']
          }
        ],
        certifications: []
      }
    };

    const data = techData[techName] || { experience: [], projects: [], certifications: [] };
    
    let content = '';
    
    if (data.experience.length > 0) {
      content += '<h4>Professional Experience</h4><ul>';
      data.experience.forEach(exp => {
        content += `<li>${exp}</li>`;
      });
      content += '</ul>';
    }
    
    if (data.projects.length > 0) {
      content += '<h4>Associated Projects</h4>';
      data.projects.forEach(project => {
        content += `
          <div class="project-card">
            <h5>${project.name}</h5>
            <p>${project.description}</p>
            <div class="project-tech-stack">
              <strong>Technologies:</strong> ${project.technologies.join(', ')}
            </div>
            <button class="view-project-btn" onclick="scrollToProject('${project.name}')">View Project Details</button>
          </div>
        `;
      });
    }
    
    if (data.certifications.length > 0) {
      content += '<h4>Certifications</h4><ul>';
      data.certifications.forEach(cert => {
        content += `<li>${cert}</li>`;
      });
      content += '</ul>';
    }
    
    if (!content) {
      content = '<p>No specific experience, projects, or certifications found for this technology.</p>';
    }

    modalContent.innerHTML = content;
    modal.classList.add('active');
  }

  setupModal() {
    const modal = document.getElementById('modal');
    const closeBtn = document.getElementById('modalClose');

    closeBtn.addEventListener('click', () => {
      modal.classList.remove('active');
    });

    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        modal.classList.remove('active');
      }
    });

    // Close modal with Escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('active')) {
        modal.classList.remove('active');
      }
    });
  }

  setupResumeModal() {
    const resumeBtn = document.getElementById('resumeBtn');
    const resumeModal = document.getElementById('resumeModal');
    const resumeModalClose = document.getElementById('resumeModalClose');
    const resumeOptions = document.querySelectorAll('.resume-option');

    // Open resume modal
    resumeBtn.addEventListener('click', () => {
      resumeModal.classList.add('active');
    });

    // Close resume modal
    resumeModalClose.addEventListener('click', () => {
      resumeModal.classList.remove('active');
    });

    resumeModal.addEventListener('click', (e) => {
      if (e.target === resumeModal) {
        resumeModal.classList.remove('active');
      }
    });

    // Handle resume format selection
    resumeOptions.forEach(option => {
      option.addEventListener('click', () => {
        const format = option.dataset.format;
        this.downloadResume(format);
        resumeModal.classList.remove('active');
      });
    });

    // Close resume modal with Escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && resumeModal.classList.contains('active')) {
        resumeModal.classList.remove('active');
      }
    });
  }

  downloadResume(format) {
    // Resume file URLs - replace these with your actual resume file URLs
    const resumeUrls = {
      pdf: 'https://example.com/akash-kumar-resume.pdf',
      doc: 'https://example.com/akash-kumar-resume.docx'
    };

    const url = resumeUrls[format];
    
    if (url && url !== 'https://example.com/akash-kumar-resume.pdf') {
      // Create a temporary link element to trigger download
      const link = document.createElement('a');
      link.href = url;
      link.download = `Akash_Kumar_Resume.${format}`;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      
      // Append to body, click, and remove
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } else {
      // Fallback: Show a message or create a placeholder download
      this.showDownloadMessage(format);
    }
  }

  showDownloadMessage(format) {
    // Create a temporary notification
    const notification = document.createElement('div');
    notification.style.cssText = `
      position: fixed;
      top: 20px;
      right: 20px;
      background: var(--accent);
      color: var(--bg-primary);
      padding: 1rem 1.5rem;
      border-radius: 0.5rem;
      font-weight: 500;
      z-index: 3000;
      animation: slideInRight 0.3s ease-out;
    `;
    
    notification.textContent = `Resume download (${format.toUpperCase()}) will be available soon!`;
    
    document.body.appendChild(notification);
    
    // Remove notification after 3 seconds
    setTimeout(() => {
      notification.style.animation = 'slideOutRight 0.3s ease-out';
      setTimeout(() => {
        if (notification.parentNode) {
          notification.parentNode.removeChild(notification);
        }
      }, 300);
    }, 3000);
  }

  scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  }
}

// Initialize the portfolio when the page loads
document.addEventListener('DOMContentLoaded', () => {
  // Add loading screen
  const loading = document.createElement('div');
  loading.className = 'loading';
  document.body.appendChild(loading);

  // Remove loading screen after a short delay
  setTimeout(() => {
    loading.remove();
    new Portfolio3D();
  }, 1000);

  // Handle profile photo placeholder
  const profilePhoto = document.getElementById('profile-photo');
  if (profilePhoto && !profilePhoto.src) {
    // Create a placeholder with initials
    const canvas = document.createElement('canvas');
    canvas.width = 300;
    canvas.height = 300;
    const ctx = canvas.getContext('2d');
    
    // Background gradient
    const gradient = ctx.createLinearGradient(0, 0, 300, 300);
    gradient.addColorStop(0, '#64ffda');
    gradient.addColorStop(1, '#4cd6b3');
    
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 300, 300);
    
    // Text
    ctx.fillStyle = '#0a0f1a';
    ctx.font = 'bold 120px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('AK', 150, 150);
    
    profilePhoto.src = canvas.toDataURL();
  }
});

// Add smooth scrolling behavior
document.documentElement.style.scrollBehavior = 'smooth';

// Add intersection observer for animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, observerOptions);

// Observe all sections for animation
document.querySelectorAll('section').forEach(section => {
  section.style.opacity = '0';
  section.style.transform = 'translateY(30px)';
  section.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
  observer.observe(section);
});

// Add CSS animations for notifications
const style = document.createElement('style');
style.textContent = `
  @keyframes slideInRight {
    from {
      transform: translateX(100%);
      opacity: 0;
    }
    to {
      transform: translateX(0);
      opacity: 1;
    }
  }
  
  @keyframes slideOutRight {
    from {
      transform: translateX(0);
      opacity: 1;
    }
    to {
      transform: translateX(100%);
      opacity: 0;
    }
  }
`;
document.head.appendChild(style);