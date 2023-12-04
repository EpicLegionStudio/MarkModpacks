function WRITE_THEM_PLEase() {
    console.log("miawww")
    fetch("http://127.0.0.1:5000/api/messages")
            .then(res => res.json())
            .then(messages => {
                for(key in messages){
                    formatMessage(messages[key]);
            }});
}


function formatMessage(message) {
    if (message["parent_id"] == "None") {
        let date = new Date(Number(message["time"]) *1000);
        let newMessage = document.getElementById("commentSection").appendChild(document.createElement("div"));
        let newContent = message["message_content"];
        let newUsername = message["username"];
        let newLikes = message["likes_count"];
        let newReplies = message["children_ids"].length;
        let newDate = date.getMonth() + 1 + "/" + date.getDate() + "/" + date.getFullYear();
        newMessage.classList.add("comment");
        commentPFP = newMessage.appendChild(document.createElement("div"));
        commentPFP.classList.add("commentPFP");
        commentPFP.appendChild(document.createElement("img")).setAttribute("src", "static/images/markPFP.png");
        commentParagraphContainer = newMessage.appendChild(document.createElement("div"));
        commentParagraphContainer.classList.add("commentParagraphContainer");
        username = commentParagraphContainer.appendChild(document.createElement("div"));
        username.classList.add("username");
        username.textContent = newUsername;
        date = username.appendChild(document.createElement("div"));
        date.classList.add("date");
        date.textContent = newDate;
        commentParagraph = commentParagraphContainer.appendChild(document.createElement("div"));
        commentParagraph.classList.add("commentParagraph");
        commentParagraph.innerHTML = newContent;
        likeReplyReportContainer = commentParagraphContainer.appendChild(document.createElement("div"));
        likeReplyReportContainer.classList.add("likeReplyReportContainer");
        likeButton = likeReplyReportContainer.appendChild(document.createElement("div"));
        likeButton.classList.add("likeButton");
        likeButton.appendChild(document.createElement("img")).setAttribute("src", "static/images/likeButton.png");
        likeNumber = likeReplyReportContainer.appendChild(document.createElement("div"));
        likeNumber.classList.add("likeNumber");
        likeNumber.textContent = newLikes;
        replyButton = likeReplyReportContainer.appendChild(document.createElement("div"));
        replyButton.classList.add("replyButton");
        replyButton.textContent = "REPLY";
        reportButton = likeReplyReportContainer.appendChild(document.createElement("div"));
        reportButton.classList.add("reportButton");
        reportButton.appendChild(document.createElement("img")).setAttribute("src", "static/images/reportButton.png");
        viewReplies = commentParagraphContainer.appendChild(document.createElement("div"));
        viewReplies.classList.add("viewReplies");
        viewReplies.textContent = `─── view ${newReplies} replies`;    
    }
}

WRITE_THEM_PLEase();