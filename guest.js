// Answering an invite without the app (site/404.html loads this only where the organiser has switched it on, or where
// this browser has already answered). A first name and "18 or over", nothing else; the place is never shown here.
(function () {
  // [button, first name, 18+, place, in the app, calendar, not coming, full, name please, later, called off, kept]
  var W = {
    sk: ['Dám vedieť bez appky', 'Krstné meno', 'Mám aspoň 18 rokov', 'Pozývajúci vie, že ideš. Na miesto sa spýtaj toho, kto ti poslal odkaz.', 'V appke vidíš, kto ide, a píšete si.', 'Do kalendára', 'Nakoniec nejdem', 'Už je plno.', 'Napíš krstné meno a označ, že máš 18.', 'Teraz to nejde. Skús to neskôr.', 'Na tomto stretnutí už nie si alebo sa nekoná.', 'Meno vidí len organizátor. 30 dní po stretnutí ho zmažeme.'],
    cs: ['Dám vědět bez appky', 'Křestní jméno', 'Je mi aspoň 18 let', 'Pořadatel ví, že jdeš. Na místo se zeptej toho, kdo ti poslal odkaz.', 'V appce vidíš, kdo jde, a píšete si.', 'Do kalendáře', 'Nakonec nejdu', 'Už je plno.', 'Napiš křestní jméno a označ, že je ti 18.', 'Teď to nejde. Zkus to později.', 'Na tomto setkání už nejsi, nebo se nekoná.', 'Jméno vidí jen pořadatel. 30 dní po setkání ho smažeme.'],
    pl: ['Dam znać bez aplikacji', 'Imię', 'Mam co najmniej 18 lat', 'Organizator wie, że idziesz. O miejsce zapytaj osobę, która wysłała ci link.', 'W aplikacji widać, kto idzie, i można pisać.', 'Do kalendarza', 'Jednak nie idę', 'Nie ma już miejsc.', 'Wpisz imię i zaznacz, że masz 18 lat.', 'Teraz się nie da. Spróbuj później.', 'Nie ma cię już na tym spotkaniu albo się nie odbędzie.', 'Imię widzi tylko organizator. Usuniemy je 30 dni po spotkaniu.'],
    en: ['Answer without the app', 'First name', 'I am 18 or over', 'The organiser knows you are coming. Ask whoever sent you the link for the place.', 'In the app you see who is going, and you can chat.', 'Add to calendar', 'I can’t make it', 'It is full.', 'Write your first name and tick that you are 18.', 'Not possible right now. Try again later.', 'You are no longer on this meetup, or it is called off.', 'Only the organiser sees your name. We delete it 30 days after the meetup.'],
    hu: ['Válaszolok app nélkül', 'Keresztnév', 'Elmúltam 18 éves', 'A szervező tudja, hogy jössz. A helyet attól kérdezd, aki a linket küldte.', 'Az appban látod, ki jön, és írhattok egymásnak.', 'Naptárba', 'Mégsem megyek', 'Már betelt.', 'Írd be a keresztneved, és jelöld be, hogy elmúltál 18.', 'Most nem megy. Próbáld később.', 'Már nem vagy ezen a találkozón, vagy elmarad.', 'A neved csak a szervező látja. 30 nappal a találkozó után töröljük.'],
    de: ['Ohne App zusagen', 'Vorname', 'Ich bin mindestens 18', 'Die Organisation weiß, dass du kommst. Frag nach dem Ort bei der Person, die dir den Link geschickt hat.', 'In der App siehst du, wer kommt, und ihr könnt schreiben.', 'In den Kalender', 'Ich komme doch nicht', 'Es ist schon voll.', 'Schreib deinen Vornamen und bestätige, dass du 18 bist.', 'Das geht gerade nicht. Versuch es später.', 'Du bist bei diesem Treffen nicht mehr dabei, oder es fällt aus.', 'Deinen Namen sieht nur die Organisation. 30 Tage nach dem Treffen löschen wir ihn.'],
    uk: ['Відповісти без застосунку', 'Ім’я', 'Мені є 18 років', 'Організатор знає, що ти йдеш. Про місце запитай того, хто надіслав посилання.', 'У застосунку видно, хто йде, і можна писати.', 'До календаря', 'Я не прийду', 'Місць уже немає.', 'Напиши ім’я і познач, що тобі є 18.', 'Зараз не виходить. Спробуй пізніше.', 'Тебе вже немає на цій зустрічі, або її скасовано.', 'Ім’я бачить лише організатор. Видалимо його через 30 днів після зустрічі.'],
    fr: ['Répondre sans l’appli', 'Prénom', 'J’ai 18 ans ou plus', 'L’organisation sait que tu viens. Pour le lieu, demande à la personne qui t’a envoyé le lien.', 'Dans l’appli, tu vois qui vient et vous pouvez écrire.', 'Ajouter au calendrier', 'Finalement, je ne viens pas', 'C’est complet.', 'Écris ton prénom et coche que tu as 18 ans.', 'Impossible pour l’instant. Réessaie plus tard.', 'Tu n’es plus sur cette rencontre, ou elle est annulée.', 'Seule l’organisation voit ton prénom. Nous l’effaçons 30 jours après la rencontre.'],
    it: ['Rispondo senza app', 'Nome', 'Ho almeno 18 anni', 'Chi organizza sa che vieni. Per il luogo, chiedi a chi ti ha mandato il link.', 'Nell’app vedi chi viene e potete scrivervi.', 'Aggiungi al calendario', 'Alla fine non vengo', 'È al completo.', 'Scrivi il tuo nome e conferma di avere 18 anni.', 'Ora non è possibile. Riprova più tardi.', 'Non sei più in questo incontro, o è stato annullato.', 'Il nome lo vede solo chi organizza. Lo cancelliamo 30 giorni dopo l’incontro.'],
    es: ['Responder sin la app', 'Nombre', 'Tengo 18 años o más', 'Quien organiza sabe que vas. Pregunta el lugar a quien te envió el enlace.', 'En la app ves quién va y podéis escribiros.', 'Añadir al calendario', 'Al final no voy', 'Ya está completo.', 'Escribe tu nombre y marca que tienes 18 años.', 'Ahora no se puede. Inténtalo más tarde.', 'Ya no estás en este encuentro, o se ha cancelado.', 'Tu nombre solo lo ve quien organiza. Lo borramos 30 días después del encuentro.'],
    pt: ['Responder sem a app', 'Nome próprio', 'Tenho 18 anos ou mais', 'Quem organiza sabe que vais. Pergunta o local a quem te enviou o link.', 'Na app vês quem vai e podem escrever-se.', 'Adicionar ao calendário', 'Afinal não vou', 'Já está cheio.', 'Escreve o teu nome e assinala que tens 18 anos.', 'Agora não dá. Tenta mais tarde.', 'Já não estás neste encontro, ou foi cancelado.', 'Só quem organiza vê o teu nome. Apagamo-lo 30 dias depois do encontro.'],
    nl: ['Antwoorden zonder app', 'Voornaam', 'Ik ben 18 of ouder', 'De organisator weet dat je komt. Vraag de plek aan wie je de link stuurde.', 'In de app zie je wie er gaat en kun je chatten.', 'In agenda zetten', 'Ik kom toch niet', 'Het zit vol.', 'Schrijf je voornaam en vink aan dat je 18 bent.', 'Nu lukt het niet. Probeer het later.', 'Je staat niet meer bij deze afspraak, of die gaat niet door.', 'Alleen de organisator ziet je naam. We wissen hem 30 dagen na de afspraak.'],
    ro: ['Răspund fără aplicație', 'Prenume', 'Am cel puțin 18 ani', 'Organizatorul știe că vii. Pentru loc, întreabă persoana care ți-a trimis linkul.', 'În aplicație vezi cine vine și vă puteți scrie.', 'În calendar', 'Până la urmă nu vin', 'Nu mai sunt locuri.', 'Scrie-ți prenumele și bifează că ai 18 ani.', 'Acum nu se poate. Încearcă mai târziu.', 'Nu mai ești la această întâlnire sau a fost anulată.', 'Doar organizatorul îți vede numele. Îl ștergem la 30 de zile după întâlnire.'],
    bg: ['Отговор без приложението', 'Име', 'Имам навършени 18 години', 'Организаторът знае, че идваш. За мястото питай човека, който ти прати линка.', 'В приложението виждаш кой идва и можете да си пишете.', 'В календара', 'Все пак няма да дойда', 'Вече няма места.', 'Напиши името си и отбележи, че имаш 18 години.', 'Сега не става. Опитай по-късно.', 'Вече не си в тази среща или тя е отменена.', 'Името ти вижда само организаторът. Изтриваме го 30 дни след срещата.'],
    hr: ['Javljam bez aplikacije', 'Ime', 'Imam najmanje 18 godina', 'Organizator zna da dolaziš. Za mjesto pitaj osobu koja ti je poslala link.', 'U aplikaciji vidiš tko ide i možete si pisati.', 'U kalendar', 'Ipak ne dolazim', 'Već je puno.', 'Napiši ime i označi da imaš 18 godina.', 'Sada ne ide. Pokušaj kasnije.', 'Više nisi na ovom susretu ili je otkazan.', 'Ime vidi samo organizator. Brišemo ga 30 dana nakon susreta.'],
    sl: ['Odgovorim brez aplikacije', 'Ime', 'Star/-a sem vsaj 18 let', 'Organizator ve, da prideš. Za kraj vprašaj osebo, ki ti je poslala povezavo.', 'V aplikaciji vidiš, kdo gre, in si lahko pišete.', 'V koledar', 'Vseeno ne pridem', 'Ni več prostora.', 'Napiši ime in označi, da imaš 18 let.', 'Zdaj ne gre. Poskusi pozneje.', 'Na tem srečanju te ni več ali pa je odpovedano.', 'Ime vidi samo organizator. Izbrišemo ga 30 dni po srečanju.'],
    el: ['Απάντηση χωρίς την εφαρμογή', 'Μικρό όνομα', 'Είμαι 18 ετών ή άνω', 'Όποιος διοργανώνει ξέρει ότι έρχεσαι. Για το μέρος, ρώτα όποιον σου έστειλε τον σύνδεσμο.', 'Στην εφαρμογή βλέπεις ποιοι έρχονται και μπορείτε να γράφετε.', 'Στο ημερολόγιο', 'Τελικά δεν έρχομαι', 'Δεν υπάρχουν άλλες θέσεις.', 'Γράψε το μικρό σου όνομα και σημείωσε ότι είσαι 18.', 'Δεν γίνεται τώρα. Δοκίμασε αργότερα.', 'Δεν είσαι πια σε αυτή τη συνάντηση ή ακυρώθηκε.', 'Το όνομά σου το βλέπει μόνο όποιος διοργανώνει. Το σβήνουμε 30 μέρες μετά τη συνάντηση.'],
    da: ['Svar uden appen', 'Fornavn', 'Jeg er mindst 18 år', 'Arrangøren ved, at du kommer. Spørg den, der sendte dig linket, om stedet.', 'I appen ser du, hvem der kommer, og I kan skrive sammen.', 'Føj til kalender', 'Jeg kommer alligevel ikke', 'Der er fyldt op.', 'Skriv dit fornavn, og markér, at du er 18.', 'Det kan ikke lade sig gøre nu. Prøv senere.', 'Du er ikke længere med til dette møde, eller det er aflyst.', 'Kun arrangøren ser dit navn. Vi sletter det 30 dage efter mødet.'],
    sv: ['Svara utan appen', 'Förnamn', 'Jag är 18 år eller äldre', 'Arrangören vet att du kommer. Fråga den som skickade länken om platsen.', 'I appen ser du vilka som kommer och ni kan skriva.', 'Lägg i kalendern', 'Jag kommer inte', 'Det är fullt.', 'Skriv ditt förnamn och markera att du är 18.', 'Det går inte just nu. Försök senare.', 'Du är inte längre med på träffen, eller så är den inställd.', 'Bara arrangören ser ditt namn. Vi raderar det 30 dagar efter träffen.'],
    fi: ['Vastaan ilman sovellusta', 'Etunimi', 'Olen vähintään 18-vuotias', 'Järjestäjä tietää, että tulet. Kysy paikkaa siltä, joka lähetti linkin.', 'Sovelluksessa näet, ketkä tulevat, ja voitte kirjoittaa.', 'Lisää kalenteriin', 'En pääsekään', 'Paikat ovat täynnä.', 'Kirjoita etunimesi ja merkitse, että olet 18.', 'Nyt ei onnistu. Yritä myöhemmin.', 'Et ole enää mukana tässä tapaamisessa, tai se on peruttu.', 'Vain järjestäjä näkee nimesi. Poistamme sen 30 päivää tapaamisen jälkeen.'],
    et: ['Vastan ilma äpita', 'Eesnimi', 'Olen vähemalt 18-aastane', 'Korraldaja teab, et tuled. Kohta küsi sellelt, kes sulle lingi saatis.', 'Äpis näed, kes tulevad, ja saate kirjutada.', 'Kalendrisse', 'Ma siiski ei tule', 'Kohad on täis.', 'Kirjuta eesnimi ja märgi, et oled 18.', 'Praegu ei saa. Proovi hiljem.', 'Sa pole enam sellel kohtumisel või jääb see ära.', 'Sinu nime näeb ainult korraldaja. Kustutame selle 30 päeva pärast kohtumist.'],
    lv: ['Atbildēt bez lietotnes', 'Vārds', 'Man ir vismaz 18 gadu', 'Organizators zina, ka nāksi. Par vietu jautā tam, kas atsūtīja saiti.', 'Lietotnē redzi, kas nāk, un varat sarakstīties.', 'Kalendārā', 'Tomēr nenākšu', 'Vietu vairs nav.', 'Uzraksti vārdu un atzīmē, ka tev ir 18.', 'Tagad neizdodas. Mēģini vēlāk.', 'Tu vairs neesi šajā tikšanās reizē, vai tā ir atcelta.', 'Vārdu redz tikai organizators. Mēs to dzēšam 30 dienas pēc tikšanās.'],
    lt: ['Atsakyti be programėlės', 'Vardas', 'Man yra bent 18 metų', 'Organizatorius žino, kad ateisi. Vietos klausk to, kas atsiuntė nuorodą.', 'Programėlėje matai, kas eina, ir galite rašyti.', 'Į kalendorių', 'Vis dėlto neateisiu', 'Vietų nebėra.', 'Parašyk vardą ir pažymėk, kad tau yra 18.', 'Dabar nepavyksta. Bandyk vėliau.', 'Tavęs šiame susitikime nebėra arba jis atšauktas.', 'Vardą mato tik organizatorius. Ištrinsime jį praėjus 30 dienų po susitikimo.']
  };
  var GO = { sk: 'Idem!', cs: 'Jdu!', pl: 'Idę!', en: 'I’m in!', hu: 'Jövök!', de: 'Ich komme!', uk: 'Йду!', fr: 'Je viens !', it: 'Vengo!', es: '¡Voy!', pt: 'Vou!', nl: 'Ik kom!', ro: 'Vin!', bg: 'Идвам!', hr: 'Idem!', sl: 'Grem!', el: 'Έρχομαι!', da: 'Jeg kommer!', sv: 'Jag kommer!', fi: 'Tulen!', et: 'Tulen!', lv: 'Nākšu!', lt: 'Ateisiu!' };

  window.hejGuest = function (o) { // { key, lang, title, open, box, call(fn, args) }
    var w = W[o.lang] || W.en;
    var slot = 'hej-guest-' + o.key;
    var get = function () { try { return localStorage.getItem(slot); } catch (e) { return null; } };
    var keep = function (v) { try { if (v) localStorage.setItem(slot, v); else localStorage.removeItem(slot); } catch (e) { /* private window: the page still says it once */ } };
    var el = function (tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; };
    var clear = function () { while (o.box.firstChild) o.box.removeChild(o.box.firstChild); };
    var line = function (text, cls) { var p = el('p', cls || 'row', text); o.box.appendChild(p); return p; };
    var link = function (text, act) { var b = el('button', 'plain', text); b.type = 'button'; b.onclick = act; o.box.appendChild(b); return b; };

    function calendar(g) {
      var z = function (s) { return new Date(s).toISOString().replace(/[-:]|\.\d+/g, ''); };
      var end = g.ends || new Date(new Date(g.starts).getTime() + 2 * 3600000).toISOString();
      var text = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//hejides.sk//SK', 'BEGIN:VEVENT', 'UID:' + o.key + '@hejides.sk', 'DTSTAMP:' + z(new Date()),
        'DTSTART:' + z(g.starts), 'DTEND:' + z(end), 'SUMMARY:' + o.title.replace(/[\\;,]/g, '\\$&').replace(/\s+/g, ' '), 'URL:https://hejides.sk/p/' + o.key, 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
      var a = el('a'); a.href = URL.createObjectURL(new Blob([text], { type: 'text/calendar' })); a.download = 'hej-ides.ics'; a.click();
    }
    function done(g) {
      clear();
      line(GO[o.lang] + ' ' + g.name, 'ask');
      line(w[3]); line(w[4]);
      if (g.starts) link(w[5], function () { calendar(g); });
      link(w[6], function () {
        var t = get(); this.disabled = true;
        o.call('web_guest_off', { p_token: t || g.token }).then(function () { keep(null); if (o.open) start(); else clear(); }, function () { line(w[9]); });
      });
      line(w[11], 'meta');
    }
    function start() { clear(); link(w[0], form); }
    function form() {
      clear();
      var f = el('form'), name = el('input', 'name'), lab = el('label', 'tick'), tick = el('input'), go = el('button', 'go', GO[o.lang]), err = el('p', 'row');
      name.type = 'text'; name.placeholder = w[1]; name.setAttribute('aria-label', w[1]); name.maxLength = 20; name.autocomplete = 'given-name';
      tick.type = 'checkbox'; lab.appendChild(tick); lab.appendChild(document.createTextNode(' ' + w[2])); go.type = 'submit'; err.setAttribute('role', 'alert');
      [name, lab, go, err].forEach(function (x) { f.appendChild(x); });
      o.box.appendChild(f); line(w[11], 'meta'); name.focus();
      f.onsubmit = function (e) {
        e.preventDefault();
        if (!name.value.trim() || !tick.checked) { err.textContent = w[8]; return; }
        go.disabled = true; err.textContent = '';
        o.call('web_answer', { p_key: o.key, p_name: name.value, p_adult: true }).then(function (g) {
          keep(g.token);
          return o.call('web_guest', { p_token: g.token }).then(function (x) { done({ name: g.name, token: g.token, starts: x && x.starts, ends: x && x.ends }); }, function () { done(g); });
        }).catch(function (why) { go.disabled = false; err.textContent = why === 'full' ? w[7] : why === 'bad_name' || why === 'adult' ? w[8] : w[9]; });
      };
    }
    var token = get();
    if (!token) { if (o.open) start(); return; }
    o.call('web_guest', { p_token: token }).then(function (g) {
      if (g && !g.off) { done(g); return; }
      keep(null); line(w[10]);
    }, function () { line(w[9]); });
  };
})();
