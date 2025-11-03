const ChatTextTemplate = document.querySelector('#ChatTextTemplate').content;
const chatBox = document.querySelector('#chatBox');

fetch("/api/messages")
    .then(Response => Response.json())
    .then(data => loadMessages(data))
    .catch(error => console.error("Error loading messages:", error));

function loadMessages(jsonData) {
    for(let i = 0; i < jsonData.length; i++) {
        inputChat(jsonData[i].Message)
    }
}

function inputChat(value) {
    let chatText = ChatTextTemplate.cloneNode(true);
    let chatTextEl = chatText.querySelector('.chatText')
    chatTextEl.textContent = value;
    chatBox.appendChild(chatText);
}

function ParseJson(value) {
    let jsonData = {
        "UserId": 0,
        "MessageId": 0,
        "Message": value
    }
    
    fetch("/api/messages", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(jsonData)
    })
    .then(response => response.json())
    .then(data => {
        console.log('Message saved successfully:', data);
    })
    .catch(error => {
        console.error('Error saving message:', error);
    });
}

export {inputChat, ParseJson};