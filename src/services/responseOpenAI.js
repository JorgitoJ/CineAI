import openai from "./openai";

export const getOpenAIResponse = async (messages) => {
    const response = await openai.chat.completions.create({
        model: "gpt-3.5-turbo",
        messages: [
            ...messages,
            { role: "system", content: "Eres un asistente útil y amigable." },
            {role: "user", content: messages }
        ],
        temperature: 0.7,
    });
    return response.choices[0].message.content;
}