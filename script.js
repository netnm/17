let form = document.getElementById("patientForm");

let count = 0;

form.addEventListener("submit", function(event){

    event.preventDefault();

    count++;

    document.getElementById("count").innerText = count;

    alert("Patient Registered Successfully");

    form.reset();

});