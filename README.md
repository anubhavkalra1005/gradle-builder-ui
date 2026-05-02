# Gradle Module Builder

A lightweight desktop application that helps developers **search, select, and build multiple Gradle modules** from large multi-module projects through a clean UI.

This tool was built to simplify repetitive manual build workflows commonly seen in large Gradle workspaces (such as Liferay projects), where developers often need to navigate across multiple modules and run builds individually.

---

## ✨ Features

* 🔍 Search modules instantly
* ✅ Select multiple modules at once
* 🚀 Trigger Gradle builds directly from UI
* 📜 View real-time build logs
* 🧹 Optional clean build support
* 📦 Auto-fetch modules dynamically from workspace
* 🖥️ Cross-platform Gradle command support (`gradlew.bat` / `./gradlew`)

---

## 🛠️ Tech Stack

* **Electron.js** → Desktop application framework
* **Node.js** → Backend process execution
* **HTML/CSS/JavaScript** → UI layer
* **Gradle Wrapper** → Build execution

---

## How It Works

1. Select your Gradle workspace
2. Tool automatically scans available modules
3. Search and select required modules
4. Click **Build Selected**
5. View live logs during build execution

---

## Installation

### Install dependencies

```bash
npm install
```

### Start application

```bash
npm start
```

---

## Prerequisites

Make sure you have:

* Node.js installed
* Gradle wrapper available in your project
* Java installed

---

## Use Cases

This tool is useful for developers working with:

* Large Gradle multi-module projects
* Liferay workspaces
* Enterprise applications with frequent module builds

---

## Contributing

Contributions, ideas, and improvements are welcome.

1. Fork the repository
2. Create your feature branch
3. Raise a pull request

---

## License

This project is licensed under the MIT License.

---

## Author

**Anubhav Kalra**

Developed and maintained with the goal of simplifying developer workflows.
