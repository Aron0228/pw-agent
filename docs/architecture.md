# A hiteligénylési asszisztens architektúrája

A pályázati demóban a felhasználó természetes nyelven leírja a hitelcélt és a feltételeket. Az asszisztens visszakérdez a hiányzó adatokra, forráslinkekkel mutat be lehetőségeket, majd a felhasználó választása alapján elindít egy demóbanki igénylést. A felhasználó élőben követi a böngészőt és a műveleteket. A beadást külön jóváhagyja.

| Réteg | Technológia | Feladat |
| --- | --- | --- |
| Webkliens | React, Vite, TypeScript | Balra böngésző és jelölések, jobbra chat, strukturált kérdések, jóváhagyások, fájlok és hangbevitel |
| API | Node.js 22, LoopBack 4, TypeScript | REST/OpenAPI, hitelesítés, jogosultságok, agentvezérlés, futások és jóváhagyások |
| Agent | OpenAI Responses API | Strukturált eszközhívások és publikus webes keresés forráslinkekkel. Rögzített hang átírása külön API-hívással |
| Böngésző | Playwright, Chromium, külön Node.js szolgáltatás | Munkamenetenként külön böngészőkontextus, navigáció, DOM-megfigyelés, űrlapok, fel- és letöltés |
| Stream | WebSocket | Bináris böngészőképkockák és az azokhoz tartozó annotációk, valamint a chat és futás állapoteseményei. Újracsatlakozáskor az API visszaadja az aktuális állapotot |
| Adatok | PostgreSQL, Redis, S3-kompatibilis objektumtár | Tartós futás, chat, műveleti napló és jóváhagyás PostgreSQL-ben. Rövid élettartamú publikus keresési cache Redisben. Privát dokumentumok az objektumtárban |
| Hosztolás | Railway, Docker, helyben Docker Compose | A Vite build és az API közös publikus címen. A böngészőfolyamat, a PostgreSQL és a Redis privát hálózaton |

A pnpm workspace induláskor az `apps/api`, az `apps/client` és az `apps/browser-worker` csomagokat tartalmazza. A demóbank önálló alkalmazásként kerül be. A séma változásait a `db-migrate` vezeti.

## Böngészőkép és annotáció

1. Az agent az aktuális oldal megfigyelésekor kapott elemhivatkozás alapján kér keretet, nyilat vagy rövid címkét.
2. A worker ellenőrzi, hogy az elem a munkamenet aktuális oldalán található-e, szükség esetén odagörget, és Playwright `locator.boundingBox()` segítségével méri meg.
3. A worker Chromium DevTools Protocol képkockákat továbbít. A kliens az annotációt a kép azonosítójához és viewportméretéhez köti, majd a megjelenített kép tényleges területére méretezi.
4. Görgetés és átméretezés után újramérjük az elemet. Navigációkor vagy eltűnéskor töröljük a jelölést. Újracsatlakozáskor a kliens az aktuális oldalt és képkockát tölti vissza.

A pitch egyik rövid bemutatója az „Igényelt hitelösszeg” mező kiemelése, kitöltése, majd a nyíllal megjelölt „Beadás” gomb és a hozzá tartozó jóváhagyás.

## Jóváhagyás és demókörnyezet

A szerver a jóváhagyást a bejelentkezett felhasználóhoz, az aktuális futáshoz és a tervezett művelet paramétereihez köti. A jóváhagyás lejár és egyszer használható. A worker külön műveletként hajtja végre a demóbanki beadást. A felületen látható eseményekből követhető, mi történt és mire vár a folyamat.

A hosztolt bemutató szintetikus ügyféladatokat és demóbanki űrlapot használ. A publikus banki ajánlatkeresés és a böngészős demóbanki végrehajtás ugyanabban a felhasználói folyamatban jelenik meg. A tesztfuttatásokhoz reprodukálható ajánlatforrásokat és dokumentumokat használunk.

## Hivatkozások

- [LoopBack PostgreSQL connector](https://loopback.io/doc/en/lb4/Connecting-to-PostgreSQL.html)
- [OpenAI Responses API](https://developers.openai.com/api/reference/responses/overview)
- [Playwright Locator API](https://playwright.dev/docs/api/class-locator#locator-bounding-box)
- [Chromium DevTools Protocol Page domain](https://chromedevtools.github.io/devtools-protocol/tot/Page/)
- [Railway private networking](https://docs.railway.com/networking/private-networking/how-it-works)
