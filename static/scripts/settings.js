function signOut() {
    fetch("api/v1/auth/logout", {
        method: "DELETE",
    }).then(window.location.href = "home")
}
