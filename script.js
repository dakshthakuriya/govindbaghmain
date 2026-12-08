const modal = document.getElementById('enquiry-modal');
const openBtns = document.getElementsByClassName('open-modal');
const closeBtn = document.getElementById('close-modal');
const submitBtn = document.getElementById('submit-btn');
const formWrapper = document.getElementById('form-wrapper');
const thankYouMsg = document.getElementById('thank-you-msg');

for (let i = 0; i < openBtns.length; i++) {
    openBtns[i].addEventListener('click', function() {
        modal.classList.remove('hidden');
    });
}

if (submitBtn !== null) {
    submitBtn.addEventListener('click', function() {
        let nameField = document.querySelector('input[name="name"]').value;
        if (nameField === "") {
            alert("Please enter your name.");
        } else {
            formWrapper.classList.add('hidden');
            thankYouMsg.classList.remove('hidden');
        }
    });
}

window.addEventListener('click', function(event) {
    if (event.target === modal) {
        modal.classList.add('hidden');
    }
});