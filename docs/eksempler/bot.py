def svar(melding):
    tekst = melding.strip().lower()
    if tekst == "hei":
        return "Hei! Hva trenger du hjelp med?"
    if tekst == "nett":
        return "Bruker du Wi-Fi eller kabel?"
    if not tekst:
        return "Skriv en melding først."
    return "Jeg forstår ikke meldingen. Prøv «hei» eller «nett»."


if __name__ == "__main__":
    print("Skriv «avslutt» for å stoppe.")
    while True:
        melding = input("Du: ")
        if melding.strip().lower() == "avslutt":
            break
        print("Bot:", svar(melding))
