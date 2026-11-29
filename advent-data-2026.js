const days = [
  [
    "Bdijte",
    "Mk 13,33–37",
    "Isus povjerava svakome njegov posao i poziva na budnost dok iščekujemo njegov povratak.",
    "Krist je već došao u Betlehem, ali Crkva iščekuje i njegov ponovni dolazak. Bdjeti znači živjeti tako da nas ne iznenadi njegova blizina. Danas se pitaj: kad bi Isus došao k meni, što bih želio da zatekne?",
    "Isuse, vjerujem da ćeš ponovno doći. Probudi moju vjeru i nauči me živjeti današnji dan u tvojoj prisutnosti. Daj da te ne propustim susresti u ljudima oko sebe.",
    "Prije prvog otvaranja društvenih mreža odvoji pet minuta za molitvu.",
    "Što mi najčešće odvlači pozornost od Boga?",
    "https://biblija.ks.hr/evandelje-po-marku/13"
  ],
  [
    "Pozvan po imenu",
    "Mt 4,18–22",
    "Isus poziva Andriju i Petra, a oni ostavljaju mreže i polaze za njim.",
    "Andrija nije imao plan za sve što ga čeka. Susret s Kristom bio je početak. Možda još ne znaš što ćeš raditi nakon škole, ali danas možeš odgovoriti na njegov poziv u malom.",
    "Gospodine, ti poznaješ moje darove i strahove. Pomozi mi čuti tvoj glas u svakodnevici i slijediti te bez pretvaranja.",
    "Izmoli Očenaš za svoju budućnost i osobe koje ti pomažu otkriti poziv.",
    "Što bih morao ostaviti da slobodnije slijedim Krista?",
    "https://biblija.ks.hr/evandelje-po-mateju/4"
  ],
  [
    "Dar malih",
    "Lk 10,21–24",
    "Isus zahvaljuje Ocu jer se objavljuje malenima.",
    "Ne moraš imati odgovor na svako pitanje o vjeri. Isus se raduje onima koji su otvoreni Božjem daru. Ponekad je priznati da nešto ne znaš iskrenije od glumljenja sigurnosti.",
    "Oče, hvala ti što mi se želiš približiti. Daj mi poniznosti da učim i srca koje ti vjeruje čak i kad ne razumije sve.",
    "Pročitaj današnji odlomak i zadrži se na jednoj rečenici.",
    "Mogu li pred Bogom priznati što ne razumijem?",
    "https://biblija.ks.hr/evandelje-po-luki/10"
  ],
  [
    "Bog vidi glad",
    "Mt 15,29–37",
    "Isus se sažali nad mnoštvom, ozdravlja bolesne i hrani gladne.",
    "Krist vidi tjelesnu glad i ljudsku patnju. U Euharistiji daje nam samoga sebe; iz susreta s njim raste briga za gladne. Ne moraš riješiti tuđu bijedu, ali možeš učiniti ono što je u tvojoj moći.",
    "Isuse, hvala ti što vidiš ljudske potrebe. Nauči me primati tvoj dar i dijeliti ono što imam.",
    "Podijeli užinu s nekim ili se raspitaj kako pomoći Caritasu.",
    "Koga kraj sebe previđam?",
    "https://biblija.ks.hr/evandelje-po-mateju/15"
  ],
  [
    "Kuća na stijeni",
    "Mt 7,21.24–27",
    "Isus uspoređuje onoga tko sluša i vrši njegovu riječ s graditeljem na stijeni.",
    "Vjera se ne mjeri time koliko lijepih citata znaš. Kad dođu pritisak društva, loša ocjena ili neuspjeh, pokazuje se na čemu gradiš. Krist želi biti temelj tvoga života, ne dodatak kad ti odgovara.",
    "Gospodine, neka tvoja riječ oblikuje moje odluke. Daj mi postojanosti kad je lakše popustiti.",
    "Izvrši obvezu koju si obećao, iako ti se ne da.",
    "Na čemu gradim svoju sigurnost?",
    "https://biblija.ks.hr/evandelje-po-mateju/7"
  ],
  [
    "Vidi me",
    "Mt 9,27–31",
    "Dvojica slijepaca zazivaju Isusa i pouzdaju se u njegovo milosrđe.",
    "Ponekad molimo i ne dobijemo ono što smo željeli. Vjera nije jamstvo da će svaka poteškoća nestati. Isusu smiješ izreći svoju stvarnu potrebu i ostati uz njega i u neizvjesnosti.",
    "Isuse, Sine Davidov, smiluj mi se. Otvori mi oči za tvoju prisutnost i pomozi mi ostati uz tebe.",
    "U tišini reci Isusu jednu stvar koja te stvarno muči.",
    "Za što danas želim moliti?",
    "https://biblija.ks.hr/evandelje-po-mateju/9"
  ],
  [
    "Poslani",
    "Mt 9,35–10,1.5a.6–8",
    "Isus vidi umorno mnoštvo i šalje učenike naviještati blizinu kraljevstva.",
    "Isusovo sažaljenje prelazi u konkretno djelovanje. On zove i nas da budemo blizu ljudima koji su umorni ili zanemareni. Ne moraš biti njihov spasitelj; dovoljno je da ne prođeš ravnodušno.",
    "Isuse, učini me pažljivim prema onima koje drugi ne vide. Daj mi mudrosti da pomognem bez nametanja.",
    "Ponudi pomoć nekome tko teško svladava gradivo.",
    "Tko u mom okruženju treba blizinu?",
    "https://biblija.ks.hr/evandelje-po-mateju/9"
  ],
  [
    "Pripravite put",
    "Mk 1,1–8",
    "Ivan Krstitelj poziva na obraćenje i upućuje na Isusa koji krsti Duhom Svetim.",
    "Ivan ne okuplja ljude oko sebe, nego ih usmjerava Kristu. Danas je druga nedjelja došašća; u pučkoj tradiciji sjećamo se i svetog Nikole. Priprava puta počinje u srcu koje je spremno primiti Božje milosrđe.",
    "Gospodine, pokaži mi što me udaljava od tebe. Daj mi snage priznati pogrešku i otvoriti srce tvojoj milosti.",
    "Učini dobro djelo u skrovitosti, bez objavljivanja.",
    "Koju bih prepreku mogao ukloniti s puta prema Kristu?",
    "https://biblija.ks.hr/evandelje-po-marku/1"
  ],
  [
    "Nositi drugoga",
    "Lk 5,17–26",
    "Prijatelji donose uzetoga Isusu, a Isus mu oprašta grijehe i ozdravlja ga.",
    "Čovjek do Isusa ponekad dolazi zahvaljujući vjeri i pomoći drugih. Ne moraš sve sam. I ti možeš nekoga donijeti Kristu u molitvi, a nekad i potražiti pomoć za sebe.",
    "Isuse, hvala ti za ljude koji me nose kad ne mogu sam. Daruj mi milosrdno srce i hrabrost zatražiti pomoć.",
    "Pomoli se za prijatelja koji prolazi kroz teško razdoblje.",
    "Kome bih mogao vjerovati kad mi je teško?",
    "https://biblija.ks.hr/evandelje-po-luki/5"
  ],
  [
    "Marijino da",
    "Lk 1,26–38",
    "Anđeo naviješta Mariji rođenje Isusa, a ona pristaje na Božji poziv.",
    "Na svetkovinu Bezgrešnog začeća slavimo Mariju koju je Bog od prvog trenutka njezina začeća očuvao od istočnoga grijeha zaslugama Krista. Njezin odgovor je slobodan. Božja milost ne ukida našu slobodu, nego je osposobljava za ljubav.",
    "Marijo, moli za mene da otvorim srce Božjoj milosti. Isuse, nauči me izgovoriti svoje da i kada ne znam što slijedi.",
    "Izmoli Zdravomariju i razmisli o jednoj odluci koju trebaš donijeti.",
    "U čemu mi je teško pouzdati se u Boga?",
    "https://biblija.ks.hr/evandelje-po-luki/1"
  ],
  [
    "Odahni",
    "Mt 11,28–30",
    "Isus poziva umorne i opterećene da dođu k njemu.",
    "Škola, očekivanja, obiteljske brige i usporedbe s drugima mogu biti teški. Isus ne obećava život bez križa, ali poziva da ga ne nosimo sami. Potražiti pomoć nije slabost.",
    "Isuse, donosim ti ono što me pritišće. Nauči me prihvaćati tvoju blizinu i pomoć ljudi kojima mogu vjerovati.",
    "Odvoji tri minute za tišinu i, ako ti treba, razgovaraj s pouzdanom osobom.",
    "Što danas želim predati Kristu?",
    "https://biblija.ks.hr/evandelje-po-mateju/11"
  ],
  [
    "Glas u pustinji",
    "Mt 11,11–15",
    "Isus govori o Ivanu Krstitelju i poziva slušatelje da čuju.",
    "Ivan nije tražio popularnost. Svjedočio je istinu i kada je to bilo teško. Vjera se često vidi u odluci da ne pristaneš na nešto loše, čak i kada si jedini u društvu.",
    "Isuse, oslobodi me potrebe da se svima svidim. Daj mi hrabrosti i blagosti u istini.",
    "Danas odbij sudjelovati u ogovaranju ili ponižavanju.",
    "Čijeg se mišljenja previše bojim?",
    "https://biblija.ks.hr/evandelje-po-mateju/11"
  ],
  [
    "Otvoreno srce",
    "Mt 11,16–19",
    "Isus govori o ljudima koji odbacuju i Ivana i njega, tražeći uvijek novi razlog.",
    "Možemo pronaći izgovor za sve: misa je dosadna, molitva nema smisla, drugi nisu bolji. Pitanja o vjeri su legitimna. Ali provjeri služe li mi pitanja traženju istine ili izbjegavanju susreta s Kristom.",
    "Gospodine, primi moje sumnje. Daj mi iskrenosti da tražim istinu i otvorenosti da čujem odgovor.",
    "Postavi jedno stvarno pitanje o vjeri osobi kojoj vjeruješ.",
    "Što bih htio razumjeti o Bogu?",
    "https://biblija.ks.hr/evandelje-po-mateju/11"
  ],
  [
    "Zahvalno srce",
    "Lk 17,11–19",
    "Od deset ozdravljenih samo se Samarijanac vraća zahvaliti Isusu.",
    "U Hrvatskoj se danas slavi bogoslužje zimskih kvatri, u zahvalu za Božja dobročinstva. Isus ozdravlja desetoricu, ali samo se jedan vraća. Zahvalnost otvara oči za dar koji nije naša zasluga. Možda još nisi dobio ono za što moliš, a već imaš nešto za što možeš zahvaliti.",
    "Gospodine, hvala ti za dobro koje često ne primjećujem. Nauči me prepoznati tvoje darove i biti zahvalan i u teškim danima.",
    "Zahvali Bogu za tri konkretna dara i osobi koja ti je danas pomogla.",
    "Koji Božji dar najčešće uzimam zdravo za gotovo?",
    "https://biblija.ks.hr/evandelje-po-luki/17"
  ],
  [
    "Svjedok svjetla",
    "Iv 1,6–8.19–28",
    "Ivan nije svjetlo, nego svjedok koji upućuje na Krista.",
    "Gaudete je nedjelja radosti. Ne moraš biti stalno dobro raspoložen da bi kršćanska nada bila stvarna. Radost se rađa iz Božje blizine, i usred poteškoća. Danas se sjeti i potrebitih, osobito u Nedjelju Caritasa.",
    "Isuse, ti si svjetlo i onda kad ga ne vidim. Daruj mi nadu i učini me svjedokom tvoje blizine.",
    "U dogovoru s obitelji daruj nešto korisno ili pomozi osobi u potrebi.",
    "Kako mogu biti svjedok svjetla bez nametanja?",
    "https://biblija.ks.hr/evandelje-po-ivanu/1"
  ],
  [
    "Tražiti istinu",
    "Mt 21,23–27",
    "Isus odgovara na pitanje o svojoj vlasti i razotkriva neiskrenost sugovornika.",
    "Ponekad pitanja postavljamo samo da pobijedimo u raspravi. Isus nas poziva na istinu koja može promijeniti i nas. Sveti Ivan od Križa podsjeća nas da put vjere prolazi i kroz trenutke tame.",
    "Gospodine, daj mi iskreno srce. I kad ne osjećam tvoju blizinu, pomozi mi ostati vjeran.",
    "Provedi dvije minute u tišini bez traženja posebnog osjećaja.",
    "Tražim li istinu ili samo potvrdu svog mišljenja?",
    "https://biblija.ks.hr/evandelje-po-mateju/21"
  ],
  [
    "Reći i učiniti",
    "Mt 21,28–32",
    "U prispodobi jedan sin odbije, ali se predomisli i izvrši očevu volju.",
    "Bog vidi i promjenu srca. Nisi zauvijek određen najgorom odlukom koju si donio. Obratiti se znači stvarno promijeniti smjer, uz Božju milost. Ako si posustao, možeš danas započeti ponovno.",
    "Oče, oprosti mi kada obećavam, a ne činim. Daj mi milost obraćenja i ustrajnosti.",
    "Popravi jednu konkretnu pogrešku koju možeš popraviti.",
    "Gdje se moje riječi i postupci razilaze?",
    "https://biblija.ks.hr/evandelje-po-mateju/21"
  ],
  [
    "I kad sumnjam",
    "Lk 7,18b–23",
    "Ivan šalje učenike pitati Isusa je li on onaj koji ima doći. Isus upućuje na svoja djela.",
    "Čak i Ivan, koji je naviještao Krista, postavlja pitanje. Sumnja ne mora biti kraj vjere; može postati početak dubljeg traženja. Isus ne odbacuje Ivanovo pitanje.",
    "Isuse, vjerujem; pomozi mojoj nevjeri. Daj mi strpljenja kad ne razumijem i pokaži mi tragove svoga djelovanja.",
    "Pročitaj odlomak polako, a zatim izreci Bogu svoje pitanje.",
    "Što mi je u vjeri najteže prihvatiti?",
    "https://biblija.ks.hr/evandelje-po-luki/7"
  ],
  [
    "O Mudrosti",
    "Mt 1,1–17",
    "Matej prikazuje Isusovo rodoslovlje i Božju vjernost kroz naraštaje.",
    "Od danas Crkva u večernjoj molitvi posebno zaziva Mesiju velikim O-antifonama. Isus ulazi u stvarnu ljudsku povijest, sa svim njezinim ranama. Ni tvoja obiteljska priča ne mora biti savršena da bi Bog u njoj djelovao.",
    "O Mudrosti, dođi i nauči nas putu razboritosti. Isuse, pomozi mi vidjeti da i moja povijest može postati mjesto tvoje milosti.",
    "Pomoli se za članove svoje obitelji, žive i pokojne.",
    "Gdje u svojoj povijesti trebam Božju blizinu?",
    "https://biblija.ks.hr/evandelje-po-mateju/1"
  ],
  [
    "O Adonaju",
    "Mt 1,18–25",
    "Josip prima anđelovu poruku i prihvaća Mariju i dijete Isusa.",
    "Josip se suočava s onim što nije planirao. Ne djeluje iz osvete niti ponižava Mariju. Njegova poslušnost Bogu očituje se u zaštiti i brizi. Vjera traži i odgovornost za drugoga.",
    "O Gospodine, dođi nas izbaviti. Sveti Josipe, moli za mene da postupam pravedno i blago.",
    "Ispuni jednu obvezu prema obitelji bez očekivanja pohvale.",
    "Kako postupam kada ne ide po mom planu?",
    "https://biblija.ks.hr/evandelje-po-mateju/1"
  ],
  [
    "O Korijene Jišajev",
    "Lk 1,5–25",
    "Zaharija prima navještaj o rođenju Ivana, koji će pripravljati narod Gospodinu.",
    "Zaharija i Elizabeta dugo čekaju. Božje vrijeme nije uvijek ono koje bismo sami izabrali. Nada ne znači uvjerenje da će se svaka želja ostvariti baš kako želimo; ona se oslanja na Boga koji je vjeran.",
    "O Korijene Jišajev, dođi nas osloboditi. Gospodine, čuvaj moju nadu i onda kada čekanje traje.",
    "Izmoli Očenaš za nakanu koju dugo nosiš.",
    "Mogu li se pouzdati u Boga i bez brzog odgovora?",
    "https://biblija.ks.hr/evandelje-po-luki/1"
  ],
  [
    "O Ključu Davidov",
    "Lk 1,26–38",
    "Marija prima navještaj da će roditi Sina Božjega i slobodno pristaje.",
    "Četvrta nedjelja došašća približava nas otajstvu utjelovljenja. Bog ne dolazi kao daleka ideja, nego kao čovjek. Marijino da pokazuje kako milost i sloboda mogu zajedno otvoriti vrata Kristu.",
    "O Ključu Davidov, dođi i oslobodi nas. Isuse, otvori vrata moga srca; Marijo, moli za mene.",
    "Sudjeluj na nedjeljnoj misi i poslušaj evanđelje s posebnom pažnjom.",
    "Koja vrata u svom životu zatvaram pred Bogom?",
    "https://biblija.ks.hr/evandelje-po-luki/1"
  ],
  [
    "O Istoče",
    "Lk 1,39–45",
    "Marija pohodi Elizabetu; susret je ispunjen radošću u Duhu Svetom.",
    "Marija nosi Krista drugome. Blizina Božića nije razlog da se zatvorimo u vlastite planove. Kristova prisutnost može nas potaknuti da i mi nekome donesemo vrijeme i pažnju.",
    "O Istoče, sjaju vječne svjetlosti, dođi. Isuse, pomozi mi donijeti tvoju blizinu onima koji su sami.",
    "Nazovi ili posjeti stariju osobu, ako je to moguće i sigurno.",
    "Kome mogu danas pokloniti vrijeme?",
    "https://biblija.ks.hr/evandelje-po-luki/1"
  ],
  [
    "O Kralju naroda",
    "Lk 1,46–56",
    "Marija veliča Gospodina koji uzvisuje ponizne i iskazuje milosrđe.",
    "Magnificat govori o Bogu koji vidi malene. Pred njim vrijednost čovjeka nije određena novcem, izgledom ili popularnošću. To je zahtjevan poziv da se odreknemo oholosti i gledamo druge očima vjere.",
    "O Kralju naroda, dođi i spasi čovjeka. Gospodine, nauči me zahvalnosti i poštovanju svakog čovjeka.",
    "Iskreno pohvali nečiji uspjeh bez uspoređivanja.",
    "Kome zavidim i zašto?",
    "https://biblija.ks.hr/evandelje-po-luki/1"
  ],
  [
    "O Emanuelu",
    "Lk 1,57–66",
    "Rađa se Ivan Krstitelj, a Zaharija potvrđuje njegovo ime.",
    "Emanuel znači Bog s nama. Isus nam ne dolazi kao nagrada za savršen život. Njegova je blizina dar koji nas poziva na obraćenje i povjerenje. Ako već dugo nisi bio na ispovijedi, još uvijek možeš doći.",
    "O Emanuelu, dođi nas spasiti. Isuse, hvala ti što me tražiš; daj mi hrabrosti vratiti se tebi.",
    "Provjeri raspored ispovijedi u župi ili odvoji vrijeme za miran ispit savjesti.",
    "Što me sprječava da se vratim Kristu?",
    "https://biblija.ks.hr/evandelje-po-luki/1"
  ],
  [
    "Zora koja dolazi",
    "Lk 1,67–79",
    "Zaharija zahvaljuje Bogu zbog njegova pohoda i najavljuje svjetlo onima koji su u tami.",
    "Na Badnjak ujutro Crkva moli s iščekivanjem. Večeras slavimo rođenje Spasitelja. Možda tvoja obitelj nije onakva kakvu bi želio; Krist dolazi i u naše stvarne, nesavršene okolnosti.",
    "Dođi, Gospodine Isuse. Rasvijetli ono što je u meni tamno. Daruj mir našim obiteljima i onima koji večeras nemaju doma.",
    "Pročitaj izvještaj o rođenju u Lk 2,1–20 i ponudi pomoć kod kuće.",
    "Što bih večeras želio donijeti Isusu?",
    "https://biblija.ks.hr/evandelje-po-luki/1"
  ],
  [
    "Riječ je tijelom postala",
    "Iv 1,1–18",
    "Vječna Riječ postaje čovjekom i dolazi među nas.",
    "Božić nije samo sjećanje na rođenje djeteta. Sin Božji uzeo je našu ljudsku narav radi našega spasenja. Isti Krist danas nam se daruje u Euharistiji. Neka se radost Božića nastavi i nakon blagdana.",
    "Isuse Kriste, hvala ti što si došao među nas. Primi moj život i daj mi milost da živim kao tvoje dijete. Ostani s nama.",
    "Sudjeluj na božićnoj misi ako možeš i čestitaj Božić nekome tko je sam.",
    "Kako mogu i nakon Božića ostati blizu Kristu?",
    "https://biblija.ks.hr/evandelje-po-ivanu/1"
  ]
];
