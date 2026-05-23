# ETAP 5 — Uzupełnienie treści + produkcja

> **Kiedy:** strona opublikowana online (URL testowy działa).
> **Cel:** uzupełnić wszystkie treści, usunąć placeholdery, opublikować na docelowym serwerze/domenie.
> **Koniec:** strona kompletna na docelowej domenie → przejście do ETAP6.

---

**UWAGA:** To jest pierwszy moment w którym CC powinien czekać na input użytkownika.
Od ETAP1 do ETAP4 CC pracował autonomicznie. Teraz mogą być potrzebne:
- Prawdziwe zdjęcia od klienta
- Poprawki treści
- Konfiguracja domeny docelowej
- Dostępy do serwera produkcyjnego

---

## Krok 1: Inwentaryzacja placeholderów

Przejrzyj tabelę podstron w CLAUDE.md. Znajdź wszystkie `⚠️`:

```
Dla każdego placeholdera:
  1. Sprawdź czy dane pojawiły się w doc/ (użytkownik mógł dodać pliki)
  2. TAK → zamień placeholder na prawdziwą treść
  3. NIE → zapytaj użytkownika LUB wygeneruj finalną treść
```

Typy placeholderów:
- **Zdjęcia** → czekaj na pliki od klienta lub dobierz stockowe
- **Treść tekstowa** → jeśli CC generował → zweryfikuj z użytkownikiem
- **Dane kontaktowe** → muszą być prawdziwe
- **Portfolio/galeria** → prawdziwe projekty/zdjęcia

## Krok 2: Poprawki od użytkownika

Po udostępnieniu URL testowego (ETAP4) użytkownik może zgłaszać poprawki.

```
Poprawka wizualna → Builder naprawia CSS/layout
Poprawka treści → Content zamienia tekst
Poprawka funkcjonalna → odpowiedni agent naprawia
Zmiana struktury → jeśli wymaga Stitch → nowy dispatch (doc/stitch-integration.md)
```

## Krok 3: Finalna walidacja

Gdy wszystkie placeholdery uzupełnione i poprawki wdrożone:

```
Tester: pełny przegląd
  ✓ Lighthouse: Performance ≥70, Accessibility ≥85, SEO ≥80
  ✓ Responsywność na 6 viewportach
  ✓ Wszystkie linki → 200 OK
  ✓ Formularze działają (wysyłają)
  ✓ HTTPS
  ✓ Brak console errors
  ✓ Meta tagi kompletne
  ✓ Sitemap.xml aktualny
```

## Krok 4: Konfiguracja domeny docelowej

Jeśli użytkownik wskazał domenę w BRIEF.md:

```
1. Skonfiguruj DNS (instrukcja dla użytkownika jeśli wymaga ręcznej zmiany)
2. Dodaj domenę w panelu hostingu
3. Zweryfikuj SSL/HTTPS
4. Zaktualizuj canonical URL w meta tagach
5. Zaktualizuj sitemap.xml
```

Jeśli brak domeny docelowej → zostaw na subdomenie testowej, poinformuj użytkownika.

## Krok 5: Deploy produkcyjny

```
Jeśli hosting testowy = docelowy → aktualizuj (redeploy)
Jeśli hosting docelowy inny → migruj:
  1. Skonfiguruj nowy hosting
  2. npm run build
  3. Deploy na nowy hosting
  4. Podepnij domenę
  5. Zweryfikuj
```

```bash
# Redeploy na Netlify
netlify deploy --prod --dir=dist

# Lub nowy hosting
# (proces zależy od docelowego hostingu)
```

## Krok 6: Checklist produkcyjny

Przed zamknięciem:

```
✓ Strona działa na docelowym URL
✓ HTTPS aktywne
✓ Brak placeholderów (lub zaakceptowane przez użytkownika)
✓ Formularze wysyłają na prawidłowe adresy
✓ Analytics podpięte (jeśli wymaga)
✓ Favicon widoczny
✓ Social media preview (og:image) działa
✓ robots.txt nie blokuje indeksowania (chyba że celowo)
```

## Po zamknięciu

```
1. Zaktualizuj CLAUDE.md:
   - ETAP: 6
   - URL PRODUKCYJNY: {url}
   - STATUS: strona opublikowana
   - Wyczyść wszystkie ⚠️ z tabeli podstron
2. git commit -m "etap5: production deploy {url}"
3. git push
4. Wczytaj doc/ETAP6.md
```
