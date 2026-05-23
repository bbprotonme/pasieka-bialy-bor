# ETAP 1 — Przetwarzanie briefu → Stitch

> **Kiedy:** BRIEF.md gotowy (z dowolnego źródła).
> **Cel:** przetworzyć brief na prompt Stitch i wysłać via MCP.
> **Koniec:** Stitch zaczyna zwracać dane → przejście do ETAP2.
> **Blocker:** brak połączenia ze Stitch MCP = STOP + informuj użytkownika.

---

## Krok 1: Analiza briefu

Przeczytaj BRIEF.md i wyodrębnij dwa pakiety:

### Pakiet wizualny (→ Stitch)

Z briefu wyciągnij:
- Kontekst: klient, branża, cel, ton komunikacji, grupa docelowa
- Styl: kolory, typografia, nastrój, referencje wizualne
- Ekrany do zaprojektowania (z sekcji 4 briefu)
- Grafiki referencyjne (pliki w doc/)

### Pakiet implementacyjny (→ zostaje w CC)

Z briefu wyciągnij:
- Strukturę katalogów w docelowej technologii
- Mapę podstron z treściami do osadzenia
- Moduły do zbudowania (formularze, chatbot, galeria)
- Integracje i API

## Krok 2: Dobór technologii

Jeśli BRIEF.md ma `auto` w sekcji 7:

```
Strona statyczna (portfolio, landing, wizytówka) → Astro lub HTML + Tailwind
Strona z blogiem                                 → Astro + markdown
Aplikacja interaktywna                           → React + Vite lub Next.js
```

Hosting:
```
Statyczna    → Netlify / Cloudflare Pages (darmowe)
SSR / API    → Vercel
Z bazą danych → Railway
```

Zapisz wybór w BRIEF.md sekcja 7 i w CLAUDE.md.

## Krok 3: Przygotowanie promptu Stitch

Zbuduj prompt w następującym formacie:

```
KONTEKST PROJEKTU:
- Klient: {z briefu}
- Branża: {z briefu}
- Cel strony: {z briefu}
- Ton: {z briefu lub domyślny: profesjonalny}
- Grupa docelowa: {z briefu}

STYL WIZUALNY:
- Paleta: {kolory hex — z briefu, logo, lub wygeneruj spójną}
- Typografia: {z briefu lub dobierz do branży}
- Nastrój: {z briefu}
- Referencje: {URL-e lub opisy}

TECHNOLOGIA:
- Framework: {wybrany}
- CSS: {wybrany}

EKRANY DO ZAPROJEKTOWANIA:
{lista z priorytetami}

Zasady rozmiaru dispatchu:
  ≤3 podstrony  → wszystkie naraz
  4-8 podstron   → strona główna + 2 najważniejsze
  >8 podstron    → tylko strona główna

OGRANICZENIA:
- Responsywny design (mobile-first)
- Breakpoints: 375, 768, 1024, 1440
- Spójność wizualna między ekranami
- Kontrast WCAG AA
```

## Krok 4: Inicjalizacja projektu

Równolegle z dispatchem do Stitch:

```bash
# Zainicjalizuj projekt w wybranej technologii
# Struktura bazowa w src/
mkdir -p src/{components,pages,styles,assets,lib}

# Jeśli framework wymaga — npm init, instalacja zależności
# Konfiguracja bazowa (package.json, config files)
```

## Krok 5: Dispatch do Stitch

```
1. Sprawdź połączenie MCP (doc/stitch-integration.md)
   ├── OK → wyślij prompt
   └── FAIL → ZATRZYMAJ PRACĘ, poinformuj użytkownika
2. Wyślij prompt via MCP
3. Zaktualizuj CLAUDE.md → ETAP: 1, STATUS: dispatch wysłany, czekam na Stitch
4. Czekaj na odpowiedź (timeout: 120s, potem retry x3)
```

## Krok 6: Odbiór pierwszych danych

Gdy Stitch zacznie zwracać dane:

```
1. Zapisz w doc/stitch/ (stwórz katalog jeśli nie istnieje)
2. Zaktualizuj CLAUDE.md → ETAP: 2
3. git commit -m "etap1: stitch dispatch sent, first data received"
4. Wczytaj doc/ETAP2.md → kontynuuj
```

---

## Fallback bez MCP

Jeśli Stitch MCP nie działa:
1. **ZATRZYMAJ PRACĘ**
2. Wyświetl komunikat: "Stitch MCP niedostępny. Sprawdź konfigurację: doc/stitch-integration.md"
3. Czekaj na interwencję użytkownika
4. Po naprawie → wznów od kroku 5
