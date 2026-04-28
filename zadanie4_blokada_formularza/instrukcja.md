# Zadanie 5 - Cenzura i Odprawa

## Cel zadania
Kontrola danych jest niezbędna. Weryfikator powstrzymuje omyłkowe operacje i wymusza zatrzymanie machiny systemowej widocznymi komunikatami, bez przeładowania całej aplikacji.

## Wymagania
1. Formularz rejestracji żąda uzupełnienia nicku, adresu mailowego.
2. Ingeruj w moment samej wysyłki formularza i wygaś proces deflautowy.
3. Skompletuj diagnozę całościową (musi być znak małpy '@' w mailu i nick powyżej 3 znaków). Jeśli zachodzą wyłomy, wklej obok odpowiedni zredagowany ciąg ostrzeżeń.
4. Jedynie w sytuacji perfekcyjnej wypuść informację: "Profil zatwierdzony".

## Dostosowania:
- Zablokuj zdarzenie domyślne przesyłania formularza z HTML do innego adresu URL (zapobiegnięcie przeładowaniu strony).
- Przeprowadź sprawdzanie dwóch wymagań przed jakimkolwiek zaakceptowaniem.
- Wyświetl błędy tylko wtedy, gdy się ukażą.