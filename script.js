
document.addEventListener("DOMContentLoaded", () => {
    let select = document.querySelector(".select-heading");
    let arrow = document.querySelector(".select-heading img");
    let options = document.querySelector(".options");
    let option = document.querySelectorAll(".option");
    let selecttext = document.querySelector(".select-heading span");

    select.addEventListener("click", () => {
        options.classList.toggle("active-options");
        arrow.classList.toggle("rotate");
    });

    // Convert NodeList to an array
    option.forEach((item) => {
        item.addEventListener("click", () => {
            selecttext.innerText = item.innerText;
        });
    });
});


 


