export function compose() {
    addEventListener("keydown", (event) => {
        if (/^[a-z]$/.test(event.key)) {
            console.log(event.key);
            let div = document.createElement('div')
            div.classList.add('note')
            div.textContent = event.key
            div.style.backgroundColor = colors[event.key]
            document.body.append(div)
        } else if (event.key === "Backspace") {
            if (document.body.lastElementChild !== null) {
                document.body.lastElementChild.remove()
            }
        } else if (event.key === "Escape") {
            document.body.replaceChildren();
        }
    })
}
const colors = {
    a: "#FF5733",
    b: "#33FF57",
    c: "#3357FF",
    d: "#FF33A1",
    e: "#33FFF6",
    f: "#F6FF33",
    g: "#FF8F33",
    h: "#8F33FF",
    i: "#33FF8F",
    j: "#FF3380",
    k: "#3380FF",
    l: "#80FF33",
    m: "#FF8033",
    n: "#8033FF",
    o: "#33FF80",
    p: "#FF338F",
    q: "#33A1FF",
    r: "#A1FF33",
    s: "#FF33F6",
    t: "#33F6FF",
    u: "#F633FF",
    v: "#33FF33",
    w: "#FF3333",
    x: "#3333FF",
    y: "#FFFF33",
    z: "#FF33FF"
};