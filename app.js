let socket;

function connectLive() {
  const url = document.getElementById("liveUrl").value;
  if (!url) return alert("Link gir");

  socket = new WebSocket("WSS_SERVER_ADRESI");

  socket.onopen = () => {
    document.getElementById("status").innerText = "Bağlandı";
    socket.send(JSON.stringify({
      action: "connect",
      platform: "tiktok",
      url
    }));
  };

  socket.onmessage = (e) => {
    const data = JSON.parse(e.data);

    if (data.type === "chat") {
      const chat = document.getElementById("chat");
      chat.innerHTML += `<div><b>${data.user}:</b> ${data.message}</div>`;
      chat.scrollTop = chat.scrollHeight;
    }

    if (data.type === "viewer") {
      document.getElementById("viewer").innerText = data.count;
    }

    if (data.type === "gift") {
      document.getElementById("gift").innerText = `${data.user} - ${data.gift}`;
    }
  };
}
