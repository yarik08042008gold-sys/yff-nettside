# Tre små kodeeksempler

Her viser jeg hvordan jeg kan bruke Python, Vue og SQL. Eksemplene er laget til porteføljen med hjelp fra KI. De viser én del av hvert prosjekt og bruker bare oppdiktede data.

## Python-bot

I [bot.py](bot.py) fjerner jeg mellomrom og gjør om bokstavene til små bokstaver før jeg sammenligner meldingen med ordene boten kjenner igjen. Da gir «Hei» og «HEI» samme svar.

Prøv med Python 3 fra hovedmappen i porteføljen.

```sh
python3 docs/eksempler/bot.py
```

```text
Du: HEI
Bot: Hei! Hva trenger du hjelp med?
Du: nett
Bot: Bruker du Wi-Fi eller kabel?
Du: avslutt
```

## Vue

Da jeg var hos Prios, jobbet vi med å søke etter personer. I [Personsoek.vue](Personsoek.vue) viser jeg hvordan jeg kan lage et slikt søk med en komponent i Vue 3. Jeg bruker `v-model` for å hente det som står i søkefeltet. Når teksten endrer seg, finner `filter` navnene som passer.

| Søk | Navn som vises |
| --- | --- |
| Tomt felt | Ane, Mina, Jonas |
| AN | Ane |
| na | Mina, Jonas |
| xy | Ingen treff |

## SQL

Jeg vil finne ut hvilke PC-er som er ledige. I [utstyr.sql](utstyr.sql) lager jeg tre eksempelrader i selve spørringen. `WHERE` velger ut de ledige maskinene, og `ORDER BY` sorterer dem etter navn.

| Utstyr | Status | Med i resultatet |
| --- | --- | --- |
| PC 01 | Ledig | Ja |
| PC 02 | Utlånt | Nei |
| PC 03 | Ledig | Ja |

Jeg sjekket spørringen i SQLite. Den ga PC 01 og PC 03. Jeg har ikke kjørt dette eksemplet på en MySQL-server.

[Tilbake til porteføljen](../../README.md)
