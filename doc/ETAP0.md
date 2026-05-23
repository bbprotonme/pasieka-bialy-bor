# ETAP 0 — Przygotowanie briefu

> **Kiedy:** BRIEF.md nie istnieje lub jest pusty.
> **Pomijany:** jeśli BRIEF.md jest wypełniony (przez skill, claude.ai, ręcznie).
> **Cel:** zebrać dane i wypełnić BRIEF.md.
> **Koniec:** BRIEF.md wypełniony → przejście do ETAP1.

---

## Źródła danych

CC szuka informacji w następującej kolejności:

### 1. Pliki w doc/

Przeskanuj katalog `doc/` — poza plikami systemowymi (ETAP*.md, defaults.json, stitch-integration.md) wszystko traktuj jako materiał źródłowy.

```
Dla każdego znalezionego pliku:
  - TXT/MD     → przeczytaj, wyciągnij treści i kontekst
  - PDF        → wyodrębnij tekst, zidentyfikuj kluczowe informacje
  - PNG/JPG/SVG → opisz: co przedstawia, kolory, styl
  - Logo       → wyodrębnij kolory brandowe
  - Inne       → zanotuj typ i potencjalne zastosowanie
```

### 2. Linki w materiałach

Wyodrębnij URL-e ze wszystkich przeczytanych plików:

```
Dla każdego URL:
  - Strona klienta    → treści, styl, struktura, technologia
  - Social media      → ton komunikacji, branding
  - Inspiracja        → układ, kolorystyka, nastrój
  - Konkurencja       → benchmark
```

### 3. Dialog z użytkownikiem

Jeśli po przetworzeniu plików brakuje danych krytycznych — pytaj. Jedno pytanie naraz.

**Kolejność tematów** (elastyczna):
1. Kim jest klient — branża, nazwa
2. Cel strony — co ma osiągnąć
3. Zawartość — jakie podstrony, co na nich
4. Styl — jak ma wyglądać
5. Funkcjonalności — co ma robić

**Nie pytaj o:**
- Stack techniczny (chyba że użytkownik chce decydować)
- Hosting (CC dobierze sam)
- Rzeczy które już wiesz z materiałów

### 4. Tryb hurtowy

Jeśli użytkownik wkleja wszystkie dane naraz → parsuj, wypełnij brief, nie prowadź dialogu.

---

## Warunek zamknięcia

BRIEF.md wypełniony w stopniu wystarczającym do wysłania do Stitch:
- ✅ Wiadomo KTO (klient/branża)
- ✅ Wiadomo CO (cel strony, min. 1 podstrona)
- ✅ Wiadomo JAK (jakikolwiek wskaźnik stylu)

Brak któregokolwiek → CC uzupełnia najlepszym domysłem i oznacza w briefie.

## Po zamknięciu

```
1. Zapisz BRIEF.md
2. Zaktualizuj CLAUDE.md → ETAP: 1
3. git commit -m "etap0: brief ready"
4. Wczytaj doc/ETAP1.md → kontynuuj
```
