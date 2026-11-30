/*
Nägari veebilehe teemade otsingufunktsioon.

Aluseks on kasutatud näidiskood:
W3Schools - How TO Create a Filter/Search List
https://www.w3schools.com/howto/howto_js_filter_lists.asp

Näidiskoodi on kohandatud meie veebilehe
kategooriakaartide otsimiseks ja filtreerimiseks.

Täiendused: otsingu käivitamine teksti muutmisel ning teate kuvamine, kui tulemusi ei leita.
*/

function myFunction() {
  // Muutujad otsingukasti, teemakaartide ja otsinguteksti jaoks .
  var input, filter, kaardid, i, txtValue;
  input = document.getElementById('otsingukast');
  filter = input.value.toUpperCase();
  kaardid = document.querySelectorAll(".kaart");
  // Loendame otsingule vastavad teemakaardid
  var leitud = 0;

  // Kontrollime kõiki teemakaarte ja peidame need, mis otsingule ei  vasta.
  for (i = 0; i < kaardid.length; i++) {
    txtValue = kaardid[i].textContent || kaardid[i].innerText;
    if (txtValue.toUpperCase().indexOf(filter) > -1) {
      kaardid[i].style.display = "";
      leitud++;
    } else {
      kaardid[i].style.display = "none";
    }
  }
  // Kuvame teate ainult siis, kui ühtegi sobivat kaarti ei leitud.
  document.getElementById("tulemusi-pole").hidden = leitud > 0;
}
  // Käivitame otsingufunktsiooni iga kord, kui otsingukasti sisu muutub.
document.getElementById("otsingukast").addEventListener("input", myFunction);