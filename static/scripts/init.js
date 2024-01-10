window.addEventListener(
    "keydown",
    (e) => {
        if (["Space", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].indexOf(e.code) > -1) {
            const ignoreTypes = ['input', 'textarea', 'select', 'button'];
            if (ignoreTypes.indexOf(e.target.tagName.toLowerCase()) > -1) {
                return;
            }
            e.preventDefault();
        }
    },
    false
);