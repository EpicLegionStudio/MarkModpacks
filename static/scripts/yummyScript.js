let userId = "1";

function updateComments(sortBy = "newest", selectedElement = null) {
    fetch("http://127.0.0.1:5000/api/messages/fetch")
        .then(res => res.json())
        .then(messages => {
            let messagesArray = Object.entries(messages).map(([key, value]) => ({ key, ...value }));
            messagesArray.sort((a, b) => {
                if (sortBy === "newest") {
                    return b.time - a.time;
                } else if (sortBy === "oldest") {
                    return a.time - b.time;
                } else if (sortBy === "likes") {
                    return b.likes_users_ids.length - a.likes_users_ids.length;
                } else {
                    return 0;
                }
            });
            let comments = document.getElementById("commentSection").getElementsByClassName("comment");
            while (comments.length > 0) {
                comments[0].remove();
            }
            if (selectedElement !== null) {
                let sortByOptions = document.getElementById("sortByOptions").children;
                for (let i = 0; i < sortByOptions.length; i++) {
                    sortByOptions[i].classList.remove("sortBySelected");
                }
                selectedElement.classList.add("sortBySelected");
            }
            messagesArray.forEach(message => {
                addMessage(message);
            });
        });
}


function addMessage(message) {
    if (message["parent_id"] == "None") {
        let date = new Date(Number(message["time"]) * 1000);
        let newMessage = document.getElementById("commentSection").appendChild(document.createElement("div"));
        let newContent = message["content"];
        let newUsername = message["username"];
        let newLikes = message["likes_count"];
        let newReplies = message["children_ids"].length;
        let pfpSrc = message["pfp_url"];
        let newDate = date.getMonth() + 1 + "/" + date.getDate() + "/" + date.getFullYear();
        newMessage.classList.add("comment");
        commentPFP = newMessage.appendChild(document.createElement("div"));
        commentPFP.classList.add("commentedPFP");
        commentPFP.appendChild(document.createElement("img")).setAttribute("src", pfpSrc);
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
        commentParagraph.textContent = newContent;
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
        if (newReplies > 0) {
            let viewReplies = commentParagraphContainer.appendChild(document.createElement("div"));
            viewReplies.classList.add("viewReplies");
            viewReplies.textContent = `── view ${newReplies} replies`;    
        }
        for (let i = 0; i < Math.min(5, message["children_ids"].length); i++) {
            addReply(i, newMessage, message["children_ids"][i][Object.keys(message["children_ids"][i])[0]]);
        }
    }
}

function addReply(index, parent, message, replyOfReply = false) {
    let date = new Date(Number(message["time"]) * 1000);
    let newContent = message["content"];
    let newUsername = message["username"];
    let newLikes = message["likes_count"];
    let pfpSrc = message["pfp_url"];
    let newDate = date.getMonth() + 1 + "/" + date.getDate() + "/" + date.getFullYear();
    if (replyOfReply) {
        let parentUsername = parent.getElementsByClassName("username")[0];
        const parentUsernameText = parentUsername.textContent.slice(0, parentUsername.textContent.length - parentUsername.children[0].textContent.length);
        newContent = "@" + parentUsernameText + " " + newContent;
    }
    let parentParagraph = parent.getElementsByClassName("commentParagraphContainer")[0];
    let newMessage = parentParagraph.appendChild(document.createElement("div"));
    newMessage.classList.add("replyCommentContainer");
    commentPFP = newMessage.appendChild(document.createElement("div"));
    commentPFP.classList.add("replyPFP");
    commentPFP.appendChild(document.createElement("img")).setAttribute("src", pfpSrc);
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
    commentParagraph.textContent = newContent;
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
    for (let i = 0; i < Math.min(5, message["children_ids"].length - index); i++) {
        addReply(index + i, parent, message["children_ids"][i][Object.keys(message["children_ids"][i])[0]], true);
    }
}

function writeComment(event=null) {
    if (event !== null) {
        if (event.key !== "Enter") {
            return;
        }
        event.preventDefault();
    }
    if (userId === "") {
        alert("Please log in to comment!");
        return;
    }
    let commentBox = document.getElementById("commentBox");
    let comment = commentBox.value;
    fetch("http://127.0.0.1:5000/api/messages/create/" + userId + "/" + comment)
        .then(updateComments());
}

// updateComments();