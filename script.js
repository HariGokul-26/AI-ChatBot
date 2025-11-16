const startBtn = document.getElementById("start-btn");
const output = document.getElementById("output");

const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
const recognition = new SpeechRecognition();

// Groq API Key (Replace with your actual key)
const GROQ_API_KEY = "Your APi key";

recognition.onstart = function () {
    output.textContent = "Listening...";
};

recognition.onresult = function (event) {
    const transcript = event.results[0][0].transcript.toLowerCase();
    output.textContent = "You said: " + transcript;
    getAIResponse(transcript);
};

// Function to speak responses
function speak(text) {
    const speech = new SpeechSynthesisUtterance(text);
    speech.volume = 1;
    speech.rate = 1;
    speech.pitch = 1;
    window.speechSynthesis.speak(speech);
}

// Function to fetch AI-generated response from Groq API
async function getAIResponse(userInput) {
    output.textContent = "Thinking...";

    const apiUrl = "https://api.groq.com/openai/v1/chat/completions";
    const headers = {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${GROQ_API_KEY}`
    };

    const body = {
        model: "llama3-8b-8192",  // Change to "mixtral-8x7b-32768" or "gemma-7b-it" if needed
        messages: [{ role: "user", content: userInput }],
        max_tokens: 100
    };

    try {
        const response = await fetch(apiUrl, {
            method: "POST",
            headers: headers,
            body: JSON.stringify(body)
        });

        const data = await response.json();
        const aiResponse = data.choices[0].message.content;

        output.textContent = "AI: " + aiResponse;
        speak(aiResponse);
    } catch (error) {
        console.error("Error fetching AI response:", error);
        output.textContent = "Error: Unable to get response.";
        speak("Sorry, I couldn't process that.");
    }
}

startBtn.addEventListener("click", () => {
    recognition.start();
});
