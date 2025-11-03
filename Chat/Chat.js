import {inputChat, ParseJson} from "./ChatInternal.js"
const chatInput = document.querySelector('#chatInput')

chatInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        inputChat(chatInput.value)
        ParseJson(chatInput.value)
        chatInput.value = "";
    }
})

function scrollDown() {
  const messagesElem = document.querySelector('#chatBox');
  messagesElem.scrollTop = messagesElem.scrollHeight - messagesElem.clientHeight;
}

scrollDown()
