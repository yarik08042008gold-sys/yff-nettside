# Enterprise Network Lab

Jeg planla et nett for ansatte og gjester. Begge skal komme seg på internett. Bare ansatte skal kunne nå den interne filserveren.

## Nettverksplan

I eksemplet bruker jeg VLAN 10 for ansatte og VLAN 20 for gjester. Svitsjen skiller de to nettene. Ruteren trenger regler for trafikken som skal gå mellom nett. Jeg vil stoppe trafikk fra gjestenettet til interne tjenester.

| Rolle | VLAN | Eksempel på nett |
| --- | --- | --- |
| Ansatt | 10 | 192.168.10.0/24 |
| Gjest | 20 | 192.168.20.0/24 |

## Prøv modellen

Åpne `prosjekter.html` i nettleseren og velg **Nettverk og VLAN**. Velg først en gjest og den interne filserveren. Bytt deretter bare rollen til ansatt. Da ser du hvordan samme mål kan gi to forskjellige svar.

| Rolle | Mål | Resultat i modellen |
| --- | --- | --- |
| Gjest | Intern filserver | Stoppet |
| Gjest | Internett | Tillatt |
| Ansatt | Intern filserver | Tillatt |
| Ansatt | Internett | Tillatt |

Modellen bruker [JavaScript](../../js/lab.js) til å vise reglene. Alle valgene behandles i nettleseren. Den sender ingen trafikk til en filserver.

## Neste test i laben

Jeg vil bruke to test-PC-er, én i hvert VLAN. Først vil jeg sjekke at de får adresser i riktig nett. Så vil jeg prøve de fire kombinasjonene i tabellen med en testside og en delt testmappe. Jeg vil sammenligne resultatene med modellen.

Hvis gjesten får kontakt med serveren, men mangler tilgang til mappen, må jeg undersøke nettverksregelen videre. Et avslag på selve mappen viser bare at brukeren mangler rettigheter der.
