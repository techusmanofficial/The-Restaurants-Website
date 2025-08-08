let ul = document.getElementById("ul")
let btn = document.getElementById("btn")

function shw() {
    if (ul.style.top <= "-100vh") {
        ul.style.top = "7vh"
        ul.style.transition = "linear 1s"
    }
    else {
        ul.style.top = "-100vh"
        ul.style.transition = "linear 1s"

    }
}