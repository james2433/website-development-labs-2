const acceptButton = document.querySelector("#acceptButton");
const declineButton = document.querySelector("#declineButton");
const messageButton = document.querySelector("#messageButton");
const callStatus = document.querySelector("#callStatus");



acceptButton.addEventListener("click", () => {
    document.querySelector("#callStatus").textContent = `Call accepted!`;
    callStatus.className = "accepted";
})

declineButton.addEventListener("click", () => {
    document.querySelector("#callStatus").textContent = `Call declined`;
    callStatus.className = "declined";
})

messageButton.addEventListener("click", () => {
    document.querySelector("#callStatus").textContent = `Sending message...`;
    callStatus.className = "message";
    setTimeout(() => {
        alert("I will call you later"); // Show alert after update
    }, 200);

})
