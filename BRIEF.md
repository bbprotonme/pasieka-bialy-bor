# Brief projektu: Pasieka (nazwa robocza)

> Status: `confirmed`
> Źródło: `skill` (WCS2 bootstrap — bez materiałów źródłowych, dane wygenerowane inteligentnym domyśleniem; właściciel doprecyzuje w trakcie)

> ⚠️ **NAZWA = PLACEHOLDER.** Wszystkie wystąpienia "Pasieka Biały Bór" / "Złoty Bór" w treści, kodzie, repo, copy — to NAZWA ROBOCZA do podmienienia w ETAP5 po rozmowie z realnymi klientami. W kodzie używaj zmiennej/configu (`siteName`, `brandName`), NIE hardkoduj.

> ⚠️ **PROJEKT JEST PREZENTEM.** Fundator/zlecający (osoba prowadząca tę sesję CC) NIE jest właścicielem pasieki. Faktyczni odbiorcy to **starsze małżeństwo** prowadzące małą rodzinną pasiekę w odizolowanej lokalizacji, którzy:
> - produkują obiektywnie lepszej jakości miód niż konkurencja (potwierdzone przez wieloletniego klienta-fundatora),
> - mają problemy ze sprzedażą z powodu odosobnienia geograficznego i braku obecności w sieci,
> - nie mieli dotąd nikogo, kto pomógłby im technicznie,
> - wstępnie zgodzili się przyjąć stronę jako prezent ("nic nie ryzykują, mogą tylko zyskać").
>
> **Konsekwencje projektowe** (priorytetyzuj):
> 1. **Email-to-Content pipeline (sekcja 6.A) NIE jest gadżetem — to warunek użyteczności strony po przekazaniu.** Bez niego klienci nie zaktualizują ani jednego produktu. Funkcja musi być uruchomiona i przetestowana zanim strona pójdzie do nich.
> 2. **Lokalne SEO i Google Maps/Profil Firmy** mają tu wagę większą niż w typowym projekcie — strona ma kompensować geograficzną izolację.
> 3. **Ton komunikacji**: ciepły, godny, podkreślający rzemiosło i jakość — nie korpomarketing. Klienci to ludzie tradycyjni; strona musi pasować do nich, nie do trendów Web3.
> 4. **Accessibility i prostota**: starsze osoby mogą same odwiedzić własną stronę — duże fonty, kontrast, mobilność, żadnych animacji utrudniających czytanie.
> 5. **Instrukcja `EDYCJA.md` musi być przygotowana z myślą o osobie nietechnicznej** — krok po kroku, ze screenshotami z klienta poczty, przykładami emaili gotowymi do wklejenia.
> 6. **Koszty stałe = 0** (free tier wszędzie). Klienci nie będą płacić rachunków technicznych — pipeline musi działać na bezpłatnych planach (Netlify free, n8n self-hosted lub bezpłatny tier, Cloudinary free 25 GB).
> 7. **Domena**: jeśli kupowana — z budżetu fundatora; zakładaj że TAK będzie domena .pl, do potwierdzenia.

---

## 1. Klient

- **Nazwa:** (placeholder roboczy — do uzupełnienia po rozmowie z faktycznymi właścicielami) [DO UZUPEŁNIENIA]
- **Branża:** Pszczelarstwo / produkcja miodu i przetworów pszczelich; sprzedaż lokalna i przez sklep partnerski ze zdrową żywnością [PRZETWORZONY]
- **Istniejąca strona:** brak [WYGENEROWANY]
- **Social media:** brak — do uzupełnienia jeśli właściciel prowadzi profile (typowo Facebook lokalnej pasieki, ewentualnie Instagram) [DO UZUPEŁNIENIA]
- **Kontekst biznesowy:** Rodzinna pasieka działająca na skraju Borów Tucholskich. Oferuje ~10 produktów własnej produkcji: miody odmianowe, pyłek pszczeli, pierzgę, propolis, świece z wosku, a sezonowo przetwory rolne (konfitury, soki). Sprzedaż wyłącznie stacjonarna — bezpośrednio u producenta oraz w lokalnym sklepie ze zdrową żywnością (partner). Strona pełni funkcję wizytówki / katalogu — pokazuje produkty, ale NIE sprzedaje online (brak koszyka, brak płatności). [WYGENEROWANY]

## 2. Cel strony

- **Główny cel:** Prezentacja pełnego asortymentu (~10 produktów) i kierowanie klientów do miejsc sprzedaży stacjonarnej (gospodarstwo + sklep partnerski). [PRZETWORZONY]
- **Cele drugorzędne:**
  - Budowa zaufania i opowieść o pochodzeniu produktu (storytelling pasieki).
  - Umożliwienie właścicielowi — osobie nietechnicznej — samodzielnej aktualizacji oferty bez dotykania kodu.
  - Lokalne SEO: wyszukania typu "miód [region]", "pasieka [okolica]". [WYGENEROWANY]
- **KPI sukcesu:** [WYGENEROWANY]
  - ≥ 50 unikalnych wizyt/miesiąc w sezonie.
  - ≥ 5 zapytań telefonicznych/email kierowanych przez stronę w sezonie.
  - Właściciel publikuje min. 1 aktualizację produktu emailem bez pomocy technicznej.

## 3. Grupa docelowa

- **Kim są:** [WYGENEROWANY]
  - Mieszkańcy regionu i okolicznych miejscowości szukający lokalnych, naturalnych produktów spożywczych.
  - Turyści odwiedzający Bory Tucholskie — wracający do domu z lokalnymi pamiątkami kulinarnymi.
  - Świadomi konsumenci zdrowej żywności — klienci sklepu partnerskiego.
  - Wiek 30–65, profil ekologiczno-tradycjonalistyczny, ceniący autentyczność.
- **Jak trafią na stronę:** wyszukiwarka Google (lokalne frazy), polecenia, naklejka/QR-code w sklepie partnerskim i u producenta, Facebook lokalnej społeczności. [WYGENEROWANY]

## 4. Struktura i zawartość

Strona realizowana jako **single-page** z sekcjami (lekka, szybka, łatwa do skanowania). Dodatkowo: dynamicznie generowane podstrony produktowe (po jednej na każdy produkt) — kluczowe dla SEO i dla mechanizmu email-edycji.

| Podstrona | Priorytet | Sekcje | Treść gotowa? |
|-----------|-----------|--------|---------------|
| Strona główna (single-page) | 1 | Hero (pasieka + foto), O nas (historia, lokalizacja), Produkty (galeria ~10), Gdzie kupić (mapa), Kontakt | nie — do wygenerowania |
| Karta produktu `/produkty/[slug]` | 2 | Duże zdjęcie, opis, właściwości, cena orientacyjna, gdzie kupić, powrót do katalogu | nie — generowana z plików JSON, edytowalna przez email |
| Polityka prywatności | 3 | Standardowa treść RODO | nie — szablon |

**Treści dostępne:** brak — wszystkie do wygenerowania w ETAP1/ETAP5.

**Treści do wygenerowania:**
- Historia pasieki (3–4 akapity, ciepły ton, podkreślenie tradycji rodzinnej i lokalizacji).
- Opis 10 produktów (po 60–120 słów każdy):
  1. Miód wielokwiatowy
  2. Miód rzepakowy
  3. Miód lipowy
  4. Miód gryczany
  5. Miód spadziowy ze świerku
  6. Miód akacjowy
  7. Pyłek pszczeli
  8. Pierzga
  9. Propolis (nalewka)
  10. Świece z wosku pszczelego
- Treść sekcji "Gdzie kupić" — adres gospodarstwa + adres sklepu partnerskiego, godziny, telefony [DO UZUPEŁNIENIA — placeholder fikcyjny].
- Treść sekcji kontakt + polityka prywatności.
- Wszystkie zdjęcia — placeholdery (Unsplash / generowane) do czasu otrzymania własnych od właściciela.

## 5. Styl wizualny

- **Nastrój:** minimalistyczny, naturalny, ciepły, rustykalny ale nowoczesny. Dużo białej przestrzeni, duże zdjęcia produktów, krótkie teksty. Wzbudza zaufanie i apetyt. [PRZETWORZONY]
- **Kolory brandowe:** [WYGENEROWANY — paleta dobrana do branży pszczelarskiej]
  - Bursztyn główny: `#C68B37`
  - Złoty miód (akcent): `#E8A02E`
  - Ciemny bursztyn (nagłówki/CTA): `#7A4E1D`
  - Kremowy (tło): `#F8F1E4`
  - Zieleń mchu (akcent natury): `#6B7A4E`
  - Drewno (linie, ramki): `#4A3B2A`
  - Czysta biel: `#FFFFFF`
- **Typografia:** [WYGENEROWANY]
  - Nagłówki: serif z charakterem — `Cormorant Garamond` lub `Playfair Display`
  - Treść: czytelny sans — `Inter` lub `Source Sans 3`
- **Referencje wizualne:** [WYGENEROWANY]
  - Estetyka "slow food" — pojedyncze, duże, dobrze oświetlone zdjęcia produktu na neutralnym tle
  - Strony pasiek europejskich nagradzanych za design (np. małe rodzinne marki z DACH/UK)
  - Storytelling typu "from the farm" — minimum tekstu, maksimum atmosfery

**Grafiki referencyjne:** brak — wszystkie zdjęcia placeholder do czasu otrzymania od klienta. Stitch / Unsplash / Pexels w fazie MVP.

## 6. Funkcjonalności

- [x] Formularz kontaktowy (mailto: + opcjonalnie Netlify Forms)
- [ ] Chat bot
- [x] Galeria / portfolio (galeria produktów ~10 pozycji, siatka responsywna)
- [ ] Blog / aktualności
- [ ] Sklep / koszyk — **JAWNIE WYKLUCZONE** (sprzedaż wyłącznie stacjonarna)
- [ ] Newsletter
- [ ] Rezerwacja / kalendarz
- [x] Mapa lokalizacji (Leaflet + OpenStreetMap — bez kluczy API, bezpłatnie). Dwa pinezki: gospodarstwo, sklep partnerski.
- [ ] Wielojęzyczność
- [x] **Inne: AUTOMATYCZNA EDYCJA TREŚCI PRZEZ EMAIL** — funkcjonalność kluczowa, opisana niżej.

### Szczegóły modułów

#### A. Email-to-Content Pipeline (kluczowa, unikatowa funkcja)

**Cel:** osoba nietechniczna (właściciel pasieki) aktualizuje katalog produktów wyłącznie przez wysyłanie emaili.

**Przepływ:**
```
[Właściciel] --email--> [skrzynka produkty@pasieka-zloty-bor.pl]
       ↓ IMAP poll co 2 min (n8n)
[n8n workflow] --parsuje temat + treść + załączniki-->
       ↓
[autoryzacja: whitelist nadawcy + sekret w temacie]
       ↓
[upload zdjęć do Cloudinary / Cloudflare R2]
       ↓
[commit pliku JSON do repo GitHub przez API]
  content/products/{slug}.json + odnośnik do zdjęć
       ↓
[Netlify webhook → rebuild Astro → publikacja]
       ↓
[email zwrotny do właściciela: ✅ opublikowano / ❌ błąd + powód]
```

**Format emaila (instrukcja dla właściciela — pojawi się w `EDYCJA.md`):**

| Akcja | Temat | Treść | Załączniki |
|-------|-------|-------|------------|
| Nowy produkt | `[PRODUKT] Miód lipowy 2026 #SEKRET` | nazwa, cena, opis (markdown OK) | 1–5 zdjęć JPG/PNG |
| Aktualizacja | `[AKTUALIZACJA] miod-lipowy #SEKRET` | tylko pola do zmiany | opcjonalne |
| Usunięcie | `[USUN] miod-lipowy #SEKRET` | — | — |
| Ukrycie | `[UKRYJ] miod-lipowy #SEKRET` | — | — |

**Format treści emaila (parsowany jako YAML frontmatter + markdown):**
```
nazwa: Miód lipowy
cena: 35 zł / 500g
kategoria: miody odmianowe
gdzie_kupic: gospodarstwo, sklep_partner
---
Pozyskiwany z pasieki posadowionej w pobliżu starodrzewu lipowego...
```

**Bezpieczeństwo:**
- Whitelist adresu nadawcy (jeden adres właściciela — w zmiennych środowiskowych n8n).
- Sekret w temacie (`#SEKRET` = losowy ciąg) — drugi czynnik na wypadek spoofingu.
- Walidacja MIME załączników (tylko obrazy ≤ 5 MB).
- Logi każdej operacji w n8n + odpowiedź zwrotna z linkiem do podglądu.
- Failsafe: błąd parsowania → email zwrotny z przyczyną; nic NIE publikuje się bez sukcesu walidacji.

**Stack tej funkcji (do potwierdzenia w ETAP1):**
- **Mailbox poller:** n8n (self-hosted lub n8n.cloud), trigger IMAP
- **Parser:** n8n Email node + Code node (regex + js-yaml)
- **Storage zdjęć:** Cloudinary (free tier 25 GB) — automatyczna optymalizacja + transformacje
- **Content store:** pliki JSON commitowane do repo przez GitHub API (token w n8n)
- **Rebuild trigger:** Netlify Build Hook
- **Powiadomienia:** n8n → SMTP zwrotny do właściciela

**Alternatywa low-cost (do rozważenia jeśli n8n nie wchodzi w grę):** Cloudflare Email Routing + Worker → R2 + KV → Pages deploy hook. Kosztowo bardzo tanie, ale wymaga więcej własnego kodu.

#### B. Galeria produktów (sekcja Produkty)

Siatka 3 kolumny (desktop) / 2 (tablet) / 1 (mobile). Każda karta: zdjęcie 1:1, nazwa, krótki opis (40–60 słów), badge "Dostępne". Klik → pełna strona produktu. Karty generowane statycznie z `content/products/*.json`.

#### C. Mapa lokalizacji

Leaflet.js + OpenStreetMap tiles. Dwa markery z customową ikoną (plaster miodu): (1) Pasieka, (2) Sklep partnerski. Tooltip z adresem + godzinami otwarcia. Bez Google Maps — żadnych kluczy API i RODO.

## 7. Technologia

- **Framework:** Astro (statyczny generator, idealny pod treści + szybkie ładowanie, dynamiczne podstrony produktów z plików content collections). [WYGENEROWANY — uzasadnione]
- **Styling:** Tailwind CSS + customowy theme z paletą bursztynową. [WYGENEROWANY]
- **Hosting:** Netlify (free tier, auto-deploy z GitHub, Build Hooks pod email-pipeline). [WYGENEROWANY]
- **Domena:** `pasieka-zloty-bor.pl` (do rejestracji) lub robocza subdomena `.netlify.app` na czas MVP. [DO UZUPEŁNIENIA]
- **Repozytorium:** GitHub public, automatycznie utworzone w ETAP4.
- **Automatyzacja email:** n8n.cloud lub n8n self-hosted (decyzja w ETAP5 — w MVP wystarczy ręczna edycja JSON, pipeline mailowy uruchamiamy po podstawowym deployu).
- **Storage mediów:** `public/img/products/` w repo (MVP); Cloudinary po podłączeniu n8n.

## 8. Uwagi

### Decyzje architektoniczne — uzasadnienie

- **Dlaczego statycznie (Astro), nie dynamiczny CMS?** Klient nietechniczny + ~10 produktów + brak transakcji = SSG to optymalna kombinacja: zero kosztów serwera, najlepsze SEO, najszybsze ładowanie. Email-pipeline załatwia jedyną realną potrzebę edycji.

- **Dlaczego JSON w repo, nie headless CMS?** Mniej ruchomych części, brak miesięcznych opłat, brak vendor lock-in. Git daje wersjonowanie i pełną historię edycji za darmo. Klient nigdy nie dotknie repo — to n8n robi commity.

- **Dlaczego Leaflet, nie Google Maps?** Brak konieczności rejestracji konta GCP, brak limitów, RODO-friendly. Dla 2 markerów to wystarczy.

### Roadmapa wdrożenia (sugestia dla CC)

1. **MVP (ETAP1–4):** strona statyczna z 10 produktami jako placeholdery + galeria + mapa + kontakt → deploy na Netlify.
2. **Treści (ETAP5):** dopracowanie copy, dodanie prawdziwych zdjęć (jeśli właściciel je dostarczy), polityka prywatności.
3. **Email-pipeline (ETAP5 lub po produkcji):** konfiguracja n8n + Cloudinary + Netlify Build Hook + instrukcja `EDYCJA.md` dla właściciela.
4. **Produkcja (ETAP6):** podłączenie domeny, finalne QA, przekazanie loginów.

### Otwarte pytania (do uzupełnienia z klientem w ETAP5)

- Prawdziwa nazwa pasieki i jej historia (lokalizacja, ile lat, rodzinna tradycja?).
- Faktyczna lista 10 produktów (czy moja lista pokrywa się z realną ofertą?).
- Adres gospodarstwa + adres sklepu partnerskiego (do mapy).
- Dane kontaktowe: email, telefon, godziny.
- Czy klient już posiada domenę?
- Adres email właściciela do whitelisty w pipeline.
- Czy są jakieś własne zdjęcia? Logo?

---

## Checklist gotowości

- [x] Klient zdefiniowany (placeholder, do potwierdzenia)
- [x] Cel strony jasny — katalog + nawigacja do sprzedaży stacjonarnej
- [x] Min. 1 podstrona opisana (single-page + dynamiczne karty produktu)
- [x] Styl wizualny określony (paleta bursztynowa, typografia, nastrój)
- [x] Unikatowa funkcja email-to-content rozpisana architektonicznie
- [x] Brief potwierdzony → gotowy do ETAP1
