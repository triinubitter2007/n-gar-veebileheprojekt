/*
 Quiz-funktsioon soovituste kuvamiseks
 näidiskoodina sai kasutatud geeksforgeeks - Create a Quiz Application Using JavaScript
 https://www.geeksforgeeks.org/javascript/how-to-create-a-simple-javascript-quiz/

 Siin on selle testi mõte aidata külastajal kohe leida sobivad artiklid üles. 
*/

function kuvaSoovitused() {
    const valitud = document.querySelectorAll('input[name="problem"]:checked');
    const tulemusDiv = document.getElementById('quiz-tulemus');
// Määrab koodiploki nimega kuvaSoovitused, mis käivitub siis, kui kasutaja vajutab nuppu.
// Otsib HTML-lehelt üles kõik märkeruudud (input), mille nimi on "problem" ja kuhu kasutaja on linnukese teinud (:checked), ning salvestab need nimekirjana muutujasse valitud     
// Leiab HTML-ist tühja kasti (id="quiz-tulemus"), kuhu hakatakse vastuseid kuvama

    if (valitud.length === 0) {
        tulemusDiv.innerHTML = "<p>Palun vali vähemalt üks väide, millega samastud.</p>";
        return;
    }
// Kui valitud ruutude arv (length) on 0, kirjutab see tulemuskasti meeldetuletuse ja käsk return lõpetab funktsiooni töö kohe ära
    const soovitused = {
        akadeemiline: '<li><a href="akadeemiline-stress.html">Akadeemiline ja ajaplaneerimise stress</a></li>',
        emotsionaalne: '<li><a href="emotsionaalsed-ja-meeleoluhäired.html">Emotsionaalsed raskused ja meeleolu</a></li>',
        eluviis: '<li><a href="eluviis.html">Füsioloogilised ja elustiili tegurid (uni, liikumine)</a></li>',
        raha: '<li><a href="rahalised-mured.html">Finantsilised ja elulised mured</a></li>',
        sotsiaalne: '<li><a href="sotsiaalne-kohanemine.html">Sotsiaalne kohanemine ja keskkonnamuutused</a></li>',
        enesehinnang: '<li><a href="enesekriitika.html">Enesehinnang ja kognitiivsed mustrid</a></li>',
        abi: '<li><a href="abijakattesaadavus.html">Abi kättesaadavus ja teadlikkus</a></li>'
    };
// See on soovituste sõnastik ehk võtme-väärtuse paaridega tabel. Vasakul on märkeruudu value ja paremal sellele vastav HTML-link, mis ekraanile kuvatakse.
    let vastusHTML = "<p><strong>Sulle võiksid abiks olla need teemad:</strong></p><ul>";
// Loob tekstilõigu ja alustab HTML-i täpploendit (<ul>), kuhu hakatakse linke ükshaaval juurde liitma.    
    valitud.forEach(kast => {
        if (soovitused[kast.value]) {
            vastusHTML += soovitused[kast.value];
        }
    });
// Käib ükshaaval läbi iga märgitud ruudu.

    vastusHTML += "</ul>";
// Lisab täpploendi lõpumärgendi (</ul>), et HTML-struktuur oleks korrektne.
    tulemusDiv.innerHTML = vastusHTML;
}
// Paneb kogu kokkupandud HTML-koodi (vastusHTML) lehel olevasse quiz-tulemus kasti, muutes soovitused kasutajale nähtavaks, ja sulgeb funktsiooni.