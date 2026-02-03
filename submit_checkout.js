const scriptURL = "https://script.google.com/macros/s/AKfycbwyfnIkE-x4TXD7E-gUwCQRUMaSA0IbQy38DgmteM6YeJORdjb3OhB4eCVJ4ewNDwP5fQ/exec"

let form = document.getElementById("form_contact");

form.addEventListener("submit" , (e) => {
    e.preventDefault()

    fetch(scriptURL , {
        method: "POST",
        body: new FormData(form),
    })
    .then((response) => {
        setTimeout(() => {
            localStorage.removeItem("cart")
            window.location.reload()

        },1000)
    })
    .catch((error) => console.error("error!" , error.message))
})