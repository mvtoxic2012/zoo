document.getElementById("contactForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const message = document.getElementById("message").value;

    if (name && email && message) {
        document.getElementById("responseMessage").innerHTML = `<p>Rahmat ${name}, xabaringiz muvaffaqiyatli yuborildi!</p>`;
        document.getElementById("responseMessage").classList.remove("hidden");
        document.getElementById("contactForm").reset();
    } else {
        document.getElementById("responseMessage").innerHTML = `<p>Iltimos, barcha maydonlarni to'ldiring!</p>`;
        document.getElementById("responseMessage").classList.remove("hidden");
    }
});
