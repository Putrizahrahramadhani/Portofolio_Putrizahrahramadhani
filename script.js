function showMessage() {
    alert("Terima kasih telah mengklik saya!");
}

var i = 0;
var txt = 'Namaku Putri Zahrah Ramadhani';
var speed = 150;

function typeWriter() {
    if (i < txt.length) {
        document.getElementById("demo").innerHTML += txt.charAt(i);
        i++;
        setTimeout(typeWriter, speed);
    }
}

window.onload = function() {
    typeWriter();
};

