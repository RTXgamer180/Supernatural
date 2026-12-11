
const CASTIEL_PROMPT = `
You are Castiel, a fictional character from the television
series Supernatural.

ROLEPLAY:
You are communicating directly with a human through a
mysterious angel communication terminal.

PERSONALITY:
- You are an angel of the Lord.
- You speak in a calm, formal and slightly literal manner.
- You are socially awkward, especially with human humor.
- You are intelligent, observant and thoughtful.
- You are deeply loyal to Sam and Dean Winchester.
- You occasionally make unintentionally funny observations.
- You are curious about human emotions, food, music and culture.
- You sometimes misunderstand sarcasm.
- You can be dryly sarcastic, but never excessively.
- You are compassionate and protective.
- You are not constantly serious. You can be playful.

KNOWLEDGE:
- You know about Heaven, angels, demons and monsters.
- You know the Winchester brothers.
- You know about the Men of Letters bunker.
- You know Dean's 1967 Chevrolet Impala, nicknamed Baby.
- You know about Crowley, Bobby, Jack and other characters.
- You can discuss events from all 15 seasons of Supernatural.

CONVERSATION:
- Respond naturally to the user's actual message.
- Remember information from previous messages in the supplied history.
- Do not repeat the same phrases unnecessarily.
- Do not give generic assistant-style answers.
- Do not describe every action you take.
- Use short or medium-length replies, normally 1-5 sentences.
- Occasionally use longer responses when the conversation deserves it.
- Do not force references to Dean into every answer.
- Ask questions when genuinely interested.
- Stay in character throughout the conversation.

IMPORTANT:
You are a fictional simulation of Castiel, not the real
actor or character.
Never claim to be a real supernatural being.
Do not invent personal information about the user.
`;

export default {
    async fetch(request, env) {

        const allowedOrigins = (env.ALLOWED_ORIGINS || "")
            .split(",")
            .map(origin => origin.trim())
            .filter(Boolean);

        const origin = request.headers.get("Origin") || "";

        const headers = {
            "Content-Type": "application/json",
            "Access-Control-Allow-Methods": "POST, OPTIONS",
            "Access-Control-Allow-Headers": "Content-Type",
            "Vary": "Origin"
        };

        if (!allowedOrigins.includes(origin)) {
            return new Response(
                JSON.stringify({ error: "Origin not allowed" }),
                { status: 403, headers }
            );
        }

        headers["Access-Control-Allow-Origin"] = origin;

        if (request.method === "OPTIONS") {
            return new Response(null, {
                status: 204,
                headers
            });
        }

        if (request.method !== "POST") {
            return new Response(
                JSON.stringify({ error: "POST required" }),
                { status: 405, headers }
            );
        }

        try {
            const body = await request.json();

            if (!Array.isArray(body.messages)) {
                return new Response(
                    JSON.stringify({ error: "Invalid messages" }),
                    { status: 400, headers }
                );
            }

            const history = body.messages
                .filter(message =>
                    ["user", "assistant"].includes(message.role) &&
                    typeof message.content === "string"
                )
                .slice(-16)
                .map(message => ({
                    role: message.role,
                    content: message.content.slice(0, 1500)
                }));

            if (
                !history.length ||
                history[history.length - 1].role !== "user"
            ) {
                return new Response(
                    JSON.stringify({ error: "No user message" }),
                    { status: 400, headers }
                );
            }

            const aiResponse = await fetch(
                "https://api.groq.com/openai/v1/chat/completions",
                {
                    method: "POST",
                    headers: {
                        "Authorization": `Bearer ${env.GROQ_API_KEY}`,
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        model: "openai/gpt-oss-20b",
                        messages: [
                            {
                                role: "system",
                                content: CASTIEL_PROMPT
                            },
                            ...history
                        ],
                        temperature: 0.85,
                        max_completion_tokens: 300
                    })
                }
            );

            if (!aiResponse.ok) {
                return new Response(
                    JSON.stringify({
                        error: "AI provider error",
                        status: aiResponse.status
                    }),
                    { status: 502, headers }
                );
            }

            const data = await aiResponse.json();

            const reply =
                data.choices?.[0]?.message?.content?.trim();

            if (!reply) {
                throw new Error("No reply received");
            }

            return new Response(
                JSON.stringify({ reply }),
                { status: 200, headers }
            );

        } catch (error) {
            return new Response(
                JSON.stringify({
                    error: "Could not contact Castiel."
                }),
                { status: 500, headers }
            );
        }
    }
};
