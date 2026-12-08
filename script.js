document.addEventListener("DOMContentLoaded", () => {

    const boot = document.getElementById("boot");

    if (!boot) return;

    const sessionKey = "matilde-portfolio:entered";
    const hideBoot = () => boot.remove();

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        hideBoot();
        return;
    }

    try {
        if (sessionStorage.getItem(sessionKey)) {
            hideBoot();
            return;
        }
        sessionStorage.setItem(sessionKey, "1");
    } catch {
        // Keep navigation usable when browser storage is disabled.
        hideBoot();
        return;
    }

    boot.hidden = false;
    window.addEventListener("pagehide", hideBoot, {once: true});
    window.addEventListener("keydown", hideBoot, {once: true});
    boot.addEventListener("click", hideBoot, {once: true});

    const lines = [
        "user@localhost:~$ ssh matilde@career",
        "",
        "Connecting to career.matilderodriguez...",
        "",
        "Authenticating...",
        "",
        "Access granted.",
        "",
        "$ whoami"
    ];

    let lineIndex = 0;

    function showNextLine() {

        if (!boot.isConnected) return;

        if (lineIndex >= lines.length) {

            setTimeout(() => {
                boot.classList.add("boot-hidden");
                setTimeout(hideBoot, 250);
            }, 350);

            return;
        }

        const line = document.createElement("div");
        line.textContent = lines[lineIndex];

        boot.appendChild(line);

        lineIndex++;

        setTimeout(showNextLine, line.textContent === "" ? 100 : 300);
    }

    showNextLine();

});
