[← Alle labprosjektene](../../README.md#labprosjekter)

# NordTech Homelab

Hvordan kan jeg gi flere brukere lesetilgang til samme mappe uten å endre rettighetene for hver enkelt? Jeg satte opp et eget domene for å øve på dette.

**Status 16.12.2026** · Jeg har satt opp serveren og kontrollert nettverksinnstillingene i Parallels Desktop. Jeg har fortsatt igjen å teste innlogging og tilgang til mappen fra klienten.

## Oppsettet mitt

Jeg satte opp Windows Server 2025 og DHCP. I Active Directory opprettet jeg et domene, fem testbrukere og grupper. Jeg valgte grupper fordi jeg da kan gi en ny bruker tilgang ved å legge brukeren i riktig gruppe.

![DC01, CLIENT01 og LINUX01 er koblet til Homelab. Tilkoblingen fra NordTech-OPNsense er uavklart.](topologi.png)

*Jeg laget skissen ut fra innstillingene til de fire virtuelle maskinene i Parallels Desktop.*

| Maskin | System | Minne | Nettverkskort i Parallels |
| --- | --- | ---: | --- |
| DC01 | Windows Server 2025 | 6 GB | Homelab |
| CLIENT01 | Windows 11 | 4 GB | Homelab |
| LINUX01 | Ubuntu Server | 2 GB | Homelab |
| NordTech-OPNsense | OPNsense | 4 GB | eth0 og Host-Only |

Jeg sjekket hvilket nettverkskort hver maskin bruker. DC01, CLIENT01 og LINUX01 har alle et aktivert kort på `Homelab`. På OPNsense fant jeg to andre navn. Før jeg tegner inn en forbindelse til ruteren, må jeg sjekke hvilket nett disse kortene faktisk går til.

## Fra oppstart til innlogging

Til den første testen trenger jeg bare DC01 og CLIENT01. Jeg vil sjekke én ting om gangen, slik at jeg finner ut hvor det eventuelt stopper.

1. **IP-adresse.** Jeg starter DC01 og deretter CLIENT01. På klienten kjører jeg `ipconfig /all`. Jeg sammenligner IP-adressen til klienten og adressen til DHCP-serveren med oppsettet i laben. På serveren ser jeg etter samme adresse i listen over utlån.
2. **DNS.** Jeg sjekker hvilken DNS-server klienten bruker. Med `nslookup DC01` vil jeg se om navnet peker på riktig IP-adresse. Deretter sjekker jeg at klienten finner domenet.
3. **Innlogging.** Jeg sjekker at CLIENT01 er med i domenet, logger inn med en vanlig testkonto og bruker `whoami` for å se at jeg bruker domenekontoen.
4. **Grupper.** Med `whoami /groups` ser jeg hvilke grupper som gjelder for innloggingen. Det er nyttig når jeg skal sammenligne to brukere.

## Test av en delt mappe

Jeg vil lage en egen mappe som heter `YFF-test`, dele den på DC01 og legge inn filen `les-meg.txt`. Jeg bruker to av testkontoene og kaller dem A og B her.

Først legger jeg bare A i en lesegruppe. Jeg gir gruppen lesetilgang både på delingen og i filsystemet (NTFS). Jeg sjekker også om andre grupper gir A eller B tilgang fra før. Så åpner jeg `\\DC01\YFF-test` fra CLIENT01.

| Test jeg skal gjøre | Forventet resultat |
| --- | --- |
| A åpner tekstfilen. | A kan lese innholdet. |
| A prøver å lagre en endring i samme fil. | A får avslag. Den opprinnelige teksten står der fortsatt. |
| B prøver å åpne samme fil. | B får avslag. |
| Jeg legger B i lesegruppen. B logger ut og inn på nytt. | B kan nå lese filen, men kan ikke endre den. |

Jeg vil bruke samme PC, mappe og fil i alle forsøkene. Da er det lettere å se hvilken forskjell gruppen gjør.

## Hvis noe går galt

- **Klienten får feil IP-adresse.** Jeg sjekker først at nettverkskortet står på Homelab. Så ser jeg om adressen kommer fra en annen DHCP-server enn den jeg satte opp.
- **Ingen finner DC01.** Jeg sammenligner svaret fra DNS med adressen på serveren før jeg endrer rettighetene på mappen.
- **Begge kan lese fra starten.** Jeg sjekker andre gruppemedlemskap og om mappen har arvet lesetilgang fra mappen over.
- **B får fremdeles avslag etter ny innlogging.** Jeg sjekker gruppelisten på klienten og sammenligner rettighetene på delingen med NTFS-rettighetene.

## Hva jeg lærte

Da jeg tegnet nettverket, oppdaget jeg at jeg ikke kunne plassere OPNsense på Homelab bare ut fra navnet på maskinen. Jeg måtte se på nettverkskortene. Det samme gjelder testen av mappen. Først må jeg vite at klienten finner serveren. Så kan jeg undersøke hvem som får lese filen.

**Fagstoff** · Microsoft Learn om [DHCP i Windows Server](https://learn.microsoft.com/en-us/windows-server/networking/technologies/dhcp/dhcp-top) og [sikkerhetsgrupper i Active Directory](https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/manage/understand-security-groups).
