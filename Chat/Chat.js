import {inputChat, ParseJson} from "./ChatInternal.js";
const SignIn = document.querySelector("#SignIn");
const SignInDiv = document.querySelector('#SignInDiv');
const chatBoxDiv = document.querySelector('#chatBoxDiv');
const chatInput = document.querySelector("#ChatInput");
const MenuDiv = document.querySelector("#MenuDiv");
const Menu = document.querySelector("#Menu");
const BackgroundColor = document.querySelector("#BackgroundColor")
const OutlineColor = document.querySelector("#OutlineColor")
let scrollIntervalV = true
let user = null
load()
banUser(user)
function load() {
    if (localStorage.getItem("Username")) {
    user = localStorage.getItem("Username")
    } else {
    SignInDiv.style.display = "flex"
    }
    if (localStorage.getItem("BackgroundColor")) {
        const root = document.documentElement
        root.style.setProperty("--primary-color", localStorage.getItem("BackgroundColor"));
    }
    if (localStorage.getItem("OutlineColor")) {
        const root = document.documentElement
        root.style.setProperty("--border-color", localStorage.getItem("OutlineColor"));
}

function banUser(user) {
    if(user === "saucingItRyder" || user === "saucingItRyder2") {
        chatInput.disabled = true;
    } else {
    chatInput.addEventListener("keydown", (e)=> {
        if (e.key === "Enter" && !(chatInput.value.trim() === "")) {
            ChatCommands()
            chatInput.value = "";
        }
    })
    }
}

SignIn.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        SignInDiv.style.display = "none";
        user = SignIn.value;
        localStorage.setItem("Username", user);
        SignIn.value = "";
        chatInput.focus()
    }
})

chatBoxDiv.addEventListener("click", ()=> {
    chatInput.focus()
})
Menu.addEventListener("click", ()=> {
    switch (MenuDiv.style.display) {
            case "flex":
                MenuDiv.style.display = "none";
                break;
            default:
                MenuDiv.style.display = "flex";
    }
})

BackgroundColor.addEventListener("change", ()=> {
    const root = document.documentElement
    root.style.setProperty("--primary-color", BackgroundColor.value);
    localStorage.setProperty("BackgroundColor", BackgroundColor.value);
})
OutlineColor.addEventListener("change", ()=> {
    const root = document.documentElement
    root.style.setProperty("--border-color", OutlineColor.value);
    localStorage.setProperty("OutlineColor", OutlineColor.value);
})

function scrollDown() {
    chatBoxDiv.scrollTop = chatBoxDiv.scrollHeight - chatBoxDiv.clientHeight;
} 

function ChatCommands() {
    switch (chatInput.value.trim()) {
            case "/Change":
                localStorage.removeItem("Username")
                SignInDiv.style.display = "flex"
                chatInput.value = "";
                break;
            case "/Background":
                chatInput.value = "";
                break;
            case "/setscroll false":
                scrollIntervalV = false
                chatInput.value = "";
                break;
            case "/setscroll true":
                scrollIntervalV = true
                chatInput.value = "";
                break;
            case "/ForceUpdate":
                location.reload();
                chatInput.value = "";
                break;
            default:
                let FilteredText = chatInput.value.trim()
                inputChat(FilteredText, user)
                ParseJson(FilteredText, user)
    }
}

if (scrollIntervalV === true) {
    setInterval(scrollDown, 1000)
} else {
    clearInterval(scrollDown)
}

