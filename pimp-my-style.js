export { pimp }
import { styles } from "./pimp-my-style.data.js";
function pimp() {
    const elem = document.querySelector("button")
    if (!elem.classList.contains("unpimp")) {
        if (elem.classList.length !== styles.length + 1) {
            elem.classList.add(styles[elem.classList.length - 1])
        } else {
            elem.classList.add(styles[styles.length-1])
            elem.classList.add("unpimp")
        }
    } else {
        if (elem.classList.length == 3) {
            elem.classList.remove("unpimp")
            elem.classList.remove(styles[0])
        } else {
            elem.classList.remove(styles[elem.classList.length - 3])
        }
    }
}