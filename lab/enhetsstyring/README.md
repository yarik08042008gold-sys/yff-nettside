# Microsoft Enterprise Device Management Lab

Jeg planla hvordan en ny Windows-PC kan bli klar for en elev. Målet er at eleven skal kunne logge inn og bruke en bestemt app.

## Verktøy jeg valgte

| Verktøy | Hva jeg vil bruke det til |
| --- | --- |
| Windows Autopilot | Gi PC-en riktig oppsett ved første oppstart. |
| Microsoft Entra ID | Administrere testkontoen eleven skal logge inn med. |
| Microsoft Intune | Tilordne appen til en testgruppe og følge med på installasjonen. |

## Prøv modellen

Åpne `prosjekter.html` i nettleseren og velg **PC-oppsett med Intune**. Kryss av for det som er på plass. [Modellen](../../js/lab.js) viser det første punktet som mangler. Den bruker bare valgene på siden og er ikke koblet til en Microsoft-konto.

| Oppsett | Innlogging | App installert | Resultat i modellen |
| --- | --- | --- | --- |
| Nei | Uansett | Uansett | Sjekk profilen i Autopilot. |
| Ja | Nei | Uansett | Sjekk kontoen i Entra ID. |
| Ja | Ja | Nei | Sjekk gruppen som har fått appen i Intune. |
| Ja | Ja | Ja | PC-en er klar i modellen. |

## Neste test på en PC

1. Jeg vil bruke en egen test-PC og en testkonto i et Microsoft-testmiljø.
2. Ved oppstart vil jeg se etter riktig oppsett og prøve å logge inn med testkontoen.
3. Jeg vil sjekke installasjonsstatus i Intune og åpne appen på PC-en.
4. Jeg vil skrive ned forventet og faktisk resultat. Hvis et punkt feiler, vil jeg endre én ting om gangen og prøve på nytt.

En installert app kan fortsatt ha problemer ved oppstart. Derfor vil jeg også åpne den som elev før jeg regner testen som ferdig.
