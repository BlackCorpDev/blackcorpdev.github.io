fetch('projects.json')
    .then(response => response.json())
    .then(data => {
        const grid = document.getElementById('project-grid');
        data.forEach(p => {
            grid.innerHTML += `
                <div class="bg-zinc-900/50 p-6 rounded-2xl border border-zinc-800 card-hover">
                    <h3 class="font-bold mb-2">${p.title}</h3>
                    <p class="text-zinc-500 text-sm">${p.desc}</p>
                </div>
            `;
        });
    });
