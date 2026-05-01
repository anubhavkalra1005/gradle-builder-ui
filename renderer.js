const logsDiv = document.getElementById("logs");
// const moduleListDiv = document.getElementById("moduleList");

let allModules = [];
let selectedModules = new Set();

function build() {
    const selected = Array.from(document.querySelectorAll("input:checked"))
        .map(cb => cb.value);

    if (selected.length === 0) {
        alert("Select at least one module");
        return;
    }

    logsDiv.innerHTML = "Starting build...<br>";

    window.api.buildModules(selected);
}

// Listen for logs
window.api.onLog((data) => {
    logsDiv.innerHTML += data + "<br>";
    logsDiv.scrollTop = logsDiv.scrollHeight;
});

// Load modules on startup
window.api.getModules().then(modules => {
    allModules = modules;
    renderModules(modules);
});

// Render module checkboxes
function renderModules(modules) {
    const moduleList = document.getElementById("moduleList");
    moduleList.innerHTML = "";

    modules.forEach(module => {
        const isChecked = selectedModules.has(module);

        const div = document.createElement("div");

        div.innerHTML = `
            <label>
                <input type="checkbox" value="${module}" ${isChecked ? "checked" : ""}>
                ${module}
            </label>
        `;

        const checkbox = div.querySelector("input");

        checkbox.addEventListener("change", (e) => {
            if (e.target.checked) {
                selectedModules.add(module);
            } else {
                selectedModules.delete(module);
            }
        });

        moduleList.appendChild(div);
    });
}

// function renderModules(modules) {
//     moduleListDiv.innerHTML = "";

//     modules.forEach(m => {
//         const label = document.createElement("label");
//         label.innerHTML = `<input type="checkbox" value="${m}"> ${m}`;
//         moduleListDiv.appendChild(label);
//         moduleListDiv.appendChild(document.createElement("br"));
//     });
// }

// Filter modules based on search
function filterModules() {
    const search = document.getElementById("search").value.toLowerCase();

    const filtered = allModules.filter(m =>
        m.toLowerCase().includes(search)
    );

    renderModules(filtered);
}

function openAbout() {
    document.getElementById("aboutModal").style.display = "block";
}

function closeAbout() {
    document.getElementById("aboutModal").style.display = "none";
}

// Close when clicking outside modal
window.onclick = function (event) {
    const modal = document.getElementById("aboutModal");
    if (event.target === modal) {
        modal.style.display = "none";
    }
};