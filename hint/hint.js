const inputBox = document.getElementById("input-box");
const hintBox = document.getElementById("hint-box");
const clueInput = document.getElementById("clueInput");
const submitBtn = document.getElementById("submitBtn");
const clueLabel = document.getElementById("clueLabel");
const hintText = document.getElementById("hintText");

// Example hint dictionary
const hints = {
    "1A": "What could \"sloppily\" mean?",
    "3A": "indeed -> in-deed",
    "8A": "How could they go insane?",
    "10A": "What could \"firstly\" mean?",
    "11A": "Bad is an indicator here.",
    "12A": "This is a tough clue! Think logically...",
    "13A": "The answer is not your conventional type of pen.",
    "14A": "This is a very difficult clue! Thankfully, you can get it just from the down clues. If you insist on solving this though, I'd recommend getting a pretty big thesaurus",
    "17A": "idk how to hint this man just lock in",
    "18A": "What is a type of worm known for stealing something?",
    "19A": "What could a word being \"half-cut\" mean?",
    "22A": "This clue kinda sucks I wont lie, 3 letter words are tough to think of clues for. Brightened -> lit.",
    "23A": "The apostrophe here is actually used for possession. \"This guy's\" is the definition.",
    "24A": "oh come on man",
    "25A": "I have absolutely no idea what libri arcanum means, but this is a hidden word clue.",
    "26A": "I like this clue :)",
    "27A": "This is a very difficult clue! \"delay\" here is actually a verb, not a noun. You're looking for a synonym of \"to delay\" to put around \"bad time\" to get a word meaning \"schedule\". If you need more advice, type \"27A 2\" into the prompt.",
    "27A 2": "I don't blame you. \"delay\" -> \"table\", as in \"to table a discussion\"",
    "28A": "What is a common name for a doubter of God?",
    


    "2D": "[Disfigured] [three at] [cinema] is [indicator] [fodder] [definition]",
    "4D": "This is a remarkably difficult clue! Probably the hardest in all of the crosswords up to now. This is a charade clue. Soft -> one letter, nobleman -> a four-letter word. If you want to know what soft becomes, type \"4D 2\" into the prompt.",
    "4D 2": "Soft -> P, as in piano in music notation.",
    "5D": "\"run\" is the definition here, but as a noun, not a verb.",
    "6D": "I think this is a cool clue :)\nOnce incited should be read as \"Once in cited\".",
    "7D": "idk how to hint at this :(",
    "9D": "I'm not going to hint at the wordplay, but if you get the across clues here, all of the other spots are filled with vowels.",
    "11D": "What could \"dirty\" mean?",
    "15D": "This is my favourite clue :)",
    "16D": "\"Express disappointment\" is the definition here, and its not a great one, I'll be real. Look for something which you would say if you were disappointed.",
    "19D": "This is a charades clue. [Sloppy lab] [hesitating (think of what you would say if you were hesitating)] to [group (definition)]",
    "20D": "[Drops] in [(green-belt tips) backwards]",
    "21D": "What could Romeo mean in a cryptic clue?"
};

function showHint() {
    const code = clueInput.value.trim().toUpperCase();
    if (!code) return;

    // Animate swipe away
    inputBox.classList.add("swipe-out");

    setTimeout(() => {
        inputBox.style.display = "none";
        clueLabel.textContent = `Hint for ${code}`;
        hintText.textContent = hints[code] || "Sorry, no hint available for that clue.";
        hintBox.classList.remove("hidden");
        hintBox.classList.add("fade-in");
    }, 600); // match CSS transition duration
}

submitBtn.addEventListener("click", showHint);
clueInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        showHint();
    }
});
