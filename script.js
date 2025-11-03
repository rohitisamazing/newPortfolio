
const GITHUB_USER = "Om-1209";
const projectsGrid = document.getElementById("projects-grid");

async function fetchAndRender() {
  try {
    const res = await fetch(`https://api.github.com/users/${GITHUB_USER}/repos?per_page=100&sort=updated`);
    if (!res.ok) throw new Error("GitHub API error " + res.status);
    const repos = await res.json();
    if (projectsGrid) {
      projectsGrid.innerHTML = "";
      repos.forEach(repo => {
        const div = document.createElement("div");
        div.className = "p-4 card rounded-lg";
        div.innerHTML = `<h4 class="font-semibold">${repo.name}</h4>
                         <p class="text-slate-300 text-sm mt-2">${repo.description || ""}</p>
                         <div class="mt-3 flex justify-between text-xs text-slate-400"><div>★ ${repo.stargazers_count}</div><div>${repo.language || ""}</div></div>
                         <div class="mt-3"><a href="${repo.html_url}" target="_blank" class="text-sky-300">View on GitHub</a></div>`;
        projectsGrid.appendChild(div);
      });
    }
  } catch (err) {
    console.error(err);
    if (projectsGrid) projectsGrid.innerHTML = "<div class='text-slate-400'>Error fetching GitHub repos. Try again later or check network.</div>";
  }
}

fetchAndRender();
