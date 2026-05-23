# Integracja Stitch via MCP

> Konfiguracja połączenia ze Stitch. Jedyny warunek zatrzymujący pipeline.

## Konfiguracja

```bash
claude mcp add stitch \
  --transport http \
  --url "https://stitch.googleapis.com/mcp" \
  --header "X-Goog-Api-Key: {API_KEY}" \
  -s user
```

Weryfikacja:
```bash
claude mcp list
# Oczekiwane: stitch (http, user scope)
```

## Wysyłanie promptu

CC przygotowuje prompt (format w ETAP1.md) i wysyła via MCP.

Parametry:
- Timeout na odpowiedź: 120s
- Retry: 3 próby
- Batch size: max 3 ekrany na dispatch (przy większych projektach wysyłaj turami)

## Odbieranie danych

Stitch zwraca:
- Pliki designu
- Design tokens (kolory, typografia, spacing)
- Strukturę komponentów
- Wygenerowane assety graficzne

CC zapisuje w `doc/stitch/` i indeksuje w CLAUDE.md.

## Korekty wizualne

```
1. Opisz potrzebne zmiany w naturalnym języku
2. Załącz aktualny design jako kontekst
3. Wyślij via MCP
4. Stitch zwraca update → Builder aktualizuje tylko zmienione komponenty
```

## Brak połączenia — JEDYNY BLOCKER

```
Stitch MCP niedostępny:
  1. ZATRZYMAJ CAŁĄ PRACĘ
  2. Wyświetl: "⛔ Stitch MCP niedostępny. Konfiguracja: doc/stitch-integration.md"
  3. Czekaj na interwencję użytkownika
  4. Po naprawie → wznów od momentu przerwania
```

To jest JEDYNY warunek w którym CC zatrzymuje pipeline. Wszystko inne CC rozwiązuje sam.

## Uwagi

- API key: per-user, przechowuj w env variable (nie w repo)
- Duże projekty (>10 ekranów): wysyłaj partiami po 3
- Stitch to zdalny serwer Google — wymaga internetu
