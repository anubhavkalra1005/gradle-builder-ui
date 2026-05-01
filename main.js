const { app, BrowserWindow, ipcMain } = require("electron");
const { exec } = require("child_process");
const path = require("path");
const fs = require("fs");
const workspacePath = path.join(__dirname, "..");

// Disabling to avoid GPU crashes
app.disableHardwareAcceleration();
app.commandLine.appendSwitch("disable-gpu");
app.commandLine.appendSwitch("disable-software-rasterizer");
app.commandLine.appendSwitch("no-sandbox");
app.commandLine.appendSwitch("disable-dev-shm-usage");

function createWindow() {
    const win = new BrowserWindow({
        width: 900,
        height: 700,
        webPreferences: {
            preload: path.join(__dirname, "preload.js")
        },
    });
    win.loadFile(path.join(__dirname, "index.html"));
}

app.whenReady().then(createWindow);

// Handle build request from UI
ipcMain.on("build-modules", (event, modules) => {
    const tasks = modules.map(m => `:modules:${m}:build`).join(" ");
    const command = `gradlew ${tasks}`;

    const processBuild = exec(command, { cwd: workspacePath });

    if (processBuild) {

        processBuild.stdout.on("data", data => {
            event.sender.send("build-log", data);
        });

        processBuild.stderr.on("data", data => {
            event.sender.send("build-log", data);
        });

        processBuild.on("close", code => {
            event.sender.send("build-log", `\nBuild finished with code ${code}`);
        });
    }
});

ipcMain.handle("get-modules", async () => {
    const modulesDir = path.join(workspacePath, "modules");

    function findModules(modulesDir) {
        const modules = [];

        const items = fs.readdirSync(modulesDir);

        items.forEach(item => {
            const fullPath = path.join(modulesDir, item);
            const stat = fs.statSync(fullPath);

            if (!stat.isDirectory()) return;

            // Case 1: Direct module (has build.gradle)
            const buildFile = path.join(fullPath, "build.gradle");
            if (fs.existsSync(buildFile)) {
                modules.push(item);
                return;
            }

            // Case 2: Nested modules (like service-builder structure)
            const subItems = fs.readdirSync(fullPath);

            subItems.forEach(sub => {
                const subPath = path.join(fullPath, sub);
                const subStat = fs.statSync(subPath);

                if (!subStat.isDirectory()) return;

                const subBuildFile = path.join(subPath, "build.gradle");

                if (fs.existsSync(subBuildFile)) {
                    modules.push(`${item}/${sub}`);
                }
            });
        });

        return modules;
    }

    try {
        return findModules(modulesDir);
    } catch (e) {
        console.error(e);
        return [];
    }
});