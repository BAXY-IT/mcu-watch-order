// Each line is a watchable unit. A range like 1:8-16 means season 1, episodes 8 through 16.
// Stable identifiers keep progress independent of the order and translations.
const chapters = [
 ['Początki','Do 1995 roku'],
 ['Narodziny Avengers','2008–2012'],
 ['Po bitwie o Nowy Jork','2013–2015'],
 ['Obrońcy Nowego Jorku','2015–2016'],
 ['Podzieleni bohaterowie','2016–2018'],
 ['Wojna o Kamienie Nieskończoności','2018–2023'],
 ['Po powrocie','2023–2024'],
 ['Światy Spider-Mana','Przed No Way Home'],
 ['Multiwersum','2024–2025'],
 ['Nowe drużyny','2025–2026'],
 ['Mutanci i inne rzeczywistości','Po 2. sezonie Loki'],
 ['Droga do Doomsday','2026–2028'],
 ['Archiwum Spider-Mana','Seriale z lat 1967–2020']
];
const tracks={
 f:'X-Men · 20th Century Fox',q:'Fantastic Four · 20th Century Fox',y:'X-Men · Seriale FOX i FX',
 m:'MCU', d:'Marvel Studios · Disney+', n:'Netflix · The Defenders Saga', t:'Marvel Television', s:'Spider-Man i Sony', x:'Inne uniwersum', b:'Materiał dodatkowy', a:'Archiwum Spider-Mana'
};
const rawCatalog=`
#0
eyes|Eyes of Wakanda|2025|1:4|1260 p.n.e. – 1896|d|Cztery wyprawy do różnych epok. Kolejne odcinki prowadzą przez Kretę w 1260 r. p.n.e., Troję w 1200 r. p.n.e., Chiny w 1400 r. i Etiopię w 1896 r. To najwcześniejszy punkt osi Disney+.|Oczy Wakandy|eyes
cap|Captain America: The First Avenger|2011|124|1943–1945|m|Zacznij od wojennej historii Steve’a Rogersa. Krótkie sceny z późniejszych lat nie zmieniają miejsca filmu na osi.|Kapitan Ameryka Pierwsze starcie Steve Rogers|timeline
carter|Agent Carter|2015|1:8|1946|t|Peggy Carter wraca do pracy w Nowym Jorku rok po wojennych wydarzeniach z The First Avenger.|Agentka Carter Peggy|shield
carter2|Agent Carter|2016|2:10|1947|t|Druga sprawa Peggy prowadzi do Los Angeles. Po tym sezonie najlepiej obejrzeć krótkometrażowy epilog.|Agentka Carter Peggy|shield
agent|Marvel One-Shot: Agent Carter|2013|k15|1946¹|m|Ten krótki film powstał przed serialem i podaje rok 1946. Oglądamy go jako domknięcie obu sezonów za sugestią producentek. W ścisłej chronologii Disney+ jest tuż po The First Avenger.|Agentka Carter|peggy
marvel|Captain Marvel|2019|124|1995|m|W połowie lat 90. poznajemy Carol Danvers i młodszego Nicka Fury’ego. Pierwszą scenę w napisach zostaw na czas po Infinity War.|Kapitan Marvel Carol Danvers Nick Fury|spy
#1
iron|Iron Man|2008|126|2008|m|Początek historii Tony’ego Starka. Rok 2008 pochodzi z osi książkowej. Wczesne dialogi i późniejsze retrospekcje nie zawsze zgadzają się co do odstępów między filmami.|Tony Stark|dates
iron2|Iron Man 2|2010|125|2010|m|Początek tzw. wielkiego tygodnia Fury’ego. Wydarzenia z kolejnych dwóch filmów częściowo dzieją się równocześnie.|Tony Stark|fury
hulk|The Incredible Hulk|2008|112|2010|m|W czasie gdy Stark zajmuje się własnymi problemami, Bruce Banner trafia na radar S.H.I.E.L.D. Kolejność całych filmów jest umowna.|Niesamowity Hulk Bruce Banner|fury
hammer|Marvel One-Shot: A Funny Thing Happened on the Way to Thor’s Hammer|2011|k4|2010|m|Krótki przystanek Phila Coulsona w drodze z Kalifornii do Nowego Meksyku, między Iron Man 2 a Thor.|Zabawna rzecz wydarzyła się w drodze po młot Thora|timeline
thor|Thor|2011|115|2010|m|Wydarzenia w Nowym Meksyku zamykają trzy równoległe wątki. Teraz możesz sięgnąć po komiks Fury’s Big Week.|Asgard|fury
consult|Marvel One-Shot: The Consultant|2011|k4|2010|m|Rozmowa Coulsona i Sitwella pomaga zrozumieć scenę z końcówki The Incredible Hulk.|Konsultant|timeline
av|The Avengers|2012|143|2012|m|Pierwsza wspólna misja Avengers i punkt odniesienia dla późniejszych seriali z Nowego Jorku.|Avengers Zgromadzenie|dates
item|Marvel One-Shot: Item 47|2012|k12|2012|m|Krótka historia o tym, co pozostało na ulicach po bitwie o Nowy Jork.|Przedmiot 47 Obiekt 47|timeline
#2
iron3|Iron Man 3|2013|130|2013|m|Na liście Disney+ film widnieje po Thor: The Dark World. Tutaj wyprzedza pilot Agents of S.H.I.E.L.D., bo serial już od pierwszego odcinka korzysta z technologii pokazanej w tym filmie.|Tony Stark|shield
shield|Agents of S.H.I.E.L.D.|2013|1:1-7|2013|t|Zatrzymaj się po odcinku The Hub. Następny pokazuje skutki wydarzeń w Londynie.|Agenci Tarczy SHIELD|shield
thor2|Thor: The Dark World|2013|112|2013|m|Odcinek The Well wprost nawiązuje do finału tej historii. Obejrzyj film przed powrotem do agentów.|Thor Mroczny świat|shield
shield-b|Agents of S.H.I.E.L.D.|2013|1:8-16|2013–2014|t|Od The Well do End of the Beginning. Zrób przerwę przed odcinkiem 17, który ujawnia wydarzenia z The Winter Soldier.|Agenci Tarczy SHIELD|shield|shield
hail|Marvel One-Shot: All Hail the King|2014|k14|Po Iron Man 3|m|Epilog historii Trevora Slattery’ego. Przyda się również znacznie później, przed Shang-Chi.|Niech żyje król|timeline
cap2|Captain America: The Winter Soldier|2014|136|2014|m|Obejrzyj między odcinkami 16 i 17 pierwszego sezonu Agents of S.H.I.E.L.D. Obie produkcje pokazują różne strony tych samych wydarzeń.|Kapitan Ameryka Zimowy Żołnierz|shield
shield-c|Agents of S.H.I.E.L.D.|2014|1:17-22|2014|t|Turn, Turn, Turn dzieje się równolegle z filmem. Teraz możesz dokończyć pierwszy sezon.|Agenci Tarczy SHIELD|shield|shield
guardians|Guardians of the Galaxy|2014|122|2014|m|Pierwsza wyprawa Strażników. Główna akcja rozgrywa się w tym samym roku co The Winter Soldier.|Strażnicy Galaktyki|dates
groot|I Am Groot|2022|1:1-1|2014|d|Tylko pierwszy odcinek, Groot’s First Steps. Wcześniejsza wersja osi Disney+ umieszczała tę krótką historię między dwoma filmami Strażników.|Ja jestem Groot|groot
guardians2|Guardians of the Galaxy Vol. 2|2017|136|2014|m|Mimo trzyletniej przerwy między premierami minęło zaledwie kilka miesięcy od poprzedniego filmu.|Strażnicy Galaktyki 2|dates
groot-b|I Am Groot|2022|1:2-5|2014|d|Dokończ pierwszy sezon po drugiej części przygód Strażników.|Ja jestem Groot|groot|groot
groot2|I Am Groot|2023|2:5|Po Vol. 2|d|Pięć kolejnych krótkich historii małego Groota. Oba sezony mieszczą się przed Infinity War.|Ja jestem Groot|timeline
dd|Daredevil|2015|1:13|ok. 2014–2015|n|Tu zaczyna się nowojorska saga Defenders. Od bitwy w The Avengers minęło już trochę czasu.|Matt Murdock|netflix
shield2|Agents of S.H.I.E.L.D.|2014|2:1-10|2014|t|Pierwszy wątek drugiego sezonu kończy odcinek What They Become. To wygodna przerwa na historię Jessiki.|Agenci Tarczy SHIELD|spy
jj|Jessica Jones|2015|1:13|ok. 2015|n|Druga część sagi Defenders. Zwróć uwagę na Luke’a Cage’a przed jego własnym serialem.||netflix
shield2-b|Agents of S.H.I.E.L.D.|2015|2:11-19|2015|t|Odcinek The Dirty Half Dozen prowadzi wprost do pierwszej misji w Age of Ultron.|Agenci Tarczy SHIELD|shield|shield2
ultron|Avengers: Age of Ultron|2015|141|2015|m|Obejrzyj po odcinku 19 drugiego sezonu Agentów. Wróć do serialu zaraz po filmie.|Avengers Czas Ultrona|shield
shield2-c|Agents of S.H.I.E.L.D.|2015|2:20-22|2015|t|Scars rozlicza wydarzenia z Sokowii, a dwuczęściowy finał zamyka sezon.|Agenci Tarczy SHIELD|shield|shield2
whih|WHIH Newsfront|2015|1:5|2015|b|Pierwsza seria internetowych wiadomości wprowadza Scotta Langa przed Ant-Man. Wliczamy zwiastun programu.|WHiH Scott Lang|whih
ant|Ant-Man|2015|117|2015|m|Po wydarzeniach z Sokowii przenosimy się do San Francisco. Zgodnie z Disney+ następny jest drugi sezon Daredevil.|Scott Lang|timeline
#3
dd2|Daredevil|2016|2:13|ok. 2015|n|Wątki sezonu nakładają się na Luke Cage. Zostawiamy całe sezony w kolejności Disney+. Tutaj po raz pierwszy pojawia się Frank Castle.|Matt Murdock Punisher|netflix
lc|Luke Cage|2016|1:13|ok. 2015|n|Harlem po pierwszym sezonie Jessica Jones. Claire Temple łączy tę historię z drugim sezonem Daredevil.||netflix
if|Iron Fist|2017|1:13|ok. 2016|n|Ostatnia solowa historia przed spotkaniem czwórki bohaterów.|Danny Rand|netflix
def|The Defenders|2017|1:8|ok. 2016|n|Wspólna historia po pierwszych sezonach Jessica Jones, Luke Cage i Iron Fist oraz drugim sezonie Daredevil.|Defenders Daredevil Jessica Jones Luke Cage Iron Fist|netflix
shield3|Agents of S.H.I.E.L.D.|2015|3:1-19|2015–2016|t|Od Laws of Nature do Failed Experiments. Przed kolejnym odcinkiem zobacz, co wydarzyło się w Civil War.|Agenci Tarczy SHIELD|shield
whih2|WHIH Newsfront|2016|2:5|2016|b|Druga kampania wiadomości dotyczy Avengers i poprzedza Civil War. To odcinki 6–10 w numeracji ciągłej.||whih|whih
civil|Captain America: Civil War|2016|147|2016|m|Punkt zwrotny dla Avengers. To też pierwszy występ Petera Parkera granego przez Toma Hollanda.|Kapitan Ameryka Wojna bohaterów Spider-Man Tom Holland|dates
shield3-b|Agents of S.H.I.E.L.D.|2016|3:20-22|2016|t|Od Emancipation do finału sezonu. Agentów dotyczą teraz decyzje podjęte w Civil War.|Agenci Tarczy SHIELD|shield|shield3
team|Team Thor|2016|k4|W trakcie Civil War|b|Żartobliwa, alternatywna wersja tego, co Thor robił w czasie sporu Avengers.|Drużyna Thora|spy
team2|Team Thor: Part 2|2017|k5|Po Team Thor|b|Druga komediowa historia współlokatorów. Oglądaj od razu po pierwszej części.|Drużyna Thora 2|spy
#4
widow|Black Widow|2021|134|2016|m|Główna historia Natashy rozgrywa się tuż po konflikcie Avengers. Uwaga na spoiler. Scenę po napisach obejrzyj dopiero po Avengers: Endgame.|Czarna Wdowa|spy
panther|Black Panther|2018|134|2016|m|Mija mniej więcej tydzień od Civil War. Wątki Wakandy i Natashy częściowo się pokrywają.|Czarna Pantera|dates
home|Spider-Man: Homecoming|2017|133|2016|m|Peter wraca do szkoły kilka miesięcy po Civil War. Napis o ośmiu latach od The Avengers jest błędem chronologii.|Tom Holland Peter Parker|dates
pun|The Punisher|2017|1:13|ok. 2016|n|Pierwszy solowy sezon Franka Castle’a oglądaj po drugim sezonie Daredevil i po The Defenders.|Frank Castle|netflix
shield4|Agents of S.H.I.E.L.D.|2016|4:1-8|2016|t|Pierwszy rozdział sezonu z Ghost Riderem. Zrób przerwę po The Laws of Inferno Dynamics.|Agenci Tarczy SHIELD|shield
strange|Doctor Strange|2016|115|2016–2017|m|Szkolenie Stephena trwa wiele miesięcy i przecina się z kilkoma innymi opowieściami. Tu trzymamy się kolejności filmów Disney+.|Doktor Strange|timeline
sling|Agents of S.H.I.E.L.D.: Slingshot|2016|1:6|2016|t|Krótki serial o Yo-Yo opowiada głównie o przeszłości. Ramowa historia pasuje do przerwy po ósmym odcinku czwartego sezonu.|Agenci Tarczy SHIELD|sling
shield4-b|Agents of S.H.I.E.L.D.|2017|4:9-22|2017|t|Od Broken Promises do World’s End, bez dalszych przerw na filmy.|Agenci Tarczy SHIELD|shield|shield4
jj2|Jessica Jones|2018|2:13|ok. 2017|n|Wracamy do Alias Investigations już po wspólnej historii Defenders.||netflix
inh|Inhumans|2017|1:8|ok. 2017|t|Osobny wątek królewskiej rodziny z Attilanu. Miejsce względem nowojorskich seriali jest przybliżone.|Inhumans Marvel Nieludzie|advisor
run|Runaways|2017|1:10|ok. 2017|t|Pierwsza historia grupy z Los Angeles. Nie ma ścisłej daty względem przygód Avengers.|Uciekinierzy|advisor
run2|Runaways|2018|2:13|ok. 2017–2018|t|Sezon zaczyna się tuż po poprzednim. Przed trzecim obejrzyj oba sezony Cloak & Dagger.|Uciekinierzy|wrap
cloak|Cloak & Dagger|2018|1:10|ok. 2017|t|Poznaj Tandy i Tyrone’a w Nowym Orleanie. Ich wątek przyda się przed finałowym sezonem Runaways.|Płaszcz i Sztylet|wrap
lc2|Luke Cage|2018|2:13|ok. 2017|n|Druga historia z Harlemu następuje po drugim sezonie Jessica Jones i poprzedza powrót Danny’ego Randa.||netflix
if2|Iron Fist|2018|2:10|ok. 2017|n|Dziesięć odcinków po spotkaniu Defenders. Oglądaj po drugim sezonie Luke Cage.|Danny Rand|netflix
dd3|Daredevil|2018|3:13|ok. 2017|n|Historia Matta po The Defenders. To ostatni sezon oryginalnego serialu, ale do Matta wrócimy w Born Again.|Matt Murdock|netflix
rag|Thor: Ragnarok|2017|130|2017|m|Po spotkaniu z Doktorem Strange’em Thor rusza dalej. Scena w napisach prowadzi ku Infinity War.|Thor Ragnarok|timeline
darryl|Team Darryl|2018|k6|Po Ragnarok|b|Komediowe domknięcie obu części Team Thor po poznaniu postaci z Ragnarok.|Drużyna Darryla|spy
pun2|The Punisher|2019|2:13|ok. 2018|n|Drugi sezon Franka Castle’a przypada między ostatnimi sezonami Daredevil i Jessica Jones.|Frank Castle|netflix
jj3|Jessica Jones|2019|3:13|ok. 2018|n|Ostatni z trzynastu sezonów nowojorskiej sagi Netflixa.||netflix
cloak2|Cloak & Dagger|2019|2:10|ok. 2018|t|Dokończ historię tej dwójki, zanim włączysz sezon trzeci Runaways.|Płaszcz i Sztylet|wrap
shield5|Agents of S.H.I.E.L.D.|2017|5:1-18|2017–2018|t|Początek wybiera się w odległą przyszłość. Dla ciągłości oglądaj po sezonie czwartym. Zatrzymaj się na All Roads Lead…|Agenci Tarczy SHIELD|shield
ant2|Ant-Man and the Wasp|2018|118|2018|m|Fabuła poprzedza Infinity War. Obie sceny w napisach zostaw do zakończenia tego filmu.|Ant-Man i Osa|spy
#5
inf|Avengers: Infinity War|2018|149|2018|m|Teraz możesz wrócić do odłożonych scen z Captain Marvel i Ant-Man and the Wasp. Końcówka piątego sezonu Agentów dzieje się równolegle.|Avengers Wojna bez granic Spider-Man Tom Holland|spy
shield5-b|Agents of S.H.I.E.L.D.|2018|5:19-22|2018|t|Ostatnie cztery odcinki zachodzą na Infinity War. Granica po odcinku 18 jest praktyczną propozycją, a nie dokładną godziną wydarzeń.|Agenci Tarczy SHIELD|shield|shield5
run3|Runaways|2019|3:10|ok. 2018–2019|t|Obejrzyj po drugim sezonie Cloak & Dagger ze względu na wspólny odcinek. Data względem Infinity War pozostaje umowna.|Uciekinierzy|wrap
shield6|Agents of S.H.I.E.L.D.|2019|6:13|ok. 2019|t|Minął rok od finału poprzedniego sezonu. Związek z filmową ciągłością staje się niejednoznaczny.|Agenci Tarczy SHIELD|shield
shield7|Agents of S.H.I.E.L.D.|2020|7:13|Różne epoki|t|Finałowa podróż w czasie jest kontynuacją sezonu szóstego. Nie rozrzucamy odcinków po wcześniejszych epokach.|Agenci Tarczy SHIELD|shield
hel|Helstrom|2020|1:10|Osobny świat|x|Niezależna produkcja Marvel Television. Twórca wyraźnie oddzielił ją od MCU. Opcjonalny przystanek w przerwie między filmami Avengers.||hel
end|Avengers: Endgame|2019|181|2018–2023|m|Film zaczyna się zaraz po Infinity War i obejmuje pięcioletni przeskok. Możesz już obejrzeć scenę po napisach Black Widow. Dodatkowe sceny z wersji Encore zostaw na czas przed Doomsday.|Avengers Koniec gry Spider-Man Tom Holland|encore
#6
loki|Loki|2021|1:6|Poza czasem|d|Punktem wyjścia jest powrót do 2012 roku pokazany w Endgame. Potrzebujesz kontekstu całego filmu.||dates
what|What If…?|2021|1:9|Multiwersum|d|Alternatywne warianty znanych historii najlepiej oglądać po finale pierwszego sezonu Loki.|A gdyby|dates
zombie|Marvel Zombies|2025|1:4|Inny 2023|d|Rozwinięcie piątego odcinka pierwszego sezonu What If…? Akcja toczy się pięć lat później w tamtej rzeczywistości.|Marvel Zombi|animation
wanda|WandaVision|2021|1:9|2023|d|Główny wątek rozpoczyna się około trzech tygodni po Endgame. Wróci w Multiverse of Madness, Agatha All Along i VisionQuest.|Wanda Vision|vision
shang|Shang-Chi and the Legend of the Ten Rings|2021|132|2024|m|Wiosna po Endgame. Przyda się znajomość Iron Man 3 oraz krótkiego All Hail the King.|Shang-Chi i legenda dziesięciu pierścieni|dates
falcon|The Falcon and the Winter Soldier|2021|1:6|2024|d|Mniej więcej pół roku po Endgame. Ten wątek Sama i Bucky’ego wraca w Brave New World i Thunderbolts*.|Falcon i Zimowy Żołnierz|dates
todo|Peter’s To-Do List|2019|k4|2024|b|Krótka sekwencja przygotowań Petera do szkolnego wyjazdu. Dodatek do domowego wydania Far From Home.|Spider-Man Tom Holland lista zadań Petera|peter
far|Spider-Man: Far From Home|2019|129|2024|m|Mija około ośmiu miesięcy od Endgame. Obejrzyj obie sceny po napisach, żeby zachować ciągłość historii Petera.|Spider-Man Daleko od domu Tom Holland Peter Parker|spider
bugle|The Daily Bugle|2019|1:6|Po Far From Home|b|Pierwsza internetowa kampania fikcyjnego portalu. Oglądaj po napisach Far From Home.|Spider-Man J Jonah Jameson|bugle|far
eternals|Eternals|2021|156|2024|m|Retrospekcje sięgają starożytności, lecz główna akcja toczy się już po Endgame. Tu przyjmujemy miejsce z Disney+.|Przedwieczni|timeline
#7
spider|Spider-Man|2002|121|Świat Raimiego|s|Początek trylogii z Tobeyem Maguire’em. Ten i cztery kolejne filmy to osobne historie, które warto znać przed No Way Home.|Tobey Maguire Peter Parker Sam Raimi|spider
spider2|Spider-Man 2|2004|127|Świat Raimiego|s|Druga część trylogii. Między pierwszym i drugim filmem w życiu Petera upłynęły około dwa lata.|Tobey Maguire Peter Parker Sam Raimi|spider
spider3|Spider-Man 3|2007|139|Świat Raimiego|s|Zamknięcie trylogii z Tobeyem Maguire’em. Następny film rozpoczyna nową wersję historii.|Tobey Maguire Peter Parker Sam Raimi|spider
amazing|The Amazing Spider-Man|2012|136|Świat Webba|s|Nowy początek Petera Parkera z Andrew Garfieldem w roli głównej.|Niesamowity Spider-Man Andrew Garfield Peter Parker Marc Webb|spider
amazing2|The Amazing Spider-Man 2|2014|142|Świat Webba|s|Druga część historii Petera i Gwen. Obejrzyj przed ponownym spotkaniem z Peterem Toma Hollanda.|Niesamowity Spider-Man 2 Andrew Garfield Peter Parker Marc Webb|spider
venom|Venom|2018|112|Świat Sony|s|Początek trylogii Eddiego Brocka. To opcjonalne wprowadzenie do wątku, który zahacza o MCU.|Spider-Man Eddie Brock Tom Hardy|sony
venom2|Venom: Let There Be Carnage|2021|97|Świat Sony|s|Zostań do sceny w napisach. Łączy tę serię z kolejnym filmem o Spider-Manie.|Venom 2 Carnage Spider-Man Eddie Brock Tom Hardy|sony
#8
no|Spider-Man: No Way Home|2021|148|2024|m|Wracamy do głównej osi, dokładnie do następstw Far From Home. Wątek rozciąga się od lata do końca roku.|Spider-Man Bez drogi do domu Tom Holland Peter Parker|spider
bugle2|The Daily Bugle|2021|2:19|Po No Way Home|b|Materiały z kampanii No Way Home obejmują różne punkty fabuły. Najbezpieczniej obejrzeć je po filmie.|Spider-Man J Jonah Jameson|bugle|no
venom3|Venom: The Last Dance|2024|110|Świat Sony|s|Kontynuacja scen z napisów Let There Be Carnage i No Way Home. Domknięcie trylogii Eddiego Brocka.|Venom 3 Ostatni taniec Spider-Man Eddie Brock Tom Hardy|sony
morbius|Morbius|2022|104|Świat Sony|s|Osobna historia w świecie Sony. Scena w napisach zakłada znajomość No Way Home.|Spider-Man|sony
bugle3|The Daily Bugle|2022|3:4|Po Morbius|b|Cztery internetowe materiały towarzyszące Morbiusowi. To kampania z innego świata niż pierwsze dwa sezony.|Spider-Man Morbius|bugle|morbius
madame|Madame Web|2024|116|Inny 2003|s|Samodzielna historia z 2003 roku. Możesz ją obejrzeć w dowolnej chwili w ramach bloku Sony.|Spider-Man|sony
kraven|Kraven the Hunter|2024|127|Świat Sony|s|Niezależna opowieść o jednym z przeciwników Spider-Mana. Brak ustalonego miejsca w kalendarzu MCU.|Kraven Łowca Spider-Man|sony
miles|Spider-Man: Into the Spider-Verse|2018|117|Spider-Verse|s|Pierwszy rozdział przygód Milesa Moralesa. Animowane uniwersum ma swoją chronologię.|Spider-Man Uniwersum Miles Morales Gwen|spider
ham|Spider-Ham: Caught in a Ham|2019|k5|Spider-Verse|s|Krótki prequel o Peterze Porkerze z wydania domowego Into the Spider-Verse. Oglądaj jako dodatek po filmie.|Spider-Man Miles Morales|shorts
within|The Spider Within: A Spider-Verse Story|2023|k8|Spider-Verse|s|Krótka historia Milesa między filmami. Pokazana w 2023 roku, udostępniona szerzej w 2024.|Spider-Man Miles Morales|within
miles2|Spider-Man: Across the Spider-Verse|2023|140|Spider-Verse|s|Drugi film o Milesie i Gwen. Znajomość poprzedniego filmu jest kluczowa, starsze seriale są opcjonalne.|Spider-Man Poprzez multiwersum Miles Morales Gwen|spider
spidey|Your Friendly Neighborhood Spider-Man|2025|1:10|Inny świat|x|Alternatywne szkolne lata Petera. Ten serial Marvel Animation ma własną ciągłość, odrębną od Homecoming.|Spider-Man Przyjazny pająk z sąsiedztwa Peter Parker Disney+|animation
noir|Spider-Noir|2026|1:8|Inne lata 30.|s|Odrębny Nowy Jork lat 30. Serial z Nicolasem Cage’em ma wersję czarno-białą oraz kolorową. Liczymy go raz.|Spider-Man Prime Video|noir
strange2|Doctor Strange in the Multiverse of Madness|2022|126|Po No Way Home|m|Po WandaVision i wydarzeniach z No Way Home. Warto wcześniej znać też pierwszy sezon What If…?|Doktor Strange w multiwersum obłędu|dates
hawk|Hawkeye|2021|1:6|Grudzień 2024|d|Świąteczny Nowy Jork rok po Endgame. Warto znać Black Widow razem ze sceną po napisach oraz serial Daredevil.|Clint Barton Kate Bishop|dates
moon|Moon Knight|2022|1:6|2025|d|Samodzielny wątek na początku kolejnego roku, między Hawkeye a Wakanda Forever.|Księżycowy Rycerz|timeline
wakanda|Black Panther: Wakanda Forever|2022|161|2025|m|Główna historia po Endgame jest ważnym punktem odniesienia dla Ironheart. Zacznij od pierwszego filmu Black Panther.|Czarna Pantera Wakanda w moim sercu|dates
echo|Echo|2024|1:5|Maj 2025|d|Pięć miesięcy po Hawkeye. To również przystanek przed Daredevil: Born Again.|Maya Lopez|dates
she|She-Hulk: Attorney at Law|2022|1:9|ok. 2025|d|Historia Jennifer rozpoczyna się po Shang-Chi. Jej wątki czasowo nakładają się na inne produkcje.|Mecenas She-Hulk Jennifer Walters Daredevil|timeline
ms|Ms. Marvel|2022|1:6|2025|d|Pierwsza historia Kamali Khan przed filmem The Marvels.|Kamala Khan|timeline
thor4|Thor: Love and Thunder|2022|119|ok. 2025|m|Po Endgame i przed świątecznym spotkaniem ze Strażnikami Galaktyki.|Thor Miłość i grom|timeline
heart|Ironheart|2025|1:6|2025|d|Riri Williams wraca do Chicago około pół roku po Wakanda Forever. Serial miał premierę znacznie później.|Riri Williams|dates
wolf|Werewolf by Night|2022|p55|Data nieznana|d|Samodzielna opowieść grozy. Pozycja z Disney+ jest umowna, dokładnej daty nie podano. Wersja In Color to ta sama historia.|Wilkołak nocą|dates
holiday|The Guardians of the Galaxy Holiday Special|2022|p45|Grudzień 2025|d|Świąteczny rozdział po Love and Thunder. Zobacz przed Guardians of the Galaxy Vol. 3.|Strażnicy Galaktyki Coraz bliżej święta|dates
#9
ant3|Ant-Man and the Wasp: Quantumania|2023|125|2026|m|Rodzina Langa już po Endgame. Scena w napisach ma związek z drugim sezonem Loki.|Ant-Man i Osa Kwantomania|timeline
guardians3|Guardians of the Galaxy Vol. 3|2023|150|ok. 2026|m|Po świątecznym odcinku specjalnym wracamy do głównego wątku Strażników.|Strażnicy Galaktyki Volume 3|timeline
secret|Secret Invasion|2023|1:6|ok. 2026|d|Nick Fury i Skrullowie wiele lat po Captain Marvel. Przed kolejnym filmem z Carol Danvers.|Tajna inwazja|dates
marvels|The Marvels|2023|105|2026|m|Spotykają się wątki Captain Marvel, WandaVision i Ms. Marvel. Film następuje po Secret Invasion.|Marvels|dates
loki2|Loki|2023|2:6|Poza czasem|d|Dla Lokiego mija chwila od finału poprzedniego sezonu. Tutaj trzymamy się układu Disney+, po Quantumania i The Marvels.||timeline
what2|What If…?|2023|2:9|Multiwersum|d|Druga seria wariantów po finale pierwszego sezonu. Położenie względem filmów wynika z kolejności Disney+.|A gdyby|timeline
#10
xmen|X-Men ’97|2024|1:10|Inny 1997|x|Kontynuacja animowanego X-Men z 1992 roku. Jest osobną historią, niezależną od filmowych mutantów.|X-Men 97 Disney+|xmen
xmen2|X-Men ’97|2026|2:9|Różne epoki|x|Sezon drugi podejmuje wątki z finału pierwszego. Chronologia tego świata nie wyznacza dat wydarzeń w MCU.|X-Men 97 Disney+|xmen
four05|Fantastic Four|2005|106|Świat Foxa · 2005|q|Zacznij od wyprawy na stację kosmiczną. W tej wersji Johnny’ego Storma gra Chris Evans. Zobacz ją przed Deadpool & Wolverine, żeby rozpoznać tę obsadę.|Fantastyczna Czwórka Fantastyczna 4 Tim Story Johnny Storm Chris Evans|four
four07|Fantastic Four: Rise of the Silver Surfer|2007|91|Po filmie z 2005 r.|q|Drugi film Tima Story’ego kontynuuje losy tej samej drużyny. Na ślubie Reeda i Sue pojawia się Silver Surfer.|Fantastyczna Czwórka 2 Narodziny Srebrnego Surfera Galactus|surfer
four15|Fantastic Four|2015|100|Reboot z 2015 r.|q|Nowy początek z inną obsadą. W tej wersji kluczowy jest portal do innego wymiaru. The Fantastic Four: First Steps opowiada o kolejnej wersji drużyny.|Fantastyczna Czwórka Fantastyczna 4 Fant4stic Miles Teller Josh Trank|reboot
fxfirst|X-Men: First Class|2011|131|1962|f|W czasie kryzysu kubańskiego poznajemy młodych Charlesa Xaviera i Erika Lehnsherra. To wspólny punkt wyjścia dla obu wersji historii X-Men.|Pierwsza klasa Xavier Magneto|firstFox
fxorigins|X-Men Origins: Wolverine|2009|107|Lata 70.|f|Prolog sięga XIX wieku, ale najważniejsze wydarzenia dotyczą późniejszego programu Weapon X. Śledzimy tu pierwszą wersję losów Logana.|X-Men Geneza Wolverine Logan Weapon X|originsFox
fxone|X-Men|2000|104|Pierwsza linia czasu|f|Logan i Rogue trafiają do szkoły Xaviera. Film określa czas akcji jako niedaleką przyszłość. Od tego miejsca obejrzyj pierwszą trylogię po kolei.|Wolverine Magneto Xavier Rogue X-Men 1|oneFox
fxtwo|X2|2003|133|Po X-Men|f|Druga część trylogii wraca do przeszłości Wolverine’a i rozbudowuje wątek Williama Strykera. Film jest też znany jako X2: X-Men United.|X-Men 2 X2 X-Men United Wolverine|twoFox
fxlast|X-Men: The Last Stand|2006|103|Po X2|f|Zamknięcie oryginalnej trylogii i pierwsza filmowa wersja historii Phoenix. Jej konsekwencje prowadzą do The Wolverine.|Ostatni bastion X-Men 3 Jean Grey Phoenix|lastFox
fxwolf|The Wolverine|2013|126|Po The Last Stand|f|Wyprawa Logana do Japonii następuje po wydarzeniach trzeciego filmu. Zostań na scenę w napisach, która przygotowuje Days of Future Past.|Wolverine Japonia Logan|wolfFox
fxdays|X-Men: Days of Future Past|2014|131|2023 → 1973|f|To punkt rozgałęzienia. Zaczynamy w przyszłości znanej drużyny i wracamy do 1973 roku. Dzięki temu spotkanie obu obsad ma kontekst, a następne dwa filmy mogą pokazać zmienioną historię.|Przeszłość która nadejdzie Wolverine Rogue Cut|daysFox
fxapoc|X-Men: Apocalypse|2016|143|Nowa linia · 1983|f|Dziesięć lat po misji w 1973 roku śledzimy młodsze pokolenie X-Men. Od tego momentu wydarzenia mogą różnić się od znanej już trylogii.|Apokalipsa Xavier|apocFox
fxdark|Dark Phoenix|2019|113|Nowa linia · 1992|f|Dziewięć lat po Apocalypse drużyna rusza na misję w kosmosie. To druga wersja historii Jean Grey, osadzona w zmienionej linii czasu.|X-Men Mroczna Phoenix Jean Grey|darkFox
dead|Deadpool|2016|108|Świat mutantów|f|Pierwszy samodzielny film o Wade’zie Wilsonie. Ta wersja postaci ma inną historię niż Wade z X-Men Origins: Wolverine.|Wade Wilson Fox|fox
logan|Logan|2017|137|Inny 2029|f|Akcja rozgrywa się w przyszłości, ale Deadpool 2 zdradza ważne wydarzenie z tego filmu. Dlatego warto obejrzeć go już teraz.|Wolverine Fox|dead
dead2|Deadpool 2|2018|119|Po Deadpool|f|Kontynuacja przygód Wade’a. Zwróć uwagę na sekwencję w napisach.|Wade Wilson Fox|dead
fxnew|The New Mutants|2020|94|Data nieustalona|f|Historia pięciorga młodych mutantów rozgrywa się na uboczu. Jej miejsce względem przygód Deadpoola jest umowne. Tutaj zamyka kinowy cykl Foxa.|Nowi mutanci Illyana Magik|newFox
legion|Legion|2017|1:8|Osobny świat|y|Początek historii Davida Hallera. Serial FX ma własny styl i chronologię, więc trzy sezony możesz obejrzeć razem.|David Haller FX mutanci|legion
legion2|Legion|2018|2:11|Po 1. sezonie|y|Rozdziały 9–19 kontynuują pierwszy sezon. W tym miejscu nie trzeba wracać do żadnego z filmów.|David Haller FX mutanci|legion
legion3|Legion|2019|3:8|Po 2. sezonie|y|Rozdziały 20–27 zamykają historię Davida. Podróże w czasie dotyczą świata tego serialu.|David Haller FX mutanci|legion
gifted|The Gifted|2017|1:13|Osobny świat|y|Rodzina Struckerów żyje w rzeczywistości, w której X-Men zniknęli. Wątki obu sezonów tworzą oddzielną historię.|Naznaczeni Strucker mutanci|gifted
gifted2|The Gifted|2018|2:16|Po 1. sezonie|y|Drugi i ostatni sezon rozwija konflikt wewnątrz społeczności mutantów. Oglądaj bezpośrednio po pierwszym.|Naznaczeni Strucker mutanci|gifted
dead3|Deadpool & Wolverine|2024|128|Inny 2024|m|Osobista oś Wade’a prowadzi do 2024 roku, ale przyda się kontekst z drugiego sezonu Loki i filmu Logan.|Deadpool 3 i Wolverine|dates
#11
agatha|Agatha All Along|2024|1:9|2026|d|Mniej więcej trzy lata od WandaVision. Obejrzyj po drugim filmie Doctor Strange, zanim zaczniesz VisionQuest.|To zawsze Agatha|vision
what3|What If…?|2024|3:8|Multiwersum|d|Finał antologii. Najlepiej znać dwa poprzednie sezony, nawet jeśli poszczególne opowieści są samodzielne.|A gdyby|timeline
born|Daredevil: Born Again|2025|1:9|2026–2027|d|Po prologu akcja przeskakuje o rok. Przed powrotem Matta polecamy Daredevil z Netflixa, The Defenders, Hawkeye i Echo.|Daredevil Odrodzenie Matt Murdock|born
cap4|Captain America: Brave New World|2025|118|2027|m|Po wydarzeniach z The Falcon and the Winter Soldier. Przydatny jest również wątek z The Incredible Hulk.|Kapitan Ameryka Nowy wspaniały świat|dates
thunder|Thunderbolts*|2025|127|2027|m|Po Brave New World. Przydadzą się też Black Widow, The Falcon and the Winter Soldier oraz Ant-Man and the Wasp. Scena po napisach wybiega w przyszłość.|Nowi Avengers The New Avengers|dates
fantastic|The Fantastic Four: First Steps|2025|115|Inny 1964|m|Retrofuturystyczne lata 60. na Ziemi-828. Film lepiej poznać tutaj, w kontekście Thunderbolts* i przed Doomsday.|Fantastyczna Czwórka Fantastyczna 4 Pierwsze kroki|dates
wonder|Wonder Man|2026|1:8|2025–2027|d|Historia Simona Williamsa obejmuje dłuższy okres. To również dobry moment, by przypomnieć sobie All Hail the King.|Simon Williams|dates
born2|Daredevil: Born Again|2026|2:8|ok. 2027|d|Około pół roku po poprzednim sezonie. Równolegle w Nowym Jorku toczy się nowa historia Punishera.|Daredevil Odrodzenie Matt Murdock|born
last|The Punisher: One Last Kill|2026|p51|ok. 2027|d|Historia Franka Castle’a rozgrywa się w czasie drugiego sezonu Born Again. Oglądaj po nim jako osobny film specjalny.|Punisher Ostatnie starcie Frank Castle|last
day|Spider-Man: Brand New Day|2026|145|2028|m|Cztery lata po No Way Home. Oglądaj po The Punisher: One Last Kill. Historia dzieje się mniej więcej w tym samym czasie co VisionQuest.|Spider-Man Całkiem nowy dzień Tom Holland Peter Parker|day
vision|VisionQuest|2026|1:8|ok. 2028|d|Trzeci rozdział po WandaVision i Agatha All Along. Względem Brand New Day kolejność jest umowna.|Vision Quest|visiondate
doom|Avengers: Doomsday|2026|150|2028|m|Po Brand New Day i VisionQuest. Warto znać też The Fantastic Four: First Steps oraz scenę po napisach Thunderbolts*. Dodatkowe sceny z Endgame: Encore możesz zobaczyć tuż przed seansem.|Avengers Dzień zagłady|doom
`;
const archive=[
 ['sixty','Spider-Man',[1967,1968,1970],[20,19,13],'Pierwsza animowana seria o Peterze Parkerze. Liczymy pełne odcinki, także gdy zawierają dwie historie.'],
 ['seventy','The Amazing Spider-Man',[1977,1978],[6,7],'Z Nicholasem Hammondem. W pierwszym sezonie liczymy pilot Spider-Man i pięć odcinków. Spider-Man Strikes Back i Spider-Man: The Dragon’s Challenge to kinowe montaże odcinków.'],
 ['japan','スパイダーマン',[1978],[41],'Japoński Spider-Man (Supaidāman) studia Toei. Po odcinku 10 zobacz kinowy dodatek przed powrotem do odcinka 11.'],
 ['eighty','Spider-Man',[1981],[26],'Animowane przygody Petera z 1981 roku. W tym samym roku ruszyła też seria z jego przyjaciółmi.'],
 ['friends','Spider-Man and His Amazing Friends',[1981,1982,1983],[13,3,8],'Peter, Firestar i Iceman wspólnie stawiają czoła kolejnym przeciwnikom.'],
 ['nineties','Spider-Man: The Animated Series',[1994,1995,1996,1997,1997],[13,14,14,11,13],'Klasyczny serial Fox Kids z lat 90. Oglądaj pięć sezonów w kolejności emisji.'],
 ['unlimited','Spider-Man Unlimited',[1999],[13],'Peter wyrusza na Counter-Earth. Osobna serialowa interpretacja postaci.'],
 ['newanimated','Spider-Man: The New Animated Series',[2003],[13],'Animacja komputerowa MTV inspirowana filmem z 2002 roku. Dalsza fabuła jest niezależna.'],
 ['spectacular','The Spectacular Spider-Man',[2008,2009],[13,13],'Dwa sezony szkolnych przygód Petera. Serial ma odrębną ciągłość.'],
 ['ultimate','Ultimate Spider-Man',[2012,2013,2014,2016],[26,26,26,26],'Cztery sezony Disney XD, w tym Web-Warriors oraz vs. the Sinister 6. W Polsce znany jako Mega Spider-Man.'],
 ['parker','Marvel’s Spider-Man',[2017,2018,2020],[26,26,6],'Seria Disney XD. Sezon trzeci, Maximum Venom, liczymy jako sześć dłuższych odcinków.']
];
function makeCatalog(){
 let era;
 const rows=[];
 function insert(line){
  const [id,title,year,unit,period,track,note,pl='',ref='timeline',pic=id]=line.split('|');
  const [s,range]=unit.split(':');
  const [a,b]=range?range.split('-').map(Number):[1,1];
  const start=b?a:1, end=b||a;
  const season=range?+s:0, part=range?.includes('-');
  const type=season?'Serial':unit[0]==='k'?'Krótki metraż':unit[0]==='p'?'Specjalny':'Film';
  const minutes=season?0:Number(unit.replace(/^[kp]/,''));
  rows.push({id,title,year,period,track,note,pl,ref,pic,season,part,start,end,minutes,type,era,count:end-start+1,num:rows.length+1});
 }
 rawCatalog.trim().split('\n').forEach(l=>{if(l.startsWith('#'))era=+l.slice(1);else insert(l)});
 era=12;
 for(const [key,title,years,counts,note] of archive){
  const extra=key==='japan'?'Supaidāman Toei':key==='ultimate'?'Mega Spider-Man':'';
  if(key==='parker')insert('origin|Marvel’s Spider-Man: Origin Shorts|2017|1:6|Disney XD|a|Sześć krótkich historii przed pierwszym sezonem.||archive|parker');
  years.forEach((y,i)=>{
   if(key==='japan'){
    insert('jp1|スパイダーマン|1978|1:1-10|Toei|a|'+note+'|Spider-Man Supaidāman|jp|japan');
    insert('jpfilm|スパイダーマン|1978|k24|Toei|a|Wersja kinowa osadzona między odcinkami 10 i 11.|Spider-Man Supaidāman|jp|japan');
    insert('jp2|スパイダーマン|1978|1:11-41|Toei|a|Dalsze losy Takuyi Yamashiro po dodatku kinowym.|Spider-Man Supaidāman|jp|japan');
   }else insert([key+(i+1),title,y,(i+1)+':'+counts[i],'Poza MCU','a',note,extra,'archive',key].join('|'));
  });
 }
 return rows;
}
const catalog=makeCatalog();

// Disney+ Poland. Official production pages reviewed 2027-01-01.
const disneyPoland={
 "agatha": "5e474669-a4a2-4b90-a928-5ae7f845090c",
 "ant": "af42798c-b9db-457f-b748-5e1f029c1ece",
 "ant2": "3533ca7b-e187-4bf5-a65c-7c903cd2d4ad",
 "ant3": "eb1453f3-48aa-4af0-85f5-8ca4916c7415",
 "av": "d2ab699b-67da-4906-a7a4-5bc542c953cf",
 "born": "85e7a914-c8e6-41db-95df-c740dc2cf1b7",
 "cap": "8e68c43a-117c-4f4d-b217-0db106a1a614",
 "cap2": "ef333a5c-b855-4d3e-a7d9-d9e142b6dc7d",
 "cap4": "3064ac7f-ef4d-4f89-b92f-b5524da92a72",
 "carter": "e4cbebda-a890-4e99-9a29-40d2162f7d46",
 "civil": "2bd19267-1387-4b51-98e6-5189ff28e9c9",
 "consult": "cad91b86-ab50-4fce-882f-ae71c86c2938",
 "darryl": "4750ff79-de75-4660-9bee-e610ed6bcb56",
 "dd": "b03f0bdc-ebd5-44df-a16a-1a180a88873a",
 "dead": "17854bdb-0121-4327-80a0-699fdecd1aaa",
 "dead2": "27e84e56-31d3-4813-91ba-602cb52890f1",
 "dead3": "120ae1e6-2240-4924-a4ce-f8de6e28b0b1",
 "def": "61687bed-4a66-4657-9252-df80ca1d1fbc",
 "echo": "3c9aa47d-88c2-455b-a63b-4be76b666a55",
 "eighty": "40b68b03-3047-4233-bec1-a304efdb9bfb",
 "end": "b39aa962-be56-4b09-a536-98617031717f",
 "eternals": "b042efa2-6650-48fd-bf35-ea285a5a5649",
 "eyes": "8d16eb3d-b7e5-4c43-abda-a281be4d284a",
 "falcon": "3c08a31a-2350-4aaf-90d0-88def4c551bf",
 "fantastic": "2142a7a9-4c49-438d-a492-296c4e08b714",
 "four05": "d6592baa-0dc6-4549-a0cb-3b93a3b0e260",
 "four07": "06810fd3-a12e-4185-829b-36b3c814ce97",
 "four15": "f7f1d27d-6d5a-479d-8a06-fa53689bf61c",
 "fxapoc": "3ea207ed-b92e-4e71-9ce6-5c0d8afd4265",
 "fxdark": "180356b5-0596-4333-891f-e48c526a0803",
 "fxdays": "5b3d1005-eb3b-41bb-8ac6-a025263d8106",
 "fxfirst": "9f9e9ae3-88d8-467b-8969-28d253cc4687",
 "fxlast": "e0f6bbed-cea5-41c1-b787-478f21255898",
 "fxone": "e9f59c82-de76-4a18-a849-192532ff9b2d",
 "fxorigins": "82480f3f-6f11-4feb-8c4e-b32c0aca2c53",
 "fxtwo": "54748282-5bf7-496c-8db9-a9aa3b7f57ac",
 "fxwolf": "0f3b4bfe-aa16-43f2-8a11-d5586c6e6c8f",
 "gifted": "b50703ac-5fcd-48dd-8547-272f8fa519b9",
 "groot": "38f451b9-22df-4784-b580-4e4db4b92dba",
 "guardians": "c9ee959b-7249-4a4c-9708-9ffd1ddb00f1",
 "guardians2": "9fcd7087-c151-49dc-aeb9-b2f9943fd4e6",
 "guardians3": "820f0ded-3254-42c5-a7e4-7c044ff6dd65",
 "hail": "14988369-345c-4984-9c16-59428bd70609",
 "hammer": "b45838e2-aa7a-4985-923d-9fe949e40ece",
 "hawk": "128482e8-a9bc-4289-9c0d-83a975d823f3",
 "heart": "b2b50b9a-a055-4b31-a609-8ec46f3add98",
 "holiday": "1a15fe60-3236-4242-a699-a4e3392cf112",
 "hulk": "30d00f7b-331a-4f43-b9e1-1989d39cb1a3",
 "if": "d251acf8-4a1a-48d1-b3b7-d9513afeaac0",
 "inf": "9a136e06-852a-41bf-b71d-fa061cb43225",
 "inh": "f93e8212-c6c0-4a2f-a147-ad220f3481c8",
 "iron": "0c520152-b81f-4c20-9310-003debd1947e",
 "iron2": "85c5529d-c053-4fa4-9957-4906eb5aedc6",
 "iron3": "e8569c2d-85ec-42a4-8811-b2618d494a40",
 "jj": "6e31f304-024a-41a2-97a5-5a7ced0345a8",
 "last": "c5b69f75-f159-4749-873d-9a1d1a4eb878",
 "lc": "0e8ba0c3-47da-44d4-bab5-1c6f5d6e61a0",
 "legion": "ae87e56c-5b3b-44f6-9154-b07c8e60fe6c",
 "logan": "7c1743ec-7cd6-4da4-9e8c-b713ad4e634a",
 "loki": "8f8c5cbb-e5ba-4285-9e2c-86abcac9fd50",
 "marvel": "1e383a14-1ea6-4345-9ab8-fd37618669af",
 "marvels": "75c90eca-8969-4edb-ac1a-7165cff2671c",
 "moon": "330062c7-20c5-45e1-b6c5-e1e096055d75",
 "ms": "7bf8d7e6-9739-4fee-86c0-f4afc48b152c",
 "nineties": "404d8ab1-36ab-4e54-92da-9aa0c847c8c9",
 "origin": "133d6369-075f-44ab-ae24-d4781a291d3b",
 "panther": "8904b1b5-da2c-4ff1-b389-dc81825559fd",
 "parker": "9a45dce7-ab64-4da8-8089-47a87d5db9ec",
 "pun": "bbe154ae-af21-49dd-8129-90077e61c991",
 "rag": "766280de-0c00-4781-a388-2c85c5b4e259",
 "secret": "4cfe6313-7f5e-4544-af84-d31bf718f65a",
 "shang": "92243dd0-bcfe-4365-ae76-1fa3cf1a2ab9",
 "she": "b1c3c897-b925-4236-88e4-1ceed3623a46",
 "shield": "63516dff-91f8-4deb-b110-d22552f329cb",
 "spidey": "b1417e49-48ad-4827-bfd6-94580ecbecd7",
 "strange": "43a741e8-2369-4577-9bec-ef94f4aaae0b",
 "strange2": "6fe6062c-2499-4f44-a48a-fc93f59cb504",
 "team": "abc1bb00-77b3-40e0-b1e6-dad2739f2236",
 "thor": "479d41e3-8438-4ba4-b93d-8223220e069c",
 "thor2": "7c4f4e28-4152-4f64-90ec-8b7f682c33d4",
 "thor4": "0007d7a0-2515-411e-9294-2de6a7b8d00e",
 "thunder": "f51dce23-7d8f-490a-9f0c-be1b5432c2a9",
 "ultimate": "a2e424b4-ad77-4733-9f74-fd11222339a8",
 "ultron": "42329b99-0953-4f1a-9420-a0dbf7733e95",
 "vision": "8744ec55-8d14-4631-99b4-c889a2d6013f",
 "wakanda": "86e14fdb-3841-4282-ad38-07c8c4aab4b6",
 "wanda": "90affd1f-0851-48bc-9cab-c142d5c9c20c",
 "what": "fc588cfe-ff2b-4a44-abbd-d76359ce778f",
 "widow": "d9cd6bd1-bcf8-4a3b-8f92-0fdd4f79ac08",
 "wolf": "ad2fd4e8-062b-45b9-b2c5-8b8779873e48",
 "wonder": "25ee768f-06e3-491c-ad8f-876b4c87ac42",
 "xmen": "8dc91ed4-cdca-4fab-9723-d3d42f382d34",
 "zombie": "d274138a-7c29-4ddf-9ea2-2f9d3c1a24a0"
};
const optionalModes = {skip:'Bez opcjonalnych',custom:'Własny wybór',include:'Z opcjonalnymi',only:'Tylko opcjonalne'};
const optionalSeries = new Map();
function availability(row){
 const series=row.series;
 const pl=Boolean(disneyPoland[series])&&!(series==='nineties'&&row.season>1);
 return {pl,url:pl?'https://www.disneyplus.com/pl-pl/browse/entity-'+disneyPoland[series]:null};
}
for(const row of catalog){
 row.optional=false;
 if(!row.season)continue;
 // Season numbers and split blocks share the same series. Spin-offs have their own key.
 row.series=row.id.split('-')[0].replace(/[0-9]+$/,'');
 row.streaming=availability(row);
 row.optional=row.track==='t'||row.track==='y'||!row.streaming.pl;
 if(row.optional){
  if(!optionalSeries.has(row.series))optionalSeries.set(row.series,[]);
  optionalSeries.get(row.series).push(row);
 }
}
const foxGroups={f:'X-Men',q:'Fantastic Four'};
function inMarathon(row,options){
 if(options.collection==='full'&&options.hiddenFox?.includes(row.track))return false;
 if(options.collection==='fox'||options.collection==='four')return true;
 if(options.poland&&row.season&&!row.streaming.pl)return false;
 if(options.collection==='legacy')return true;
 if(options.collection==='main'||options.collection==='disney'||options.collection==='netflix')return !row.optional;
 if(options.mode==='custom')return !row.optional||options.selectedSeries.includes(row.series);
 return options.mode==='include'||(options.mode==='only'?row.optional:!row.optional);
}

// The region changes the VOD links independently of the timeline.
const markets={pl:'Polska',us:'Stany Zjednoczone',uk:'Wielka Brytania',de:'Niemcy',es:'Hiszpania'};
