let tablicaOcen = [];
let tablicaWag = [];
let counterDlaId = 0;
function Dodaj(){
    let ocena = document.getElementById("OcenaBox").value;
    ocena = KonwertujOcene(ocena);
    let waga = document.getElementById("WagaBox").value;
    if(ocena == 0 || waga == 0 ){
        if(ocena == 0){
            alert("Enter the grade!")
        }
        else{
            alert("Enter the weight!")
        }
    }
    else if(ocena > 6 || ocena < 0){
        alert("Grade should be in a range of 0 to 6");
    }
    else{
        tablicaOcen.push(ocena);
        tablicaWag.push(waga);
        Dodawanie(ocena,waga);
    }
}
function Dodawanie(x,y){
    
    let ojciec1 = document.getElementById("ojciecDlaTable");
    if(ojciec1.children.length == 0){
        ojciec1.innerHTML = `<table id="tablicaZOcenami">
        <tr>
            <th>Grade</th>
            <th>Weight</th>
            <th><button onclick=balloons()>Fun button</button></th>
        </tr>
    </table><br><br>
    <button onclick=Policz()>Count</button><br><br>
    `
    }   
    let tablica = document.getElementById("tablicaZOcenami");
        tablica.innerHTML += `<tr><td>${x}</td><td>${y}</td><td><button onclick="Usun(this, ${counterDlaId})">Delete</button></td></tr>`   
    counterDlaId++;
}
function Usun(element, cyfra){
    let wiersz = element.closest("tr");
    wiersz.classList.add("usuwanie");
    setTimeout(() => wiersz.remove(), 300);
    tablicaOcen[cyfra] = "X";
    tablicaWag[cyfra] = "X";
}
function Policz(){
    let suma = 0;
    let counter = 0;
    for(let i = 0; i < tablicaOcen.length; i++){
        if(tablicaOcen[i] == "X"){
            continue;
        } 
        suma += tablicaOcen[i] * tablicaWag[i];
        counter += Number(tablicaWag[i]);
    }
    console.log(suma)
    console.log(counter)
    let srednia = (suma/counter).toFixed(2)
    document.getElementById("wynikSrednia").innerHTML = `<h3>Your average is ${srednia}</h3>`
    if(srednia > 4.6){
        balloons();
    }
}
function KonwertujOcene(x) {
    if(x.endsWith("+")) {
        return Number(x.slice(0, -1)) + 0.5;
    }
    else if(x.endsWith("-")) {
        return Number(x.slice(0, -1)) - 0.25;
    }
    else {
        return Number(x);
    }
}
function balloons(){
    let img = document.createElement("img");
    img.src = "balloon.png";
    img.classList.add("balloon");
    document.body.appendChild(img);
    let audio = new Audio("partyblower.mp3");
    audio.play();
    setTimeout(() => {
        img.remove();
    }, 2000);
}
