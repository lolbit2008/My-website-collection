const ChatTextTemplate = document.querySelector('#ChatTextTemplate').content;
const chatBox = document.querySelector('#chatBox');
const chatInput = document.querySelector('#chatInput')

chatInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        let chatText = ChatTextTemplate.cloneNode(true);
        let chatTextEl = chatText.querySelector('.chatText')
        chatTextEl.textContent = chatInput.value;
        chatBox.appendChild(chatText);
        chatInput.value = "";
    }
})
function scrollDown() {
  const messagesElem = document.querySelector('#chatBox');
  messagesElem.scrollTop = messagesElem.scrollHeight - messagesElem.clientHeight;
}


scrollDown()