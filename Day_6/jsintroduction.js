
function showDetails() {

    let name = "Neem Ramani";
    let course = "Diploma Computer Engineering";
    let date = new Date().toLocaleDateString();

    document.getElementById("result").innerHTML = 
    "<h3>Name: " + name + "</h3>" +
    "<h3>Course: " + course + "</h3>" +
    "<h3>Date: " + date + "</h3>" 

}
