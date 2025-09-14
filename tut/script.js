// Script to automatically split .cw text into letter boxes
document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll(".cw").forEach(el => {
        const text = el.textContent.trim().toUpperCase();
        el.textContent = "";

        // Build crossword boxes
        const wordWrapper = document.createElement("span");
        wordWrapper.classList.add("cw-letters");
        for (const char of text) {
            const span = document.createElement("span");
            span.textContent = char;
            wordWrapper.appendChild(span);
        }
        el.appendChild(wordWrapper);

        // If it's a clue (.cwc), add clue text
        if (el.classList.contains("cwc") && el.dataset.clue) {
            const clueEl = document.createElement("span");
            clueEl.classList.add("clue-text");
            clueEl.textContent = `<-- ${el.dataset.clue}`;
            el.appendChild(clueEl);
        }
    });
});
