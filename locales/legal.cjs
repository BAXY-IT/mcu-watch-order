// Terms of use and privacy policy. build-pages.cjs turns every entry into a static page.
// Polish is the binding version. German and Spanish visitors are linked to the English pages.
'use strict';
const operator={
 name:'BAXY IT Sp. z o.o.',
 street:'Plac Kaszubski 8/107',
 city:'81-350 Gdynia',
 krs:'0001108913',
 court:'Sąd Rejonowy Gdańsk-Północ w Gdańsku, VIII Wydział Gospodarczy KRS',
 capital:{pl:'5 000,00 zł',en:'PLN 5,000.00'},
 nip:'5862406501',
 email:'contact@baxy.it',
 url:'https://baxy.it/',
 repo:'https://github.com/BAXY-IT/mcu-watch-order'
};
const updated='2027-01-01';
const mail='<a href="mailto:'+operator.email+'">'+operator.email+'</a>';
const paths=lang=>lang==='pl'?['regulamin/','polityka-prywatnosci/']:['en/terms/','en/privacy/'];

const pages=[
{lang:'pl',kind:'terms',path:'regulamin/',title:'Regulamin – Plan seansów',
 description:'Zasady korzystania z Planu seansów, bezpłatnego i nieoficjalnego przewodnika po filmach i serialach Marvela prowadzonego przez BAXY IT.',
 heading:'Regulamin',date:'Obowiązuje od 1 stycznia 2027',
 body:`
<h2>1. Kto prowadzi serwis</h2>
<p>Plan seansów („Serwis”) prowadzi ${operator.name} z siedzibą w Gdyni, ${operator.street}, ${operator.city}, wpisana do rejestru przedsiębiorców Krajowego Rejestru Sądowego prowadzonego przez ${operator.court}, pod numerem KRS ${operator.krs}, NIP ${operator.nip}, kapitał zakładowy ${operator.capital.pl} („Usługodawca”). Kontakt: ${mail}.</p>
<h2>2. Czym jest Serwis</h2>
<p>Serwis to bezpłatny, niezależny przewodnik fanowski. Pokazuje proponowaną kolejność oglądania filmów i seriali, pozwala zaznaczać obejrzane pozycje i prowadzi do kart tytułów w serwisach VOD. Serwis nie udostępnia filmów ani seriali i niczego nie sprzedaje.</p>
<p>Serwis nie jest powiązany z Marvel, Disney, Sony ani z żadną platformą VOD. Nazwy produkcji, postaci i platform służą wyłącznie do identyfikacji i należą do ich właścicieli, którzy nie są twórcami ani sponsorami przewodnika.</p>
<h2>3. Usługi i zawarcie umowy</h2>
<p>Usługodawca świadczy drogą elektroniczną usługę przeglądania przewodnika oraz zapisywania postępu w pamięci jego przeglądarki. Korzystanie nie wymaga konta ani podawania danych. Umowa zostaje zawarta z chwilą otwarcia Serwisu i rozwiązuje się z chwilą jego opuszczenia, bez dodatkowych oświadczeń.</p>
<h2>4. Wymagania techniczne</h2>
<p>Potrzebne są urządzenie z dostępem do internetu i aktualna przeglądarka z włączoną obsługą JavaScript. Bez JavaScriptu widoczna jest sama lista tytułów. Zapis postępu wymaga dostępu do pamięci przeglądarki (localStorage).</p>
<h2>5. Zasady korzystania</h2>
<p>Z Serwisu należy korzystać zgodnie z prawem i w sposób, który nie zakłóca jego działania. Serwis nie przyjmuje treści od użytkowników, a dostarczanie treści o charakterze bezprawnym jest zabronione.</p>
<h2>6. Treści i licencje</h2>
<p>Kod źródłowy, teksty i ilustracje Serwisu są publiczne i dostępne na licencji MIT w <a href="${operator.repo}" rel="noopener noreferrer">repozytorium projektu</a>. Fonty Anton i Inter są udostępniane na licencji SIL Open Font License 1.1. Ilustracje powstały na jego potrzeby z figur geometrycznych i nie przedstawiają kadrów z produkcji.</p>
<h2>7. Rzetelność informacji i odpowiedzialność</h2>
<p>Kolejność oglądania jest propozycją autorów. Czasy trwania, daty i dostępność tytułów na platformach mają charakter orientacyjny i mogą się zmienić bez wiedzy Usługodawcy. O ofercie platformy decydują region, konto i pakiet. Linki zewnętrzne prowadzą do serwisów, na których treść i działanie Usługodawca nie ma wpływu.</p>
<p>Serwis jest udostępniany bezpłatnie, w stanie, w jakim się znajduje. Usługodawca nie gwarantuje nieprzerwanego działania i może zmienić lub zakończyć Serwis. Postęp zapisany w przeglądarce może zostać usunięty przez przeglądarkę lub użytkownika, dlatego warto pobierać kopię w ustawieniach. Postanowienia regulaminu nie ograniczają praw konsumentów wynikających z bezwzględnie obowiązujących przepisów.</p>
<h2>8. Reklamacje</h2>
<p>Uwagi i reklamacje dotyczące działania Serwisu można przesłać na adres ${mail}. Opisz problem i podaj adres do odpowiedzi. Usługodawca odpowiada w ciągu 14 dni od otrzymania zgłoszenia.</p>
<h2>9. Postanowienia końcowe</h2>
<p>Zasady przetwarzania danych opisuje <a href="polityka-prywatnosci/">Polityka prywatności</a>. Usługodawca może zmienić regulamin z ważnych przyczyn, takich jak zmiana przepisów lub funkcji Serwisu. Nowa wersja obowiązuje od dnia publikacji na tej stronie. W sprawach nieuregulowanych stosuje się prawo polskie. Nie pozbawia to konsumentów ochrony, jaką dają im bezwzględnie obowiązujące przepisy państwa, w którym mieszkają.</p>`},

{lang:'pl',kind:'privacy',path:'polityka-prywatnosci/',title:'Polityka prywatności i cookies – Plan seansów',
 description:'Plan seansów nie używa plików cookies, analityki ani reklam. Sprawdź, co zapisuje przeglądarka, jakie dane przetwarza hosting i jak się z nami skontaktować.',
 heading:'Polityka prywatności i cookies',date:'Obowiązuje od 1 stycznia 2027',
 body:`
<h2>W skrócie</h2>
<ul>
<li>Serwis nie ma kont, formularzy, reklam ani skryptów analitycznych.</li>
<li>Serwis nie zapisuje plików cookies.</li>
<li>Postęp oglądania zapisuje się wyłącznie na Twoim urządzeniu.</li>
<li>Dostawca hostingu przetwarza adres IP w dziennikach serwera.</li>
</ul>
<h2>1. Administrator danych</h2>
<p>Administratorem danych jest ${operator.name} z siedzibą w Gdyni, ${operator.street}, ${operator.city}, KRS ${operator.krs} (${operator.court}), NIP ${operator.nip}, kapitał zakładowy ${operator.capital.pl}. W sprawach prywatności napisz na adres ${mail}.</p>
<h2>2. Jakie dane przetwarzamy</h2>
<p><strong>Dane połączenia.</strong> Serwis działa na GitHub Pages. Dostawca hostingu, GitHub, Inc. (USA), rejestruje adresy IP odwiedzających w celach bezpieczeństwa, niezależnie od tego, czy masz konto w GitHubie. GitHub robi to we własnym imieniu, jako odrębny administrator tych dzienników. Nie mamy do nich dostępu i nie łączymy ich z innymi informacjami. Zasady tego przetwarzania, w tym przekazywania danych do Stanów Zjednoczonych, opisuje <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement" rel="noopener noreferrer">oświadczenie o prywatności GitHuba</a>.</p>
<p><strong>Korespondencja.</strong> Gdy do nas piszesz, przetwarzamy Twój adres e-mail i treść wiadomości, aby odpowiedzieć i rozpatrzyć sprawę (art. 6 ust. 1 lit. f RODO). Wiadomości obsługuje dostawca poczty elektronicznej, który przetwarza je na nasze zlecenie. Wiadomości przechowujemy przez czas potrzebny do załatwienia sprawy i przez okres przedawnienia ewentualnych roszczeń.</p>
<p>Nie profilujemy użytkowników i nie podejmujemy wobec nich zautomatyzowanych decyzji.</p>
<h2>3. Cookies i pamięć przeglądarki</h2>
<p>Serwis nie zapisuje plików cookies, dlatego nie wyświetla banera zgody.</p>
<p>Gdy zaznaczasz odcinek, dodajesz zakładkę albo zmieniasz ustawienia listy, przeglądarka zapisuje w pamięci lokalnej (localStorage) wpis o nazwie <code>plan-seansow-local-v1</code>. Zawiera on obejrzane odcinki, zakładki, wybrane seriale, filtry, kraj VOD i układ listy. Gdy wybierasz język z menu, przeglądarka zapisuje też wpis <code>plan-seansow-lang-v1</code> z kodem języka. Wpisy nie opuszczają urządzenia i nie służą do śledzenia. Przy pierwszym otwarciu Serwis dobiera język i kraj VOD do ustawień językowych przeglądarki; odczyt odbywa się na urządzeniu. Zapis jest niezbędny do świadczenia usługi, której wyraźnie żądasz, więc nie wymaga odrębnej zgody (art. 399 ust. 3 Prawa komunikacji elektronicznej).</p>
<p>Wpisy usuniesz, czyszcząc dane strony w przeglądarce. Przycisk „Wyzeruj postęp” w ustawieniach Serwisu usuwa oznaczenia obejrzanych pozycji.</p>
<h2>4. Linki do innych serwisów</h2>
<p>Linki do platform VOD, wyszukiwarek i źródeł otwierają się dopiero po kliknięciu. Serwis nie przekazuje wtedy adresu strony, z której przychodzisz. Każdy z tych serwisów przetwarza dane według własnych zasad.</p>
<h2>5. Twoje prawa</h2>
<p>Masz prawo dostępu do danych, ich sprostowania, usunięcia, ograniczenia przetwarzania oraz wniesienia sprzeciwu wobec przetwarzania opartego na prawnie uzasadnionym interesie. Żądanie wyślij na adres ${mail}. Możesz też wnieść skargę do Prezesa Urzędu Ochrony Danych Osobowych (ul. Stawki 2, 00-193 Warszawa).</p>
<h2>6. Zmiany</h2>
<p>Gdy zmieni się sposób działania Serwisu lub hosting, zaktualizujemy ten dokument i datę na górze strony. Zasady korzystania opisuje <a href="regulamin/">Regulamin</a>.</p>`},

{lang:'en',kind:'terms',path:'en/terms/',title:'Terms of use – Plan seansów',
 description:'Rules for using Plan seansów, a free, unofficial guide to Marvel movies and series run by BAXY IT.',
 heading:'Terms of use',date:'Effective from 1 January 2027',
 body:`
<p>This is a translation for convenience. The <a href="regulamin/" hreflang="pl">Polish version</a> is binding.</p>
<h2>1. Who runs the site</h2>
<p>Plan seansów (“the Site”) is run by ${operator.name}, ${operator.street}, ${operator.city}, Poland, entered in the register of entrepreneurs of the Polish National Court Register kept by the District Court Gdańsk-Północ in Gdańsk, 8th Commercial Division (<span lang="pl">${operator.court}</span>), under KRS number ${operator.krs}, tax ID (NIP) ${operator.nip}, share capital ${operator.capital.en} (“the Provider”). Contact: ${mail}.</p>
<h2>2. What the Site is</h2>
<p>The Site is a free, independent fan guide. It suggests a viewing order for movies and series, lets you mark what you have watched and links to title pages on streaming services. The Site does not host films or series and sells nothing.</p>
<p>The Site is not affiliated with Marvel, Disney, Sony or any streaming service. Titles, character names and service names are used only to identify the productions. They belong to their owners, who neither created nor sponsor this guide.</p>
<h2>3. Services and agreement</h2>
<p>The Provider offers two electronic services: browsing the guide and saving your progress in your browser. You need no account and provide no data. The agreement starts when you open the Site and ends when you leave it.</p>
<h2>4. Technical requirements</h2>
<p>You need a device with internet access and a current browser with JavaScript enabled. Without JavaScript you see the plain list of titles. Saving progress requires access to browser storage (localStorage).</p>
<h2>5. Acceptable use</h2>
<p>Use the Site lawfully and in a way that does not disrupt it. The Site accepts no user content, and supplying unlawful content is prohibited.</p>
<h2>6. Content and licences</h2>
<p>The source code, texts and illustrations are public and available under the MIT licence in the <a href="${operator.repo}" rel="noopener noreferrer">project repository</a>. The Anton and Inter fonts are available under the SIL Open Font License 1.1. The illustrations were made for the Site from geometric shapes and show no frames from the productions.</p>
<h2>7. Accuracy and liability</h2>
<p>The viewing order is the authors’ suggestion. Running times, dates and availability on streaming services are approximate and may change without our knowledge. Each service’s catalogue depends on your region, account and plan. External links lead to services the Provider does not control.</p>
<p>The Site is provided free of charge and as is. The Provider does not guarantee uninterrupted operation and may change or close the Site. Progress saved in your browser can be removed by the browser or by you, so download a backup in the settings. Nothing in these terms limits consumer rights that cannot be excluded by law.</p>
<h2>8. Complaints</h2>
<p>Send comments and complaints about the Site to ${mail}. Describe the problem and give a reply address. We answer within 14 days of receiving your message.</p>
<h2>9. Final provisions</h2>
<p>The <a href="en/privacy/">Privacy policy</a> explains how data is handled. The Provider may change these terms for important reasons, such as changes in the law or in the Site’s features. A new version applies from the day it is published here. Polish law governs matters not covered by these terms. This does not deprive consumers of the protection given by mandatory rules of the country where they live.</p>`},

{lang:'en',kind:'privacy',path:'en/privacy/',title:'Privacy and cookie policy – Plan seansów',
 description:'Plan seansów uses no cookies, analytics or ads. See what your browser stores, what the hosting provider processes and how to contact us.',
 heading:'Privacy and cookie policy',date:'Effective from 1 January 2027',
 body:`
<p>This is a translation for convenience. The <a href="polityka-prywatnosci/" hreflang="pl">Polish version</a> is binding.</p>
<h2>In short</h2>
<ul>
<li>The Site has no accounts, forms, ads or analytics scripts.</li>
<li>The Site sets no cookies.</li>
<li>Your viewing progress is saved only on your device.</li>
<li>The hosting provider processes your IP address in its server logs.</li>
</ul>
<h2>1. Data controller</h2>
<p>The controller is ${operator.name}, ${operator.street}, ${operator.city}, Poland, KRS ${operator.krs} (<span lang="pl">${operator.court}</span>), NIP ${operator.nip}, share capital ${operator.capital.en}. For privacy matters write to ${mail}.</p>
<h2>2. What data is processed</h2>
<p><strong>Connection data.</strong> The Site runs on GitHub Pages. The hosting provider, GitHub, Inc. (USA), logs visitors’ IP addresses for security purposes, whether or not you have a GitHub account. GitHub does this on its own behalf, as a separate controller of those logs. We have no access to them and do not combine them with other information. The <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement" rel="noopener noreferrer">GitHub privacy statement</a> describes this processing, including transfers to the United States.</p>
<p><strong>Correspondence.</strong> When you write to us, we process your email address and message to reply and handle the matter (Article 6(1)(f) GDPR). Messages are handled by our email provider, which processes them on our behalf. We keep messages for as long as the matter requires and for the limitation period of any claims.</p>
<p>We do not profile visitors or make automated decisions about them.</p>
<h2>3. Cookies and browser storage</h2>
<p>The Site sets no cookies, so it shows no consent banner.</p>
<p>When you mark an episode, add a bookmark or change the list settings, your browser stores a localStorage entry named <code>plan-seansow-local-v1</code>. It holds watched episodes, bookmarks, selected series, filters, streaming country and list layout. When you pick a language from the menu, your browser also stores an entry named <code>plan-seansow-lang-v1</code> with the language code. The entries never leave your device and are not used for tracking. On your first visit the Site matches the language and streaming country to your browser’s language settings; this is read on your device only. Storing it is necessary to provide a service you explicitly request, so no separate consent is required (Article 399(3) of the Polish Electronic Communications Law, implementing Article 5(3) of the ePrivacy Directive).</p>
<p>To remove the entries, clear the site data in your browser. The “Reset progress” button in the Site’s settings removes the watched marks.</p>
<h2>4. Links to other services</h2>
<p>Links to streaming services, search engines and sources open only when you click them. The Site does not pass on the address of the page you came from. Each of those services processes data under its own rules.</p>
<h2>5. Your rights</h2>
<p>You may access, rectify and erase your data, restrict its processing and object to processing based on legitimate interest. Send requests to ${mail}. You may also lodge a complaint with the Polish supervisory authority, Prezes Urzędu Ochrony Danych Osobowych (ul. Stawki 2, 00-193 Warszawa), or with the authority in your country.</p>
<h2>6. Changes</h2>
<p>When the Site or its hosting changes, we will update this document and the date at the top. The <a href="en/terms/">Terms of use</a> set out the rules for using the Site.</p>`}
];
module.exports={operator,updated,paths,pages};
