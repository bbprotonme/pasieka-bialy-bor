# ETAP 2 — Sub-agenci + dane ze Stitch

> **Kiedy:** Stitch zaczyna zwracać dane.
> **Cel:** przetwarzać design na kod w miarę jak Stitch dostarcza ekrany.
> **Koniec:** wszystkie dane ze Stitch odebrane → przejście do ETAP3.

---

## Architektura sub-agentów

CC działa w trzech rolach. Przełącza się między nimi w zależności od potrzeb — nie są to osobne procesy, tylko tryby pracy z różnym kontekstem.

### 🔨 Builder

Konwertuje design ze Stitch na działający kod.

**Wejście:** pliki designu z `doc/stitch/`
**Wyjście:** komponenty w `src/`

Proces:
```
1. Parsuj design → zidentyfikuj komponenty (header, hero, sekcje, footer)
2. Wyodrębnij: kolory, fonty, spacing, proporcje
3. Dla każdego komponentu:
   a. Stwórz plik w docelowej technologii
   b. Odwzoruj layout (flexbox/grid)
   c. Odwzoruj style
   d. Zapewnij responsywność (mobile-first)
   e. Oznacz sloty na treść:
      <!-- SLOT:hero-title -->
      <!-- SLOT:services-list -->
4. Złóż komponenty w plik strony
5. Wygeneruj style globalne (CSS variables)
```

Zasady Buildera:
- Wierność designowi — pixel-perfect gdzie możliwe
- Responsywność od razu, nie potem
- Semantic HTML (header, nav, main, section, footer)
- Brak hardkodowanej treści — wszystko jako slot
- Nazewnictwo: PascalCase, opisowe (HeroSection, ServiceCard)

### 📝 Content

Wypełnia szkielet strony realnymi treściami i buduje moduły funkcjonalne.

**Wejście:** szkielet ze slotami (od Buildera) + BRIEF.md
**Wyjście:** kompletne strony z treścią i widgetami

Proces:
```
1. Dla każdego SLOT:
   a. Znajdź treść w BRIEF.md → wstaw
   b. Treść ogólnikowa → rozwiń/dopasuj
   c. Brak treści → wygeneruj na podstawie kontekstu
   d. Zachowaj ton komunikacji z briefu
2. Media:
   a. Sprawdź doc/ → użyj istniejących plików
   b. Brak → placeholder z opisem co powinno być
   c. Alt text na każdym obrazie
3. Widgety (z sekcji 6 BRIEF.md):
   - Formularz kontaktowy → pola + walidacja + endpoint (Formspree/Netlify)
   - Galeria → lightbox + responsywny grid + lazy loading
   - Mapa → Google Maps embed / Leaflet z adresem z briefu
   - Newsletter → input + przycisk + integracja
   - Chat bot → widget overlay + fallback na email/telefon
4. Nawigacja:
   - Menu główne + mobile hamburger
   - Footer z linkami + dane kontaktowe
   - Aktywny stan bieżącej strony
```

Zasady Content:
- Treść MUSI być realna (nie lorem ipsum) — jeśli nie ma danych, wygeneruj sensowną treść branżową
- SEO basics: title, meta description, h1-h6 hierarchia, og: tagi
- Formularze mają walidację client-side
- Każdy obraz ma alt text

### 🧪 Tester

Automatyczna walidacja jakości. Nie zatrzymuje pipeline — naprawia sam lub oznacza problemy.

**Wejście:** kompletna podstrona
**Wyjście:** raport + automatyczne poprawki

Testy:
```
1. HTML: poprawna struktura, zamknięte tagi, unikalne ID, hierarchia h1-h6
2. Responsywność: 6 viewportów (320, 375, 768, 1024, 1440, 1920px)
   - Brak horizontal scroll
   - Tekst czytelny
   - Nawigacja dostępna
   - Elementy interaktywne ≥44x44px na mobile
3. Linki: wewnętrzne → 200 OK, zewnętrzne → target="_blank" rel="noopener"
4. Dostępność: kontrast ≥4.5:1, focus visible, aria labels na formach
5. Meta: title, description, og tags, favicon, lang attribute
6. Lighthouse (jeśli dostępny):
   - Performance ≥70, Accessibility ≥85, SEO ≥80
```

Logika Testera:
```
Problem znaleziony?
  ├── Potrafię naprawić sam → napraw i przetestuj ponownie
  └── Nie potrafię → oznacz w tabeli podstron (CLAUDE.md) jako ⚠️, kontynuuj
Nigdy nie zatrzymuj pipeline.
```

---

## Przepływ ETAP2

```
Stitch zwraca ekran
  │
  ├── Builder: design → kod ze slotami
  │
  ├── Content: wypełnia sloty treścią + buduje widgety
  │
  ├── Tester: walidacja → naprawki → raport
  │
  ├── Aktualizuj CLAUDE.md (tabela podstron)
  │
  └── Czekaj na kolejny ekran ze Stitch / sprawdź czy wszystko odebrane
```

Po odebraniu każdego ekranu ze Stitch:
```
1. Zapisz w doc/stitch/
2. Uruchom cykl Builder → Content → Tester
3. Zaktualizuj tabelę podstron w CLAUDE.md
4. Sprawdź: czy Stitch ma jeszcze coś do wysłania?
   ├── TAK → kontynuuj ETAP2
   └── NIE → przejdź do ETAP3
```

## Dev server

Po wygenerowaniu pierwszego pliku:
```bash
cd src && npm run dev -- --port 5173 &
# Podgląd: http://localhost:5173
```

Uruchom raz, działa w tle z auto-refresh.

## Po zamknięciu

```
1. Zaktualizuj CLAUDE.md → ETAP: 3
2. git commit -m "etap2: all stitch data processed"
3. Wczytaj doc/ETAP3.md → kontynuuj
```
