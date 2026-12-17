# Tízhetes implementációs terv

A tíz hét célja egy hosztolt, végigjátszható pályázati demó. A leadásban egyetlen teljes út mutatja be az ajánlatkeresést, a felhasználó választását, a látható Playwright-végrehajtást és a jóváhagyott demóbanki beadást. A sorszámok az implementáció sorrendjét adják. Az issue-k az [ütemezett feladatok listáján](https://github.com/Aron0228/pw-agent/issues?q=is%3Aissue+sort%3Acreated-asc) követhetők.

Minden feladat lezárásához ellenőrizd a várt eredményt, a vonatkozó unit és komponensintegrációs teszteket, illetve az érintett fő felhasználói utak acceptance tesztjeit. Új infrastruktúra-függőség esetén egészítsd ki a konténeres tesztkörnyezetet. Sorrend- vagy tartalomváltozáskor frissítsd ezt a tervet és a kapcsolódó issue-kat.

## 1. hét · Alapok és hosztolt próba

Az induló pnpm workspace, LoopBack API, React kliens, Playwright worker és CI erre a hétre készült. A hét végére a publikus URL-en betöltődik a kétpaneles felület, és látható a valódi háttérszolgáltatások állapota.

- [x] **01. Hozzuk létre a futások és üzenetek kezdeti sémáját** — a db-migrate migráció, a LoopBack modellek és a repositoryk helyben ellenőrizve. Tiszta telepítés, visszagörgetés, újratelepítés és PostgreSQL-integráció sikeres. [#1](https://github.com/Aron0228/pw-agent/issues/1)
- [ ] **02. Készítsünk konténerképet az API-nak és a kliensnek** — a Vite build és az API közös címen fut, az API és a kliens útvonalai ellenőrizhetők. [#2](https://github.com/Aron0228/pw-agent/issues/2)
- [ ] **03. Készítsünk konténerképet a Playwright workernek** — a képben Chromium fut és a worker megszakításkor lezárja a böngészőt. [#3](https://github.com/Aron0228/pw-agent/issues/3)
- [ ] **04. Telepítsük az induló alkalmazást Railwayre** — publikus TLS URL, privát worker, PostgreSQL és Redis, explicit migrációs lépés és távoli smoke teszt. [#4](https://github.com/Aron0228/pw-agent/issues/4)

## 2. hét · Chat és igényfelmérés

A felhasználó elindíthat egy futást, pontosíthatja a hiteligényét, és visszatérhet a beszélgetéshez.

- [ ] **05. Vezessük be a demófelhasználói munkamenetet** — hitelesítés, tulajdonosi ellenőrzés és két külön felhasználót lefedő integráció. [#5](https://github.com/Aron0228/pw-agent/issues/5)
- [ ] **06. Készítsük el a futás- és üzenetvégpontokat** — futás indítása, üzenetküldés és visszatöltés valós PostgreSQL-ből. [#6](https://github.com/Aron0228/pw-agent/issues/6)
- [ ] **07. Kössük be a Responses API-t** — strukturált hitelcél, összeg, futamidő és törlesztési korlát, szerveroldali sémavalidálás és determinisztikus provider teszt. [#7](https://github.com/Aron0228/pw-agent/issues/7)
- [ ] **08. Készítsük el a chat komponenst** — üzenetküldés, előzmény, függő és hibaállapot, újrapróbálkozás. [#8](https://github.com/Aron0228/pw-agent/issues/8)
- [ ] **09. Készítsük el a strukturált kérdés komponenst** — válaszopciók és szabad szöveg. Acceptance teszt az igény megadására, pontosításra és visszatérésre. [#9](https://github.com/Aron0228/pw-agent/issues/9)

## 3. hét · Demóbank és böngészőmunkamenet

Az agent látható műveleti eseményekkel eljut a külön demóbanki hitelűrlaphoz.

- [ ] **10. Inicializáljuk a demóbank alkalmazását** — saját hoszt és determinisztikus, hozzáférhető, szintetikus hitelűrlap. Playwright ellenőrzi a mezőket és a validációt. [#10](https://github.com/Aron0228/pw-agent/issues/10)
- [ ] **11. Kezeljük a böngészőmunkamenet életciklusát** — futásonként elkülönített kontextus, lejárat, erőforráskorlát és szabályos leállítás. [#11](https://github.com/Aron0228/pw-agent/issues/11)
- [ ] **12. Kössük össze az API-t a privát workerrel** — futáshoz kötött belső szerződés, hitelesített kapcsolat, időkorlát és hibaátadás. [#12](https://github.com/Aron0228/pw-agent/issues/12)
- [ ] **13. Adjunk az agentnek megfigyelési és navigációs eszközöket** — jóváhagyott demóbanki cél, stabil elemhivatkozások, aktuális oldal állapota. [#13](https://github.com/Aron0228/pw-agent/issues/13)
- [ ] **14. Jelenítsük meg a böngészős műveleti eseményeket** — a felhasználó látja az indulást, a navigációt és a hibát. Acceptance teszt a böngésző elindítására. [#14](https://github.com/Aron0228/pw-agent/issues/14)

## 4. hét · Élő kép és rámutatás

Hosztolt környezetben a böngészőkép, a keret és a nyíl együtt követi az agent munkáját.

- [ ] **15. Streameljük a Chromium képkockáit** — méretezett képkockák, képkockaazonosító, késleltetés és lassú kliens esetén régi képek eldobása. [#15](https://github.com/Aron0228/pw-agent/issues/15)
- [ ] **16. Jelenítsük meg a böngészőstreamet Reactben** — kapcsolati állapot, jogosultságellenőrzés, újracsatlakozás és aktuális kép. [#16](https://github.com/Aron0228/pw-agent/issues/16)
- [ ] **17. Valósítsuk meg az agent vizuális jelölőeszközét** — elemhivatkozásból mért téglalap, keret vagy nyíl és opcionális felirat. [#17](https://github.com/Aron0228/pw-agent/issues/17)
- [ ] **18. Rajzoljuk az annotációt a böngészőkép fölé** — pontos illesztés eltérő méretben, görgetéskor és navigációnál, valamint stale események eldobása. [#18](https://github.com/Aron0228/pw-agent/issues/18)
- [ ] **19. Vegyük fel a kiemelési acceptance útvonalat** — a mező és a gomb megjelölése, látható áthelyezés görgetéskor, tisztítás navigációkor. Ellenőrzés a hosztolt demón is. [#19](https://github.com/Aron0228/pw-agent/issues/19)

## 5. hét · Űrlapkitöltés és jóváhagyás

Az agent kitölti az űrlapot, a beadást a felhasználó látható és ellenőrizhető lépésben engedélyezi.

- [ ] **20. Valósítsuk meg az űrlapkitöltési eszközt** — mezőtípusok, újramért célok, értékkorlátok és látható validációs hibák. [#20](https://github.com/Aron0228/pw-agent/issues/20)
- [ ] **21. Tároljuk a döntésre váró műveleteket** — PostgreSQL-migráció, paraméterhez és futáshoz kötött kérés, állapot és lejárat. [#21](https://github.com/Aron0228/pw-agent/issues/21)
- [ ] **22. Készítsük el a jóváhagyási kártyát** — művelet, fontos paraméterek, következmény, jóváhagyás és elutasítás. [#22](https://github.com/Aron0228/pw-agent/issues/22)
- [ ] **23. Kényszerítsük ki a jóváhagyást a végrehajtásnál** — egyszer használható és lejáró döntés, elutasítás, elavult döntés és duplakattintás ellenőrzése. [#23](https://github.com/Aron0228/pw-agent/issues/23)
- [ ] **24. Teszteljük a beadás fő útvonalait** — kitöltés, megállás, jóváhagyás és visszaigazolás, valamint elutasítás és megszakítás Playwrighttal. [#24](https://github.com/Aron0228/pw-agent/issues/24)

## 6. hét · Ajánlatkeresés és választás

A felhasználó forrással ellátott lehetőségeket láthat, és a választása után indulhat a demo igénylés.

- [ ] **25. Integráljuk a publikus ajánlatkeresést** — keresési események, forrás URL-ek és ellenőrizhető szolgáltatói válaszszerződés. [#25](https://github.com/Aron0228/pw-agent/issues/25)
- [ ] **26. Normalizáljuk és hasonlítsuk össze az ajánlatokat** — összeg, futamidő, törlesztési korlát, hiányzó adatok és részleges találatok reprodukálható példákkal. [#26](https://github.com/Aron0228/pw-agent/issues/26)
- [ ] **27. Cache-eljük a publikus keresési eredményeket** — TTL, valós Redis és lejárati teszt, ügyféladatok nélküli kulcs. [#27](https://github.com/Aron0228/pw-agent/issues/27)
- [ ] **28. Készítsük el az ajánlatválasztó felületet** — forráslink, egyező feltételek, eltérések és megerősített választás. [#28](https://github.com/Aron0228/pw-agent/issues/28)
- [ ] **29. Kössük a választást a demóbanki folyamathoz** — acceptance teszt kereséstől a böngésző megnyitásáig, találat és részleges találat esetére. [#29](https://github.com/Aron0228/pw-agent/issues/29)

## 7. hét · Dokumentumkezelés

A felhasználó dokumentumot adhat át, követheti a feltöltést és átveheti a demóbank visszaigazolását.

- [ ] **30. Inicializáljuk a privát objektumtárat** — S3-kompatibilis adapter, konténeres tesztszolgáltatás, hozzáférés és lejárat. [#30](https://github.com/Aron0228/pw-agent/issues/30)
- [ ] **31. Készítsük el a csatolmány API-t** — metaadat-migráció, méret- és típusellenőrzés, tulajdonoshoz kötött letöltés. [#31](https://github.com/Aron0228/pw-agent/issues/31)
- [ ] **32. Adjunk csatolmányokat a chathez** — feltöltési állapot, hiba, eltávolítás és letöltés. [#32](https://github.com/Aron0228/pw-agent/issues/32)
- [ ] **33. Kössük be a demóbanki fel- és letöltést a workerben** — adott futáshoz tartozó csatolmány, ideiglenes fájlok törlése, látható műveleti állapot. [#33](https://github.com/Aron0228/pw-agent/issues/33)
- [ ] **34. Teszteljük a dokumentumutat** — szintetikus fájl csatolása, demóbanki feltöltés, visszaigazolás átvétele és másik felhasználó hozzáférésének elutasítása. [#34](https://github.com/Aron0228/pw-agent/issues/34)

## 8. hét · Hang és helyreállítás

A hangbevitel használható a chatben, a felhasználó visszakapja a futása állapotát kapcsolatvesztés után.

- [ ] **35. Készítsük el a hangfelvétel komponenst** — mikrofonengedély, indítás, megállítás, eldobás és hozzáférhető állapotok. [#35](https://github.com/Aron0228/pw-agent/issues/35)
- [ ] **36. Kössük be a hangátírást** — rögzített hang átírása szolgáltatói adapterrel, szerkeszthető eredmény, hibatűrés és ismétlés. [#36](https://github.com/Aron0228/pw-agent/issues/36)
- [ ] **37. Teszteljük a hangos igénymegadást** — szintetikus hangfelvétellel felvétel, átírás és a szöveg jóváhagyott elküldése. [#37](https://github.com/Aron0228/pw-agent/issues/37)
- [ ] **38. Állítsuk helyre a futásképet újracsatlakozáskor** — pillanatkép és események sorrendje, megszakadt worker és lejárt jóváhagyás kezelése. [#38](https://github.com/Aron0228/pw-agent/issues/38)
- [ ] **39. Teszteljük a megszakított folyamat folytatását** — oldalfrissítés, stream újracsatlakozása, döntési állapot és egyszeri beadás. [#39](https://github.com/Aron0228/pw-agent/issues/39)

## 9. hét · Jogosultság, üzemeltetés és minőség

A megosztható demóhoz ellenőrizhető erőforráskorlátok, naplók és hibakezelés tartoznak.

- [ ] **40. Ellenőrizzük a munkamenetek és állományok izolációját** — felhasználók közötti hozzáférés elutasítása, rövid életű stream- és fájlhozzáférés. [#40](https://github.com/Aron0228/pw-agent/issues/40)
- [ ] **41. Tegyük ellenőrizhetővé a futásokat** — korrelált, érzékeny értékektől mentes naplózás, readiness és hibakeresési eljárás. [#41](https://github.com/Aron0228/pw-agent/issues/41)
- [ ] **42. Mérjük meg a böngészőstream terhelését** — párhuzamos futások, késleltetés és újracsatlakozás. Rögzített demólimitek. [#42](https://github.com/Aron0228/pw-agent/issues/42)
- [ ] **43. Ellenőrizzük a felület hozzáférhetőségét** — billentyűzet, fókusz, státuszjelzések, reszponzív chat és jóváhagyás. [#43](https://github.com/Aron0228/pw-agent/issues/43)
- [ ] **44. Rögzítsük a telepítés és helyreállítás lépéseit** — release migráció, demóreset, egészségellenőrzés és utolsó működő verzió visszaállítása. [#44](https://github.com/Aron0228/pw-agent/issues/44)

## 10. hét · Leadás

A hosztolt verzió végigjátszható, a pályázati anyag reprodukálható.

- [ ] **45. Futtassuk a teljes acceptance csomagot** — keresés, választás, űrlap, jelölés, jóváhagyás, dokumentum, hang és helyreállítás ellenőrzése. [#45](https://github.com/Aron0228/pw-agent/issues/45)
- [ ] **46. Adjuk ki a demóverziót** — címkézett verzió, telepített URL, friss migráció, szintetikus adatokkal végzett rövid smoke teszt. [#46](https://github.com/Aron0228/pw-agent/issues/46)
- [ ] **47. Írjuk meg a zsűri bemutatójának menetét** — indító szöveg, bemutatandó állapotok, lejátszható forgatókönyv és referencia képernyőfelvétel. [#47](https://github.com/Aron0228/pw-agent/issues/47)
- [ ] **48. Zárjuk le a pályázati átadást** — dokumentáció, teszteredmények, reprodukciós útmutató és a bemutatott funkciók ellenőrzése. [#48](https://github.com/Aron0228/pw-agent/issues/48)
