[← Alle labprosjektene](../../README.md#labprosjekter)

# Enterprise Network Lab

På praksis hos Mobit lærte jeg hvordan VLAN kan dele opp et nettverk. Jeg ville se hvordan en bedrift kan gi gjester tilgang til internett og samtidig holde filserveren utenfor gjestenettet.

**Status 16.12.2026** · Jeg testet alle fire valgene i nettleseren. Selve nettet med svitsj, ruter og to test-PC-er er planlagt.

## Samme server, to ulike svar

For å prøve selv kan du [laste ned nettsiden](../../README.md), åpne `index.html` og velge **Prosjekter → Nettverk og VLAN**.

Jeg valgte den interne filserveren. Først prøvde jeg som gjest.

![Gjest i VLAN 20 velger intern filserver. Modellen stopper tilkoblingen.](gjest.png)

Så byttet jeg bare rollen til **Ansatt**. Målet var fortsatt den samme filserveren.

![Ansatt i VLAN 10 velger samme filserver. Modellen tillater tilkoblingen.](ansatt.png)

Begge skjermbildene er fra modellen på nettsiden. Den bruker [JavaScript](../../js/lab.js) til å vise hva regelen betyr. Den sender ingen trafikk til en server.

## Resultater fra nettleseren

| Rolle | Mål | Forventet | Fikk i modellen |
| --- | --- | --- | --- |
| Gjest | Intern filserver | Stoppet | Stoppet |
| Gjest | Internett | Tillatt | Tillatt |
| Ansatt | Intern filserver | Tillatt | Tillatt |
| Ansatt | Internett | Tillatt | Tillatt |

Alle fire svarene stemte. Jeg tok med internett i testen for å sjekke at gjesten fortsatt får bruke det som skal være åpent.

## Slik planla jeg nettet

Jeg vil koble begge PC-ene til samme svitsj. Porten til den ansatte skal høre til VLAN 10, og gjesteporten skal høre til VLAN 20. Jeg vil plassere filserveren i nettet for ansatte.

```mermaid
flowchart LR
    A["Ansatt · VLAN 10"] --- S["Svitsj"]
    G["Gjest · VLAN 20"] --- S
    F["Filserver · VLAN 10"] --- S
    S ---|"VLAN 10 og 20"| R["Ruter med brannmur"]
    R --- I["Internett"]
```

Linjene viser hvor jeg vil koble til utstyret. Hvilken trafikk som får gå mellom nettene, bestemmer jeg med regler på ruteren.

| VLAN | Bruk | Eksempel på nett | Foreslått adresse på ruteren |
| --- | --- | --- | --- |
| 10 | Ansatte og filserver | `192.168.10.0/24` | `192.168.10.1` |
| 20 | Gjester | `192.168.20.0/24` | `192.168.20.1` |

## Slik vil jeg teste med utstyr

1. Jeg lager de to VLAN-ene på svitsjen. På forbindelsen til ruteren merker jeg trafikken med VLAN-nummer, slik at begge nettene kan bruke samme kabel.
2. Jeg setter opp et eget adresseområde for DHCP i hvert nett. Med `ipconfig /all` på begge PC-ene sjekker jeg adresse, standard gateway og DNS.
3. Jeg setter opp en regel som stopper trafikk fra gjestenettet til nettet for ansatte. Begge nettene skal få bruke internett.
4. Jeg åpner samme nettside fra begge PC-ene. Deretter prøver jeg å åpne den samme delte testmappen, først fra ansattnettet og så fra gjestenettet.
5. Jeg sammenligner forsøkene med tabellen og ser i brannmurloggen om det var gjesteregelen som stoppet forbindelsen.

## Hva kan gi et misvisende resultat?

Hvis gjesten får opp et spørsmål om brukernavn og passord fra filserveren, har gjesten allerede fått kontakt. Da vil jeg sjekke porten på svitsjen og regelen mellom nettene. Det er derfor viktig å sjekke forbindelsen før jeg ser på rettighetene til mappen.

Hvis heller ikke den ansatte når filserveren, vil jeg først sjekke om serveren er tilgjengelig og om testmappen er delt. Ellers kan en avslått server se ut som en regel som virker.

## Hva jeg lærte

Jeg lærte hvorfor det er nyttig å bytte én ting om gangen. Da jeg bare endret rollen, kunne jeg se hvilken forskjell regelen gjorde. Selv om PC-en får kontakt med serveren, trenger brukeren fortsatt tilgang til filen.

**Fagstoff** · [OPNsense om VLAN og tilkobling til en svitsj](https://docs.opnsense.org/manual/how-tos/vlan_and_lagg.html).
