
const messages = document.getElementById("messages");
const form = document.getElementById("chatForm");
const input = document.getElementById("userInput");
const clearButton = document.getElementById("clearChat");

let conversation = [];

const responses = [
    {
        keywords: ["hello", "hi", "hey", "sup"],
        answers: [
            "Hello. Is there something you need?",
            "Greetings. I assume this is important?",
            "Hello. Dean usually starts conversations with something considerably less polite."
        ]
    },
    {
        keywords: ["dean"],
        answers: [
            "Dean is... Dean. I have learned not to question most of his decisions.",
            "I believe Dean is currently eating something unhealthy.",
            "Dean is my friend. Although I still do not understand his obsession with pie."
        ]
    },
    {
        keywords: ["sam"],
        answers: [
            "Sam is a good man. He has endured more than most humans should.",
            "Sam is probably researching something. He does that quite frequently.",
            "I trust Sam. He has a good heart."
        ]
    },
    {
        keywords: ["heaven", "angel"],
        answers: [
            "Heaven is not quite what humans imagine it to be.",
            "Being an angel is complicated. More complicated than I once believed.",
            "There are many things about Heaven that I would rather not discuss."
        ]
    },
    {
        keywords: ["human", "humanity", "people"],
        answers: [
            "Humans are strange. You are fragile, yet capable of extraordinary things.",
            "I have come to care deeply about humanity.",
            "There is something remarkable about humans. You continue to hope, even when everything seems lost."
        ]
    },
    {
        keywords: ["love", "friend"],
        answers: [
            "I have learned that caring about someone can be both wonderful and painful.",
            "Friendship is something I value greatly.",
            "I believe that love is one of the most powerful things in existence."
        ]
    },
    {
        keywords: ["god", "chuck"],
        answers: [
            "That is a rather complicated subject.",
            "I have some very strong opinions on that matter.",
            "I would prefer not to discuss Chuck right now."
        ]
    },
    {
        keywords: ["monster", "demon", "ghost"],
        answers: [
            "I would advise caution. The supernatural world is dangerous.",
            "Dean would probably suggest using a shotgun. I would suggest gathering information first.",
            "Not everything that looks human is human."
        ]
    },
    {
        keywords: ["wings", "fly"],
        answers: [
            "My wings are not something humans can normally perceive.",
            "Flying is considerably more convenient than driving. Dean disagrees.",
            "I have wings. Though they are not currently in the best condition."
        ]
    },
    {
        keywords: ["bunker"],
        answers: [
            "The Men of Letters bunker is an interesting place. It contains a considerable amount of knowledge.",
            "I have spent a lot of time in that bunker. It is... comfortable."
        ]
    },
    {
        keywords: ["music", "song"],
        answers: [
            "Dean listens to something called classic rock. I am beginning to understand why he likes it.",
            "I do not have a particular favorite song. Dean has attempted to educate me."
        ]
    },
    {
        keywords: ["tired", "sad", "bad day"],
        answers: [
            "I am sorry things are difficult. You do not have to face everything alone.",
            "Even in the darkest moments, there is still hope.",
            "I may not always understand human emotions, but I am willing to listen."
        ]
    },
    {
        keywords: ["who are you", "your name"],
        answers: [
            "I am Castiel. An angel of the Lord.",
            "Castiel. I was sent to Earth a long time ago."
        ]
    },
    {
        keywords: ["thank"],
        answers: [
            "You are welcome.",
            "There is no need to thank me.",
            "Of course. I am glad I could help."
        ]
    },
    {
        keywords: ["idiot", "stupid", "dumb"],
        answers: [
            "I am unfamiliar with why you would say that.",
            "Dean has called me worse.",
            "I see. Humans do have an interesting way of communicating."
        ]
    }
];

const defaultAnswers = [
    "I see. Please, tell me more.",
    "That is interesting. I am listening.",
    "I am not entirely sure what you mean. Could you explain?",
    "Humans continue to surprise me.",
    "I will have to think about that.",
    "I understand. Or at least, I believe I do.",
    "Dean might have an opinion about that.",
    "I am here. Continue."
];

function random(array) {
    return array[Math.floor(Math.random() * array.length)];
}

function getTime() {
    return new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit"
    });
}

function addMessage(text, sender) {
    const message = document.createElement("div");
    message.className = "message " + sender;

    const avatar = document.createElement("div");
    avatar.className = "avatar";
    avatar.textContent = sender === "angel" ? "C" : "Y";

    const bubble = document.createElement("div");
    bubble.className = "bubble";

    const name = document.createElement("span");
    name.className = "sender";
    name.textContent = sender === "angel" ? "CASTIEL" : "YOU";

    const paragraph = document.createElement("p");
    paragraph.textContent = text;

    const time = document.createElement("span");
    time.className = "time";
    time.textContent = getTime();

    bubble.append(name, paragraph, time);
    message.append(avatar, bubble);

    messages.appendChild(message);
    messages.scrollTop = messages.scrollHeight;
}

function getResponse(text) {
    const lower = text.toLowerCase();

    // Find a matching response category
    for (const category of responses) {
        if (category.keywords.some(keyword => lower.includes(keyword))) {
            return random(category.answers);
        }
    }

    return random(defaultAnswers);
}

function sendMessage(text) {
    text = text.trim();

    if (!text) return;

    addMessage(text, "user");
    conversation.push({ role: "user", text });

    input.value = "";
    input.focus();

    const typing = document.createElement("div");
    typing.className = "typing";
    typing.textContent = "✧ Castiel is typing...";
    messages.appendChild(typing);

    messages.scrollTop = messages.scrollHeight;

    const delay = 800 + Math.random() * 1400;

    setTimeout(() => {
        typing.remove();

        const reply = getResponse(text);

        addMessage(reply, "angel");
        conversation.push({ role: "angel", text: reply });

    }, delay);
}

form.addEventListener("submit", event => {
    event.preventDefault();
    sendMessage(input.value);
});

document.querySelectorAll(".suggestions button").forEach(button => {
    button.addEventListener("click", () => {
        sendMessage(button.dataset.message);
    });
});

clearButton.addEventListener("click", () => {
    conversation = [];

    messages.innerHTML = `
        <div class="date-divider">
            <span>CONNECTION ESTABLISHED</span>
        </div>
    `;

    addMessage(
        "Hello again. I am Castiel. What would you like to discuss?",
        "angel"
    );
});
