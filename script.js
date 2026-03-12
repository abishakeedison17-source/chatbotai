function sendMessage() {

    var input = document.getElementById("userInput").value;
    var messages = document.getElementById("messages");

    if (input.trim() == "") return;

    messages.innerHTML += "<div class='user'>You: " + input + "</div>";

    var reply = "";
    input = input.toLowerCase();

    if (input.includes("hi") || input.includes("hello")) {
        reply = "Hello! I am FitBot AI.";
    }

    else if (input.includes("protein")) {
        reply = "Protein helps build muscle. Eggs, milk and chicken are good sources.";
    }

    else if (input.includes("fat loss")) {
        reply = "For fat loss do cardio and maintain calorie deficit.";
    }

    else if (input.includes("workout")) {
        reply = "Try pushups, squats, planks and dumbbell workouts.";
    }

    else {
        reply = "Ask me about fitness, workout or protein.";
    }

    messages.innerHTML += "<div class='bot'>FitBot: " + reply + "</div>";

    document.getElementById("userInput").value = "";
    messages.scrollTop = messages.scrollHeight;
}

/* ENTER key send message */

document.getElementById("userInput")
    .addEventListener("keypress", function (event) {

        if (event.key === "Enter") {
            sendMessage();
        }

    });