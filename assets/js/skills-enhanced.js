// Enhanced skills rendering with vibrant colors
function renderSkills() {
  const skillsList = document.getElementById("skills-list");
  if (!skillsList) return;

  const skills = [
    // Languages
    { name: "Python", icon: "bi bi-filetype-py", type: "Language" },
    { name: "JavaScript", icon: "bi bi-filetype-js", type: "Language" },
    { name: "HTML/CSS", icon: "bi bi-filetype-html", type: "Language" },

    // Frameworks
    { name: "React", icon: "bi bi-lightning", type: "Framework" },
    { name: "Node.js", icon: "bi bi-node-plus", type: "Framework" },
    { name: "Vue.js", icon: "bi bi-code-slash", type: "Framework" },

    // Databases
    { name: "MongoDB", icon: "bi bi-database", type: "Database" },
    { name: "MySQL", icon: "bi bi-database-fill", type: "Database" },

    // AI/ML
    { name: "Machine Learning", icon: "bi bi-cpu", type: "AI/ML" },
    { name: "TensorFlow", icon: "bi bi-gpu-card", type: "AI/ML" },

    // DevOps
    { name: "Git", icon: "bi bi-git", type: "DevOps" },
  ];

  // Group by type
  const grouped = skills.reduce((acc, skill) => {
    if (!acc[skill.type]) {
      acc[skill.type] = [];
    }
    acc[skill.type].push(skill);
    return acc;
  }, {});

  // Clear existing content
  skillsList.innerHTML = "";

  // Render each category
  Object.entries(grouped).forEach(
    ([category, categorySkills], categoryIndex) => {
      // Add category header
      const categoryHeader = document.createElement("div");
      categoryHeader.className = "skills-category-header";
      categoryHeader.textContent = category;
      categoryHeader.style.animationDelay = `${categoryIndex * 0.1}s`;
      skillsList.appendChild(categoryHeader);

      // Add skills for this category
      categorySkills.forEach((skill, index) => {
        const skillCard = document.createElement("div");
        skillCard.className = "skill-card";
        skillCard.setAttribute("data-category", skill.type);
        skillCard.style.animationDelay = `${
          categoryIndex * 0.1 + index * 0.1
        }s`;

        skillCard.innerHTML = `
        <i class="${skill.icon} skill-icon"></i>
        <h3 class="skill-name">${skill.name}</h3>
      `;

        skillsList.appendChild(skillCard);
      });
    }
  );
}

// Initialize on page load
document.addEventListener("DOMContentLoaded", renderSkills);
