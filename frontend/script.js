const btn = document.getElementById("clickBtn");

btn.addEventListener("click", async () => {
    const message = prompt("Enter a message to save:");
    if (message) {
        await fetch("http://localhost:3000/messages", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ text: message })
        });
        alert("Message saved to database!");
    }
});

// Fetch messages when page loads
window.addEventListener("load", async () => {
    const res = await fetch("http://localhost:3000/messages");
    const data = await res.json();
    console.log("Saved messages:", data);
});
