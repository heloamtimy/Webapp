const socket = io();

function sendMessage() {
  const username = document.getElementById("username").value;
  const message = document.getElementById("message").value;

  if (username && message) {
    socket.emit("chat message", {
      user: username,
      msg: message
    });

    document.getElementById("message").value = "";
  }
}

socket.on("chat message", function(data) {
  const chatBox = document.getElementById("chat-box");

  const msg = document.createElement("div");
  msg.textContent = data.user + ": " + data.msg;

  chatBox.appendChild(msg);
  chatBox.scrollTop = chatBox.scrollHeight;
});