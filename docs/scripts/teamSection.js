// Team section: one member at a time. The thumbnails under the profile pick who's shown; the
// track slides along to them, and the segment under their picture fills in.
(() => {
    const track = document.getElementById("teamTrack");
    if (!track) return;
    const members = [...track.children];
    const thumbs = [...document.querySelectorAll(".teamThumb")];

    function show(index) {
        track.style.transform = `translateX(calc(${-index} * (100% + var(--slideGap))))`;
        members.forEach((member, n) => {
            // Only the member on screen can be tabbed into or read out.
            member.inert = n !== index;
            member.setAttribute("aria-hidden", String(n !== index));
        });
        thumbs.forEach((thumb, n) => {
            thumb.classList.toggle("on", n === index);
            thumb.setAttribute("aria-pressed", String(n === index));
        });
    }

    thumbs.forEach((thumb, n) => thumb.addEventListener("click", () => show(n)));
    show(0);
})();
