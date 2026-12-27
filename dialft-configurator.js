/* DIAL FT Configurator - komponent <dialft-configurator> (FalbaTech).
 *
 * Dziala w Chrome / Edge na komputerze (Web Serial). Shadow DOM: style sklepu (np. Ecwid) nie mieszaja sie z konfiguratorem.
 * Atrybuty (wszystkie opcjonalne):
 *   theme="light|dark"        wyglad (domyslnie light)
 *   lang="auto|pl|en"         jezyk (auto = jezyk strony, potem przegladarki)
 *   manifest="URL"            manifest aktualizacji ESP Web Tools; bez niego sekcja aktualizacji jest ukryta
 *   helper="URL"              paczka DIAL FT Helper (macOS)
 *   guide-pl="URL" guide-en="URL"   instrukcje PDF
 */
(function () {
  "use strict";
  if (customElements.get("dialft-configurator")) return;

  const ESP_WEB_TOOLS = "https://unpkg.com/esp-web-tools@10.0.1/dist/web/install-button.js?module";

  // ---------------------------------------------------------------- tlumaczenia
  const I18N = {
    en: {
      title: "DIAL FT Configurator", sub: "Settings, your own profiles and updates - right in the browser",
      connect: "Connect DIAL FT", disconnect: "Disconnect", notConnected: "not connected", connecting: "connecting…",
      connected: "connected", saved: "saved", failed: "connection failed", notDial: "This device did not answer as DIAL FT.",
      oldFw: "DIAL FT did not send its settings - please update the firmware below.", notGenuine: "This device is not an original FalbaTech DIAL FT. Contact falbatech.click.", lost: "DIAL FT disconnected",
      noSupportT: "Open this page in Chrome or Edge on a computer",
      noSupport: "Talking to DIAL FT over USB works in Google Chrome or Microsoft Edge on macOS, Windows or Linux. Safari, Firefox and phones cannot do it.",
      introT: "Welcome", intro: "Plug in DIAL FT with the USB cable and click <b>Connect DIAL FT</b>. In the window that opens choose <b>DIAL FT</b>. All changes are saved in the device, so they work on every computer without this page.",
      general: "General", firmware: "Device firmware", theme: "Theme", computer: "Computer", winOpt: "Windows / Linux (Ctrl)", macOpt: "macOS (Cmd)", iosOpt: "iPhone / iPad (scroll with arrow keys)", andOpt: "Android (scroll with arrow keys)",
      bri: "Screen brightness", rgb: "RGB ring", rgbBri: "RGB brightness", focus: "Pomodoro focus (min)", brk: "Pomodoro break (min)",
      auto: "Auto profile (with DIAL FT Helper)", clock: "Clock face when idle", standup: "Stand-up reminder", pcSound: "Sound on the computer when time is up (with DIAL FT Helper)", inv: "Invert scroll",
      home: "Home screen", homeHint: "Untick apps you do not use - their icons disappear from DIAL FT. Settings always stays.",
      homeLay: "Home screen - desktops", layHint: "Group apps on desktops your way: drag an icon to another desktop or between icons (or click an icon, then click where it should go). Up to {p} desktops with {n} icons each; click a desktop name to rename it. Icons in Hidden do not appear on DIAL FT - Settings always stays.",
      addPage: "+ Add desktop", resetLay: "Restore default layout", hiddenT: "Hidden", hiddenEmpty: "Drag icons here to hide them",
      pageFull: "This desktop already has {n} icons", fixedApp: "Settings always stays on a desktop", emptyPage: "empty - skipped on DIAL FT", newPage: "DESKTOP",
      pgLeft: "Move desktop left", pgRight: "Move desktop right", pgDel: "Remove desktop (its icons go to Hidden)",
      profiles: "Your own profiles",
      profilesHint: "Make DIAL FT work with any program. Each profile has up to 4 modes (tap the screen to switch to the next one, double tap to go back). For every mode choose what turning <b>left</b> and <b>right</b> does. Click a key field and press the shortcut on your keyboard. <b>Ctrl/Cmd</b> is sent as Cmd on Mac and Ctrl on Windows (set \"Computer\" above). Profiles appear on the CUSTOM page.",
      profile: "Profile", name: "Name (12)", icon: "Icon", color: "Color", program: "Program (for auto profile, optional)",
      programPh: "e.g. com.apple.Safari or chrome.exe", modeName: "Mode name", left: "Turn left", right: "Turn right", addMode: "+ Add mode",
      removeMode: "Remove mode", tap: "Action (dial click; with one mode also a tap):", clickKeys: "click & press keys", pressKeys: "press keys…", keyNo: "key not supported", newsT: "What’s new", newsGo: "Get the Helper", clkT: "Clock face: weather, meetings, Christmas", clkHint: "Shown on the clock when DIAL is idle. Weather and meetings need DIAL FT Helper running on the computer.", wxCity: "Weather: city", wxPh: "e.g. Berlin", wxGeo: "Use my location", wxGeoErr: "Location is not available. Type your city instead.", wxGo: "Search", wxUnit: "Temperature", wxNow: "Weather for:", wxNone: "Weather is off. Use your location or search for your city to turn it on.", wxOff: "Turn off", wxMiss: "City not found.", wxErr: "Search failed. Check the internet connection and try again.", wxSrc: "Forecast and city data", meet: "Next meeting from the calendar", meet0: "Off", meet1: "Show on the clock", meetN: "Remind # min before", meetHint: "macOS: the Calendar app, including Outlook, Exchange, Google and iCloud accounts added in System Settings (macOS asks for permission). Windows: classic Outlook, while it is running. Not available on Linux or with the new Outlook for Windows.", xmas: "Christmas tree instead of the clock (December 1 to January 6), New Year countdown and fireworks (from December 31, 6 pm, through January 1). Turn the dial to change the lights or launch a firework, click to close.", newsOk: "OK, got it", pomoKeysT: "Pomodoro shortcuts", pomoKeysHint: "The DIAL sends a shortcut when focus time starts or resumes, and another when it ends, pauses or is reset. For example, turn a Focus mode on and off on the computer.", pomoOn: "When focus starts:", pomoOff: "When focus ends:", winT: "Add the Windows key (Win) to the shortcut. Windows blocks Win shortcuts in the browser, so record the rest (e.g. Alt+K) and click Win.",
      notches: "notches", none: "—",
      actNone: "Nothing", actKey: "Key", actMedia: "Media", actWheel: "Scroll ↕", actPan: "Scroll ↔",
      actDelay: "Pause", actText: "Type text", actNext: "Next mode", actPrev: "Previous mode", ms: "ms",
      actMidiCc: "MIDI CC", actMidiNote: "MIDI note", ch: "ch", ccNo: "CC", val: "value", note: "note", vel: "velocity",
      midiT: "MIDI", midiHint: "DIAL FT is also a USB MIDI device (no drivers). In the MIDI profile the dial sends one CC, the touch ring a second CC and a click sends a note. Use MIDI learn in your DAW.",
      midiCh: "Channel", midiCcA: "Dial CC", midiCcB: "Ring CC", midiMode: "Mode", midiAbs: "Absolute 0–127", midiRelO: "Relative (DAW)",
      midiClick: "Click", midiClickNote: "Note on / off", midiClickCc: "Dial CC 0 / 127", midiNote: "Note (0–127, 60 = C4)", midiSens: "Sensitivity",
      aLeft: "Turn left", aRight: "Turn right", aTap: "Tap screen", aClick: "Dial click (optional, replaces the action)", clickDefault: "next mode (default)",
      addStep: "+ step", empty: "nothing", texts: "Texts for “Type text” (ASCII)", text1: "Text 1", text2: "Text 2",
      template: "Start from template…", templateAsk: "Replace this profile with the template?",
      exportB: "Export profiles", importB: "Import profiles", importErr: "This file is not a DIAL FT profile export.",
      macroNote: "Update DIAL FT to DFTv1.3 or newer to use macros, tap and click per mode.",
      seqHint: "Each action can be a macro: up to {n} steps run one after another.",
      clockT: "Clock", clockHint: "DIAL FT has no battery clock. This page sets the time when you connect; DIAL FT Helper keeps it updated.",
      setClock: "Set clock now", clockSet: "Clock set to",
      updT: "Firmware update", updNew: "New DIAL FT update available:", updHow: "How: DIAL Settings → FW update (older firmware: hold the button in the left hole on the bottom, next to the CE mark, while plugging in the cable), then Install update below.", updHave: "you have", updGo: "Update now", updHint: "Your settings and profiles stay on the device.",
      upd1: "Put DIAL FT into update mode. <b>Firmware DFTv1.5.2 or newer:</b> on the DIAL open Settings → <b>FW update</b>. <b>Older firmware:</b> unplug the cable, turn DIAL FT upside down and <b>press and hold the button in the left hole</b> (next to the CE mark, see picture) with a toothpick, plug the cable in and release. The screen stays dark.",
      upd2: "Click <b>Install update</b> and choose the port that appears (<i>USB JTAG/serial debug unit</i>). Then click <b>Install</b>.",
      upd3: "When it says it is done, unplug and plug in DIAL FT again.",
      prepare: "1. Prepare", install: "Install update", available: "Available:", prepared: "DIAL FT is in update mode. Now click 2. Install update.",
      cancelled: "Cancelled.",
      helperT: "DIAL FT Helper (optional)", helperNew: "New, better Helper (macOS 1.10.0, Windows 1.3, Linux 1.5.0): it now tells you on the computer when a new DIAL FT firmware or a new Helper is out, so you no longer need to check this page. Also in recent versions: weather on the clock, your next meeting on macOS and Windows, and firmware updates with the Helper running. If you already use the Helper, download and install it once more.", helperHint: "A small background program that adds automatic profile when you switch apps, Spotify cover art and song title, and the clock. Everything else works without it.",
      download: "Download for macOS", downloadWin: "Download for Windows", downloadLinux: "Download for Linux (Ubuntu, Mint, Debian)", helperHow: "macOS: open the file and double-click DIAL FT Helper - it installs itself (if macOS says it cannot verify the app: System Settings → Privacy & Security → Open Anyway). Windows: run the installer (if Windows SmartScreen appears: More info → Run anyway). Linux: double-click the .deb file and click Install.", linuxOther: "Other Linux distributions (.zip)", guideT: "User guide", guideHint: "Controls, every profile, the configurator, updates and troubleshooting.",
      noChanges: "All changes saved", unsaved: "Unsaved changes", undo: "Undo", save: "Save to DIAL FT",
      icons: ["Speaker", "Arrows", "Color wheels", "Chip", "Timer", "Sliders", "Brush", "Photo", "Media", "Arrows (horizontal)", "Pixel grid", "Spotify", "Microphone", "Monitor", "Film", "Clapper", "Figma dots", "Orbit", "Cube", "Star", "MIDI", "Hourglass", "Stopwatch", "Claude", "Codex (terminal)", "Panels (herdr)", "Tiled windows", "Video camera (iMovie)"],
      media: ["Play / Pause", "Next track", "Previous track", "Volume up", "Volume down", "Mute", "Brightness up", "Brightness down"],
    },
    pl: {
      title: "Konfigurator DIAL FT", sub: "Ustawienia, własne profile i aktualizacje - prosto w przeglądarce",
      connect: "Połącz DIAL FT", disconnect: "Rozłącz", notConnected: "nie połączono", connecting: "łączenie…",
      connected: "połączono", saved: "zapisano", failed: "nie udało się połączyć", notDial: "To urządzenie nie odpowiada jak DIAL FT.",
      oldFw: "DIAL FT nie wysłał ustawień - zaktualizuj oprogramowanie poniżej.", notGenuine: "To urządzenie nie jest oryginalnym DIAL FT firmy FalbaTech. Skontaktuj się: falbatech.click.", lost: "DIAL FT odłączony",
      noSupportT: "Otwórz tę stronę w Chrome lub Edge na komputerze",
      noSupport: "Połączenie z DIAL FT przez USB działa w Google Chrome lub Microsoft Edge na macOS, Windows lub Linux. Safari, Firefox i telefony tego nie potrafią.",
      introT: "Witaj", intro: "Podłącz DIAL FT kablem USB i kliknij <b>Połącz DIAL FT</b>. W okienku wybierz <b>DIAL FT</b>. Zmiany zapisują się w urządzeniu, więc działają na każdym komputerze, także bez tej strony.",
      general: "Ogólne", firmware: "Oprogramowanie urządzenia", theme: "Motyw", computer: "Komputer", winOpt: "Windows / Linux (Ctrl)", macOpt: "macOS (Cmd)", iosOpt: "iPhone / iPad (przewijanie strzałkami)", andOpt: "Android (przewijanie strzałkami)",
      bri: "Jasność ekranu", rgb: "Pierścień RGB", rgbBri: "Jasność RGB", focus: "Pomodoro - skupienie (min)", brk: "Pomodoro - przerwa (min)",
      auto: "Automatyczny profil (z DIAL FT Helper)", clock: "Zegar w spoczynku", standup: "Przypomnienie o przerwie", pcSound: "Dźwięk na komputerze, gdy minie czas (z DIAL FT Helper)", inv: "Odwróć przewijanie",
      home: "Ekran HOME", homeHint: "Odznacz aplikacje, których nie używasz - ich ikony znikną z DIAL FT. Ustawienia zostają zawsze.",
      homeLay: "Ekran HOME - pulpity", layHint: "Pogrupuj aplikacje na pulpitach po swojemu: przeciągnij ikonę na inny pulpit albo między ikony (albo kliknij ikonę, a potem miejsce, gdzie ma trafić). Do {p} pulpitów po {n} ikon; kliknij nazwę pulpitu, żeby ją zmienić. Ikony w sekcji Ukryte nie pojawiają się na DIAL FT - Ustawienia zostają zawsze.",
      addPage: "+ Dodaj pulpit", resetLay: "Przywróć domyślny układ", hiddenT: "Ukryte", hiddenEmpty: "Przeciągnij tu ikony, żeby je ukryć",
      pageFull: "Na tym pulpicie jest już {n} ikon", fixedApp: "Ustawienia muszą zostać na pulpicie", emptyPage: "pusty - DIAL FT go pominie", newPage: "PULPIT",
      pgLeft: "Przesuń pulpit w lewo", pgRight: "Przesuń pulpit w prawo", pgDel: "Usuń pulpit (ikony trafią do Ukrytych)",
      profiles: "Twoje profile",
      profilesHint: "DIAL FT może współpracować z dowolnym programem. Każdy profil ma do 4 trybów (tapnięcie ekranu przełącza na następny, podwójne tapnięcie wraca). Dla każdego trybu wybierz, co robi obrót w <b>lewo</b> i w <b>prawo</b>. Kliknij pole klawisza i naciśnij skrót na klawiaturze. <b>Ctrl/Cmd</b> jest wysyłane jako Cmd na Macu i Ctrl w Windows (ustawienie „Komputer” wyżej). Profile pojawiają się na stronie CUSTOM.",
      profile: "Profil", name: "Nazwa (12)", icon: "Ikona", color: "Kolor", program: "Program (do automatycznego profilu, opcjonalnie)",
      programPh: "np. com.apple.Safari albo chrome.exe", modeName: "Nazwa trybu", left: "Obrót w lewo", right: "Obrót w prawo", addMode: "+ Dodaj tryb",
      removeMode: "Usuń tryb", tap: "Akcja (klik pokrętła; przy jednym trybie też tapnięcie):", clickKeys: "kliknij i naciśnij skrót", pressKeys: "naciśnij klawisze…", keyNo: "klawisz nieobsługiwany", newsT: "Co nowego", newsGo: "Pobierz Helpera", clkT: "Tarcza zegara: pogoda, spotkania, święta", clkHint: "Widoczne na zegarze, gdy DIAL jest w spoczynku. Pogoda i spotkania wymagają programu DIAL FT Helper na komputerze.", wxCity: "Pogoda: miasto", wxPh: "np. Warszawa", wxGeo: "Użyj mojej lokalizacji", wxGeoErr: "Lokalizacja niedostępna. Wpisz miasto ręcznie.", wxGo: "Szukaj", wxUnit: "Temperatura", wxNow: "Pogoda dla:", wxNone: "Pogoda jest wyłączona. Użyj swojej lokalizacji albo wyszukaj miasto, żeby ją włączyć.", wxOff: "Wyłącz", wxMiss: "Nie znaleziono miasta.", wxErr: "Wyszukiwanie nie powiodło się. Sprawdź internet i spróbuj ponownie.", wxSrc: "Dane pogodowe i miasta", meet: "Najbliższe spotkanie z kalendarza", meet0: "Wyłączone", meet1: "Pokazuj na zegarze", meetN: "Przypomnij # min wcześniej", meetHint: "macOS: aplikacja Kalendarz, także konta Outlook, Exchange, Google i iCloud dodane w Ustawieniach systemowych (macOS zapyta o zgodę). Windows: klasyczny Outlook, gdy jest uruchomiony. Niedostępne na Linuksie i w nowym Outlooku dla Windows.", xmas: "Choinka zamiast zegara (od 1 grudnia do 6 stycznia), odliczanie i fajerwerki na Nowy Rok (od 31 grudnia, godz. 18, do końca 1 stycznia). Obrót zmienia kolory lampek albo odpala rakietę, klik zamyka.", newsOk: "OK, rozumiem", pomoKeysT: "Skróty Pomodoro", pomoKeysHint: "DIAL wysyła skrót, gdy czas skupienia rusza lub jest wznawiany, i drugi, gdy się kończy, jest pauzowany albo resetowany. Na przykład włączenie i wyłączenie trybu skupienia na komputerze.", pomoOn: "Gdy skupienie rusza:", pomoOff: "Gdy skupienie się kończy:", winT: "Dodaj klawisz Windows (Win) do skrótu. Windows nie przepuszcza skrótów z Win do przeglądarki, więc nagraj resztę (np. Alt+K) i kliknij Win.",
      notches: "ząbki", none: "—",
      actNone: "Nic", actKey: "Klawisz", actMedia: "Multimedia", actWheel: "Kółko ↕", actPan: "Kółko ↔",
      actDelay: "Pauza", actText: "Wpisz tekst", actNext: "Następny tryb", actPrev: "Poprzedni tryb", ms: "ms",
      actMidiCc: "MIDI CC", actMidiNote: "MIDI nuta", ch: "kan.", ccNo: "CC", val: "wartość", note: "nuta", vel: "siła",
      midiT: "MIDI", midiHint: "DIAL FT jest też urządzeniem USB MIDI (bez sterowników). W profilu MIDI pokrętło wysyła jeden CC, pierścień dotykowy drugi CC, a klik nutę. W programie użyj funkcji MIDI learn.",
      midiCh: "Kanał", midiCcA: "CC pokrętła", midiCcB: "CC pierścienia", midiMode: "Tryb", midiAbs: "Bezwzględny 0–127", midiRelO: "Względny (DAW)",
      midiClick: "Klik", midiClickNote: "Nuta wł. / wył.", midiClickCc: "CC pokrętła 0 / 127", midiNote: "Nuta (0–127, 60 = C4)", midiSens: "Czułość",
      aLeft: "Obrót w lewo", aRight: "Obrót w prawo", aTap: "Tapnięcie", aClick: "Klik pokrętła (opcjonalnie, zamiast akcji)", clickDefault: "następny tryb (domyślnie)",
      addStep: "+ krok", empty: "nic", texts: "Teksty do kroku „Wpisz tekst” (bez polskich znaków)", text1: "Tekst 1", text2: "Tekst 2",
      template: "Zacznij od szablonu…", templateAsk: "Zastąpić ten profil szablonem?",
      exportB: "Eksportuj profile", importB: "Importuj profile", importErr: "To nie jest plik z profilami DIAL FT.",
      macroNote: "Zaktualizuj DIAL FT do DFTv1.3 lub nowszego, aby używać makr oraz tapnięcia i kliku w każdym trybie.",
      seqHint: "Każda akcja może być makrem: do {n} kroków wykonywanych po kolei.",
      clockT: "Zegar", clockHint: "DIAL FT nie ma zegara z baterią. Ta strona ustawia godzinę przy połączeniu, a DIAL FT Helper aktualizuje ją na bieżąco.",
      setClock: "Ustaw zegar teraz", clockSet: "Ustawiono godzinę",
      updT: "Aktualizacja oprogramowania", updNew: "Dostępna nowa aktualizacja DIAL FT:", updHow: "Jak: na DIAL-u Ustawienia → FW update (starszy firmware: przytrzymaj przycisk w lewym otworze na spodzie, obok znaku CE, przy podłączaniu kabla), potem niżej Zainstaluj aktualizację.", updHave: "masz", updGo: "Aktualizuj teraz", updHint: "Ustawienia i Twoje profile zostają w urządzeniu.",
      upd1: "Włącz w DIAL FT tryb aktualizacji. <b>Firmware DFTv1.5.2 lub nowszy:</b> na DIAL-u Ustawienia (Settings) → <b>FW update</b>. <b>Starszy firmware:</b> odłącz kabel, odwróć DIAL FT spodem do góry, <b>wciśnij i przytrzymaj przycisk w lewym otworze</b> (bliżej znaku CE, patrz rysunek), np. wykałaczką, podłącz kabel i puść. Ekran zostaje ciemny.",
      upd2: "Kliknij <b>Zainstaluj aktualizację</b> i wybierz port, który się pojawi (<i>USB JTAG/serial debug unit</i>). Potem kliknij <b>Install</b>.",
      upd3: "Po komunikacie o zakończeniu odłącz i podłącz DIAL FT.",
      prepare: "1. Przygotuj", install: "Zainstaluj aktualizację", available: "Dostępna:", prepared: "DIAL FT jest w trybie aktualizacji. Kliknij 2. Zainstaluj aktualizację.",
      cancelled: "Anulowano.",
      helperT: "DIAL FT Helper (opcjonalny)", helperNew: "Nowy, lepszy Helper (macOS 1.10.0, Windows 1.3, Linux 1.5.0): sam powiadomi Cię na komputerze, gdy wyjdzie nowy firmware DIAL FT albo nowy Helper, więc nie musisz już zaglądać na tę stronę. W ostatnich wersjach doszły też: pogoda na zegarze, najbliższe spotkanie na macOS i Windows oraz aktualizacja firmware przy włączonym Helperze. Jeśli już używasz Helpera, pobierz go i zainstaluj jeszcze raz.", helperHint: "Mały program w tle: automatyczna zmiana profilu przy przełączaniu aplikacji, okładki i tytuły Spotify oraz zegar. Wszystko inne działa bez niego.",
      download: "Pobierz na macOS", downloadWin: "Pobierz na Windows", downloadLinux: "Pobierz na Linux (Ubuntu, Mint, Debian)", helperHow: "macOS: otwórz plik i kliknij dwa razy DIAL FT Helper - sam się zainstaluje (jeśli macOS napisze, że nie może zweryfikować aplikacji: Ustawienia systemowe → Prywatność i ochrona → Otwórz mimo to). Windows: uruchom instalator (jeśli pojawi się filtr SmartScreen: Więcej informacji → Uruchom mimo to). Linux: kliknij dwa razy plik .deb i wybierz Zainstaluj.", linuxOther: "Inne dystrybucje Linuksa (.zip)", guideT: "Instrukcja obsługi", guideHint: "Sterowanie, wszystkie profile, konfigurator, aktualizacje i rozwiązywanie problemów.",
      noChanges: "Wszystko zapisane", unsaved: "Niezapisane zmiany", undo: "Cofnij", save: "Zapisz w DIAL FT",
      icons: ["Głośnik", "Strzałki", "Koła kolorów", "Układ scalony", "Minutnik", "Suwaki", "Pędzel", "Zdjęcie", "Multimedia", "Strzałki (poziomo)", "Siatka pikseli", "Spotify", "Mikrofon", "Monitor", "Taśma filmowa", "Klaps", "Kropki Figma", "Orbita", "Sześcian", "Gwiazda", "MIDI", "Klepsydra", "Stoper", "Claude", "Codex (terminal)", "Panele (herdr)", "Okna kafelkami", "Kamera (iMovie)"],
      media: ["Odtwarzaj / pauza", "Następny utwór", "Poprzedni utwór", "Głośniej", "Ciszej", "Wycisz", "Jaśniej", "Ciemniej"],
    },
  };
  const MEDIA_CODES = [0xCD, 0xB5, 0xB6, 0xE9, 0xEA, 0xE2, 0x6F, 0x70];
  // "Co nowego": najnowsze na gorze. Ramka pokazuje sie, gdy jest wpis nowszy niz ostatnio zamkniety (localStorage), max 60 dni wstecz.
  const NEWS = [
    { d: "2026-12-27", go: "helpersec", en: "<b>New, better DIAL FT Helper</b> for macOS, Windows and Linux: it tells you on the computer when a new firmware or Helper is out. Download and install it once more to turn this on.",
      pl: "<b>Nowy, lepszy DIAL FT Helper</b> dla macOS, Windows i Linux: sam powiadomi Cię na komputerze, gdy wyjdzie nowy firmware albo Helper. Żeby to działało, pobierz go i zainstaluj jeszcze raz." },
    { d: "2026-12-25", en: "<b>Firmware DFTv1.7.1</b>: New Year countdown and fireworks on the clock, from December 31, 6 pm, through January 1. Turn the dial to launch your own.",
      pl: "<b>Firmware DFTv1.7.1</b>: odliczanie do Nowego Roku i fajerwerki na zegarze, od 31 grudnia, godz. 18, do końca 1 stycznia. Obrót odpala kolejną rakietę." },
    { d: "2026-12-16", en: "<b>Firmware DFTv1.7</b>: weather and your next meeting on the clock, plus a Christmas tree with lights you change by turning the dial. Update DIAL FT, install the new Helper, then open General → Clock face.",
      pl: "<b>Firmware DFTv1.7</b>: pogoda i najbliższe spotkanie na zegarze oraz choinka z lampkami, których kolory zmieniasz pokrętłem. Zaktualizuj DIAL FT, zainstaluj nowego Helpera i otwórz General → Tarcza zegara." },
    { d: "2026-12-15", en: "<b>DIAL FT Helper 1.8.0 for macOS</b>: click a Claude or Codex notification to go straight to the app it came from. Download the Helper again, open it and allow notifications.",
      pl: "<b>DIAL FT Helper 1.8.0 dla macOS</b>: kliknięcie powiadomienia Claude lub Codex przenosi od razu do aplikacji, z której przyszło. Pobierz Helpera ponownie, otwórz go i zezwól na powiadomienia." },
    { d: "2026-12-10", en: "Developer templates: <b>VS Code DEV</b> (build, test, debug, run) and <b>Git</b> (stage, commit, push). Your own profiles → Start from template.",
      pl: "Szablony dla programistów: <b>VS Code DEV</b> (build, test, debug, run) i <b>Git</b> (stage, commit, push). Twoje profile → Zacznij od szablonu." },
    { d: "2026-12-08", en: "<b>Pomodoro shortcuts</b> (firmware DFTv1.6.3): DIAL can send a shortcut when focus starts and when it ends, e.g. to turn a Focus mode on and off. General → Pomodoro shortcuts.",
      pl: "<b>Skróty Pomodoro</b> (firmware DFTv1.6.3): DIAL może wysłać skrót na start i koniec skupienia, np. żeby włączać i wyłączać tryb skupienia. General → Skróty Pomodoro." },
    { d: "2026-12-08", en: "<b>Win button</b> next to the shortcut field: add the Windows key to any shortcut (e.g. Win+Alt+K to mute the microphone).",
      pl: "<b>Przycisk Win</b> obok pola skrótu: dodaje klawisz Windows do skrótu (np. Win+Alt+K, wyciszenie mikrofonu)." },
  ];
  // szablony profili (kroki [typ, modyfikatory, kod]); M = Ctrl/Cmd wg ustawienia "Komputer"
  const K = (code, m = 0) => [[1, m, code]], M = 1, SH = 2, AL = 4;
  const LEFT = 0xD8, RIGHT = 0xD7, UP = 0xDA, DOWN = 0xD9, TAB = 0xB3, PGUP = 0xD3, PGDN = 0xD6, SPACE = 32;
  const ENTER = 0xB0, F5 = 0xC6, F8 = 0xC9, F10 = 0xCB, F11 = 0xCC;
  const PAL = i => [[1, M | SH, 112], [5, 0, 350], [6, 0, i], [5, 0, 200], [1, 0, ENTER]];   // paleta komend + tekst i + Enter
  const TEMPLATES = [
    { name: "Browser", icon: 13, color: "#4285f4", app: "com.google.Chrome", modes: [
      { name: "TABS", l: K(TAB, M | SH), r: K(TAB, M), tap: K(116, M) },
      { name: "SCROLL", l: [[3, 0, -2]], r: [[3, 0, 2]], tap: K(SPACE) },
      { name: "ZOOM", l: K(45, M), r: K(61, M), tap: K(48, M) },
      { name: "HISTORY", l: K(91, M), r: K(93, M), tap: K(114, M) }] },
    { name: "DaVinci edit", icon: 2, color: "#ff8c28", app: "com.blackmagic-design.DaVinciResolve", modes: [
      { name: "FRAME", l: K(LEFT), r: K(RIGHT), tap: K(SPACE) },
      { name: "ZOOM", l: K(45, M), r: K(61, M), tap: K(122, SH) },
      { name: "EDIT", l: K(UP), r: K(DOWN), tap: K(98, M) },
      { name: "JKL", l: K(106), r: K(108), tap: K(107) }] },
    { name: "Premiere", icon: 14, color: "#9999ff", app: "com.adobe.PremierePro", modes: [
      { name: "FRAME", l: K(LEFT), r: K(RIGHT), tap: K(SPACE) },
      { name: "ZOOM", l: K(45), r: K(61), tap: K(92) },
      { name: "EDIT", l: K(UP), r: K(DOWN), tap: K(107, M) },
      { name: "JKL", l: K(106), r: K(108), tap: K(107) }] },
    { name: "Photoshop", icon: 6, color: "#31a8ff", app: "com.adobe.Photoshop", modes: [
      { name: "BRUSH", l: K(91), r: K(93), tap: K(120) },
      { name: "ZOOM", l: K(45, M), r: K(61, M), tap: K(48, M) },
      { name: "HISTORY", l: K(122, M), r: K(122, M | SH), tap: K(115, M) },
      { name: "LAYER", l: K(91, AL), r: K(93, AL), tap: K(106, M) }] },
    { name: "Lightroom", icon: 7, color: "#40e0d0", app: "com.adobe.LightroomClassic", modes: [
      { name: "ADJUST", l: K(0xDE), r: K(0xDF), tap: K(92) },
      { name: "SLIDER", l: K(44), r: K(46), tap: K(92) },
      { name: "PHOTO", l: K(LEFT, M), r: K(RIGHT, M), tap: K(112) },
      { name: "RATING", l: K(48), r: K(53), tap: K(117) }] },
    { name: "Figma", icon: 16, color: "#f24e1e", app: "com.figma.Desktop", modes: [
      { name: "ZOOM", l: K(45, M), r: K(61, M), tap: K(49, SH) },
      { name: "LAYER", l: K(TAB, SH), r: K(TAB), tap: K(103, M | AL) },
      { name: "HISTORY", l: K(122, M), r: K(122, M | SH), tap: K(100, M) }] },
    { name: "VS Code", icon: 3, color: "#007acc", app: "com.microsoft.VSCode", modes: [
      { name: "TABS", l: K(PGUP, M), r: K(PGDN, M), tap: K(112, M | SH) },
      { name: "LINES", l: K(UP, AL), r: K(DOWN, AL), tap: K(47, M) },
      { name: "ZOOM", l: K(45, M), r: K(61, M), tap: K(98, M) },
      { name: "HISTORY", l: K(122, M), r: K(122, M | SH), tap: K(115, M) }] },
    // Dla programistow (VS Code, Cursor, Windsurf): domyslne skroty VS Code; komendy bez skrotu przez palete (Cmd/Ctrl+Shift+P + tekst + Enter)
    { name: "VS Code DEV", icon: 24, color: "#007acc", app: "com.microsoft.VSCode", texts: ["Run Test Task", "Run Without Debugging"], modes: [
      { name: "BUILD", l: K(F8, SH), r: K(F8), tap: K(98, M | SH) },
      { name: "TEST", l: K(F8, SH), r: K(F8), tap: PAL(0) },
      { name: "DEBUG", l: K(F11, SH), r: K(F10), tap: K(F5) },
      { name: "RUN", l: K(F5, SH), r: K(F5, M | SH), tap: PAL(1) }] },
    { name: "Git", icon: 9, color: "#f05033", app: "", texts: ["Git: Stage All Changes", "Git: Push"], modes: [
      { name: "STAGE", l: K(F5, SH | AL), r: K(F5, AL), tap: PAL(0) },
      { name: "COMMIT", l: K(103, 8 | SH), r: K(103, 8 | SH), tap: K(ENTER, M) },
      { name: "PUSH", tap: PAL(1) }] },
    // CamBam (CAM do frezarek CNC, Windows): zawsze Ctrl (8), PgUp/PgDn zoom, strzalki pan, Home reset widoku
    { name: "CamBam (CNC)", icon: 18, color: "#f5a623", app: "CamBam", modes: [
      { name: "ZOOM", l: K(PGUP), r: K(PGDN), tap: K(0xD2) },
      { name: "PAN X", l: K(LEFT), r: K(RIGHT), tap: K(0xD2) },
      { name: "PAN Y", l: K(DOWN), r: K(UP), tap: K(0xD2) },
      { name: "CAM", l: K(122, 8), r: K(121, 8), tap: K(116, 8) }] },
    { name: "Signature", icon: 19, color: "#518751", app: "", texts: ["Best regards,", "Your name"], modes: [
      { name: "TYPE", l: [[6, 0, 0]], r: [[6, 0, 0], [1, 0, 0xB0], [6, 0, 1]], tap: [[6, 0, 0], [1, 0, 0xB0], [6, 0, 1]] }] },
  ];
  // KeyboardEvent.code -> kod klawisza Arduino USBHIDKeyboard
  const KEYMAP = (() => {
    const m = {};
    for (let i = 0; i < 26; i++) m["Key" + String.fromCharCode(65 + i)] = 97 + i;
    for (let i = 0; i < 10; i++) m["Digit" + i] = 48 + i;
    Object.assign(m, { Minus: 45, Equal: 61, BracketLeft: 91, BracketRight: 93, Backslash: 92, Semicolon: 59, Quote: 39, Comma: 44,
      Period: 46, Slash: 47, Backquote: 96, Space: 32, Enter: 0xB0, NumpadEnter: 0xE0, Escape: 0xB1, Backspace: 0xB2, Tab: 0xB3,
      Insert: 0xD1, Delete: 0xD4, Home: 0xD2, End: 0xD5, PageUp: 0xD3, PageDown: 0xD6, ArrowUp: 0xDA, ArrowDown: 0xD9,
      ArrowLeft: 0xD8, ArrowRight: 0xD7, NumpadAdd: 0xDF, NumpadSubtract: 0xDE, NumpadMultiply: 0xDD, NumpadDivide: 0xDC,
      NumpadDecimal: 0xEB, Numpad0: 0xEA });
    for (let i = 1; i <= 9; i++) m["Numpad" + i] = 0xE0 + i;
    for (let i = 1; i <= 12; i++) m["F" + i] = 0xC1 + i;
    for (let i = 13; i <= 24; i++) m["F" + i] = 0xF0 + (i - 13);
    return m;
  })();
  const KEYNAME = Object.fromEntries(Object.entries(KEYMAP).map(([k, v]) => [v, k.replace("Arrow", "").replace("Numpad", "Num ")]));
  const MODS = [[1, "Ctrl/Cmd"], [8, "Ctrl"], [16, "Win/Cmd"], [4, "Alt/Opt"], [2, "Shift"]];

  const CSS = `
  :host { all: initial; display: block; font: 15px/1.45 -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif; }
  .wrap { --acc: #518751; --acc2: #3f6d3f; --accbg: #eaf3ea; --accdk: #cfe4cf;
          --bg: #ffffff; --panel: #ffffff; --panel2: #f5f6f5; --line: #e2e5e2; --text: #1d1f1d; --muted: #6b716b; --err: #c8372f; --ok: #3f7d3f;
          background: var(--bg); color: var(--text); padding: 4px 0 70px; position: relative; }
  .wrap.dark { --acc: #5a9a5a; --acc2: #8fca8f; --accbg: #1f2d1f; --accdk: #1d3a1d;
          --bg: #0d0d0f; --panel: #17171a; --panel2: #1f1f23; --line: #2c2c31; --text: #ececef; --muted: #9a9aa3; --err: #ff6b62; --ok: #8fca8f; }
  * { box-sizing: border-box; }
  .top { display: flex; align-items: center; gap: 14px; padding: 14px 4px 18px; flex-wrap: wrap; }
  .logo { width: 34px; height: 34px; border-radius: 50%; border: 3px solid var(--acc); box-shadow: 0 0 0 3px var(--accdk) inset; flex: none; }
  h1 { font-size: 20px; margin: 0; } .sub { color: var(--muted); font-size: 13px; }
  .grow { flex: 1; }
  .status { font-size: 13px; color: var(--muted); } .status.ok { color: var(--ok); } .status.err { color: var(--err); }
  section { background: var(--panel); border: 1px solid var(--line); border-radius: 14px; padding: 18px 20px; margin-bottom: 16px; }
  h2 { font-size: 16px; margin: 0 0 4px; }
  p.hint { color: var(--muted); margin: 0 0 14px; font-size: 13px; }
  button, a.btn { background: var(--acc); color: #fff; border: 0; border-radius: 10px; padding: 9px 16px; font-family: inherit; font-weight: 600; font-size: 14px; line-height: 1.2; cursor: pointer; text-decoration: none; display: inline-block; }
  button.ghost { background: transparent; color: var(--text); border: 1px solid var(--line); }
  button.small { padding: 5px 10px; font-size: 12px; border-radius: 8px; }
  button:disabled { opacity: .45; cursor: default; }
  .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 12px 18px; }
  label.field { display: flex; flex-direction: column; gap: 5px; font-size: 13px; color: var(--muted); }
  input, select { background: var(--panel2); color: var(--text); border: 1px solid var(--line); border-radius: 8px; padding: 7px 9px; font-family: inherit; font-size: 14px; min-width: 0; }
  input[type=color] { padding: 2px; height: 34px; width: 52px; }
  input[type=range] { padding: 0; accent-color: var(--acc); }
  input[type=checkbox] { width: 18px; height: 18px; accent-color: var(--acc); flex: none; margin: 0; }
  .switch { display: flex; align-items: center; gap: 9px; font-size: 14px; color: var(--text); }
  .row { display: flex; gap: 10px; align-items: center; flex-wrap: wrap; }
  .apps { display: grid; grid-template-columns: repeat(auto-fill, minmax(160px, 1fr)); gap: 8px; }
  .app { display: flex; align-items: center; gap: 8px; padding: 8px 10px; background: var(--panel2); border: 1px solid var(--line); border-radius: 10px; font-size: 14px; }
  .app small { color: var(--muted); margin-left: auto; font-size: 11px; }
  .lay { display: grid; grid-template-columns: repeat(auto-fill, minmax(230px, 1fr)); gap: 12px; }
  .pg { background: var(--panel2); border: 1px solid var(--line); border-radius: 12px; padding: 10px; display: flex; flex-direction: column; gap: 8px; min-height: 120px; transition: border-color .12s, background .12s; }
  .pg.over, .pg.target { border-color: var(--acc); background: var(--accbg); }
  .pg.target { cursor: copy; }
  .pghead { display: flex; gap: 4px; align-items: center; }
  .pghead input { flex: 1; font-weight: 700; letter-spacing: .5px; text-transform: uppercase; padding: 5px 7px; font-size: 13px; background: var(--panel); }
  .pghead button { padding: 3px 7px; font-size: 12px; }
  .pgcount { font-size: 11px; color: var(--muted); flex: none; min-width: 26px; text-align: right; }
  .chips { display: flex; flex-wrap: wrap; gap: 6px; align-content: flex-start; flex: 1; }
  .chip { display: inline-flex; align-items: center; gap: 6px; padding: 6px 10px; border-radius: 999px; background: var(--panel); border: 1px solid var(--line); font-size: 13px; cursor: grab; user-select: none; }
  .chip:hover { border-color: var(--acc); }
  .chip.sel { outline: 2px solid var(--acc); background: var(--accbg); }
  .chip.drag { opacity: .4; }
  .chip.fixed { cursor: grab; font-weight: 600; }
  .chip i { width: 8px; height: 8px; border-radius: 50%; background: var(--acc); flex: none; }
  .pg.tray { grid-column: 1 / -1; min-height: 0; border-style: dashed; }
  .pgempty { color: var(--muted); font-size: 12px; }
  .prof { border: 1px solid var(--line); border-radius: 12px; padding: 14px; margin-top: 12px; background: var(--panel2); }
  .prof.off { opacity: .6; }
  .head { display: flex; gap: 12px; align-items: end; flex-wrap: wrap; }
  .modes { margin-top: 8px; display: flex; flex-direction: column; gap: 8px; }
  .mode, .colhead { display: grid; grid-template-columns: 120px minmax(0, 1fr) minmax(0, 1fr) 28px; gap: 8px; align-items: center; }
  .colhead { color: var(--muted); font-size: 12px; margin-top: 12px; }
  .act { min-width: 0; display: flex; gap: 6px; align-items: center; background: var(--panel); border: 1px solid var(--line); border-radius: 8px; padding: 4px 6px; min-height: 36px; }
  .act select { padding: 4px 6px; font-size: 13px; }
  .rec { flex: 1; text-align: center; font: 12px ui-monospace, Menlo, monospace; padding: 5px 6px; border-radius: 6px; background: var(--accbg); cursor: pointer; color: var(--acc2); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .rec.listening { outline: 2px solid var(--acc); color: var(--text); }
  .act input[type=number] { width: 64px; }
  .muted { color: var(--muted); font-size: 13px; }
  .modecard { border: 1px solid var(--line); border-radius: 10px; padding: 10px; margin-top: 10px; background: var(--panel); }
  .actgrid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; margin-top: 8px; }
  .actlabel { font-size: 12px; color: var(--muted); margin-bottom: 4px; }
  .seq { display: flex; flex-direction: column; gap: 5px; }
  label.btn.ghost { background: transparent; color: var(--text); border: 1px solid var(--line); }
  label.btn.small { padding: 5px 10px; font-size: 12px; border-radius: 8px; }
  @media (max-width: 760px) { .actgrid { grid-template-columns: 1fr; } }
  ol { margin: 6px 0 12px; padding-left: 20px; color: var(--muted); font-size: 14px; } li { margin: 4px 0; }
  .savebar { position: sticky; bottom: 12px; margin-left: auto; width: max-content; max-width: 100%; display: flex; gap: 10px; align-items: center;
             background: var(--panel); border: 1px solid var(--line); padding: 10px 12px; border-radius: 14px; box-shadow: 0 8px 30px rgba(0,0,0,.18); z-index: 3; }
  .warnbox { background: #fff7e6; color: #5a4200; border-color: #f0d9a0; }
  .dark .warnbox { background: #2b2410; color: #ffd98a; border-color: #4a3d16; }
  .hidden { display: none !important; }
  @media (max-width: 760px) { .mode { grid-template-columns: 1fr; } .colhead { display: none; } .mode > button { justify-self: end; } }
  .wrap { overflow-x: hidden; }
  `;

  class DialFtConfigurator extends HTMLElement {
    connectedCallback() {
      if (this._init) return;
      this._init = true;
      const lang = (this.getAttribute("lang") || "auto").toLowerCase();
      const pageLang = (document.documentElement.lang || navigator.language || "en").toLowerCase();
      this.L = I18N[lang === "pl" || lang === "en" ? lang : (pageLang.startsWith("pl") || /[/?=]pl([/&#]|$)/.test(location.href) ? "pl" : "en")];
      this.port = null; this.writer = null; this.reader = null; this.rxBuf = ""; this.waiters = [];
      this.cfg = null; this.original = null;
      this.root = this.attachShadow({ mode: "open" });
      this.render0();
    }
    $(id) { return this.root.getElementById(id); }
    t(k) { return this.L[k]; }

    // ------------------------------------------------------------ szkielet
    render0() {
      const L = this.L, a = n => this.getAttribute(n);
      // przegladarka trzyma pliki z jsDelivr do 7 dni: manifest z parametrem godzinowym, zeby aktualizacja widziala nowa wersje
      const bust = u => u ? u + (u.includes("?") ? "&" : "?") + "h=" + Math.floor(Date.now() / 36e5) : u;
      const manifest = bust(a("manifest")), helper = a("helper"), gpl = a("guide-pl"), gen = a("guide-en");
      // instalatory: z folderu, w ktorym lezy plik z atrybutu "helper" (stary embed wskazuje ...-mac.zip - dziala bez zmian)
      // jsDelivr nie podaje plikow .exe (403) i ma limit 20 MB - instalatory pobieramy prosto z GitHuba
      const hdir = helper ? helper.slice(0, helper.lastIndexOf("/") + 1)
        .replace(/^https:\/\/cdn\.jsdelivr\.net\/gh\/([^/]+)\/([^/@]+)@([^/]+)\//, "https://raw.githubusercontent.com/$1/$2/$3/") : "";
      const helperMac = hdir && /-mac\.zip$/.test(helper) ? hdir + "DIAL-FT-Helper.dmg" : helper;
      const helperWin = a("helper-win") || (hdir ? hdir + "DIAL-FT-Helper-Setup.exe" : "");
      const helperLinux = a("helper-linux") || (hdir ? hdir + "DIAL-FT-Helper-linux.deb" : "");
      const helperLinuxZip = hdir ? hdir + "DIAL-FT-Helper-linux.zip" : "";
      this.root.innerHTML = `<style>${CSS}</style>
      <div class="wrap ${a("theme") === "dark" ? "dark" : ""}">
        <div class="top"><div class="logo"></div><div><h1>${L.title}</h1><div class="sub">${L.sub}</div></div>
          <div class="grow"></div><span id="status" class="status">${L.notConnected}</span><button id="connect">${L.connect}</button></div>
        <section id="updbanner" class="warnbox hidden"><p style="margin:0"><b id="updtxt"></b> <button id="updgo">${L.updGo}</button></p><p class="hint" style="margin:6px 0 0;color:inherit">${L.updHow}</p></section>
        <section id="news" class="hidden"><h2>${L.newsT}</h2><ul id="newslist" style="margin:6px 0 10px;padding-left:20px"></ul><button id="newsok" class="ghost small">${L.newsOk}</button></section>
        <section id="nosupport" class="warnbox hidden"><h2>${L.noSupportT}</h2><p class="hint" style="color:inherit">${L.noSupport}</p></section>
        <section id="intro"><h2>${L.introT}</h2><p class="hint">${L.intro}</p></section>
        <div id="ui" class="hidden">
          <section><h2>${L.general}</h2><p class="hint">${L.firmware}: <b id="fw">-</b></p>
            <div class="grid">
              <label class="field">${L.theme}<select id="s_theme"></select></label>
              <label class="field">${L.computer}<select id="s_host"><option value="0">${L.winOpt}</option><option value="1">${L.macOpt}</option><option value="2">${L.iosOpt}</option><option value="3">${L.andOpt}</option></select></label>
              <label class="field">${L.bri}<span><input id="s_bri" type="range" min="10" max="100" step="5"> <span id="s_bri_v" class="muted"></span></span></label>
              <label class="field">${L.rgb}<select id="s_rgbMode"></select></label>
              <label class="field">${L.rgbBri}<span><input id="s_rgbBri" type="range" min="10" max="100" step="5"> <span id="s_rgbBri_v" class="muted"></span></span></label>
              <label class="field">${L.focus}<input id="s_focus" type="number" min="5" max="90" step="5"></label>
              <label class="field">${L.brk}<input id="s_break" type="number" min="1" max="60"></label>
            </div>
            <div class="row" style="margin-top:14px;gap:22px">
              <label class="switch"><input id="s_autoSwitch" type="checkbox">${L.auto}</label>
              <label class="switch"><input id="s_clock" type="checkbox">${L.clock}</label>
              <label class="switch"><input id="s_standup" type="checkbox">${L.standup}</label>
              <label class="switch" id="s_pcSound_w"><input id="s_pcSound" type="checkbox">${L.pcSound}</label>
              <label class="switch"><input id="s_scrollInv" type="checkbox">${L.inv}</label>
            </div>
            <div id="clockSec" class="hidden" style="margin-top:16px"><b>${L.clkT}</b><p class="hint">${L.clkHint}</p>
              <div class="grid">
                <label class="field">${L.wxCity}<span style="display:flex;gap:6px"><input id="s_wxQ" type="text" maxlength="60" placeholder="${L.wxPh}" style="flex:1;min-width:0"><button id="s_wxGo" class="ghost small">${L.wxGo}</button></span></label>
                <label class="field">${L.wxUnit}<select id="s_wxF"><option value="0">°C</option><option value="1">°F</option></select></label>
                <label class="field">${L.meet}<select id="s_meet"><option value="0">${L.meet0}</option><option value="1">${L.meet1}</option><option value="5">${L.meetN.replace("#", 5)}</option><option value="10">${L.meetN.replace("#", 10)}</option><option value="15">${L.meetN.replace("#", 15)}</option></select></label>
              </div>
              <button id="s_wxGeo" class="ghost small" style="margin-top:8px">${L.wxGeo}</button>
              <div id="s_wxList" class="row" style="margin-top:8px;gap:6px;flex-wrap:wrap"></div>
              <p class="hint" style="margin:8px 0 0"><span id="s_wxNow"></span> <button id="s_wxOff" class="ghost small hidden">${L.wxOff}</button></p>
              <p class="hint" style="margin:8px 0 12px">${L.meetHint}</p>
              <label class="switch"><input id="s_xmas" type="checkbox">${L.xmas}</label>
              <p class="hint" style="margin:10px 0 0;font-size:11px">${L.wxSrc}: <a href="https://www.met.no/en" target="_blank" rel="noopener" style="color:inherit">MET Norway</a> (CC BY 4.0), © <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener" style="color:inherit">OpenStreetMap</a></p>
            </div>
            <div id="pomoKeys" class="hidden" style="margin-top:16px"><b>${L.pomoKeysT}</b><p class="hint">${L.pomoKeysHint}</p>
              <div class="field">${L.pomoOn}<div id="s_pomoOn"></div></div>
              <div class="field" style="margin-top:8px">${L.pomoOff}<div id="s_pomoOff"></div></div>
            </div></section>
          <section id="midisec" class="hidden"><h2>${L.midiT}</h2><p class="hint">${L.midiHint}</p>
            <div class="grid">
              <label class="field">${L.midiCh}<input id="m_midiCh" type="number" min="1" max="16"></label>
              <label class="field">${L.midiCcA}<input id="m_midiCcA" type="number" min="0" max="127"></label>
              <label class="field">${L.midiCcB}<input id="m_midiCcB" type="number" min="0" max="127"></label>
              <label class="field">${L.midiMode}<select id="m_midiRel"><option value="0">${L.midiAbs}</option><option value="1">${L.midiRelO}</option></select></label>
              <label class="field">${L.midiClick}<select id="m_midiClickNote"><option value="1">${L.midiClickNote}</option><option value="0">${L.midiClickCc}</option></select></label>
              <label class="field">${L.midiNote}<input id="m_midiNote" type="number" min="0" max="127"></label>
              <label class="field">${L.midiSens}<select id="m_midiSens"><option value="0">LOW</option><option value="1">MEDIUM</option><option value="2">HIGH</option></select></label>
            </div></section>
          <section><h2 id="homeT">${L.home}</h2><p class="hint" id="homeHint">${L.homeHint}</p><div id="apps"></div></section>
          <section><h2>${L.profiles}</h2><p class="hint">${L.profilesHint} <span id="seqhint"></span></p>
            <div class="row"><button id="exportp" class="small ghost">${L.exportB}</button>
              <label class="btn small ghost" style="cursor:pointer">${L.importB}<input id="importp" type="file" accept=".json,application/json" class="hidden"></label>
              <span id="macronote" class="muted hidden">${L.macroNote}</span></div>
            <div id="profiles"></div></section>
          <section><h2>${L.clockT}</h2><p class="hint">${L.clockHint}</p><button id="synctime" class="ghost">${L.setClock}</button> <span id="timeinfo" class="muted"></span></section>
          <div id="savebar" class="savebar"><span id="dirty" class="muted"></span><button id="revert" class="ghost">${L.undo}</button><button id="save">${L.save}</button></div>
        </div>
        ${manifest ? `<section id="updsec"><h2>${L.updT}</h2><p class="hint">${L.updHint}</p><ol><li>${L.upd1}<svg viewBox="0 0 220 150" width="220" height="150" role="img" aria-label="BOOT" style="display:block;margin:6px 0 4px"><circle cx="110" cy="80" r="66" fill="#2b2b2b" stroke="#888" stroke-width="2"/><text x="110" y="40" text-anchor="middle" fill="#d9c7a3" font-size="11" font-family="sans-serif" font-weight="700">DIAL FT</text><text x="62" y="86" text-anchor="middle" fill="#d9c7a3" font-size="13" font-family="sans-serif">CE</text><circle cx="101" cy="62" r="4.5" fill="#000" stroke="#e8542f" stroke-width="2.5"/><circle cx="119" cy="62" r="4" fill="#000" stroke="#777" stroke-width="1"/><path d="M97 58 L46 22" stroke="#e8542f" stroke-width="2" fill="none"/><path d="M47 30 L44 21 L54 21" stroke="#e8542f" stroke-width="2" fill="none"/><text x="6" y="18" fill="#e8542f" font-size="12" font-family="sans-serif" font-weight="700">BOOT</text><text x="110" y="128" text-anchor="middle" fill="#bbb" font-size="8" font-family="sans-serif">S/N ...</text></svg></li><li>${L.upd2}</li><li>${L.upd3}</li></ol>
          <div class="row">
          <esp-web-install-button id="ewt" manifest="${manifest}"><button slot="activate">${L.install}</button><span slot="unsupported" class="muted">${L.noSupport}</span></esp-web-install-button>
          <span id="fwinfo" class="muted"></span></div></section>` : ""}
        ${helper ? `<section id="helpersec"><h2>${L.helperT}</h2><p class="hint">${L.helperHint}</p><p class="hint"><b>${L.helperNew}</b></p><div class="row">
          <a class="btn" href="${helperMac}">${L.download}</a>
          ${helperWin ? `<a class="btn" href="${helperWin}">${L.downloadWin}</a>` : ""}
          ${helperLinux ? `<a class="btn" href="${helperLinux}">${L.downloadLinux}</a>` : ""}</div>
          <p class="hint">${L.helperHow}${helperLinuxZip ? ` <a href="${helperLinuxZip}">${L.linuxOther}</a>` : ""}</p></section>` : ""}
        ${gpl || gen ? `<section><h2>${L.guideT}</h2><p class="hint">${L.guideHint}</p><div class="row">
          ${gpl ? `<a class="btn" href="${gpl}" target="_blank" rel="noopener">Polski (PDF)</a>` : ""}${gen ? `<a class="btn" href="${gen}" target="_blank" rel="noopener">English (PDF)</a>` : ""}</div></section>` : ""}
      </div>`;
      const supported = "serial" in navigator;
      if (!supported) { this.$("nosupport").classList.remove("hidden"); this.$("connect").disabled = true; if (this.$("prepare")) this.$("prepare").disabled = true; }
      this.$("connect").addEventListener("click", () => this.connect());
      this.$("save").addEventListener("click", () => this.save());
      this.$("revert").addEventListener("click", () => { this.cfg = JSON.parse(this.original); this.render(); this.markDirty(); });
      this.$("synctime").addEventListener("click", () => this.port && this.syncTime());
      this.$("exportp").addEventListener("click", () => this.cfg && this.exportProfiles());
      this.$("importp").addEventListener("change", e => { if (this.cfg && e.target.files[0]) this.importProfiles(e.target.files[0]); e.target.value = ""; });
      this.bindSettings();
      if (manifest) {
        if (!customElements.get("esp-web-install-button")) { const s = document.createElement("script"); s.type = "module"; s.src = ESP_WEB_TOOLS; document.head.appendChild(s); }
        // ESP Web Tools: NIGDY nie kasuj DIAL-a (kasowanie usuwa licencje, numer seryjny i profile) i nie pokazuj
        // klientowi okna "Erase device". _startInstall(erase) zawsze z false, a ekran ASK_ERASE jest od razu pomijany.
        // Manifest ma new_install_prompt_erase: true jako zabezpieczenie (bez tej latki instalator tylko zapyta).
        customElements.whenDefined("ewt-install-dialog").then(() => {
          const P = customElements.get("ewt-install-dialog").prototype;
          if (P.__dialftNoErase) return;
          P.__dialftNoErase = true;
          const start = P._startInstall;
          P._startInstall = function () { return start.call(this, false); };
          const upd = P.updated;
          P.updated = function (ch) { if (upd) upd.call(this, ch); if (this._state === "ASK_ERASE") this._startInstall(false); };
        });
        this.$("ewt").addEventListener("click", () => this.freePorts(), true);   // instalator otwiera port sam - wszystkie nasze porty musza byc zamkniete
        fetch(manifest).then(r => r.json()).then(m => { this.fwLatest = m.version; this.$("fwinfo").textContent = L.available + " " + m.version; this.updBanner(); }).catch(() => {});
        this.$("updgo").addEventListener("click", () => this.$("updsec").scrollIntoView({ behavior: "smooth" }));
      }
      this.showNews();
      if (this.hasAttribute("demo")) this.loadDemo();
    }
    showNews() {
      const KEY = "dialft_news_seen", L = this.L, lang = L === I18N.pl ? "pl" : "en";
      let seen = ""; try { seen = localStorage.getItem(KEY) || ""; } catch (e) {}
      const cut = new Date(Date.now() - 60 * 864e5).toISOString().slice(0, 10);
      const items = NEWS.filter(n => n.d > seen && n.d >= cut);
      if (!items.length) return;
      this.$("newslist").innerHTML = items.map(n => `<li style="margin-bottom:4px"><span class="muted">${n.d}</span> ${n[lang]}${n.go && this.$(n.go) ? ` <button class="ghost small" data-go="${n.go}">${L.newsGo}</button>` : ""}</li>`).join("");
      this.$("newslist").querySelectorAll("[data-go]").forEach(b => b.addEventListener("click", () => this.$(b.dataset.go).scrollIntoView({ behavior: "smooth" })));
      this.$("news").classList.remove("hidden");
      this.$("newsok").addEventListener("click", () => { try { localStorage.setItem(KEY, NEWS[0].d); } catch (e) {} this.$("news").classList.add("hidden"); });
    }
    setStatus(txt, cls = "") { const s = this.$("status"); s.textContent = txt; s.className = "status " + cls; }

    // ------------------------------------------------------------ USB
    async connect() {
      if (this.port) { await this.disconnect(); return; }
      const L = this.L;
      try {
        this.port = await navigator.serial.requestPort({ filters: [{ usbVendorId: 0x303a }] });
        await this.port.open({ baudRate: 115200 });
        await this.port.setSignals({ dataTerminalReady: true, requestToSend: false });
        this.writer = this.port.writable.getWriter();
        this.readLoop();
        this.setStatus(L.connecting);
        const hello = await this.request("HELLO", l => l.startsWith("DIAL FT"), 2000);
        if (!hello) throw new Error(L.notDial);
        await this.syncTime();
        await this.load();
        this.$("connect").textContent = L.disconnect;
        this.setStatus(L.connected, "ok");
      } catch (e) {
        console.error(e);
        if (e && e.name === "NotFoundError") { this.setStatus(L.notConnected); await this.disconnect(true); return; }
        this.setStatus(e.message && e.message.length < 90 ? e.message : L.failed, "err");
        await this.disconnect(true);
      }
    }
    async disconnect(keepStatus) {
      // port zerowany NAJPIERW: inaczej readLoop po cancel() bierze nowy reader i port zostaje otwarty
      // ("The port is already open" przy aktualizacji)
      const p = this.port; this.port = null;
      try { if (this.reader) await this.reader.cancel(); } catch (e) {}
      try { if (this.writer) this.writer.releaseLock(); } catch (e) {}
      for (let i = 0; p && i < 10; i++) {
        try { await p.close(); break; } catch (e) { if (!p.readable && !p.writable) break; await new Promise(r => setTimeout(r, 50)); }
      }
      this.reader = this.writer = null;
      this.$("connect").textContent = this.L.connect;
      if (!keepStatus) this.setStatus(this.L.notConnected);
    }
    async readLoop() {
      const dec = new TextDecoder();
      while (this.port && this.port.readable) {
        this.reader = this.port.readable.getReader();
        try {
          for (;;) {
            const { value, done } = await this.reader.read();
            if (done) break;
            this.rxBuf += dec.decode(value);
            let i;
            while ((i = this.rxBuf.indexOf("\n")) >= 0) {
              const line = this.rxBuf.slice(0, i).replace(/\r$/, "");
              this.rxBuf = this.rxBuf.slice(i + 1);
              for (const w of this.waiters.slice()) if (w.match(line)) { this.waiters.splice(this.waiters.indexOf(w), 1); w.resolve(line); }
            }
          }
        } catch (e) { break; } finally { try { this.reader.releaseLock(); } catch (e) {} }
      }
      if (this.port) { const p = this.port; this.port = null; try { await p.close(); } catch (e) {} this.setStatus(this.L.lost, "err"); this.$("connect").textContent = this.L.connect; }
    }
    send(line) { return this.writer.write(new TextEncoder().encode(line + "\n")); }
    request(line, match, timeout = 3000) {
      return new Promise(async resolve => {
        const w = { match, resolve };
        this.waiters.push(w);
        setTimeout(() => { const i = this.waiters.indexOf(w); if (i >= 0) { this.waiters.splice(i, 1); resolve(null); } }, timeout);
        await this.send(line);
      });
    }
    async syncTime() {
      const now = new Date();
      await this.send(`TIME ${Math.floor(now.getTime() / 1000)} ${-now.getTimezoneOffset()}`);
      this.$("timeinfo").textContent = this.L.clockSet + " " + now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    }

    // ------------------------------------------------------------ dane
    normalize(c) {   // jednolity format (makra) niezaleznie od wersji firmware; puste sloty dostaja domyslne pola
      this.v2 = (c.cfgv || 1) >= 2;
      this.maxSteps = this.v2 ? (c.maxSteps || 6) : 1;
      const seq = v => !v ? [] : (typeof v[0] === "number" ? (v[0] ? [v.slice(0, 3)] : []) : v.filter(x => x && x[0]).map(x => x.slice(0, 3)));
      for (const p of c.custom) {
        const oldTap = seq(p.tap);
        if (!p.modes || !p.modes.length) p.modes = [{ name: "MODE" }];
        for (const m of p.modes) {
          m.l = seq(m.l); m.r = seq(m.r);
          m.tap = m.tap ? seq(m.tap) : oldTap.slice();
          m.click = seq(m.click);
        }
        delete p.tap;
        if (!p.texts) p.texts = ["", ""];
        if (!p.color) p.color = "#518751";
        if (p.icon == null) p.icon = 19;
        if (p.app == null) p.app = "";
      }
      return c;
    }
    async load() {
      const line = await this.request("CFG GET", l => l.startsWith("CFG {") || l.startsWith("CFG ERR NOT GENUINE"), 4000);
      if (!line) throw new Error(this.L.oldFw);
      if (line.startsWith("CFG ERR NOT GENUINE")) throw new Error(this.L.notGenuine);
      this.cfg = this.normalize(JSON.parse(line.slice(4)));
      this.showUi();
    }
    showUi() {
      this.original = JSON.stringify(this.cfg);
      this.render();
      this.$("intro").classList.add("hidden");
      this.$("ui").classList.remove("hidden");
      this.markDirty();
    }
    async save() {
      const c = this.cfg, L = this.L;
      const prof = p => ({ used: p.used ? 1 : 0, name: p.name, icon: p.icon, color: p.color, app: p.app, texts: p.texts,
        modes: p.modes.map(m => ({ name: m.name, l: m.l, r: m.r, tap: m.tap, click: m.click })) });
      this.$("save").disabled = true;
      const ok = r => r && r.startsWith("CFG OK");
      const ask = line => this.request(line, l => l.startsWith("CFG OK") || l.startsWith("CFG ERR"), 6000);
      let r;
      if (this.v2) {   // ustawienia, potem kazdy profil osobnym wierszem (makra sa dlugie)
        const head = { settings: c.settings };
        if (!c.layout) head.hidden = c.apps.filter(a => a.hidden).map(a => a.i);
        else if (c.layoutReset) head.layoutReset = true;
        else if (JSON.stringify(c.layout) !== JSON.stringify(JSON.parse(this.original).layout)) head.layout = c.layout.map(p => ({ name: p.name, apps: p.apps }));
        r = await ask("CFG SET " + JSON.stringify(head));
        for (let i = 0; ok(r) && i < c.custom.length; i++) r = await ask("CFG SET " + JSON.stringify({ slot: i, profile: prof(c.custom[i]) }));
      } else {         // firmware 1.2: jedna akcja na obrot, tap wspolny dla profilu
        const first = q => q.length ? q[0] : [0, 0, 0];
        r = await ask("CFG SET " + JSON.stringify({ settings: c.settings, hidden: c.apps.filter(a => a.hidden).map(a => a.i),
          custom: c.custom.map(p => ({ used: p.used ? 1 : 0, name: p.name, icon: p.icon, color: p.color, app: p.app,
            tap: first(p.modes[0].tap), modes: p.modes.map(m => ({ name: m.name, l: first(m.l), r: first(m.r) })) })) }));
      }
      if (ok(r)) { c.layoutReset = false; this.original = JSON.stringify(this.cfg); this.setStatus(L.saved, "ok"); }
      else this.setStatus(r || L.failed, "err");
      this.markDirty();
    }
    exportProfiles() {
      const data = JSON.stringify({ dialft: 2, custom: this.cfg.custom }, null, 1);
      const a = document.createElement("a");
      a.href = URL.createObjectURL(new Blob([data], { type: "application/json" }));
      a.download = "dialft-profiles.json";
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 2000);
    }
    importProfiles(file) {
      const rd = new FileReader();
      rd.onload = () => {
        try {
          const d = JSON.parse(rd.result);
          if (!d || !Array.isArray(d.custom)) throw 0;
          const n = this.cfg.custom.length;
          const tmp = this.normalize({ cfgv: this.v2 ? 2 : 1, maxSteps: this.maxSteps, custom: d.custom.slice(0, n) }).custom;
          for (let i = 0; i < n; i++) if (tmp[i]) { this.cfg.custom[i] = tmp[i]; if (this.cfg.layout) { if (tmp[i].used) this.layPlace(100 + i); else this.layRemove(100 + i); } }
          this.render(); this.markDirty();
        } catch (e) { alert(this.L.importErr); }
      };
      rd.readAsText(file);
    }
    markDirty() {
      const d = JSON.stringify(this.cfg) !== this.original;
      this.$("dirty").textContent = d ? this.L.unsaved : this.L.noChanges;
      this.$("dirty").style.color = d ? "var(--acc)" : "";
      this.$("save").disabled = !d; this.$("revert").disabled = !d;
    }

    // ------------------------------------------------------------ widok
    el(tag, attrs = {}, ...kids) {
      const e = document.createElement(tag);
      for (const [k, v] of Object.entries(attrs)) {
        if (k === "class") e.className = v; else if (k.startsWith("on")) e.addEventListener(k.slice(2), v);
        else if (["checked", "value", "disabled", "selected"].includes(k)) e[k] = v; else e.setAttribute(k, v);
      }
      for (const c of kids) if (c != null) e.append(c);
      return e;
    }
    // "DFTv1.5.1" -> [1,5,1]; nowsza wersja w manifescie = baner z aktualizacja
    verNum(v) { return String(v || "").replace(/^[^\d]*/, "").split(/[^\d]+/).filter(Boolean).map(Number); }
    verLess(a, b) { const x = this.verNum(a), y = this.verNum(b); for (let i = 0; i < Math.max(x.length, y.length); i++) { const d = (x[i] || 0) - (y[i] || 0); if (d) return d < 0; } return false; }
    updBanner() {
      const b = this.$("updbanner"); if (!b) return;
      const fw = this.cfg && this.cfg.fw, show = !!(fw && this.fwLatest && !/demo/.test(fw) && this.verLess(fw, this.fwLatest));
      b.classList.toggle("hidden", !show);
      if (show) this.$("updtxt").textContent = `${this.L.updNew} ${this.fwLatest} (${this.L.updHave} ${fw})`;
    }
    render() {
      const s = this.cfg.settings, el = this.el.bind(this), $ = this.$.bind(this);
      $("fw").textContent = this.cfg.fw;
      this.updBanner();
      $("s_theme").replaceChildren(...this.cfg.themes.map((t, i) => el("option", { value: i, selected: i === s.theme }, t)));
      $("s_rgbMode").replaceChildren(...this.cfg.rgbModes.map((t, i) => el("option", { value: i, selected: i === s.rgbMode }, t)));
      $("s_host").value = s.host;
      for (const k of ["bri", "rgbBri", "focus", "break"]) $("s_" + k).value = s[k];
      for (const k of ["autoSwitch", "clock", "standup", "scrollInv"]) $("s_" + k).checked = !!s[k];
      $("s_pcSound_w").classList.toggle("hidden", s.pcSound == null);
      $("s_pcSound").checked = !!s.pcSound;
      $("clockSec").classList.toggle("hidden", s.wxCity == null);
      if (s.wxCity != null) {
        $("s_wxF").value = s.wxF ? 1 : 0; $("s_meet").value = s.meet; $("s_xmas").checked = !!s.xmas;
        $("s_wxNow").textContent = s.wxCity ? this.L.wxNow + " " + s.wxCity : this.L.wxNone;
        $("s_wxOff").classList.toggle("hidden", !s.wxCity);
      }
      $("pomoKeys").classList.toggle("hidden", s.pomoOn == null);
      if (s.pomoOn != null) for (const k of ["pomoOn", "pomoOff"])
        $("s_" + k).replaceChildren(this.actEditor(s[k], v => { this.cfg.settings[k] = v; this.markDirty(); }, null, true));
      $("s_bri_v").textContent = s.bri + "%"; $("s_rgbBri_v").textContent = s.rgbBri + "%";
      const hasMidi = s.midiCh != null;
      $("midisec").classList.toggle("hidden", !hasMidi);
      if (hasMidi) for (const k of ["midiCh", "midiCcA", "midiCcB", "midiNote", "midiSens"]) $("m_" + k).value = s[k];
      if (hasMidi) { $("m_midiRel").value = s.midiRel ? 1 : 0; $("m_midiClickNote").value = s.midiClickNote ? 1 : 0; }
      if (this.cfg.layout) this.drawLayout();
      else {   // firmware bez ukladu pulpitow (do DFTv1.4): tylko ukrywanie ikon
        $("homeT").textContent = this.L.home; $("homeHint").textContent = this.L.homeHint;
        $("apps").replaceChildren(el("div", { class: "apps" }, ...this.cfg.apps.map(a => el("label", { class: "app" },
          el("input", { type: "checkbox", checked: !a.hidden, disabled: !!a.fixed, onchange: e => { a.hidden = e.target.checked ? 0 : 1; this.markDirty(); } }),
          a.name, el("small", {}, this.cfg.pages[a.page] || "")))));
      }
      $("profiles").replaceChildren(...this.cfg.custom.map((c, i) => this.renderProfile(c, i)));
      $("seqhint").textContent = this.v2 ? this.L.seqHint.replace("{n}", this.maxSteps) : "";
      $("macronote").classList.toggle("hidden", this.v2);
    }
    // ------------------------------------------------------------ pulpity HOME (DFTv1.5+): id wbudowanej = i, profil klienta = 100 + slot
    layAppName(id) {
      const c = this.cfg;
      if (id >= 100) { const p = c.custom[id - 100]; return (p && p.name) || this.L.profile + " " + (id - 99); }
      return (c.apps.find(a => a.i === id) || {}).name || "?";
    }
    layUsable(id) { const c = this.cfg; return id >= 100 ? !!(c.custom[id - 100] && c.custom[id - 100].used) : c.apps.some(a => a.i === id); }
    layFixed(id) { return id < 100 && !!(this.cfg.apps.find(a => a.i === id) || {}).fixed; }
    defaultLayout() {   // to samo, co firmware bez wlasnego ukladu
      const c = this.cfg, per = c.perPage || 6;
      const pages = c.pages.map(n => ({ name: n, apps: [] }));
      for (const a of c.apps) if (pages[a.page]) pages[a.page].apps.push(a.i);
      c.custom.forEach((p, k) => { const pg = pages[k < 6 ? 4 : 5]; if (p.used && pg) pg.apps.push(100 + k); });
      return pages.filter(p => p.apps.length).map(p => ({ name: p.name, apps: p.apps.slice(0, per) }));
    }
    layPlace(id) {   // nowy profil klienta: na ostatni pulpit z wolnym miejscem albo na nowy pulpit
      const c = this.cfg, per = c.perPage || 6;
      if (!c.layout || c.layout.some(p => p.apps.includes(id))) return;
      let pg = [...c.layout].reverse().find(p => p.apps.length < per);
      if (!pg && c.layout.length < (c.maxPages || 6)) { pg = { name: "CUSTOM", apps: [] }; c.layout.push(pg); }
      if (pg) { pg.apps.push(id); c.layoutReset = false; }
    }
    layProfile(i) {   // profil klienta wlaczony -> ikona na pulpit, wylaczony -> znika z ukladu
      if (!this.cfg.layout) return;
      if (this.cfg.custom[i].used) this.layPlace(100 + i); else this.layRemove(100 + i);
      this.drawLayout();
    }
    layRemove(id) { if (this.cfg.layout) for (const p of this.cfg.layout) { const k = p.apps.indexOf(id); if (k >= 0) p.apps.splice(k, 1); } }
    drawLayout() {
      const L = this.L, el = this.el.bind(this), c = this.cfg, per = c.perPage || 6, maxP = c.maxPages || 6;
      this.$("homeT").textContent = L.homeLay;
      this.$("homeHint").textContent = L.layHint.replace("{p}", maxP).replace("{n}", per);
      const changed = () => { c.layoutReset = false; this.markDirty(); this.drawLayout(); };
      // przeniesienie: to = indeks pulpitu albo -1 (Ukryte), at = pozycja wsrod widocznych ikon pulpitu
      const moveTo = (id, to, at, node) => {
        const blocked = msg => { this.laySel = null; this.drawLayout(); this.setStatus(msg, "err"); };
        if (to < 0 && this.layFixed(id)) return blocked(L.fixedApp);
        const dst = to >= 0 ? c.layout[to] : null;
        if (dst && !dst.apps.includes(id) && dst.apps.length >= per) return blocked(L.pageFull.replace("{n}", per));
        if (dst) { const k = dst.apps.indexOf(id); if (k >= 0 && at != null && at > k) at--; }
        this.layRemove(id);
        if (dst) dst.apps.splice(at == null ? dst.apps.length : Math.min(at, dst.apps.length), 0, id);
        this.laySel = null;
        changed();
      };
      const chip = (id, to, idx) => {
        const cust = id >= 100 ? c.custom[id - 100] : null;
        const n = el("span", { class: "chip" + (this.layFixed(id) ? " fixed" : "") + (this.laySel === id ? " sel" : ""), draggable: "true" },
          cust ? el("i", { style: "background:" + (cust.color || "var(--acc)") }) : null, this.layAppName(id));
        n.addEventListener("dragstart", e => { e.dataTransfer.setData("text/plain", String(id)); e.dataTransfer.effectAllowed = "move"; n.classList.add("drag"); });
        n.addEventListener("dragend", () => n.classList.remove("drag"));
        n.addEventListener("drop", e => { e.preventDefault(); e.stopPropagation(); n.closest(".pg").classList.remove("over");
          const d = +e.dataTransfer.getData("text/plain"); if (d !== id) moveTo(d, to, idx, n.closest(".pg")); });
        n.addEventListener("click", e => {
          e.stopPropagation();
          if (this.laySel == null || this.laySel === id) { this.laySel = this.laySel === id ? null : id; this.drawLayout(); }
          else moveTo(this.laySel, to, idx, n.closest(".pg"));
        });
        return n;
      };
      const zone = (cls, to, head, ids, emptyText) => {
        const z = el("div", { class: "pg " + cls + (this.laySel != null ? " target" : "") }, head);
        const list = el("div", { class: "chips" }, ...ids.map((id, k) => chip(id, to, k)));
        if (!ids.length) list.append(el("span", { class: "pgempty" }, emptyText));
        z.append(list);
        z.addEventListener("dragover", e => { e.preventDefault(); z.classList.add("over"); });
        z.addEventListener("dragleave", e => { if (!z.contains(e.relatedTarget)) z.classList.remove("over"); });
        z.addEventListener("drop", e => { e.preventDefault(); z.classList.remove("over"); moveTo(+e.dataTransfer.getData("text/plain"), to, null, z); });
        z.addEventListener("click", () => { if (this.laySel != null) moveTo(this.laySel, to, null, z); });
        return z;
      };
      const board = el("div", { class: "lay" });
      c.layout.forEach((p, k) => {
        const ids = p.apps.filter(id => this.layUsable(id));
        const name = el("input", { value: p.name, maxlength: 12, onclick: e => e.stopPropagation(), oninput: e => {
          const v = e.target.value.toUpperCase().normalize("NFKD").replace(/[^\x20-\x7e]/g, "").slice(0, 12);
          if (v !== e.target.value) e.target.value = v;
          p.name = v; c.layoutReset = false; this.markDirty();
        } });
        const btn = (txt, title, fn, dis) => el("button", { class: "small ghost", title, disabled: !!dis, onclick: e => { e.stopPropagation(); fn(); } }, txt);
        const swap = d => { [c.layout[k], c.layout[k + d]] = [c.layout[k + d], c.layout[k]]; changed(); };
        const del = () => {
          const fixed = p.apps.filter(id => this.layFixed(id));
          c.layout.splice(k, 1);
          for (const id of fixed) { const pg = c.layout.find(q => q.apps.length < per); if (pg) pg.apps.push(id); else c.layout.push({ name: p.name, apps: [id] }); }
          changed();
        };
        board.append(zone("", k, el("div", { class: "pghead" }, name, el("span", { class: "pgcount" }, ids.length + "/" + per),
          btn("‹", L.pgLeft, () => swap(-1), k === 0), btn("›", L.pgRight, () => swap(1), k === c.layout.length - 1),
          btn("×", L.pgDel, del, c.layout.length < 2)), ids, L.emptyPage));
      });
      const placed = new Set(c.layout.flatMap(p => p.apps));
      const hidden = [...c.apps.map(a => a.i), ...c.custom.map((p, k) => 100 + k)].filter(id => this.layUsable(id) && !placed.has(id));
      board.append(zone("tray", -1, el("div", { class: "pghead" }, el("b", { style: "font-size:13px" }, L.hiddenT)), hidden, L.hiddenEmpty));
      const tools = el("div", { class: "row", style: "margin-top:12px" },
        c.layout.length < maxP ? el("button", { class: "small ghost", onclick: () => { c.layout.push({ name: L.newPage + " " + (c.layout.length + 1), apps: [] }); changed(); } }, L.addPage) : null,
        el("button", { class: "small ghost", onclick: () => { c.layout = this.defaultLayout(); this.laySel = null; c.layoutReset = true; this.markDirty(); this.drawLayout(); } }, L.resetLay));
      this.$("apps").replaceChildren(board, tools);
    }
    renderProfile(c, i) {
      const L = this.L, el = this.el.bind(this), ch = () => this.markDirty();
      const box = el("div", { class: "prof" + (c.used ? "" : " off") });
      const redraw = () => box.replaceWith(this.renderProfile(c, i));
      const tpl = el("select", { style: "max-width:190px", onchange: e => {
        const t = TEMPLATES[+e.target.value]; e.target.value = "";
        if (!t || (c.used && !confirm(L.templateAsk))) return;
        Object.assign(c, JSON.parse(JSON.stringify({ used: 1, name: t.name.slice(0, 12), icon: t.icon, color: t.color, app: t.app || "",
          texts: t.texts || ["", ""], modes: t.modes.map(m => ({ name: m.name, l: m.l || [], r: m.r || [], tap: m.tap || [], click: m.click || [] })) })));
        this.layProfile(i); ch(); redraw();
      } }, el("option", { value: "" }, L.template), ...TEMPLATES.map((t, k) => el("option", { value: k }, t.name)));
      box.append(el("div", { class: "head" },
        el("label", { class: "switch" }, el("input", { type: "checkbox", checked: !!c.used, onchange: e => { c.used = e.target.checked ? 1 : 0; this.layProfile(i); ch(); redraw(); } }), L.profile + " " + (i + 1)),
        el("label", { class: "field" }, L.name, el("input", { value: c.name || "", maxlength: 12, oninput: e => { c.name = e.target.value; ch(); if (this.cfg.layout) this.drawLayout(); } })),
        el("label", { class: "field" }, L.icon, el("select", { onchange: e => { c.icon = +e.target.value; ch(); } },
          ...L.icons.map((n, k) => el("option", { value: k, selected: k === c.icon }, n)))),
        el("label", { class: "field" }, L.color, el("input", { type: "color", value: c.color, oninput: e => { c.color = e.target.value; ch(); } })),
        el("label", { class: "field", style: "flex:1;min-width:200px" }, L.program,
          el("input", { value: c.app || "", maxlength: 39, placeholder: L.programPh, oninput: e => { c.app = e.target.value; ch(); } })),
        tpl));
      if (!c.used) return box;
      if (this.v2) box.append(el("div", { class: "row", style: "margin-top:10px" },
        el("span", { class: "muted" }, L.texts),
        el("input", { value: c.texts[0], maxlength: 32, placeholder: L.text1, style: "flex:1;min-width:150px", oninput: e => { c.texts[0] = e.target.value; ch(); } }),
        el("input", { value: c.texts[1], maxlength: 32, placeholder: L.text2, style: "flex:1;min-width:150px", oninput: e => { c.texts[1] = e.target.value; ch(); } })));
      c.modes.forEach((m, k) => {
        const card = el("div", { class: "modecard" });
        card.append(el("div", { class: "row" },
          el("input", { value: m.name, maxlength: 10, style: "width:140px;font-weight:600", oninput: e => { m.name = e.target.value.toUpperCase(); e.target.value = m.name; ch(); } }),
          el("span", { class: "grow" }),
          c.modes.length > 1 ? el("button", { class: "small ghost", title: L.removeMode, onclick: () => { c.modes.splice(k, 1); ch(); redraw(); } }, "×") : null));
        const acts = [["l", L.aLeft, "←"], ["r", L.aRight, "→"], ["tap", L.aTap, "●"]];
        if (this.v2) acts.push(["click", L.aClick, "◉"]);
        const g = el("div", { class: "actgrid" });
        for (const [key, label, sym] of acts) {
          if (!this.v2 && key === "tap" && k > 0) continue;   // firmware 1.2: tap wspolny = z pierwszego trybu
          g.append(el("div", { class: "actcell" }, el("div", { class: "actlabel" }, sym + " " + label),
            this.seqEditor(m[key], v => { m[key] = v; ch(); }, key === "click" ? L.clickDefault : L.empty)));
        }
        card.append(g);
        box.append(card);
      });
      box.append(el("div", { class: "row", style: "margin-top:10px" },
        c.modes.length < 4 ? el("button", { class: "small ghost", onclick: () => { c.modes.push({ name: "MODE " + (c.modes.length + 1), l: [], r: [], tap: [], click: [] }); ch(); redraw(); } }, L.addMode) : null));
      return box;
    }
    seqEditor(steps, set, emptyText) {   // makro: lista krokow, kazdy krok to edytor akcji
      const L = this.L, el = this.el.bind(this);
      steps = steps.map(x => x.slice());
      const wrap = el("div", { class: "seq" });
      const draw = () => {
        wrap.replaceChildren();
        steps.forEach((st, i) => wrap.append(el("div", { class: "row", style: "gap:6px;flex-wrap:nowrap" },
          el("div", { style: "flex:1;min-width:0" }, this.actEditor(st, v => { if (v[0]) steps[i] = v; else steps.splice(i, 1); set(steps.map(x => x.slice())); if (!v[0]) draw(); })),
          el("button", { class: "small ghost", title: "×", onclick: () => { steps.splice(i, 1); set(steps.map(x => x.slice())); draw(); } }, "×"))));
        if (!steps.length) wrap.append(el("span", { class: "muted", style: "font-size:12px" }, emptyText));
        if (steps.length < this.maxSteps)
          wrap.append(el("button", { class: "small ghost", style: "align-self:flex-start", onclick: () => { steps.push([1, 0, 0]); set(steps.map(x => x.slice())); draw(); } }, L.addStep));
      };
      draw();
      return wrap;
    }
    actLabel(a) {
      if (a[0] !== 1) return "";
      const mods = MODS.filter(([b]) => a[1] & b).map(([, n]) => n);
      const k = a[2] > 32 && a[2] < 127 ? String.fromCharCode(a[2]).toUpperCase() : (KEYNAME[a[2]] || "key " + a[2]);
      return (mods.length ? mods.join("+") + "+" : "") + (a[2] ? k : "?");
    }
    actEditor(a, set, arrow, basic) {   // basic: tylko skrot / media / scroll (np. skroty Pomodoro)
      const L = this.L, el = this.el.bind(this);
      a = a ? a.slice() : [0, 0, 0];
      const types = [[0, L.actNone], [1, L.actKey], [2, L.actMedia], [3, L.actWheel], [4, L.actPan]];
      if (this.v2 && !basic) types.push([5, L.actDelay], [6, L.actText], [7, L.actNext], [8, L.actPrev]);
      if (!basic && this.cfg && this.cfg.settings && this.cfg.settings.midiCh != null) types.push([9, L.actMidiCc], [10, L.actMidiNote]);
      const wrap = el("div", { class: "act" });
      const type = el("select", { onchange: () => { const t = +type.value; a = [t, 0, t === 2 ? MEDIA_CODES[0] : (t === 3 || t === 4 ? 1 : (t === 5 ? 100 : (t === 9 ? 20 * 128 + 127 : (t === 10 ? 60 * 128 + 100 : 0))))]; set(a); fill(); } },
        ...types.map(([v, n]) => el("option", { value: v, selected: v === a[0] }, n)));
      const body = el("span", { style: "display:flex;flex:1;gap:6px;align-items:center;min-width:0" });
      if (arrow) wrap.append(el("span", { class: "muted", style: "flex:none;font-size:15px", title: arrow === "←" ? L.left : L.right }, arrow));
      wrap.append(type, body);
      const fill = () => {
        body.replaceChildren();
        if (a[0] === 1) {
          const rec = el("span", { class: "rec", tabindex: 0 }, this.actLabel(a) || L.clickKeys);
          rec.addEventListener("click", () => { rec.classList.add("listening"); rec.textContent = L.pressKeys; rec.focus(); });
          rec.addEventListener("blur", () => { rec.classList.remove("listening"); rec.textContent = this.actLabel(a) || L.clickKeys; });
          rec.addEventListener("keydown", e => {
            if (!rec.classList.contains("listening")) return;
            e.preventDefault(); e.stopPropagation();
            if (/^(Shift|Control|Alt|Meta)/.test(e.code)) return;
            let code = KEYMAP[e.code];
            if (!code && e.key && e.key.length === 1 && e.key.charCodeAt(0) > 32 && e.key.charCodeAt(0) < 127) code = e.key.toLowerCase().charCodeAt(0);
            if (!code && KEYMAP[e.key]) code = KEYMAP[e.key];
            if (!code) { rec.textContent = L.keyNo; return; }
            let m = 0;
            if (e.ctrlKey || e.metaKey) m |= 1;
            if (e.altKey) m |= 4;
            if (e.shiftKey) m |= 2;
            a = [1, m, code]; set(a);
            rec.classList.remove("listening"); rec.textContent = this.actLabel(a); rec.blur();
          });
          const win = el("span", { class: "rec" + (a[1] & 16 ? " listening" : ""), style: "flex:none", title: L.winT },
            "Win");
          win.addEventListener("click", () => { a = [1, a[1] ^ 16, a[2]]; set(a); win.classList.toggle("listening", !!(a[1] & 16)); rec.textContent = this.actLabel(a) || L.clickKeys; });
          body.append(rec, win);
        } else if (a[0] === 2) {
          body.append(el("select", { style: "flex:1", onchange: e => { a = [2, 0, +e.target.value]; set(a); } },
            ...MEDIA_CODES.map((v, i) => el("option", { value: v, selected: v === a[2] }, L.media[i]))));
        } else if (a[0] === 3 || a[0] === 4) {
          body.append(el("input", { type: "number", min: -20, max: 20, value: a[2] || 1, oninput: e => { a = [a[0], 0, +e.target.value || 1]; set(a); } }),
            el("span", { class: "muted" }, L.notches + (a[0] === 3 ? " (+ ↓)" : " (+ →)")));
        } else if (a[0] === 5) {
          body.append(el("input", { type: "number", min: 10, max: 2000, step: 10, value: a[2] || 100, oninput: e => { a = [5, 0, Math.max(10, Math.min(2000, +e.target.value || 100))]; set(a); } }),
            el("span", { class: "muted" }, L.ms));
        } else if (a[0] === 6) {
          body.append(el("select", { style: "flex:1", onchange: e => { a = [6, 0, +e.target.value]; set(a); } },
            el("option", { value: 0, selected: a[2] === 0 }, L.text1), el("option", { value: 1, selected: a[2] === 1 }, L.text2)));
        } else if (a[0] === 9 || a[0] === 10) {   // MIDI: kanal (m+1), numer CC / nuta (c>>7), wartosc / sila (c&127)
          const num = (v, lo, hi, w, on) => el("input", { type: "number", min: lo, max: hi, value: v, style: `width:${w}px`, oninput: on });
          const hi7 = a[2] >> 7, lo7 = a[2] & 127;
          const upd = (ch, x, y) => { a = [a[0], Math.max(0, Math.min(15, ch)), (Math.max(0, Math.min(127, x)) << 7) | Math.max(0, Math.min(127, y))]; set(a); };
          body.append(el("span", { class: "muted" }, L.ch), num((a[1] & 15) + 1, 1, 16, 48, e => upd((+e.target.value || 1) - 1, a[2] >> 7, a[2] & 127)),
            el("span", { class: "muted" }, a[0] === 9 ? L.ccNo : L.note), num(hi7, 0, 127, 56, e => upd(a[1], +e.target.value || 0, a[2] & 127)),
            el("span", { class: "muted" }, a[0] === 9 ? L.val : L.vel), num(lo7, 0, 127, 56, e => upd(a[1], a[2] >> 7, +e.target.value || 0)));
        } else body.append(el("span", { class: "muted" }, L.none));
      };
      fill();
      return wrap;
    }
    bindSettings() {
      const num = (id, key) => this.$(id).addEventListener("input", e => {
        this.cfg.settings[key] = +e.target.value;
        if (this.$(id + "_v")) this.$(id + "_v").textContent = e.target.value + "%";
        this.markDirty();
      });
      num("s_theme", "theme"); num("s_host", "host"); num("s_rgbMode", "rgbMode"); num("s_bri", "bri"); num("s_rgbBri", "rgbBri");
      num("s_focus", "focus"); num("s_break", "break");
      const lim = (v, lo, hi) => Math.max(lo, Math.min(hi, Math.round(+v || 0)));
      for (const [k, lo, hi] of [["midiCh", 1, 16], ["midiCcA", 0, 127], ["midiCcB", 0, 127], ["midiNote", 0, 127], ["midiSens", 0, 2]])
        this.$("m_" + k).addEventListener("input", e => { this.cfg.settings[k] = lim(e.target.value, lo, hi); this.markDirty(); });
      for (const k of ["midiRel", "midiClickNote"])
        this.$("m_" + k).addEventListener("input", e => { this.cfg.settings[k] = e.target.value === "1"; this.markDirty(); });
      const setCity = (name, lat, lon) => {
        // DIAL przechowuje do 47 bajtow nazwy; wspolrzedne zaokraglone do ok. 1 km
        while (new TextEncoder().encode(name).length > 47) name = name.slice(0, -1);
        Object.assign(this.cfg.settings, { wxCity: name, wxLat: Math.round(lat * 100), wxLon: Math.round(lon * 100) });
        this.$("s_wxList").replaceChildren(); this.$("s_wxQ").value = ""; this.render(); this.markDirty();
      };
      const findCity = async () => {
        const q = this.$("s_wxQ").value.trim(), out = this.$("s_wxList");
        if (!q) return;
        out.textContent = "...";
        try {
          const r = await fetch("https://nominatim.openstreetmap.org/search?format=jsonv2&limit=5&featureType=settlement&q=" + encodeURIComponent(q));
          if (!r.ok) throw new Error(r.status);
          const list = await r.json();
          if (!list.length) { out.textContent = this.L.wxMiss; return; }
          out.replaceChildren(...list.map(c => this.el("button", { class: "ghost small", onclick: () => setCity(c.name || q, +c.lat, +c.lon) }, c.display_name)));
        } catch (e) { out.textContent = this.L.wxErr; }
      };
      this.$("s_wxGeo").addEventListener("click", e => {   // lokalizacja z komputera (przegladarka pyta o zgode)
        e.preventDefault();
        const out = this.$("s_wxList"), fail = () => { out.textContent = this.L.wxGeoErr; };
        if (!navigator.geolocation) return fail();
        out.textContent = "...";
        navigator.geolocation.getCurrentPosition(async p => {
          const lat = p.coords.latitude.toFixed(2), lon = p.coords.longitude.toFixed(2);   // ok. 1 km, dokladniej nie trzeba
          let name = lat + ", " + lon;
          try {
            const r = await fetch(`https://nominatim.openstreetmap.org/reverse?format=jsonv2&zoom=10&lat=${lat}&lon=${lon}`);
            if (r.ok) name = (await r.json()).name || name;
          } catch (err) { /* bez nazwy: zostaja wspolrzedne */ }
          setCity(name, +lat, +lon);
        }, fail, { timeout: 15000, maximumAge: 3600000 });
      });
      this.$("s_wxGo").addEventListener("click", e => { e.preventDefault(); findCity(); });
      this.$("s_wxQ").addEventListener("keydown", e => { if (e.key === "Enter") { e.preventDefault(); findCity(); } });
      this.$("s_wxOff").addEventListener("click", () => setCity("", 0, 0));
      this.$("s_wxF").addEventListener("change", e => { this.cfg.settings.wxF = e.target.value === "1"; this.markDirty(); });
      this.$("s_xmas").addEventListener("change", e => { this.cfg.settings.xmas = e.target.checked; this.markDirty(); });
      num("s_meet", "meet");
      for (const k of ["autoSwitch", "clock", "standup", "scrollInv", "pcSound"])
        this.$("s_" + k).addEventListener("change", e => { this.cfg.settings[k] = e.target.checked; this.markDirty(); });
    }

    // ------------------------------------------------------------ aktualizacja: 1200 bodow -> bootloader
    async freePorts() {   // zamyka polaczenie konfiguratora i kazdy inny port tej strony, ktory zostal otwarty (np. po "1. Przygotuj")
      if (this.port) await this.disconnect(true);
      try {
        for (const p of await navigator.serial.getPorts()) {
          if (p.readable || p.writable) { try { await p.close(); } catch (e) {} }
        }
      } catch (e) {}
    }
    async prepareUpdate() {
      try {
        if (this.port) await this.disconnect(true);
        const p = await navigator.serial.requestPort({ filters: [{ usbVendorId: 0x303a }] });
        // Tryb aktualizacji: sekwencja DTR/RTS rozpoznawana przez Arduino-ESP32 (USBCDC: LINE_1..3 -> restart do bootloadera).
        // Dziala na kazdym firmware DIAL FT. (Stary sposob - 1200 bodow - w Chrome na macOS nie restartowal DIAL-a.)
        await p.open({ baudRate: 115200 });
        const wait = ms => new Promise(r => setTimeout(r, ms));
        try {
          for (const [d, r] of [[true, true], [false, true], [true, true], [true, false], [false, false]]) {
            await p.setSignals({ dataTerminalReady: d, requestToSend: r });
            await wait(60);
          }
        } catch (e) {}   // DIAL znika z USB w trakcie restartu - to normalne
        await wait(300);
        try { await p.close(); } catch (e) {}
        this.$("fwinfo").textContent = this.L.prepared;
      } catch (e) { this.$("fwinfo").textContent = this.L.cancelled; }
    }

    loadDemo() {   // podglad bez urzadzenia (atrybut demo)
      this.cfg = this.normalize({ fw: "DFTv1.5 (demo)", cfgv: 2, maxSteps: 6, settings: { theme: 7, host: 1, bri: 80, scrollInv: false, rgbMode: 1, rgbBri: 60, break: 5, focus: 25, autoSwitch: true, clock: true, standup: true, pcSound: true, midiCh: 1, midiCcA: 20, midiCcB: 21, midiRel: false, midiClickNote: true, midiNote: 60, midiSens: 1, pomoOn: [0, 0, 0], pomoOff: [0, 0, 0], xmas: true, wxCity: "", wxLat: 0, wxLon: 0, wxF: false, meet: 0 },
        themes: ["Ocean", "Amber", "Mint", "Violet", "Rose", "Mono", "Color", "FalbaTech"], rgbModes: ["Off", "Follow", "Ambient", "Breathe", "Rainbow"],
        pages: ["EVERYDAY", "CREATIVE", "DESIGN", "SYSTEM", "CUSTOM", "CUSTOM 2"],
        apps: [{ i: 0, name: "Pomodoro", page: 0, hidden: 0 }, { i: 1, name: "Smart Scroll", page: 0, hidden: 0 }, { i: 2, name: "Volume", page: 0, hidden: 0 }, { i: 4, name: "Spotify", page: 0, hidden: 0 },
          { i: 6, name: "DaVinci", page: 1, hidden: 0 }, { i: 9, name: "Photoshop", page: 1, hidden: 0 }, { i: 13, name: "Blender", page: 2, hidden: 0 }, { i: 16, name: "System", page: 3, hidden: 0 }, { i: 17, name: "Settings", page: 3, hidden: 0, fixed: true }],
        layoutCustom: false, maxPages: 6, perPage: 6,
        layout: [{ name: "EVERYDAY", apps: [0, 1, 2, 4] }, { name: "CREATIVE", apps: [6, 9] }, { name: "DESIGN", apps: [13] }, { name: "SYSTEM", apps: [16, 17] }, { name: "CUSTOM", apps: [100] }],
        custom: [{ used: 1, name: "Safari", icon: 19, color: "#518751", app: "com.apple.Safari", tap: [1, 1, 114], modes: [{ name: "TABS", l: [1, 3, 0xB3], r: [1, 1, 0xB3] }, { name: "ZOOM", l: [1, 1, 45], r: [1, 1, 61] }] },
          { used: 0, name: "", icon: 19, color: "#518751", app: "", tap: [0, 0, 0], modes: [] }] });
      this.showUi();
    }
  }
  customElements.define("dialft-configurator", DialFtConfigurator);
})();
