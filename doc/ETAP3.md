# ETAP 3 — Kompletacja strony

> **Kiedy:** wszystkie dane ze Stitch odebrane i przetworzone.
> **Cel:** złożyć kompletną stronę — wszystkie podstrony, wersja mobilna, spójna nawigacja.
> **Koniec:** strona gotowa do deployu → przejście do ETAP4.

---

## Checklist kompletacji

### 1. Podstrony

Sprawdź tabelę podstron w CLAUDE.md. Dla każdej podstrony:

```
✓ Kod wygenerowany (Builder)
✓ Treść osadzona (Content)
✓ Testy przeszły (Tester)
✓ Responsywność na wszystkich breakpointach
```

Jeśli Stitch nie dostarczył designu dla jakiejś podstrony:
→ Builder generuje layout na podstawie spójności z innymi stronami + BRIEF.md
→ Content wypełnia treścią
→ Tester waliduje

### 2. Nawigacja i spójność

```
✓ Menu główne — linki do wszystkich podstron, poprawne
✓ Menu mobilne — hamburger, działa na dotyk
✓ Footer — powtórzone linki + dane kontaktowe + social media
✓ Breadcrumbs (jeśli >2 poziomy zagnieżdżenia)
✓ Aktywny stan nawigacji na bieżącej stronie
✓ Wewnętrzne linki — żaden nie prowadzi do 404
✓ Zewnętrzne linki — target="_blank" rel="noopener"
```

### 3. Wersja mobilna

Przejdź przez KAŻDĄ podstronę na viewport 375px:

```
✓ Tekst czytelny bez zoomowania
✓ Obrazy skalują się poprawnie
✓ Formularze wypełnialne
✓ Przyciski ≥44x44px
✓ Brak horizontal scroll
✓ Menu mobilne działa
```

### 4. Moduły funkcjonalne

Dla każdego modułu z BRIEF.md sekcja 6:

```
Formularz kontaktowy:
  ✓ Pola zgodne z briefem (lub domyślne: imię, email, wiadomość)
  ✓ Walidacja client-side
  ✓ Endpoint skonfigurowany (Formspree / Netlify Forms)
  ✓ Komunikat sukcesu/błędu

Galeria:
  ✓ Grid responsywny
  ✓ Lightbox z nawigacją
  ✓ Lazy loading

Mapa:
  ✓ Poprawna lokalizacja
  ✓ Pin marker

Inne widgety:
  ✓ Działają standalone (bez backendu, chyba że konieczne)
```

### 5. SEO i meta

```
✓ <title> unikalne na każdej podstronie
✓ <meta description> ≤160 znaków
✓ Open Graph tags (og:title, og:description, og:image)
✓ Canonical URL
✓ Favicon
✓ Sitemap.xml (jeśli >1 strona)
✓ Robots.txt
✓ Lang attribute na <html>
✓ Hierarchia h1-h6 bez przeskoków
```

### 6. Build produkcyjny

```bash
npm run build
```

```
Build PASS → kontynuuj
Build FAIL → napraw błędy, powtórz build
```

### 7. Style globalne

```
✓ CSS variables (kolory, fonty, spacing) — spójne z designem
✓ Reset/normalize
✓ Typografia bazowa
✓ Przejścia/animacje (jeśli w designie)
```

---

## Placeholdery

Na tym etapie dopuszczalne są placeholdery — zostaną uzupełnione w ETAP5:

- Zdjęcia stockowe zamiast prawdziwych zdjęć klienta
- Treści wygenerowane przez CC zamiast treści od klienta
- Przykładowe dane w galerii/portfolio

Oznacz je w CLAUDE.md → tabela podstron → kolumna Treść → `⚠️`

---

## Po zamknięciu

```
1. Zweryfikuj: npm run build → PASS
2. Zaktualizuj CLAUDE.md → ETAP: 4, STATUS: strona gotowa do deployu
3. git commit -m "etap3: site assembled, build passing"
4. Wczytaj doc/ETAP4.md → kontynuuj
```
