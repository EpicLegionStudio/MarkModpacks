// const daddy_box = document.getElementById("yummy_comments");

// function WRITE_THEM_PLEase() {
//     daddy_box.textContent="";
//     console.log("miawww")
//     fetch("http://127.0.0.1:5000/api/messages")
//             .then(res => res.json())
//             .then(messages => {
//                 for(key in messages){
//                     console.log(messages[key]);
//                     formatMessage(messages[key]);
//             }});
// }
    

// function formatMessage(message) {
//     let date = new Date(Number(message["time"]) *1000);

//     let newMessage = document.createElement("li");
//     let newContent = message["message_content"];
//     let newUsername = message["username"];
//     let newLikes = message["likes_count"];
//     let newDate = date.getMonth() + 1 + "/" + date.getDate() + "/" + date.getFullYear();
//     let template = `${newUsername}: "${newContent}" (${newDate}) - Likes:${newLikes}`
//     newMessage.classList.add("yummy_comment");    
//     newMessage.textContent = template;
//     daddy_box.appendChild(newMessage);

// }

// WRITE_THEM_PLEase();
// setInterval(WRITE_THEM_PLEase, 30000);