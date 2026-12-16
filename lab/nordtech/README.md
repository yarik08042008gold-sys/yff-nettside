# NordTech Homelab

Jeg bruker et eget testmiljø til å øve på Windows Server og tilgang til delte mapper.

## Det jeg har satt opp

Jeg satte opp Windows Server 2025 og DHCP i VirtualBox. I Active Directory opprettet jeg et domene, fem testbrukere og grupper. Med grupper kan jeg endre tilgangen til flere brukere på ett sted.

## Fra oppstart til en delt mappe

1. Klienten får en IP-adresse og nettverksinnstillinger fra DHCP.
2. Klienten bruker DNS for å finne domenekontrolleren.
3. Brukeren logger inn med en domenekonto.
4. Når brukeren åpner en delt mappe, avgjør rettighetene på delingen og i filsystemet hva brukeren kan gjøre.

## Neste test

Jeg vil bruke en tom testmappe med en tekstfil. Gruppen skal ha lesetilgang. Jeg velger to vanlige testkontoer og legger bare den første i gruppen. Kontoene i tabellen er eksempler.

| Test | Forventet resultat |
| --- | --- |
| Bruker A i gruppen åpner filen | Filen kan leses. |
| Bruker A prøver å endre filen | Endringen kan ikke lagres. |
| Bruker B utenfor gruppen åpner filen | Brukeren får avslag. |
| Jeg legger B i gruppen og logger inn på nytt | B får lese filen. |

## Feilsøking og dokumentasjon

Hvis begge brukerne kan åpne filen fra starten, vil jeg sjekke andre gruppemedlemskap og arvede rettigheter. Hvis ingen finner serveren, vil jeg først sjekke IP-adresse og DNS.

Etter testen vil jeg skrive ned hva som faktisk skjedde for hver konto. Jeg vil bruke skjermbilder fra testmiljøet med fiktive navn.
