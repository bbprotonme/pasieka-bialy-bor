# ETAP 4 — Deploy testowy

> **Kiedy:** strona gotowa do deployu, build PASS. Placeholdery dopuszczalne.
> **Cel:** opublikować MVP online w środowisku testowym.
> **Koniec:** strona dostępna pod publicznym URL → przejście do ETAP5.
> **CC decyduje sam** o hostingu i domenie testowej, chyba że użytkownik wyraźnie wskazał inaczej.

---

## Krok 1: Test lokalny

Przed deployem — weryfikacja na localhost:

```bash
npm run build
npm run preview  # lub: npx serve dist/
```

Sprawdź:
```
✓ Strona ładuje się bez błędów
✓ Nawigacja działa
✓ Responsywność OK (szybki check 375px + 1440px)
✓ Formularze renderują się
✓ Brak błędów w konsoli (krytycznych)
```

## Krok 2: Repozytorium GitHub

```bash
# Inicjalizuj repo jeśli jeszcze nie istnieje
git init
git add .
git commit -m "mvp: ready for test deploy"

# Utwórz repo na GitHub i push
gh repo create {nazwa-projektu} --public --source=. --push
# Alternatywnie: --private jeśli klient tego wymaga
```

Zaktualizuj CLAUDE.md → REPOZYTORIUM: {url}

## Krok 3: Wybór hostingu testowego

CC wybiera sam, kierując się logiką:

```
Strona statyczna (HTML/Astro/Vite)
  → Netlify (preferowany) lub Cloudflare Pages
  → Darmowy plan, subdomena *.netlify.app lub *.pages.dev

SSR (Next.js)
  → Vercel
  → Darmowy plan, subdomena *.vercel.app

Z bazą danych
  → Railway
  → Darmowy trial
```

Jeśli BRIEF.md sekcja 7 wskazuje konkretny hosting → użyj tego.

## Krok 4: Deploy

### Netlify (domyślny dla statycznych)

```bash
# Instalacja CLI jeśli brak
npm install -g netlify-cli

# Deploy
netlify deploy --prod --dir=dist --site={site-name}
# Przy pierwszym razie: netlify init → połącz z repo
```

### Vercel

```bash
npm install -g vercel
vercel --prod
```

### Cloudflare Pages

```bash
npm install -g wrangler
wrangler pages deploy dist --project-name={nazwa}
```

### Krok 5: Weryfikacja deploy

```bash
# Sprawdź czy strona odpowiada
curl -I {deployed-url}

# Oczekiwany wynik: HTTP/2 200
```

Otwórz stronę i zweryfikuj:
```
✓ Ładuje się poprawnie
✓ HTTPS działa
✓ Nawigacja OK
✓ Responsywność OK
```

## Krok 6: Aktualizacja statusu

```
1. Zaktualizuj CLAUDE.md:
   - ETAP: 5
   - URL TESTOWY: {url}
   - SERWER: {hosting provider}
   - STATUS: MVP online
2. git commit -m "etap4: deployed to {url}"
3. Wczytaj doc/ETAP5.md → kontynuuj
```

---

## Uwagi

- Deploy testowy = środowisko do weryfikacji. Nie musi być docelowy hosting.
- Subdomena hostingu (np. projekt.netlify.app) jest OK na tym etapie.
- Domena docelowa konfigurowana jest w ETAP5.
- Jeśli deploy nie przechodzi — CC naprawia sam i próbuje ponownie.
