import {inputChat, ParseJson} from "./ChatInternal.js";
const SignIn = document.querySelector("#SignIn");
const SignInDiv = document.querySelector('#SignInDiv');
const chatBoxDiv = document.querySelector('#chatBoxDiv');
const chatInput = document.querySelector("#ChatInput");
const MenuDiv = document.querySelector("#MenuDiv");
const Menu = document.querySelector("#Menu");
const BackgroundColor = document.querySelector("#BackgroundColor")
const OutlineColor = document.querySelector("#OutlineColor")
let user = null

if (localStorage.getItem("Username")) {
    user = localStorage.getItem("Username")
} else {
    SignInDiv.style.display = "flex"
}

chatInput.addEventListener("keydown", (e)=> {
    if (e.key === "Enter") {
        ChatCommands()
        chatInput.value = "";
    }
})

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
})
OutlineColor.addEventListener("change", ()=> {
    const root = document.documentElement
    root.style.setProperty("--border-color", OutlineColor.value);
})

function scrollDown() {
    chatBoxDiv.scrollTop = chatBoxDiv.scrollHeight - chatBoxDiv.clientHeight;
} setInterval(scrollDown, 1000)

function ChatCommands() {
    switch (chatInput.value) {
            case "/Change":
                localStorage.removeItem("Username")
                SignInDiv.style.display = "flex"
                chatInput.value = "";
                break;
            case "/Background":
                chatInput.value = "";
                break;
            default:
                let FilteredText = chatInput.value.trim()
                inputChat(FilteredText, user)
                ParseJson(FilteredText, user)
    }
}