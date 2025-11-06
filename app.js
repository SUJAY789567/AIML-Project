// Placeholder for ML logic — UI demo only
document.getElementById("analyzeBtn").onclick = function () {
  const text = document.getElementById("userText").value.trim();
  if (!text) {
    document.getElementById("result").textContent = "Please enter a message.";
  } else {
    document.getElementById("result").textContent = "Sentiment: [will appear here]";
  }
};
