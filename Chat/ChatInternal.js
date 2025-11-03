const ChatTextTemplate = document.querySelector('#ChatTextTemplate').content;
const chatBox = document.querySelector('#chatBox');
export {inputChat, ParseJson};

fetch("Chat.json")
    .then(Response => Response.json())
    .then(data => loadMessages(data))
    .catch(error => console.error("Error:", error));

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
    const fs = require('fs');
    
    const jsonString = JSON.stringify(jsonData, null, 4);
    fs.writeFile('user_data.json', jsonString, (err) => {
        if (err) {
            console.error('Error writing file:', err);
        } else {
            console.log('Successfully wrote to user_data.json');
        }
    });
}