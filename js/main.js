( function () {
    emailjs.init("_obrvtALxqNfmZ1So");
}) ();

const form = document.getElementById("contact-form");

form.addEventListener("submit", function (e) {
    e.preventDefault();

    emailjs.sendForm(
        "resume",
        "template_rqa740o",
        form
    )
    .then(() => {
        alert("Message Sent! We will try to replay within 1-2 days");
        form.reset();
    })
    .catch((error) => {
        alert("Error: " + JSON.stringify(error));
    });
});