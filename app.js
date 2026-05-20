function addMessage(text, type) {
  const chat = document.getElementById("chat");

  const div = document.createElement("div");
  div.className = "msg " + type;
  div.innerText = text;

  chat.appendChild(div);
  chat.scrollTop = chat.scrollHeight;
}

async function sendMessage() {

  const group = document.getElementById("group").value;
  const file = document.getElementById("file").files[0];

  if (!file) {
    addMessage("Upload eerst een PPTX ⚠️", "ai");
    return;
  }

  addMessage("Analyse starten... 🤖", "ai");

  const formData = new FormData();
  formData.append("file", file);
  formData.append("group", group);

  const res = await fetch("/api/analyze", {
    method: "POST",
    body: formData
  });

  const data = await res.json();

  addMessage(data.tips, "ai");
}