
let liczbaCyfr = 0;
let LiczbaMax = 0;
let cyfryDobrze = [];
let cyfrywprowadzane = [];
let nagroda = 'error';
let trybgry = 'error';

function DodajGre(){
    let nazwaGry = document.getElementById("panelAdminaNazwa").value;
    let iloscLiczb = document.getElementById("panelAdminaIloscLiczb").value;
    let maxLiczba = document.getElementById("panelAdminaMaxLiczba").value;
    let lista = document.getElementById("lottoSelectionField");

    if(nazwaGry == 0 || iloscLiczb == 0 || maxLiczba == 0){
        alert("You have not filled in all the game fields!");
    }
    else{
        let nowaOpcja = new Option(nazwaGry, iloscLiczb + "_" + maxLiczba);
        lista.appendChild(nowaOpcja);
        alert("Game added: " + nazwaGry);
    }
}

function Obstaw(){
    let ojciec = document.getElementById("gameBox");
    ojciec.innerHTML = "";

    let gra = document.getElementById("lottoSelectionField").value;

    if(gra == ""){
        alert("You have not selected a game!");
        return;
    }

    liczbaCyfr = Number(gra.substring(0, gra.indexOf("_")));
    LiczbaMax = Number(gra.substring(gra.indexOf("_")+1));

    console.log(LiczbaMax);

    let NazwaGryUI = document.getElementById("lottoSelectionField");
    trybgry = NazwaGryUI.options[NazwaGryUI.selectedIndex].text;

    for(let i = 1; i <= liczbaCyfr; i++){
        ojciec.innerHTML +=
        '<div class="graBoxStyl"><input type="number" id="liczba'+ i + '" placeholder="Number ' + i + '"></div><br>';
    }

    ojciec.innerHTML += '<button onclick="Graj()">Play!</button><br>';
}

let X = [];

function Graj(){
    cyfrywprowadzane = [];
    X = [];

    let dozwolone = true;
    let counter = 0;

    cyfryDobrze = cyfryFunction();

    for(let i = 1; i <= liczbaCyfr; i++){
        let cyfra = document.getElementById('liczba' + i).value;

        if(cyfra == ""){
            alert("Number " + i + " is empty!");
            return;
        }
        else{
            X.push(Number(cyfra));
        }
    }

    for(let Q = 0; Q < liczbaCyfr; Q++){
        for(let O = Q + 1; O < liczbaCyfr; O++){
            if(X[Q] == X[O]){
                dozwolone = false;
            }
        }
    }

    if(dozwolone == false){
        alert("Error! You may have entered identical numbers.");
        return;
    }

    for(let i = 0; i < liczbaCyfr; i++){
        if(X[i] > LiczbaMax || X[i] < 1){
            alert("Number " + (i+1) + " is invalid (must be between 1 and " + LiczbaMax + ").");
            dozwolone = false;
        }

        for(let j = 0; j < liczbaCyfr; j++){
            if(X[j] == cyfryDobrze[i]){
                counter++;
            }
        }
    }

    if(dozwolone == true){
        for(let i = 1; i <= liczbaCyfr; i++){
            let liczbaWprowadzana = document.getElementById('liczba'+i).value;
            cyfrywprowadzane.push(liczbaWprowadzana);
        }

        if(counter == liczbaCyfr){
            alert("YOU WON A MILLION!");
            nagroda = '1,000,000 PLN';
        }
        else if(counter == liczbaCyfr-1){
            alert("YOU WON 30,000 PLN!");
            nagroda = '30,000 PLN';
        }
        else if(counter == liczbaCyfr-2){
            alert("YOU WON 500 PLN!");
            nagroda = '500 PLN';
        }
        else if(counter == liczbaCyfr-3){
            alert("YOU WON 300 PLN!");
            nagroda = '300 PLN';
        }
        else{
            alert("YOU WON 0 PLN!");
            nagroda = '0 PLN';
        }

        tabelaLiczb();
    }
}

function cyfryFunction(){
    let cyfry3 = [];

    for(let i = 0; i < liczbaCyfr;){
        let liczbaK = Math.floor(Math.random() * LiczbaMax) + 1;

        if(!cyfry3.includes(liczbaK)){
            cyfry3.push(liczbaK);
            i++;
        }
    }

    return cyfry3;
}

let counterTabeli = 0;

function tabelaLiczb(){
    if(document.getElementById("tabelaliczbMAIN") === null){
        let ojciecTrzy = document.getElementById("numbersTableBox");

        ojciecTrzy.innerHTML = '<div id="tabelaLiczbBoxStyle"><table id="tabelaliczbMAIN">' +
            '<tbody id="tabelaLiczb">' +
                '<tr>' +
                    '<th>Game Mode</th>' +
                    '<th>Entered Numbers</th>' +
                    '<th>Drawn Numbers</th>' +
                    '<th>Prize</th>' +
                '</tr>' +
            '</tbody>' +
        '</table></div>';
    }

    if(counterTabeli >= 10){
        let ojciecDrugi = document.getElementById("wynikpodsumowanieitdID" + (counterTabeli-9));
        if(ojciecDrugi){
            ojciecDrugi.remove();
        }
    }

    counterTabeli++;

    let ojciec = document.getElementById("tabelaLiczb");

    ojciec.innerHTML +=
    '<tr id="wynikpodsumowanieitdID' + counterTabeli + '"><td>' + trybgry +
    '</td>' + '<td>' + cyfrywprowadzane +
    '</td>' + '<td>' + cyfryDobrze +
    '</td>' + '<td>' + nagroda +
    '</td></tr>';

    if(nagroda == '0 PLN'){
        document.getElementById("wynikpodsumowanieitdID" + counterTabeli).style.backgroundColor = "red";
    }
    else{
        document.getElementById("wynikpodsumowanieitdID" + counterTabeli).style.backgroundColor = "green";
    }
}

function Sekret(){
    let haslo = prompt("Enter password");

    if(haslo == "HASLO"){
        let ojciec4chyba = document.getElementById("adminPanelBox");

        ojciec4chyba.innerHTML = '<div id="panelAdminaBoxStyle"><h2>Administrator Panel</h2> <p>Game Name <input type="text" id="panelAdminaNazwa"></p><p>Numbers to Draw <input type="number" id="panelAdminaIloscLiczb"></p><p>Maximum Number <input type="number" id="panelAdminaMaxLiczba"></p><button onclick="DodajGre()">Add Game</button><button onclick="Zamykanie()">Close Panel</button></div>';
    }
    else{
        alert("Incorrect password!");
    }
}

function Zamykanie(){
    let ojciec4chyba = document.getElementById("adminPanelBox");
    ojciec4chyba.innerHTML = '';
}
