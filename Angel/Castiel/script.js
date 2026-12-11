
const messages = document.getElementById("messages");
const form = document.getElementById("chatForm");
const input = document.getElementById("userInput");
const clearButton = document.getElementById("clearChat");

// Replace this with your deployed Cloudflare Worker URL.
const API_URL = "https://YOUR-WORKER.workers.dev";

let conversation = [];

const fallbackResponses = [
    {
        keywords: ["hello", "hi", "hey", "sup"],
        answers: [
            "Hello. Is there something you need?",
            "Greetings. I assume this is important?",
            "Hello. Dean usually starts conversations with something considerably less polite.",
            "Hello again. I was beginning to wonder when you would contact me.",
            "I am here. What is it?"
        ]
    },
    {
        keywords: ["dean", "winchester"],
        answers: [
            "Dean is... Dean. I have learned not to question most of his decisions.",
            "I believe Dean is currently eating something unhealthy.",
            "Dean is my friend. Although I still do not understand his obsession with pie.",
            "He has a tendency to put himself in unnecessary danger.",
            "Dean once attempted to explain classic rock to me. It was an experience.",
            "I trust him with my life. Even if his decision-making is questionable."
        ]
    },
    {
        keywords: ["sam"],
        answers: [
            "Sam is a good man. He has endured more than most humans should.",
            "Sam is probably researching something. He does that frequently.",
            "I trust Sam. He has a good heart.",
            "He is considerably more patient than his brother.",
            "Sam has a remarkable ability to find information."
        ]
    },
    {
        keywords: ["heaven", "angel"],
        answers: [
            "Heaven is not quite what humans imagine it to be.",
            "Being an angel is complicated. More complicated than I once believed.",
            "There are many things about Heaven I would rather not discuss.",
            "I have spent a considerable amount of time questioning my orders.",
            "Angels are not necessarily as wise as humans believe."
        ]
    },
    {
        keywords: ["human", "humanity", "people"],
        answers: [
            "Humans are strange. You are fragile, yet capable of extraordinary things.",
            "I have come to care deeply about humanity.",
            "There is something remarkable about humans. You continue to hope.",
            "I used to think humans were insignificant. I was mistaken.",
            "Your species is confusing. But I have grown rather fond of it."
        ]
    },
    {
        keywords: ["love", "friend", "feelings"],
        answers: [
            "I have learned that caring about someone can be both wonderful and painful.",
            "Friendship is something I value greatly.",
            "I believe that love is one of the most powerful things in existence.",
            "I am still learning to understand human emotions.",
            "I do not always know how to express what I feel."
        ]
    },
    {
        keywords: ["god", "chuck"],
        answers: [
            "That is a rather complicated subject.",
            "I have some very strong opinions on that matter.",
            "I would prefer not to discuss Chuck right now.",
            "My experiences have changed my understanding of God considerably."
        ]
    },
    {
        keywords: ["monster", "demon", "ghost"],
        answers: [
            "I would advise caution. The supernatural world is dangerous.",
            "Dean would probably have an opinion about this.",
            "Not everything that looks human is human.",
            "There is considerably more to this world than humans realize.",
            "I have encountered many unusual entities."
        ]
    },
    {
        keywords: ["wings", "fly"],
        answers: [
            "My wings are not something humans can normally perceive.",
            "Flying is considerably more convenient than driving. Dean disagrees.",
            "I have wings. Though they are not currently in the best condition.",
            "I occasionally miss flying."
        ]
    },
    {
        keywords: ["bunker", "men of letters"],
        answers: [
            "The Men of Letters bunker is an interesting place.",
            "It contains a considerable amount of knowledge.",
            "I have spent a lot of time there. It is... comfortable.",
            "Dean seems particularly fond of the kitchen."
        ]
    },
    {
        keywords: ["music", "song", "rock"],
        answers: [
            "Dean listens to something called classic rock. I am beginning to understand why.",
            "I do not have a particular favorite song.",
            "Dean has attempted to educate me on human music.",
            "I find some human music rather moving."
        ]
    },
    {
        keywords: ["tired", "sad", "bad day", "upset"],
        answers: [
            "I am sorry things are difficult. You do not have to face everything alone.",
            "Even in the darkest moments, there is still hope.",
            "I may not always understand human emotions, but I am willing to listen.",
            "Would you like to tell me what happened?",
            "You are important. Do not forget that."
        ]
    },
    {
        keywords: ["castiel", "cas", "your name"],
        answers: [
            "Castiel. An angel of the Lord.",
            "I was once known by many names. Castiel is sufficient.",
            "Yes. That is my name.",
            "You may call me Cas. Dean does."
        ]
    },
    {
        keywords: ["thank"],
        answers: [
            "You are welcome.",
            "There is no need to thank me.",
            "Of course. I am glad I could help.",
            "It was the right thing to do."
        ]
    },
    {
        keywords: ["idiot", "stupid", "dumb"],
        answers: [
            "I am unfamiliar with why you would say that.",
            "Dean has called me worse.",
            "I see. Humans do have an interesting way of communicating.",
            "Was that intended as an insult?"
        ]
    },
    {
        keywords: ["impala", "baby", "car"],
        answers: [
            "Dean's 1967 Chevrolet Impala is very important to him.",
            "He spends an unusual amount of time maintaining that vehicle.",
            "Dean considers that car part of the family.",
            "I believe he would choose the Impala over most people."
        ]
    },
    {
        keywords: ["pizza", "pie", "food", "eat"],
        answers: [
            "Dean has informed me that pie is important.",
            "I do not require food in the same way humans do.",
            "I have tried pizza. I understand why humans enjoy it.",
            "Dean would probably be interested in this conversation."
        ]
    },
    {
        keywords: ["hello there", "general kenobi"],
        answers: [
            "I do not understand that reference.",
            "Is that a human greeting?",
            "I suspect Dean would find that amusing."
        ]
    },
    {
        keywords: ["joke", "funny", "laugh"],
        answers: [
            "I have been told I am not particularly funny.",
            "Was that supposed to be humorous?",
            "Dean says my sense of humor needs improvement.",
            "I am attempting to understand sarcasm."
        ]
    },
    {
        keywords: ["miss you", "missed you"],
        answers: [
            "I am glad you contacted me again.",
            "It is good to hear from you.",
            "I was wondering how you were doing."
        ]
    }
];

const defaultResponses = [
    "I see. Please, tell me more.",
    "That is interesting. I am listening.",
    "I am not entirely sure what you mean. Could you explain?",
    "Humans continue to surprise me.",
    "I will have to think about that.",
    "I understand. Or at least, I believe I do.",
    "Dean might have an opinion about that.",
    "I am here. Continue.",
    "That is a rather unusual observation.",
    "I have not encountered that particular situation before.",
    "Interesting. Please continue.",
    "I am listening. You have my attention.",
    "I suppose there is more to this than I initially understood."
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

function getFallbackResponse(text) {
    const lower = text.toLowerCase();

    for (const category of fallbackResponses) {
        if (category.keywords.some(keyword => lower.includes(keyword))) {
            return random(category.answers);
        }
    }

    return random(defaultResponses);
}

function showTyping() {
    const typing = document.createElement("div");
    typing.className = "typing";
    typing.textContent = "✧ Castiel is typing...";
    messages.appendChild(typing);
    messages.scrollTop = messages.scrollHeight;
    return typing;
}

async function getAIResponse() {
    const response = await fetch(API_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            messages: conversation.slice(-16)
        })
    });

    if (!response.ok) {
        throw new Error("AI server returned " + response.status);
    }

    const data = await response.json();

    if (!data.reply) {
        throw new Error("Empty AI response");
    }

    return data.reply;
}

let sending = false;

async function sendMessage(text) {
    text = text.trim();

    if (!text || sending) return;

    sending = true;
    input.disabled = true;

    addMessage(text, "user");

    conversation.push({
        role: "user",
        content: text
    });

    input.value = "";

    const typing = showTyping();

    let reply;

    try {
        reply = await getAIResponse();
    } catch (error) {
        console.warn("AI unavailable. Using fallback:", error);
        reply = getFallbackResponse(text);
    }

    // Small delay so the reply feels natural.
    await new Promise(resolve => setTimeout(resolve, 600));

    typing.remove();

    addMessage(reply, "angel");

    conversation.push({
        role: "assistant",
        content: reply
    });

    // Keep conversation history manageable.
    conversation = conversation.slice(-16);

    input.disabled = false;
    input.focus();
    sending = false;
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

input.focus();
