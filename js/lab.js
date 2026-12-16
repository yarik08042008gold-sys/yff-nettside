// Modellene bruker bare valgene på denne siden.
const network = document.querySelector("#nettmodell");
const user = document.querySelector("#nettbruker");
const destination = document.querySelector("#nettmaal");

function showAccess() {
  const result = network.querySelector("output");

  if (destination.value === "internett") {
    result.value = "Tillatt. Begge nettene har tilgang til internett.";
  } else if (user.value === "ansatt") {
    result.value = "Tillatt. Ansatte kan koble seg til filserveren.";
  } else {
    result.value = "Stoppet. Regelen for gjestenettet sperrer tilgang til filserveren.";
  }
}

const computer = document.querySelector("#pcmodell");
const setup = document.querySelector("#oppsett");
const account = document.querySelector("#konto");
const app = document.querySelector("#app");

function showNextStep() {
  const result = computer.querySelector("output");

  if (!setup.checked) {
    result.value = "Sjekk om PC-en har fått riktig profil i Windows Autopilot.";
  } else if (!account.checked) {
    result.value = "Sjekk om testkontoen i Microsoft Entra ID er aktiv.";
  } else if (!app.checked) {
    result.value = "Sjekk om appen er tildelt riktig gruppe i Intune.";
  } else {
    result.value = "Klar i modellen. Alle tre punktene er på plass.";
  }
}

network.addEventListener("change", showAccess);
computer.addEventListener("change", showNextStep);
showAccess();
showNextStep();
network.hidden = false;
computer.hidden = false;
