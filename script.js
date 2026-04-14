function showPage(page) {
  document.getElementById("dashboard").style.display = "none";
  document.getElementById("ai").style.display = "none";

  document.getElementById(page).style.display = "block";
}

// TASK SYSTEM
function addTask() {
  let input = document.getElementById("taskInput");
  let task = input.value;

  if (task === "") return;

  let div = document.createElement("div");

  let suggestion = getSuggestion(task);

  div.textContent = task + " → " + suggestion;

  document.getElementById("taskList").appendChild(div);

  input.value = "";
}

function getSuggestion(task) {
  if (task.toLowerCase().includes("math")) {
    return "5 PM (45 mins)";
  }
  return "7 PM (30 mins)";
}

// AI CHAT (TEMP FAKE, we'll upgrade next)
function sendMessage() {
  let input = document.getElementById("userInput");
  let message = input.value;

  if (message === "") return;

  let chatbox = document.getElementById("chatbox");

  let userMsg = document.createElement("div");
  userMsg.textContent = "You: " + message;

  let botMsg = document.createElement("div");
  botMsg.textContent = "AI: Thinking...";

  chatbox.appendChild(userMsg);
  chatbox.appendChild(botMsg);

  input.value = "";

  setTimeout(() => {
    botMsg.textContent = "AI: This is a smart explanation of " + message;
  }, 1000);
}