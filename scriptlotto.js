let liczbaCyfr = 0;
let LiczbaMax = 0;
let cyfryDobrze = [];
let cyfrywprowadzane = [];
let nagroda = 'błąd';
let trybgry = 'błąd'

function DodajGre(){
    let nazwaGry = document.getElementById("panelAdminaNazwa").value;
    let iloscLiczb = document.getElementById("panelAdminaIloscLiczb").value;
    let maxLiczba = document.getElementById("panelAdminaMaxLiczba").value;
    let lista = document.getElementById("wyborlottoPole");
    if(nazwaGry == 0 || iloscLiczb == 0 || maxLiczba == 0){
        alert("nie uzupelnilesz wszystkie pola gry")
    }
    else{
    let nowaOpcja = new Option(nazwaGry,iloscLiczb + "_" + maxLiczba)
    lista.appendChild(nowaOpcja);
    alert("Dodano gre " + nazwaGry)
    }
}

function Obstaw(){
    let ojciec = document.getElementById("graBox");
    let wartoscgrybox = document.getElementById("graBox").value;
    if(wartoscgrybox != ""){
        ojciec.innerHTML = "";
    }
    let gra = document.getElementById("wyborlottoPole").value;
    liczbaCyfr = Number(gra.substring(0, gra.indexOf("_")));
    LiczbaMax = Number(gra.substring(gra.indexOf("_")+1));
    console.log(LiczbaMax);
    let NazwaGryUI = document.getElementById("wyborlottoPole");
    trybgry = NazwaGryUI.options[NazwaGryUI.selectedIndex].text;

    for(let i = 1; i <= liczbaCyfr; i++){
            ojciec.innerHTML +=
            '<div class="graBoxStyl"><input type="number" id="liczba'+ i + '" placeholder="liczba ' + i + '"></div><br>';
    }
    if(liczbaCyfr != 0){
    
    ojciec.innerHTML += '<button onclick="Graj()">Graj!</button><br>'
    }
    else{
        alert("Nie wybrałesz gry(")
    };
}



let X = [];
function Graj(){
    cyfrywprowadzane = [];
    X = []
    let dozwolone = true;
    let counter = 0;
    cyfryDobrze = cyfryFunction();
    for(i = 1; i<=liczbaCyfr; i++){
        let cyfra = document.getElementById('liczba' + i).value;
        if(cyfra == 0){
            alert("cyfra numer " + i + " jest pusta")
            X = [];
        }
        else{
            X.push(cyfra)
        }
    }
        for(let Q = -1; Q<liczbaCyfr; Q++){
            for(let O = Q + 1; O < liczbaCyfr; O++){
                if(X[Q] == X[O]){
                    dozwolone = false
                }
            }
        }
        if(dozwolone == false){
            alert("Bląd (chyba identyczne cyfry)")
        }
        for(let i = 0; i<liczbaCyfr; i++){
            if(X[i] > LiczbaMax || X[i] <1){
                alert("liczba numer " + (i+1) + " jest niepoprawna(musi byc od 1 do " + LiczbaMax + ")");
                dozwolone = false
            }
            for(let j = 0; j<liczbaCyfr; j++){
                if(X[j] == cyfryDobrze[i]){
                counter++
                }
            }
        }
        if(dozwolone == true){
            for(let i = 1; i <= liczbaCyfr; i++){
                let liczbaWprowadzana = document.getElementById('liczba'+i).value;
                cyfrywprowadzane.push(liczbaWprowadzana);
                console.log(liczbaWprowadzana)
                console.log("counter: " + counter);
            };
            if(counter == liczbaCyfr){
                alert("WYGRALESZ MILLIONMN!");
                nagroda = 'MILLION PLN';
            }
            else if(counter == liczbaCyfr-1){
                alert("WYGRALESZ 30000 PLN");
                nagroda = '30000 PLN';
            }
            else if(counter == liczbaCyfr-2){
               alert("WYGRALESZ 500 PLN");
                nagroda = '500 PLN';
            }
            else if(counter == liczbaCyfr-3){
                alert("WYGRALESZ 300 PLN");
                nagroda = '300 PLN';
            }
            else{
                alert("WYGRALESZ 0 PLN((");
                nagroda = '0 PLN';
            }
            tabelaLiczb();
        }
}

function cyfryFunction(){
    let cyfry3 =[];
    for(let i = 0; i <liczbaCyfr;){
        let liczbaK = (Math.floor(Math.random() * LiczbaMax)+1);
        if(!cyfry3.includes(liczbaK)){
            cyfry3.push(liczbaK)
            i++
        }
    }
    
    return cyfry3;
    
}

let counterTabeli = 0;
function tabelaLiczb(){
    if(document.getElementById("tabelaliczbMAIN") === null){
        let ojciecTrzy = document.getElementById("tabelaLiczbBox");
        ojciecTrzy.innerHTML = '<div id="tabelaLiczbBoxStyle"><table id="tabelaliczbMAIN">' +
            '<tbody id="tabelaLiczb">' +
                '<tr>' +
                    '<th>Tryb gry</th>' +
                    '<th>Liczby wprowadzane</th>' +
                    '<th>Liczby wylosowane</th>' +
                    '<th>Nagroda</th>' +
                '</tr>' +
            '</tbody>' +
        '</table></div>'
    }
    if(counterTabeli > 10){
        let ojciecDrugi = document.getElementById("wynikpodsumowanieitdID" + (counterTabeli-10));
        ojciecDrugi.innerHTML = "";
    }
    counterTabeli++
    let ojciec = document.getElementById("tabelaLiczb")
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
    let haslo = prompt("wprowadz hasło");
    if(haslo == "HASLO"){
        let ojciec4chyba = document.getElementById("panelAdminaBox")
        // if(ojciec4chyba.innerHTML != ''){
        //     alert("Zamknji panel!")
        // }
        // else{
            ojciec4chyba.innerHTML = '<div id="panelAdminaBoxStyle"><h2>Panel administratora</h2> <p>Nazwa gry <input type="text" id="panelAdminaNazwa"></p><p>Ile wylosować <input type="number" id="panelAdminaIloscLiczb"></p><p>Maksymalna liczba <input type="number" id="panelAdminaMaxLiczba"></p><button onclick="DodajGre()">Dodaj Gre</button><button onclick="Zamykanie()">Zamknji panel</button></div>'
        // }
    }
    else{
        alert("Wprowadzano niepoprwane hasło")
    }
}
function Zamykanie(){
    let ojciec4chyba = document.getElementById("panelAdminaBox")
    ojciec4chyba.innerHTML = '';
}