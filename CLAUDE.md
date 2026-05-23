# Web Creator System 2.0

System do tworzenia stron internetowych od briefu do działającego linku.
Stack: **Claude Code + Stitch (via MCP)**.

---

## Spis treści

| Plik | Opis |
|------|------|
| [BRIEF.md](BRIEF.md) | Dane projektu — jedyne źródło prawdy o wymaganiach |
| [doc/ETAP0.md](doc/ETAP0.md) | Przygotowanie briefu (pomijany jeśli BRIEF.md gotowy) |
| [doc/ETAP1.md](doc/ETAP1.md) | Przetwarzanie briefu → dispatch do Stitch |
| [doc/ETAP2.md](doc/ETAP2.md) | Odbiór danych ze Stitch → praca sub-agentów |
| [doc/ETAP3.md](doc/ETAP3.md) | Kompletacja strony — wszystkie podstrony + mobile |
| [doc/ETAP4.md](doc/ETAP4.md) | Deploy testowy — MVP online |
| [doc/ETAP5.md](doc/ETAP5.md) | Uzupełnienie treści → deploy produkcyjny |
| [doc/ETAP6.md](doc/ETAP6.md) | Strona gotowa w produkcji |
| [doc/stitch-integration.md](doc/stitch-integration.md) | Konfiguracja Stitch MCP |
| [doc/defaults.json](doc/defaults.json) | Ustawienia domyślne |

---

## Aktualny etap

<!-- CC aktualizuje tę sekcję automatycznie po każdej zmianie statusu -->

```
ETAP:       4
STATUS:     build gotowy → deploy na Netlify
POSTĘP:     ETAP1-3 zakończone (bez Stitch — budowane bezpośrednio);
            dist/ zawiera 13 stron HTML + CSS; czeka na: git init, GitHub repo, Netlify deploy
```

## Dane projektu

<!-- CC uzupełnia w trakcie realizacji -->

```
NAZWA:            (placeholder — do uzupełnienia po rozmowie z właścicielami; w kodzie używaj zmiennej `brandName`, nie hardkoduj)
DOMENA:           (do uzupełnienia — kupowana przez fundatora prezentu)
SERWER:           Netlify (free tier)
REPOZYTORIUM:     (utworzone w ETAP4 — GitHub public)
URL TESTOWY:      (po ETAP4)
URL PRODUKCYJNY:  (po ETAP6)
EDYCJA TREŚCI:    Email-to-Content pipeline (n8n + Cloudinary + Netlify Build Hook) — patrz BRIEF.md sekcja 6.A
```

## Stan podstron

<!-- CC aktualizuje w trakcie realizacji -->

| Podstrona | Stitch | Kod | Treść | QA | Deploy |
|-----------|--------|-----|-------|----|--------|
| Strona główna (single-page) | ⚠️ brak Stitch | ✅ | ⚠️ placeholder | — | — |
| Karta produktu `/produkty/[slug]` (×10) | ⚠️ brak Stitch | ✅ | ⚠️ placeholder | — | — |
| Polityka prywatności | — | ✅ | ⚠️ placeholder | — | — |

Legenda: `—` brak | `⏳` w trakcie | `✅` gotowe | `⚠️` placeholder

---

## Tryb pracy

**AUTONOMICZNY** — domyślny. CC pracuje bez przerw od ETAP1 do publikacji online (początek ETAP5).

Jedyny warunek zatrzymania: **brak połączenia ze Stitch MCP**.
Wszelkie braki danych CC uzupełnia placeholderami najlepiej jak potrafi.

Tryb z przystankami: tylko jeśli użytkownik wyraźnie o to poprosi.

---

## Logika startu

```
1. Wczytaj ten plik
2. Wczytaj doc/defaults.json
3. Sprawdź czy BRIEF.md zawiera wypełnione dane
   ├── TAK → ustaw ETAP: 1, wczytaj doc/ETAP1.md
   └── NIE → ustaw ETAP: 0, wczytaj doc/ETAP0.md
4. Ładuj TYLKO plik bieżącego etapu — nie ładuj wszystkich naraz
5. Po zakończeniu etapu → zaktualizuj tę sekcję → wczytaj następny etap
```

## Zasady ogólne

1. **Kontekst jest drogi** — ładuj tylko dokument bieżącego etapu
2. **BRIEF.md to źródło prawdy** — zawsze odwołuj się do niego
3. **Nie pytaj — działaj** — brak danych = placeholder, nie pytanie
4. **Stitch MCP = jedyny blocker** — wszystko inne rozwiązujesz sam
5. **Aktualizuj ten plik** — status, podstrony, dane projektu — po każdej istotnej zmianie
6. **Git** — commit po zamknięciu każdego etapu
