[← Alle labprosjektene](../../README.md#labprosjekter)

# Microsoft Enterprise Device Management Lab

Hos Mobit gjorde jeg en ny PC klar til å sendes. Det fikk meg til å lure på hvordan jeg kunne klargjøre flere PC-er med samme oppsett. I dette prosjektet tok jeg utgangspunkt i en elev som trenger én bestemt app til undervisningen.

**Status 16.12.2026** · Jeg testet alle åtte kombinasjonene i nettleseren. Jeg har planlagt hvordan jeg vil prøve det samme på en Windows-PC med en testkonto.

## Hva trenger eleven?

| Verktøy | Hva jeg vil bruke det til | Hva jeg vil sjekke |
| --- | --- | --- |
| Windows Autopilot | Gi PC-en riktig oppsett ved første oppstart. | Får testmaskinen riktig profil? |
| Microsoft Entra ID | Administrere elevens testkonto. | Kan eleven logge inn? |
| Microsoft Intune | Tilordne en app til testgruppen. | Blir appen installert, og kan eleven åpne den? |

## Slik virker modellen

For å prøve selv kan du [laste ned nettsiden](../../README.md), åpne `index.html` og velge **Prosjekter → PC-oppsett med Intune**.

Jeg krysset først av for oppsett og innlogging. Eleven kunne logge inn, men manglet fortsatt appen. Modellen foreslo å sjekke hvilken gruppe som hadde fått appen i Intune.

![Oppsett og innlogging er krysset av. Modellen foreslår å sjekke tildelingen av appen i Intune.](mangler-app.png)

Så krysset jeg av for at appen var installert. Først da viste modellen at PC-en var klar.

![Alle tre punktene er krysset av. Resultatet er «Klar i modellen».](klar.png)

Skjermbildene viser sjekklisten på nettsiden. [JavaScript-koden](../../js/lab.js) leser bare avkryssingene. Den henter ingen opplysninger fra Microsoft.

## Hvorfor vises bare ett forslag?

Jeg ville vite hvor jeg skulle begynne hvis flere ting manglet. Derfor sjekker modellen punktene i en fast rekkefølge.

```mermaid
flowchart TD
    A{"Riktig oppsett?"} -->|Nei| B["Sjekk profilen i Autopilot"]
    A -->|Ja| C{"Kan eleven logge inn?"}
    C -->|Nei| D["Sjekk kontoen i Entra ID"]
    C -->|Ja| E{"Er appen installert?"}
    E -->|Nei| F["Sjekk tildelingen i Intune"]
    E -->|Ja| G["Klar i modellen"]
```

## Resultater fra nettleseren

Jeg ventet at modellen skulle vise det første punktet som manglet. Jeg prøvde også kombinasjoner der appen var krysset av selv om oppsettet manglet, for å se om modellen hoppet over et steg.

| Oppsett | Innlogging | App installert | Forventet | Fikk i modellen |
| --- | --- | --- | --- | --- |
| Nei | Nei | Nei | Autopilot | Autopilot |
| Nei | Nei | Ja | Autopilot | Autopilot |
| Nei | Ja | Nei | Autopilot | Autopilot |
| Nei | Ja | Ja | Autopilot | Autopilot |
| Ja | Nei | Nei | Entra ID | Entra ID |
| Ja | Nei | Ja | Entra ID | Entra ID |
| Ja | Ja | Nei | Intune | Intune |
| Ja | Ja | Ja | Klar | Klar |

Alle åtte svarene stemte. Da jeg fjernet krysset for innlogging på en PC som var klar i modellen, fikk jeg igjen beskjed om å sjekke kontoen.

## Slik vil jeg teste på en Windows-PC

1. Jeg vil bruke et eget testmiljø med en testkonto, en gruppe for testmaskiner og én Windows-PC. Jeg velger en app som er lett å kjenne igjen og som ikke er installert fra før.
2. Jeg vil registrere maskinen i Autopilot og sjekke at den har fått riktig profil før første oppstart.
3. Jeg vil starte PC-en med nettforbindelse, logge inn med testkontoen og sjekke at riktig enhet vises i Intune.
4. Jeg vil tilordne appen som obligatorisk for testgruppen. Så vil jeg sammenligne installasjonsstatusen i Intune med det jeg ser på PC-en.
5. Jeg vil åpne appen som elev, lukke den og prøve igjen etter omstart. Først da vet jeg om eleven faktisk kan bruke den.

## Hvis appen mangler

Jeg vil først sjekke at PC-en er i gruppen som har fått appen. Hvis gruppen stemmer, vil jeg se når PC-en sist hadde kontakt med Intune. Hvis installasjonen har feilet, vil jeg skrive ned feilmeldingen, endre én ting og prøve igjen.

Hvis Intune viser at appen er installert, men eleven ikke kan starte den, vil jeg undersøke feilen på PC-en med elevkontoen. Da hjelper det lite å bare se på statusen i Intune.

## Hva jeg lærte

Det var lett å tenke at PC-en var klar så snart jeg kunne logge inn. Da jeg prøvde sjekklisten uten det siste krysset, så jeg hva jeg hadde glemt. For eleven er det viktigste at appen som skal brukes i timen, faktisk virker.

**Fagstoff** · Microsoft Learn om [Windows Autopilot](https://learn.microsoft.com/en-us/autopilot/overview) og [installasjonsstatus for apper i Intune](https://learn.microsoft.com/en-us/intune/intune-service/apps/apps-monitor).
