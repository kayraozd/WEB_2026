let sayi = 0;
let hedef = 10000000;

let buton1 = document.getElementById("button1");
let buton2 = document.getElementById("button2");

buton1.onclick = function() {
    if (sayi < hedef) {
        sayi++;
    }

    buton1.innerHTML = sayi;
};

buton2.onclick = function() {
    sayi = 0;
    buton1.innerHTML = sayi;
};