export { build, repair, destroy }
function build(amountOfBreaks) {
    let index = 1
    const id = setInterval(() => {
        let brick = document.createElement("div")
        brick.id = "brick-" + (index + 1)
        if ((index - 2) % 3 == 0) {
            brick.dataset.foundation = true
        }
        document.body.append(brick)
        if (index == amountOfBreaks) {
            clearInterval(id)
        }
        index++
    }, 100);
}
function repair(...ids) {
    for (let index = 0; index < ids.length; index++) {
        let elem = document.getElementById(ids[index])
        if (elem.hasAttribute('data-foundation')) {
            elem.dataset.repaired = "in progress"
        } else {
            elem.dataset.repaired = true
        }

    }
}
function destroy() {
    document.body.lastElementChild.remove()
}