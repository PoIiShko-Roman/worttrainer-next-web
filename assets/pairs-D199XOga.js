import{F,j}from"./progress-CDod57uJ.js";import{t as V}from"./selection-0ACDe1HE.js";import{t as H}from"./repetition-C7MIraW_.js";var i={movement:[[`Heute möchte ich noch`,`Сегодня я ещё хочу`,`A1`],[`Nach dem Kurs kann ich`,`После курса я могу`,`A2`],[`Am nächsten Wochenende möchte ich`,`В следующие выходные я хочу`,`A2`],[`Morgen früh muss ich`,`Завтра утром мне нужно`,`A1`]],travel:[[`In meinem nächsten Urlaub möchte ich`,`В следующем отпуске я хочу`,`A2`],[`Im Sommer möchte ich gern`,`Летом я хотел бы`,`A1`],[`Vielleicht kann ich im nächsten Jahr`,`Возможно, в следующем году я смогу`,`A2`],[`Am liebsten möchte ich`,`Больше всего я хочу`,`A2`]],home:[[`Heute möchte ich noch`,`Сегодня я ещё хочу`,`A1`],[`Nach der Arbeit muss ich noch`,`После работы мне ещё нужно`,`A2`],[`Am Wochenende kann ich`,`В выходные я могу`,`A1`],[`Morgen kann ich auch`,`Завтра я также могу`,`A1`]],food:[[`Heute möchte ich gern`,`Сегодня я хотел бы`,`A1`],[`Am Wochenende möchte ich`,`В выходные я хочу`,`A1`],[`Morgen möchte ich`,`Завтра я хочу`,`A1`],[`Nach dem Kurs möchte ich`,`После курса я хочу`,`A2`]],shopping:[[`Heute muss ich noch`,`Сегодня мне ещё нужно`,`A1`],[`Nach der Arbeit möchte ich`,`После работы я хочу`,`A2`],[`Am Samstag kann ich`,`В субботу я могу`,`A1`],[`Morgen möchte ich gern`,`Завтра я хотел бы`,`A1`]],learning:[[`Heute möchte ich noch`,`Сегодня я ещё хочу`,`A1`],[`Nach dem Unterricht möchte ich`,`После урока я хочу`,`A2`],[`Vor der nächsten Stunde muss ich`,`Перед следующим уроком мне нужно`,`A2`],[`Am Wochenende kann ich`,`В выходные я могу`,`A1`]],work:[[`Heute muss ich noch`,`Сегодня мне ещё нужно`,`A1`],[`Morgen Vormittag möchte ich`,`Завтра до обеда я хочу`,`A1`],[`Heute Nachmittag kann ich`,`Сегодня после обеда я могу`,`A1`],[`Wenn ich Zeit habe, kann ich`,`Если у меня будет время, я могу`,`A2`]],social:[[`Heute möchte ich gern`,`Сегодня я хотел бы`,`A1`],[`Nach dem Kurs möchte ich`,`После курса я хочу`,`A2`],[`Wenn ich Zeit habe, kann ich`,`Если у меня будет время, я могу`,`A2`],[`Am Wochenende möchte ich`,`В выходные я хочу`,`A1`]],leisure:[[`An diesem Wochenende möchte ich`,`В эти выходные я хочу`,`A2`],[`Nach der Arbeit möchte ich gern`,`После работы я хотел бы`,`A2`],[`Wenn ich Zeit habe, kann ich`,`Если у меня будет время, я могу`,`A2`],[`Morgen möchte ich gern`,`Завтра я хотел бы`,`A1`]],health:[[`Diese Woche möchte ich`,`На этой неделе я хочу`,`A1`],[`Heute muss ich noch`,`Сегодня мне ещё нужно`,`A1`],[`Am Wochenende kann ich`,`В выходные я могу`,`A1`],[`Wenn ich Zeit habe, kann ich`,`Если у меня будет время, я могу`,`A2`]],outdoors:[]},a=[[`Ich möchte gern`,`Я хотел бы`,`A1`],[`Ich muss noch`,`Мне ещё нужно`,`A1`],[`Wenn es möglich ist, möchte ich`,`Если это возможно, я хочу`,`A2`]],o=new Set(`freuen.erleben.heiraten.danken.gratulieren.erholen.aufwachen.einschlafen.merken.erinnern.warten.kennenlernen.mitkommen.wünschen.schaffen.bestehen.erreichen.verdienen.gewinnen.wiedersehen.rufen.leben.wohnen.studieren.leihen.halten`.split(`.`)),s=/^(sich) (?:die (?:Haare|Fotos|Wohnung)|das (?:Gesicht|Video|Buch|Wort)|den (?:Namen|Termin)|ein(?:en)? (?:Film|Bild)|die (?:Regel|Adresse|Telefonnummer))/u,c=/(?:\b(?:im|beim) (?:Kurs|Unterricht|Training)\b|\bmit dem Deutschkurs\b|\bzum Frühstück\b|\bam Nachmittag\b|\bnoch einmal\b)|(?:\b(?:morgen|heute|gestern|früh|später|nachts|wochenende|montag|sonntag|samstag|sommer|winter|urlaub|stunden?|uhr)\b|\b(?:nach|vor|bis|seit|am) (?:dem (?:Sport|Essen|Frühstück|Unterricht|Training)|der (?:Arbeit|Reise|Party|Fahrt)|Wochenende|Morgen|Abend)|\bnoch\s+eine|\bim\s+Sommer)/iu,l={"ins Bett gehen":[`Heute Abend gehe ich früh ins Bett.`,`Сегодня вечером я рано лягу спать.`,`A1`],"in mein Büro kommen":[`Morgen früh muss ich in mein Büro kommen.`,`Завтра утром мне нужно прийти в свой офис.`,`A1`],"in den Bus einsteigen":[`Ich muss an der nächsten Haltestelle in den Bus einsteigen.`,`Мне нужно сесть в автобус на следующей остановке.`,`A1`],"die Wohnung besichtigen":[`Morgen möchte ich die Wohnung mit dem Vermieter besichtigen.`,`Завтра я хочу осмотреть квартиру вместе с арендодателем.`,`A2`],"sich die Wohnung ansehen":[`Morgen möchte ich mir die Wohnung ansehen.`,`Завтра я хочу посмотреть квартиру.`,`A2`],"den Bus nehmen":[`Heute möchte ich den Bus zur Arbeit nehmen.`,`Сегодня я хочу поехать на работу на автобусе.`,`A1`],"eine Jacke anziehen":[`Es ist kalt, deshalb ziehe ich eine Jacke an.`,`Холодно, поэтому я надеваю куртку.`,`A2`],"die Schuhe anziehen":[`Bevor ich hinausgehe, ziehe ich die Schuhe an.`,`Перед тем как выйти на улицу, я надеваю обувь.`,`A2`],"ein Hemd anziehen":[`Zum Fest ziehe ich ein weißes Hemd an.`,`На праздник я надеваю белую рубашку.`,`A1`],"einen Mantel anziehen":[`Im Winter ziehe ich oft einen Mantel an.`,`Зимой я часто надеваю пальто.`,`A1`],"sich warm anziehen":[`Heute ist es kalt, ich muss mich warm anziehen.`,`Сегодня холодно, мне нужно тепло одеться.`,`A1`],"die Schuhe ausziehen":[`Zu Hause ziehe ich zuerst meine Schuhe aus.`,`Дома я сначала снимаю обувь.`,`A1`],"die Jacke ausziehen":[`Im warmen Zimmer ziehe ich die Jacke aus.`,`В тёплой комнате я снимаю куртку.`,`A1`],"das Hemd ausziehen":[`Vor dem Duschen ziehe ich das Hemd aus.`,`Перед душем я снимаю рубашку.`,`A1`],"sich ausziehen":[`Am Abend ziehe ich mich vor dem Duschen aus.`,`Вечером я раздеваюсь перед душем.`,`A1`],"die Hände waschen":[`Vor jedem Essen wasche ich mir die Hände.`,`Перед каждым приёмом пищи я мою руки.`,`A1`],"sich das Gesicht waschen":[`Morgens wasche ich mir zuerst das Gesicht.`,`По утрам я сначала умываюсь.`,`A1`],"sich die Haare waschen":[`Nach dem Sport wasche ich mir die Haare.`,`После спорта я мою голову.`,`A1`],"die Zähne putzen":[`Vor dem Schlafen putze ich mir die Zähne.`,`Перед сном я чищу зубы.`,`A1`],"warm duschen":[`Nach einem langen Tag dusche ich gern warm.`,`После долгого дня я люблю принимать тёплый душ.`,`A1`],"nach dem Sport duschen":[`Nach dem Sport dusche ich immer kurz.`,`После спорта я всегда быстро принимаю душ.`,`A1`],"im Hotel duschen":[`Vor dem Frühstück dusche ich im Hotel.`,`Перед завтраком я принимаю душ в гостинице.`,`A1`],"vor dem Schlafen duschen":[`Ich dusche jeden Abend vor dem Schlafen.`,`Я принимаю душ каждый вечер перед сном.`,`A1`],"in der Badewanne baden":[`Am Sonntag bade ich gern in der Badewanne.`,`В воскресенье я люблю принимать ванну.`,`A1`],"sich für den Fehler entschuldigen":[`Ich muss mich für meinen Fehler entschuldigen.`,`Я должен извиниться за свою ошибку.`,`A2`],"sich für die Verspätung entschuldigen":[`Ich möchte mich für die Verspätung entschuldigen.`,`Я хотел бы извиниться за опоздание.`,`A1`],"sich bei meiner Freundin entschuldigen":[`Ich muss mich bei meiner Freundin entschuldigen.`,`Мне нужно извиниться перед своей подругой.`,`A1`],"sich beim Lehrer entschuldigen":[`Ich möchte mich gleich beim Lehrer entschuldigen.`,`Я хочу сразу извиниться перед учителем.`,`A1`],"sich für die Hilfe bedanken":[`Ich möchte mich bei dir für die Hilfe bedanken.`,`Я хотел бы поблагодарить тебя за помощь.`,`A2`],"sich für das Essen bedanken":[`Wir möchten uns für das leckere Essen bedanken.`,`Мы хотели бы поблагодарить за вкусную еду.`,`A2`],"sich beim Arzt bedanken":[`Ich möchte mich persönlich beim Arzt bedanken.`,`Я хочу лично поблагодарить врача.`,`A2`],"sich für die schnelle Antwort bedanken":[`Ich möchte mich für die schnelle Antwort bedanken.`,`Я хотел бы поблагодарить за быстрый ответ.`,`A2`]};function u(e){return e.slice(0,1).toLocaleUpperCase(`ru`)+e.slice(1)}function d(e){return e.slice(0,1).toLocaleLowerCase(`ru`)+e.slice(1)}function f(e,t){return e.replace(/^sich\b/u,t===`merken`||t===`ansehen`||t===`leihen`||s.test(e)?`mir`:`mich`)}function p(e){let t={мой:`свой`,моя:`своя`,моё:`своё`,мои:`свои`,мою:`свою`,моего:`своего`,моей:`своей`,моему:`своему`,моем:`своём`,моём:`своём`,моим:`своим`,моих:`своих`,моими:`своими`};return e.replace(/(?<![А-Яа-яЁё])(?:мой|моя|моё|мои|мою|моего|моей|моему|моем|моём|моим|моих|моими)(?![А-Яа-яЁё])/gu,e=>t[e]??e).replace(/(?<![А-Яа-яЁё])с сво(ей|им|ими)(?![А-Яа-яЁё])/gu,`со сво$1`)}var m=[[`wiegen`,`shopping`,`short`,`nur 200 Gramm wiegen`,`весить всего 200 граммов`],[`wiegen`,`food`,`short`,`Der Apfel wiegt 150 Gramm.`,`Яблоко весит 150 граммов.`],[`wiegen`,`shopping`,`short`,`Wie viel wiegt die Packung Reis?`,`Сколько весит упаковка риса?`],[`wiegen`,`shopping`,`long`,`Der volle Einkaufskorb wiegt fast fünf Kilo.`,`Полная корзина с покупками весит почти пять килограммов.`],[`wiegen`,`travel`,`long`,`Kannst du mir sagen, wie viel der Koffer wiegt?`,`Можешь сказать мне, сколько весит чемодан?`],[`wiegen`,`health`,`long`,`Vor einem Jahr habe ich zehn Kilo mehr gewogen.`,`Год назад я весил на десять килограммов больше.`],[`ausfallen`,`learning`,`short`,`Der Unterricht fällt morgen aus.`,`Завтра урок не состоится.`],[`ausfallen`,`work`,`short`,`Fällt der Termin aus?`,`Запланированная встреча не состоится?`],[`ausfallen`,`travel`,`short`,`Zwei Flüge sind ausgefallen.`,`Два рейса отменили.`],[`ausfallen`,`travel`,`long`,`Unser Bus fällt aus, deshalb nehmen wir die S-Bahn.`,`Наш автобус отменили, поэтому мы поедем на городской электричке.`],[`ausfallen`,`learning`,`long`,`Weil der Kurs heute ausfällt, lerne ich zu Hause.`,`Поскольку сегодня занятия не будет, я занимаюсь дома.`],[`ausfallen`,`travel`,`long`,`Der Zug nach Hamburg ist ausgefallen, wir müssen warten.`,`Поезд в Гамбург отменили, нам нужно ждать.`],[`verabreden`,`social`,`short`,`sich mit einer Freundin verabreden`,`договориться о встрече с подругой`],[`verabreden`,`family`,`short`,`Ich verabrede mich mit meinem Bruder.`,`Я договариваюсь о встрече с братом.`],[`verabreden`,`leisure`,`short`,`Seid ihr für Sonntag verabredet?`,`Вы договорились о встрече на воскресенье?`],[`verabreden`,`social`,`long`,`Wir haben uns für morgen um sechs verabredet.`,`Мы договорились встретиться завтра в шесть.`],[`verabreden`,`social`,`long`,`Ich möchte mich mit meiner Nachbarin im Café verabreden.`,`Я хочу договориться с соседкой о встрече в кафе.`],[`verabreden`,`leisure`,`long`,`Sie hat sich mit zwei Freunden zum Essen verabredet.`,`Она договорилась с двумя друзьями поесть вместе.`]],e=function(){let e=[],t=new Set,n=new Set,r=new Set;function s(i,a,o,s,c,l){let u=i.normalize(`NFC`).trim().toLocaleLowerCase(`de`),d=a.normalize(`NFC`).trim().toLocaleLowerCase(`ru`).replace(/ё/gu,`е`);if(t.has(u)||n.has(d))return;let f=function(e){let t=0x811c9dc5;for(let n of e.normalize(`NFC`))t^=n.codePointAt(0),t=Math.imul(t,16777619)>>>0;return`VCTX-${t.toString(16).padStart(8,`0`)}`}(i);if(r.has(f))throw Error(`Verb context ID collision: ${i}`);t.add(u),n.add(d),r.add(f);let p=function(e,t){if((e===`bekommen`||e===`kriegen`)&&/\bBrief\b/u.test(t))return`verb-receive-letter`;if(e===`danken`||e===`bedanken`){if(/\bfür die Hilfe\b/u.test(t))return`verb-thank-help`;if(/\bfür die schnelle Antwort\b/u.test(t))return`verb-thank-quick-reply`}if((e===`besichtigen`||e===`ansehen`)&&/\bWohnung\b/u.test(t))return`verb-view-flat`;if(e===`diskutieren`||e===`besprechen`){if(/\bPlan\b/u.test(t))return`verb-discuss-plan`;if(/\bReise\b/u.test(t))return`verb-discuss-trip`}if(e===`einsteigen`&&/in den Bus einsteigen\.?$/u.test(t)||e===`nehmen`&&/den Bus(?: zur Arbeit)? nehmen\.?$/u.test(t)||e===`fahren`&&/mit dem Bus fahren\.?$/u.test(t))return`verb-use-bus`;if((e===`tun`||e===`leidtun`)&&/^(Das|Es) tut mir leid\.$/u.test(t))return`verb-sorry`;if((e===`üben`||e===`lernen`)&&/für die Prüfung (?:üben|lernen)\.?$/u.test(t)||e===`vorbereiten`&&/auf die Prüfung vorbereiten\.?$/u.test(t))return`verb-prepare-exam`}(s,i);e.push({id:f,de:i,ru:a,level:o,lemma:s,topic:c,difficulty:l,...p?{conflictGroup:p}:{}})}for(let e of`gehen|A2|movement|Nach dem Kurs gehe ich zuerst zur Post und dann nach Hause.|После курса я сначала иду на почту, а потом домой.
fahren|A1|movement|Ich fahre mit dem Bus zur Arbeit und mit der U-Bahn nach Hause.|Я еду на работу на автобусе, а домой на метро.
kommen|A1|movement|Meine Schwester kommt am Samstag mit dem Zug zu uns.|Моя сестра приедет к нам в субботу на поезде.
sitzen|A1|home|Am Abend sitze ich mit meiner Mutter vor dem Fernseher.|Вечером я сижу с мамой перед телевизором.
bleiben|A2|home|Heute bleibe ich zu Hause, weil ich krank bin.|Сегодня я остаюсь дома, потому что болею.
kaufen|A1|shopping|Im Supermarkt kaufe ich Brot, Milch und Eier.|В супермаркете я покупаю хлеб, молоко и яйца.
kaufen|A1|shopping|Auf dem Markt kaufe ich Äpfel, Tomaten und Kartoffeln.|На рынке я покупаю яблоки, помидоры и картошку.
kaufen|A2|shopping|Was kann man in diesem Laden alles kaufen?|Что можно купить в этом магазине?
mitnehmen|A1|home|Ich nehme meinen Schlüssel, mein Handy und meine Tasche mit.|Я беру с собой ключ, телефон и сумку.
mitbringen|A1|social|Bitte bring Brot, Käse und etwas Saft mit.|Пожалуйста, принеси с собой хлеб, сыр и немного сока.
einkaufen|A2|shopping|Vor dem Abendessen muss ich noch für die ganze Familie einkaufen.|До ужина мне ещё нужно купить продукты на всю семью.
kochen|A1|food|Heute koche ich Reis mit Gemüse und Hähnchen.|Сегодня я готовлю рис с овощами и курицей.
essen|A1|food|Zum Frühstück esse ich Brot mit Käse und eine Banane.|На завтрак я ем хлеб с сыром и банан.
trinken|A1|food|Ich trinke zum Frühstück Tee und am Abend Wasser.|За завтраком я пью чай, а вечером воду.
bestellen|A1|food|Ich möchte eine Suppe, einen Salat und ein Glas Wasser bestellen.|Я хочу заказать суп, салат и стакан воды.
bezahlen|A2|shopping|Ich möchte fünfzig Euro mit Karte und den Rest in bar bezahlen.|Я хочу заплатить пятьдесят евро картой, а остальное наличными.
bringen|A1|home|Ich bringe die Kinder zur Schule und dann fahre ich zur Arbeit.|Я отвожу детей в школу, а затем еду на работу.
legen|A1|home|Ich lege das Buch auf den Tisch und das Handy daneben.|Я кладу книгу на стол, а телефон рядом с ней.
stellen|A1|home|Ich stelle die Flaschen in den Kühlschrank und die Gläser ins Regal.|Я ставлю бутылки в холодильник, а стаканы на полку.
setzen|A2|home|Ich setze mich neben meine Freundin, damit wir zusammen lernen können.|Я сажусь рядом со своей подругой, чтобы мы могли вместе учиться.
tragen|A1|home|Kannst du die beiden Taschen bitte in die Küche tragen?|Можешь, пожалуйста, отнести обе сумки на кухню?
anziehen|A1|home|Bei diesem Wetter ziehe ich eine Jacke und warme Schuhe an.|В такую погоду я надеваю куртку и тёплую обувь.
waschen|A1|home|Vor dem Essen wasche ich mir die Hände mit Seife.|Перед едой я мою руки с мылом.
aufräumen|A1|home|Nach dem Frühstück räume ich die Küche und das Wohnzimmer auf.|После завтрака я убираюсь на кухне и в гостиной.
aufstehen|A1|home|Ich stehe um sieben auf, frühstücke und fahre zur Arbeit.|Я встаю в семь, завтракаю и еду на работу.
lernen|A1|learning|Am Samstag lerne ich zu Hause neue Wörter und Grammatik.|В субботу я учу дома новые слова и грамматику.
wiederholen|A2|learning|Vor der Prüfung wiederhole ich die Wörter aus dem letzten Kurs.|Перед экзаменом я повторяю слова с прошлого курса.
schreiben|A1|learning|Ich schreibe meinem Lehrer eine E-Mail mit zwei Fragen.|Я пишу своему учителю электронное письмо с двумя вопросами.
lesen|A1|learning|Im Bus lese ich gern kurze Texte auf Deutsch.|В автобусе я люблю читать короткие тексты на немецком.
sprechen|A1|social|Im Kurs spreche ich mit den anderen Teilnehmern über meine Familie.|На курсе я говорю с другими участниками о своей семье.
fragen|A1|social|An der Haltestelle frage ich eine Frau nach dem Weg zum Bahnhof.|На остановке я спрашиваю женщину, как пройти к вокзалу.
antworten|A2|social|Ich antworte dir nach der Arbeit auf deine Nachricht.|Я отвечу тебе на сообщение после работы.
helfen|A1|social|Nach dem Kurs helfe ich meinem Bruder bei den Hausaufgaben.|После курса я помогаю своему брату с домашним заданием.
warten|A2|movement|Ich warte vor dem Kino auf meine Freundin, aber sie kommt nicht.|Я жду свою подругу перед кинотеатром, но она не приходит.
freuen|A2|social|Ich freue mich auf den Urlaub und über deine Einladung.|Я радуюсь предстоящему отпуску и твоему приглашению.
denken|A1|social|Auf dem Weg zur Arbeit denke ich oft an meine Familie.|По дороге на работу я часто думаю о своей семье.
mitkommen|A1|movement|Möchtest du morgen mit mir in den Park mitkommen?|Хочешь завтра пойти со мной в парк?
einsteigen|A1|movement|Ich steige am Hauptbahnhof in den Zug nach Hamburg ein.|Я сажусь на главном вокзале в поезд до Гамбурга.
umsteigen|A2|movement|Am Hauptbahnhof muss ich vom Bus in die U-Bahn umsteigen.|На главном вокзале мне нужно пересесть с автобуса на метро.
aussteigen|A1|movement|Wir steigen an der nächsten Haltestelle neben dem Rathaus aus.|Мы выходим на следующей остановке, рядом с ратушей.
abbiegen|A2|movement|Gehen Sie geradeaus und biegen Sie an der zweiten Kreuzung rechts ab.|Идите прямо и поверните направо на втором перекрёстке.
abholen|A1|movement|Ich hole meine Schwester nach der Arbeit vom Bahnhof ab.|Я встречаю сестру на вокзале после работы.
vorbereiten|A2|learning|Ich bereite mich mit einem Buch auf die Prüfung vor.|Я готовлюсь к экзамену с помощью книги.
teilnehmen|A2|learning|Seit September nehme ich an einem Deutschkurs teil.|С сентября я посещаю курс немецкого языка.
interessieren|A2|leisure|Ich interessiere mich für Geschichte, Musik und Computerspiele.|Я интересуюсь историей, музыкой и компьютерными играми.
erinnern|A2|social|Kannst du mich morgen an meinen Termin beim Arzt erinnern?|Можешь завтра напомнить мне о моей записи к врачу?
unterhalten|A2|social|Im Café unterhalte ich mich mit Freunden über das Wochenende.|В кафе я беседую с друзьями о выходных.
entschuldigen|A2|social|Ich entschuldige mich beim Lehrer für meine Verspätung.|Я извиняюсь перед учителем за своё опоздание.
bewerben|A2|work|Ich bewerbe mich bei einer Firma um eine neue Stelle.|Я подаю заявление в фирму на новую должность.
entscheiden|A2|shopping|Ich entscheide mich für die blaue Jacke, weil sie mir gut passt.|Я выбираю синюю куртку, потому что она хорошо сидит на мне.
reservieren|A2|shopping|Ich möchte für Samstagabend einen Tisch für vier Personen reservieren.|Я хочу забронировать на субботу вечером столик на четверых.
anprobieren|A2|shopping|Kann ich die schwarze Hose in einer anderen Größe anprobieren?|Можно мне примерить чёрные брюки другого размера?
geben|A1|social|Bitte geben Sie mir zwei Brötchen und ein Stück Kuchen.|Дайте мне, пожалуйста, две булочки и кусочек пирога.
beantragen|A2|work|Für die Reise muss ich einen neuen Pass beantragen.|Для поездки мне нужно подать заявление на новый паспорт.
verschieben|A2|work|Können wir den Termin vom Montag auf Dienstag verschieben?|Можем мы перенести встречу с понедельника на вторник?
reparieren|A1|home|Mein Nachbar hilft mir, das kaputte Fahrrad zu reparieren.|Мой сосед помогает мне починить сломанный велосипед.
aufhängen|A2|home|Wir hängen die Bilder an die Wand über dem Sofa.|Мы вешаем картины на стену над диваном.`.split(`
`)){let[t,n,r,i,a]=e.split(`|`);if(!t||n!==`A1`&&n!==`A2`||!r||!i||!a)throw Error(`Invalid composed verb context: ${e}`);s(i,a,n,t,r,`long`)}let F=``,g=`A1`,_=``,v=[];for(let t of`@gehen|A1|movement
nach draußen gehen|выйти на улицу
in den Park gehen|пойти в парк
zur Schule gehen|пойти в школу
zur Arbeit gehen|пойти на работу
ins Kino gehen|пойти в кино
zum Arzt gehen|пойти к врачу
zu Fuß gehen|идти пешком
nach Hause gehen|пойти домой
in die Stadt gehen|пойти в город
ins Bett gehen|лечь спать
auf den Markt gehen|пойти на рынок
in die Küche gehen|пойти на кухню
@fahren|A1|movement
mit dem Bus fahren|ехать на автобусе
mit der U-Bahn fahren|ехать на метро
mit dem Fahrrad fahren|ехать на велосипеде
mit dem Auto fahren|ехать на автомобиле
zum Bahnhof fahren|поехать на вокзал
nach Berlin fahren|поехать в Берлин
ans Meer fahren|поехать к морю
in die Berge fahren|поехать в горы
über die Brücke fahren|проехать по мосту
zum Flughafen fahren|поехать в аэропорт
@kommen|A1|movement
nach Hause kommen|прийти домой
zur Party kommen|прийти на вечеринку
zu Besuch kommen|прийти в гости
pünktlich zum Kurs kommen|прийти вовремя на курс
mit dem Zug kommen|приехать на поезде
zu meiner Schwester kommen|прийти к моей сестре
in mein Büro kommen|прийти ко мне в офис
@bleiben|A1|home
zu Hause bleiben|остаться дома
im Bett bleiben|остаться в постели
im Hotel bleiben|остаться в гостинице
noch eine Stunde bleiben|остаться ещё на час
bei meiner Familie bleiben|остаться у моей семьи
bis Sonntag in Berlin bleiben|остаться в Берлине до воскресенья
@sitzen|A1|home
zu Hause sitzen|сидеть дома
auf dem Stuhl sitzen|сидеть на стуле
am Fenster sitzen|сидеть у окна
neben meiner Mutter sitzen|сидеть рядом с моей мамой
im Garten sitzen|сидеть в саду
in der Sonne sitzen|сидеть на солнце
auf der Bank sitzen|сидеть на скамейке
@stehen|A1|home
vor der Tür stehen|стоять перед дверью
an der Bushaltestelle stehen|стоять на автобусной остановке
im Flur stehen|стоять в коридоре
neben dem Tisch stehen|стоять рядом со столом
hinter dem Haus stehen|стоять за домом
am Eingang stehen|стоять у входа
@liegen|A1|home
auf dem Sofa liegen|лежать на диване
im Bett liegen|лежать в кровати
auf dem Boden liegen|лежать на полу
am Strand liegen|лежать на пляже
auf dem Rücken liegen|лежать на спине
unter einer Decke liegen|лежать под одеялом
@laufen|A1|movement
in den Wald laufen|побежать в лес
zum Bus laufen|бежать к автобусу
durch den Park laufen|бежать через парк
zur Haltestelle laufen|побежать к остановке
um den See laufen|бежать вокруг озера
über die Wiese laufen|бежать по лугу
@reisen|A1|travel
nach Deutschland reisen|путешествовать в Германию
mit dem Zug reisen|путешествовать поездом
allein reisen|путешествовать в одиночку
mit meiner Familie reisen|путешествовать с моей семьёй
in den Süden reisen|путешествовать на юг
durch Europa reisen|путешествовать по Европе
@fliegen|A1|travel
nach Spanien fliegen|лететь в Испанию
nach München fliegen|лететь в Мюнхен
mit dem Flugzeug fliegen|лететь самолётом
in den Urlaub fliegen|лететь в отпуск
über das Meer fliegen|лететь над морем
@abfahren|A1|movement
!Der Bus fährt ab.|Автобус отправляется.
!Der Zug fährt um neun ab.|Поезд отправляется в девять.
!Wir fahren vom Bahnhof ab.|Мы отправляемся с вокзала.
!Wann fährt der Bus ab?|Когда отправляется автобус?
!Der letzte Zug fährt gleich ab.|Последний поезд сейчас отправится.
@abfliegen|A1|travel
!Das Flugzeug fliegt um elf ab.|Самолёт вылетает в одиннадцать.
!Wir fliegen am Montag ab.|Мы вылетаем в понедельник.
!Wir fliegen erst morgen nach Rom ab.|Мы вылетаем в Рим только завтра.
@ankommen|A1|movement
!Der Bus kommt gleich an.|Автобус скоро прибывает.
!Der Zug kommt in Berlin an.|Поезд прибывает в Берлин.
!Ich komme am Abend an.|Я прибываю вечером.
!Wir kommen um zwölf an.|Мы прибываем в двенадцать.
!Wann kommt ihr an?|Когда вы приедете?
@einsteigen|A1|movement
in den Zug einsteigen|сесть в поезд
in den Bus einsteigen|сесть в автобус
vorne einsteigen|сесть через переднюю дверь
ins Taxi einsteigen|сесть в такси
in die Straßenbahn einsteigen|сесть в трамвай
@aussteigen|A1|movement
an der nächsten Haltestelle aussteigen|выйти на следующей остановке
aus dem Bus aussteigen|выйти из автобуса
aus dem Zug aussteigen|выйти из поезда
am Hauptbahnhof aussteigen|выйти на главном вокзале
hinten aussteigen|выйти через заднюю дверь
@umsteigen|A1|movement
am Bahnhof umsteigen|сделать пересадку на вокзале
in den Bus umsteigen|пересесть на автобус
in die U-Bahn umsteigen|пересесть на метро
in Köln umsteigen|сделать пересадку в Кёльне
nur einmal umsteigen|сделать только одну пересадку
@mitkommen|A1|movement
in den Supermarkt mitkommen|пойти вместе в супермаркет
zur Party mitkommen|пойти вместе на вечеринку
ins Restaurant mitkommen|пойти вместе в ресторан
mit euch mitkommen|пойти с вами
zum Konzert mitkommen|пойти вместе на концерт
@besuchen|A1|social
meine Oma besuchen|навестить мою бабушку
einen Freund besuchen|навестить друга
meine Eltern besuchen|навестить моих родителей
ein Museum besuchen|посетить музей
einen Deutschkurs besuchen|посещать курс немецкого языка
eine Ausstellung besuchen|посетить выставку
@besichtigen|A1|travel
die Altstadt besichtigen|осмотреть старый город
ein Schloss besichtigen|осмотреть замок
die Kirche besichtigen|осмотреть церковь
die Wohnung besichtigen|осмотреть квартиру
das Rathaus besichtigen|осмотреть ратушу
@wohnen|A1|home
in einer kleinen Wohnung wohnen|жить в маленькой квартире
in der Stadt wohnen|жить в городе
auf dem Land wohnen|жить в сельской местности
bei meinen Eltern wohnen|жить у моих родителей
in Berlin wohnen|жить в Берлине
in der Nähe vom Bahnhof wohnen|жить недалеко от вокзала
@leben|A1|home
mit meiner Familie leben|жить с моей семьёй
allein leben|жить одному
in Deutschland leben|жить в Германии
am Meer leben|жить у моря
in einem kleinen Dorf leben|жить в маленькой деревне
@arbeiten|A1|work
im Büro arbeiten|работать в офисе
zu Hause arbeiten|работать дома
im Supermarkt arbeiten|работать в супермаркете
in einem Hotel arbeiten|работать в гостинице
am Computer arbeiten|работать за компьютером
mit Kollegen arbeiten|работать с коллегами
in einer Werkstatt arbeiten|работать в мастерской
@lernen|A1|learning
Deutsch lernen|учить немецкий язык
neue Wörter lernen|учить новые слова
für die Prüfung lernen|готовиться к экзамену
mit einem Buch lernen|учиться с помощью книги
in der Bibliothek lernen|учиться в библиотеке
mit meiner Freundin lernen|учиться с моей подругой
@studieren|A1|learning
an der Universität studieren|учиться в университете
in Berlin studieren|учиться в Берлине в вузе
Medizin studieren|изучать медицину в вузе
Informatik studieren|изучать информатику в вузе
im Ausland studieren|учиться за границей в вузе
@lesen|A1|learning
ein Buch lesen|читать книгу
die Zeitung lesen|читать газету
eine E-Mail lesen|читать электронное письмо
die Nachrichten lesen|читать новости
einen Text auf Deutsch lesen|читать текст на немецком
auf dem Handy lesen|читать на телефоне
@schreiben|A1|learning
eine E-Mail schreiben|написать электронное письмо
einen Brief schreiben|написать письмо
eine Nachricht schreiben|написать сообщение
die Adresse schreiben|написать адрес
einen Satz schreiben|написать предложение
mit einem Bleistift schreiben|писать карандашом
an meine Schwester schreiben|написать моей сестре
@hören|A1|learning
Musik hören|слушать музыку
das Radio hören|слушать радио
einen Podcast hören|слушать подкаст
ein Hörbuch hören|слушать аудиокнигу
das Wort noch einmal hören|прослушать слово ещё раз
mit Kopfhörern hören|слушать в наушниках
@sehen|A1|leisure
einen Film sehen|посмотреть фильм
eine Serie sehen|посмотреть сериал
die Nachrichten im Fernsehen sehen|посмотреть новости по телевизору
ein Fußballspiel sehen|посмотреть футбольный матч
meine Freunde im Park sehen|увидеть моих друзей в парке
@fernsehen|A1|leisure
auf dem Sofa fernsehen|смотреть телевизор на диване
mit meiner Familie fernsehen|смотреть телевизор с моей семьёй
im Wohnzimmer fernsehen|смотреть телевизор в гостиной
nach dem Essen fernsehen|смотреть телевизор после еды
@sprechen|A1|social
mit dem Arzt sprechen|говорить с врачом
auf Deutsch sprechen|говорить по-немецки
mit meinen Nachbarn sprechen|говорить с моими соседями
über das Wetter sprechen|говорить о погоде
mit dem Lehrer sprechen|говорить с учителем
am Telefon sprechen|говорить по телефону
@fragen|A1|social
nach dem Weg fragen|спросить дорогу
nach dem Preis fragen|спросить цену
den Lehrer fragen|спросить учителя
nach der Uhrzeit fragen|спросить, который час
nach einem Termin fragen|спросить о записи на приём
im Geschäft nach der Größe fragen|спросить о размере в магазине
@antworten|A1|social
auf eine Frage antworten|ответить на вопрос
auf die E-Mail antworten|ответить на электронное письмо
dem Lehrer antworten|ответить учителю
auf Deutsch antworten|ответить по-немецки
höflich antworten|ответить вежливо
@erklären|A1|learning
das Wort erklären|объяснить слово
die Regel erklären|объяснить правило
den Weg erklären|объяснить дорогу
die Aufgabe erklären|объяснить задание
das Problem erklären|объяснить проблему
@erzählen|A1|social
von der Reise erzählen|рассказать о путешествии
eine Geschichte erzählen|рассказать историю
von meinem Tag erzählen|рассказать о моём дне
von meiner Familie erzählen|рассказать о моей семье
von der Schule erzählen|рассказать о школе
@sagen|A1|social
meinen Namen sagen|назвать моё имя
die Wahrheit sagen|сказать правду
die Telefonnummer sagen|назвать номер телефона
Guten Morgen sagen|поздороваться утром
Danke sagen|сказать спасибо
auf Deutsch etwas sagen|сказать что-нибудь по-немецки
@nennen|A1|social
meine Adresse nennen|назвать мой адрес
ein Beispiel nennen|назвать пример
den Preis nennen|назвать цену
das Datum nennen|назвать дату
meinen Familiennamen nennen|назвать мою фамилию
@buchstabieren|A1|learning
meinen Namen buchstabieren|произнести моё имя по буквам
die Adresse buchstabieren|произнести адрес по буквам
das Wort buchstabieren|произнести слово по буквам
den Nachnamen buchstabieren|произнести фамилию по буквам
@wiederholen|A1|learning
den Satz wiederholen|повторить предложение
die Wörter wiederholen|повторить слова
die Frage wiederholen|повторить вопрос
die Lektion wiederholen|повторить урок
die Aussprache wiederholen|повторить произношение
@telefonieren|A1|social
mit meiner Mutter telefonieren|созвониться с моей мамой
mit der Arztpraxis telefonieren|говорить по телефону с сотрудниками кабинета врача
mit einem Kunden telefonieren|говорить по телефону с клиентом
aus dem Büro telefonieren|разговаривать по телефону из офиса
mit meinen Eltern telefonieren|созвониться с моими родителями
@anrufen|A1|social
meinen Bruder anrufen|позвонить моему брату
den Arzt anrufen|позвонить врачу
den Taxidienst anrufen|позвонить в службу такси
die Schule anrufen|позвонить в школу
meine Freundin anrufen|позвонить моей подруге
die Polizei anrufen|позвонить в полицию
@schicken|A1|social
einen Brief schicken|отправить письмо
eine Nachricht schicken|отправить сообщение
ein Foto schicken|отправить фотографию
ein Paket nach Hause schicken|отправить посылку домой
meiner Mutter eine Karte schicken|отправить моей маме открытку
@bitten|A1|social
um Hilfe bitten|попросить о помощи
um Geduld bitten|попросить потерпеть
um einen Termin bitten|попросить назначить встречу
um eine Antwort bitten|попросить ответить
jemanden um Rat bitten|попросить у кого-нибудь совета
@danken|A1|social
für die Hilfe danken|поблагодарить за помощь
für das Geschenk danken|поблагодарить за подарок
für die Einladung danken|поблагодарить за приглашение
meinem Lehrer danken|поблагодарить моего учителя
für die schnelle Antwort danken|поблагодарить за быстрый ответ
@gratulieren|A1|social
zum Geburtstag gratulieren|поздравить с днём рождения
zur Hochzeit gratulieren|поздравить со свадьбой
zum Erfolg gratulieren|поздравить с успехом
meiner Freundin gratulieren|поздравить мою подругу
@helfen|A1|social
meiner Mutter helfen|помочь моей маме
beim Kochen helfen|помочь с приготовлением еды
bei den Hausaufgaben helfen|помочь с домашним заданием
beim Umzug helfen|помочь с переездом
meinem Nachbarn helfen|помочь моему соседу
beim Tragen helfen|помочь нести вещи
@treffen|A1|social
meine Freunde treffen|встретиться с моими друзьями
meine Schwester treffen|встретиться с моей сестрой
meinen Kollegen treffen|встретиться с моим коллегой
!Wir treffen uns im Café.|Мы встречаемся в кафе.
!Wir treffen uns vor dem Kino.|Мы встречаемся перед кинотеатром.
@kennenlernen|A1|social
neue Leute kennenlernen|познакомиться с новыми людьми
meine Nachbarn kennenlernen|познакомиться с моими соседями
die Stadt kennenlernen|познакомиться с городом
eine neue Kultur kennenlernen|познакомиться с новой культурой
@einladen|A1|social
zum Essen einladen|пригласить поесть
meine Freunde einladen|пригласить моих друзей
zur Hochzeit einladen|пригласить на свадьбу
zum Geburtstag einladen|пригласить на день рождения
nach Hause einladen|пригласить к себе домой
@feiern|A1|leisure
einen Geburtstag feiern|отпраздновать день рождения
Silvester feiern|отпраздновать канун Нового года
mit Freunden feiern|праздновать с друзьями
im Restaurant feiern|праздновать в ресторане
Weihnachten mit der Familie feiern|отпраздновать Рождество с семьёй
@tanzen|A1|leisure
auf der Party tanzen|танцевать на вечеринке
mit meiner Freundin tanzen|танцевать с моей подругой
zu Musik tanzen|танцевать под музыку
im Club tanzen|танцевать в клубе
@singen|A1|leisure
ein Lied singen|спеть песню
auf Deutsch singen|петь по-немецки
im Chor singen|петь в хоре
für die Kinder singen|петь для детей
@spielen|A1|leisure
Fußball spielen|играть в футбол
mit den Kindern spielen|играть с детьми
am Computer spielen|играть на компьютере
Gitarre spielen|играть на гитаре
im Park spielen|играть в парке
Karten spielen|играть в карты
Schach spielen|играть в шахматы
@schwimmen|A1|leisure
im See schwimmen|плавать в озере
im Meer schwimmen|плавать в море
im Schwimmbad schwimmen|плавать в бассейне
mit Freunden schwimmen|плавать с друзьями
unter Wasser schwimmen|плыть под водой
@wandern|A1|leisure
in den Bergen wandern|ходить в походы в горах
durch den Wald wandern|идти в поход через лес
mit Freunden wandern|ходить в поход с друзьями
am See entlang wandern|идти в поход вдоль озера
@einkaufen|A1|shopping
im Supermarkt einkaufen|делать покупки в супермаркете
auf dem Markt einkaufen|делать покупки на рынке
für das Abendessen einkaufen|закупать продукты к ужину
mit meiner Mutter einkaufen|делать покупки с моей мамой
im Internet einkaufen|делать покупки в интернете
@kaufen|A1|shopping
Brot kaufen|купить хлеб
Milch kaufen|купить молоко
eine Fahrkarte kaufen|купить билет на проезд
Schuhe kaufen|купить обувь
ein Geschenk kaufen|купить подарок
Obst und Gemüse kaufen|купить фрукты и овощи
im Laden eine Jacke kaufen|купить куртку в магазине
für die Kinder Schokolade kaufen|купить шоколад для детей
@bezahlen|A1|shopping
mit Karte bezahlen|заплатить картой
in bar bezahlen|заплатить наличными
die Rechnung bezahlen|оплатить счёт
das Essen bezahlen|заплатить за еду
an der Kasse bezahlen|заплатить на кассе
online bezahlen|заплатить через интернет
@zahlen|A1|shopping
für die Wohnung zahlen|платить за квартиру
für das Ticket zahlen|платить за билет
mit meiner Kreditkarte zahlen|платить моей кредитной картой
an der Kasse in bar zahlen|заплатить наличными на кассе
die Miete zahlen|заплатить за аренду
@bestellen|A1|shopping
einen Kaffee bestellen|заказать кофе
eine Pizza bestellen|заказать пиццу
ein Taxi bestellen|заказать такси
ein Buch im Internet bestellen|заказать книгу в интернете
stilles Wasser bestellen|заказать негазированную воду
im Restaurant das Essen bestellen|заказать еду в ресторане
@verkaufen|A1|shopping
mein Fahrrad verkaufen|продать мой велосипед
alte Kleider verkaufen|продать старую одежду
auf dem Markt Gemüse verkaufen|продавать овощи на рынке
mein altes Handy verkaufen|продать мой старый телефон
Tomaten verkaufen|продавать помидоры
@mieten|A1|shopping
eine Wohnung mieten|снять квартиру
ein Auto mieten|взять автомобиль напрокат
ein Fahrrad mieten|взять велосипед напрокат
ein Zimmer mieten|снять комнату
ein Haus am Meer mieten|арендовать дом у моря
@vermieten|A1|work
eine Wohnung vermieten|сдать квартиру в аренду
ein Zimmer vermieten|сдать комнату в аренду
eine Garage vermieten|сдать гараж в аренду
@essen|A1|food
zu Hause essen|есть дома
im Restaurant essen|есть в ресторане
einen Apfel essen|съесть яблоко
mit der Familie essen|есть с семьёй
Suppe essen|есть суп
in der Kantine essen|есть в столовой
zum Frühstück ein Ei essen|съесть яйцо на завтрак
@trinken|A1|food
Wasser trinken|пить воду
eine Tasse Tee trinken|выпить чашку чая
mit Freunden Kaffee trinken|пить кофе с друзьями
Saft trinken|пить сок
Milch trinken|пить молоко
im Café einen Kaffee trinken|выпить кофе в кафе
@kochen|A1|food
Suppe kochen|сварить суп
Reis kochen|сварить рис
für meine Familie kochen|готовить еду для моей семьи
zu Hause kochen|готовить дома
Kartoffeln kochen|сварить картофель
mit meiner Schwester kochen|готовить с моей сестрой
@backen|A1|food
einen Kuchen backen|испечь пирог
Brot backen|печь хлеб
Plätzchen backen|испечь печенье
im Ofen backen|выпекать в духовке
für meine Freunde backen|печь для моих друзей
@grillen|A1|food
im Garten grillen|жарить на гриле в саду
mit Freunden grillen|готовить на гриле с друзьями
Gemüse grillen|жарить овощи на гриле
Würstchen grillen|жарить сосиски на гриле
@frühstücken|A1|food
mit meiner Familie frühstücken|завтракать с моей семьёй
im Hotel frühstücken|завтракать в гостинице
zu Hause frühstücken|завтракать дома
im Café frühstücken|завтракать в кафе
in Ruhe frühstücken|завтракать спокойно
@bringen|A1|home
das Buch zur Schule bringen|отнести книгу в школу
die Kinder ins Bett bringen|уложить детей спать
den Schlüssel nach Hause bringen|принести ключ домой
das Essen ins Wohnzimmer bringen|принести еду в гостиную
das Paket zur Post bringen|отнести посылку на почту
@mitbringen|A1|home
eine Flasche Wasser mitbringen|принести с собой бутылку воды
ein Geschenk mitbringen|принести с собой подарок
den Ausweis mitbringen|принести с собой удостоверение личности
etwas zu essen mitbringen|принести с собой что-нибудь поесть
die Unterlagen mitbringen|принести с собой документы
@mitnehmen|A1|home
einen Regenschirm mitnehmen|взять с собой зонт
meine Tasche mitnehmen|взять с собой мою сумку
etwas Geld mitnehmen|взять с собой немного денег
das Handy mitnehmen|взять с собой телефон
eine Jacke mitnehmen|взять с собой куртку
@nehmen|A1|home
den Bus nehmen|поехать на автобусе
eine Tablette nehmen|принять таблетку
den Schlüssel nehmen|взять ключ
eine Tasse nehmen|взять чашку
eine andere Straße nehmen|выбрать другую улицу
@holen|A1|home
den Schlüssel holen|сходить за ключом
Brot holen|сходить за хлебом
ein Glas Wasser holen|принести стакан воды
die Jacke holen|сходить за курткой
Hilfe holen|позвать на помощь
@abholen|A1|movement
die Kinder von der Schule abholen|забрать детей из школы
meinen Freund vom Bahnhof abholen|встретить моего друга на вокзале
ein Paket abholen|забрать посылку
die Bestellung abholen|забрать заказ
das Auto aus der Werkstatt abholen|забрать автомобиль из мастерской
@geben|A1|social
dem Kind ein Glas Wasser geben|дать ребёнку стакан воды
meiner Schwester das Buch geben|дать книгу моей сестре
dem Kellner Trinkgeld geben|дать официанту чаевые
meine Telefonnummer geben|дать мой номер телефона
meinem Freund den Schlüssel geben|дать ключ моему другу
@abgeben|A1|work
das Formular abgeben|сдать бланк
das Paket bei der Post abgeben|сдать посылку на почте
die Hausaufgabe abgeben|сдать домашнее задание
den Schlüssel an der Rezeption abgeben|оставить ключ на стойке регистрации
@legen|A1|home
das Buch auf den Tisch legen|положить книгу на стол
die Jacke aufs Bett legen|положить куртку на кровать
das Handy neben den Computer legen|положить телефон рядом с компьютером
die Schlüssel in die Tasche legen|положить ключи в сумку
das Kissen auf das Sofa legen|положить подушку на диван
@stellen|A1|home
die Flasche auf den Tisch stellen|поставить бутылку на стол
die Schuhe vor die Tür stellen|поставить обувь перед дверью
das Glas neben den Teller stellen|поставить стакан рядом с тарелкой
die Pflanze ans Fenster stellen|поставить растение к окну
den Wecker auf sieben Uhr stellen|поставить будильник на семь часов
@setzen|A1|home
sich auf den Stuhl setzen|сесть на стул
sich ans Fenster setzen|сесть у окна
sich neben meine Mutter setzen|сесть рядом с моей мамой
sich auf die Bank setzen|сесть на скамейку
sich an den Tisch setzen|сесть за стол
@öffnen|A1|home
die Tür öffnen|открыть дверь
das Fenster öffnen|открыть окно
die Datei öffnen|открыть файл
den Koffer öffnen|открыть чемодан
die Flasche öffnen|открыть бутылку
@schließen|A1|home
die Tür schließen|закрыть дверь
das Fenster schließen|закрыть окно
die Augen schließen|закрыть глаза
das Geschäft schließen|закрыть магазин
die Garage schließen|закрыть гараж
@aufmachen|A1|home
den Kühlschrank aufmachen|открыть холодильник
das Paket aufmachen|распаковать посылку
die Haustür aufmachen|открыть входную дверь
die Dose aufmachen|открыть жестяную банку
@zumachen|A1|home
den Koffer zumachen|закрыть чемодан
den Schrank zumachen|закрыть шкаф
die Tasche zumachen|закрыть сумку
die Autotür zumachen|закрыть автомобильную дверь
@anmachen|A1|home
das Licht anmachen|включить свет
den Fernseher anmachen|включить телевизор
die Heizung anmachen|включить отопление
das Radio anmachen|включить радио
@ausmachen|A1|home
das Licht ausmachen|выключить свет
das Radio ausmachen|выключить радио
den Computer ausmachen|выключить компьютер
einen Termin ausmachen|договориться о встрече
@anziehen|A1|home
eine Jacke anziehen|надеть куртку
die Schuhe anziehen|надеть обувь
ein Hemd anziehen|надеть рубашку
einen Mantel anziehen|надеть пальто
sich warm anziehen|тепло одеться
@ausziehen|A1|home
die Schuhe ausziehen|снять обувь
die Jacke ausziehen|снять куртку
das Hemd ausziehen|снять рубашку
aus der Wohnung ausziehen|съехать из квартиры
sich ausziehen|раздеться
@umziehen|A1|home
in eine neue Wohnung umziehen|переехать в новую квартиру
nach Hamburg umziehen|переехать в Гамбург
in ein anderes Haus umziehen|переехать в другой дом
sich nach dem Sport umziehen|переодеться после спорта
@waschen|A1|home
die Hände waschen|вымыть руки
die Wäsche waschen|постирать бельё
das Auto waschen|помыть автомобиль
sich das Gesicht waschen|умыться
sich die Haare waschen|вымыть голову
@putzen|A1|home
die Zähne putzen|почистить зубы
das Bad putzen|почистить ванную комнату
die Fenster putzen|помыть окна
die Schuhe putzen|почистить обувь
die Küche putzen|убраться на кухне
@duschen|A1|home
warm duschen|принять тёплый душ
nach dem Sport duschen|принять душ после спорта
im Hotel duschen|принять душ в гостинице
vor dem Schlafen duschen|принять душ перед сном
@baden|A1|home
in der Badewanne baden|принимать ванну
im See baden|купаться в озере
im Meer baden|купаться в море
mit den Kindern baden|купаться с детьми
@schlafen|A1|home
lange schlafen|долго спать
im Hotel schlafen|спать в гостинице
bei einem Freund schlafen|ночевать у друга
auf dem Sofa schlafen|спать на диване
mit offenem Fenster schlafen|спать с открытым окном
@aufstehen|A1|home
früh aufstehen|рано вставать
um sieben Uhr aufstehen|вставать в семь часов
später aufstehen|встать попозже
vom Stuhl aufstehen|встать со стула
@aufräumen|A1|home
das Zimmer aufräumen|прибрать комнату
die Küche aufräumen|прибрать кухню
meinen Schreibtisch aufräumen|прибрать мой письменный стол
das Kinderzimmer aufräumen|прибрать детскую комнату
nach der Party aufräumen|убраться после вечеринки
@reparieren|A1|home
das Fahrrad reparieren|починить велосипед
das Auto reparieren|починить автомобиль
die Waschmaschine reparieren|починить стиральную машину
den kaputten Stuhl reparieren|починить сломанный стул
den Computer reparieren|починить компьютер
@benutzen|A1|home
den Aufzug benutzen|воспользоваться лифтом
das Wörterbuch benutzen|воспользоваться словарём
die Treppe benutzen|воспользоваться лестницей
den Computer benutzen|пользоваться компьютером
die Waschmaschine benutzen|пользоваться стиральной машиной
@tragen|A1|home
die Tasche tragen|нести сумку
eine Brille tragen|носить очки
einen schweren Koffer tragen|нести тяжёлый чемодан
einen Mantel tragen|носить пальто
die Einkäufe nach Hause tragen|нести покупки домой
@halten|A1|home
die Tür offen halten|держать дверь открытой
das Glas in der Hand halten|держать стакан в руке
die Tasche fest in der Hand halten|крепко держать сумку в руке
das Handy in der Hand halten|держать телефон в руке
@machen|A1|home
die Hausaufgaben machen|делать домашнее задание
eine Pause machen|сделать перерыв
ein Foto machen|сделать фотографию
Sport machen|заниматься спортом
einen Spaziergang machen|совершить прогулку
das Frühstück machen|приготовить завтрак
@brauchen|A1|home
!Ich brauche Hilfe.|Мне нужна помощь.
!Wir brauchen einen Tisch.|Нам нужен стол.
!Ich brauche einen neuen Schlüssel.|Мне нужен новый ключ.
!Sie braucht einen Regenschirm.|Ей нужен зонт.
!Du brauchst mehr Zeit.|Тебе нужно больше времени.
@haben|A1|home
!Ich habe eine Frage.|У меня есть вопрос.
!Wir haben heute Zeit.|У нас сегодня есть время.
!Sie hat Hunger.|Она голодна.
!Ich habe Angst vor Hunden.|Я боюсь собак.
!Du hast Recht.|Ты прав.
@sein|A1|home
!Ich bin zu Hause.|Я дома.
!Wir sind im Park.|Мы в парке.
!Er ist bei der Arbeit.|Он на работе.
!Sie ist auf dem Markt.|Она на рынке.
!Du bist in der Schule.|Ты в школе.
!Ich bin im Urlaub.|Я в отпуске.
!Ich bin draußen.|Я на улице.
@kennen|A1|social
!Ich kenne die Stadt.|Я знаю этот город.
!Wir kennen den Weg.|Мы знаем дорогу.
!Sie kennt meinen Bruder.|Она знакома с моим братом.
!Ich kenne das Wort nicht.|Я не знаю этого слова.
@wissen|A1|learning
!Ich weiß die Antwort.|Я знаю ответ.
!Wir wissen den Namen.|Мы знаем имя.
!Weißt du den Weg?|Ты знаешь дорогу?
!Ich weiß es nicht.|Я этого не знаю.
@mögen|A1|leisure
!Ich mag Musik.|Мне нравится музыка.
!Wir mögen den Sommer.|Нам нравится лето.
!Sie mag Katzen.|Ей нравятся кошки.
!Ich mag keinen Fisch.|Я не люблю рыбу.
@lieben|A1|leisure
!Ich liebe meine Familie.|Я люблю свою семью.
!Sie liebt das Meer.|Она обожает море.
!Wir lieben die Natur.|Мы любим природу.
!Ich liebe diesen Film.|Я обожаю этот фильм.
@gefallen|A1|social
!Das Kleid gefällt mir.|Мне нравится платье.
!Der Film gefällt uns.|Нам нравится фильм.
!Die Wohnung gefällt mir.|Мне нравится квартира.
!Die Schuhe gefallen ihr.|Ей нравятся туфли.
@passen|A1|shopping
!Die Hose passt mir.|Брюки подходят мне по размеру.
!Die Schuhe passen gut.|Туфли хорошо сидят.
!Der Termin passt mir.|Мне подходит время приёма.
!Das Hemd passt nicht.|Рубашка не подходит по размеру.
@kosten|A1|shopping
!Das Brot kostet zwei Euro.|Хлеб стоит два евро.
!Wie viel kostet die Fahrkarte?|Сколько стоит билет на проезд?
!Die Schuhe kosten fünfzig Euro.|Туфли стоят пятьдесят евро.
!Das Wasser kostet nichts.|Вода ничего не стоит.
@gehören|A1|home
!Das Buch gehört mir.|Эта книга принадлежит мне.
!Der Schlüssel gehört meinem Vater.|Ключ принадлежит моему отцу.
!Die Tasche gehört meiner Schwester.|Сумка принадлежит моей сестре.
!Wem gehört dieses Fahrrad?|Кому принадлежит этот велосипед?
@bekommen|A1|social
!Ich bekomme einen Brief.|Я получаю письмо.
!Wir bekommen Besuch.|К нам приходят гости.
!Sie bekommt ein Geschenk.|Она получает подарок.
!Ich bekomme morgen mein Geld.|Завтра я получу свои деньги.
@finden|A1|home
!Ich finde den Schlüssel.|Я нахожу ключ.
!Wir finden den Weg.|Мы находим дорогу.
!Ich finde das Buch interessant.|Я считаю книгу интересной.
!Sie findet das Handy nicht.|Она не находит телефон.
@suchen|A1|home
eine Wohnung suchen|искать квартиру
eine Arbeit suchen|искать работу
meinen Schlüssel suchen|искать мой ключ
nach meinem Handy suchen|искать мой телефон
im Internet nach Informationen suchen|искать информацию в интернете
@warten|A1|movement
auf den Bus warten|ждать автобус
auf eine Antwort warten|ждать ответа
vor der Tür warten|ждать перед дверью
auf meine Mutter warten|ждать мою маму
im Wartezimmer warten|ждать в зале ожидания
an der Haltestelle warten|ждать на остановке
@anfangen|A1|learning
mit der Aufgabe anfangen|начать выполнять задание
mit dem Lernen anfangen|начать учиться
mit dem Essen anfangen|начать есть
mit der Arbeit anfangen|приступить к работе
mit dem Deutschkurs anfangen|начать курс немецкого языка
@beginnen|A1|learning
mit dem Unterricht beginnen|начать занятие
mit dem Lesen beginnen|начать чтение
mit dem Training beginnen|начать тренировку
mit dem Frühstück beginnen|начать завтракать
@aufhören|A1|learning
mit dem Rauchen aufhören|бросить курить
mit der Arbeit aufhören|закончить работу
mit dem Spielen aufhören|перестать играть
mit dem Lernen aufhören|перестать заниматься
@ausfüllen|A1|work
ein Formular ausfüllen|заполнить бланк
den Antrag ausfüllen|заполнить заявление
die Anmeldung ausfüllen|заполнить регистрационную форму
die Felder im Formular ausfüllen|заполнить поля в бланке
@eintragen|A1|work
den Namen eintragen|вписать имя
die Adresse eintragen|вписать адрес
den Termin im Kalender eintragen|внести встречу в календарь
das Datum eintragen|вписать дату
@unterschreiben|A1|work
den Vertrag unterschreiben|подписать договор
das Formular unterschreiben|подписать бланк
den Brief unterschreiben|подписать письмо
die Anmeldung unterschreiben|подписать регистрационную форму
@anmelden|A1|work
sich für den Kurs anmelden|записаться на курс
sich im Hotel anmelden|зарегистрироваться в гостинице
sich für die Prüfung anmelden|записаться на экзамен
sich beim Arzt anmelden|зарегистрироваться у врача
@anklicken|A1|work
das Symbol anklicken|нажать на значок
den Link anklicken|щёлкнуть по ссылке
die Datei anklicken|щёлкнуть по файлу
das Bild anklicken|щёлкнуть по изображению
@ankreuzen|A1|learning
die richtige Antwort ankreuzen|отметить правильный ответ
das Kästchen ankreuzen|поставить крестик в клеточке
Ja ankreuzen|отметить «да»
drei Antworten ankreuzen|отметить три ответа
@drucken|A1|work
das Dokument drucken|распечатать документ
die Fahrkarte drucken|распечатать билет на проезд
den Text drucken|распечатать текст
das Foto drucken|распечатать фотографию
@drücken|A1|work
auf den Knopf drücken|нажать на кнопку
die Taste drücken|нажать клавишу
auf die Klingel drücken|нажать на звонок
die Tür nach innen drücken|толкнуть дверь внутрь
@zeigen|A1|social
den Ausweis zeigen|показать удостоверение личности
den Weg auf der Karte zeigen|показать дорогу на карте
meine Fotos zeigen|показать мои фотографии
dem Lehrer die Aufgabe zeigen|показать учителю задание
die Fahrkarte zeigen|показать билет на проезд
@empfehlen|A1|social
ein gutes Buch empfehlen|порекомендовать хорошую книгу
ein Restaurant empfehlen|порекомендовать ресторан
einen Film empfehlen|порекомендовать фильм
einen Deutschkurs empfehlen|порекомендовать курс немецкого языка
@erlauben|A1|social
!Der Arzt erlaubt mir Sport zu treiben.|Врач разрешает мне заниматься спортом.
!Meine Eltern erlauben das.|Мои родители это разрешают.
!Meine Mutter erlaubt mir die Reise.|Моя мама разрешает мне поездку.
@denken|A1|social
!Ich denke an meine Familie.|Я думаю о своей семье.
!Sie denkt an den Termin.|Она думает о предстоящей встрече.
!Wir denken an den Urlaub.|Мы думаем об отпуске.
!Was denkst du darüber?|Что ты об этом думаешь?
@verstehen|A1|learning
!Ich verstehe die Frage.|Я понимаю вопрос.
!Wir verstehen den Text.|Мы понимаем текст.
!Sie versteht mich nicht.|Она меня не понимает.
!Verstehst du dieses Wort?|Ты понимаешь это слово?
@vergessen|A1|home
!Ich vergesse oft meinen Schlüssel.|Я часто забываю свой ключ.
!Wir vergessen den Termin nicht.|Мы не забываем о встрече.
!Vergiss deine Jacke nicht!|Не забудь свою куртку!
!Ich habe den Namen vergessen.|Я забыл имя.
@werden|A1|social
!Ich möchte Arzt werden.|Я хочу стать врачом.
!Er wird bald achtzehn.|Ему скоро исполнится восемнадцать.
!Wir werden müde.|Мы устаём.
@wollen|A1|social
!Ich will nach Hause.|Я хочу домой.
!Wir wollen etwas essen.|Мы хотим что-нибудь поесть.
!Sie will heute arbeiten.|Она хочет сегодня работать.
@müssen|A1|work
!Ich muss zur Arbeit.|Мне нужно на работу.
!Wir müssen jetzt los.|Нам нужно сейчас отправляться.
!Du musst früh aufstehen.|Тебе нужно рано вставать.
@dürfen|A1|social
!Darf ich hier sitzen?|Можно мне здесь сидеть?
!Wir dürfen hier nicht parken.|Нам нельзя здесь парковаться.
!Du darfst das Fenster öffnen.|Ты можешь открыть окно.
@können|A1|social
!Ich kann Deutsch sprechen.|Я могу говорить по-немецки.
!Wir können morgen kommen.|Мы можем прийти завтра.
!Kannst du mir helfen?|Ты можешь мне помочь?
@sollen|A1|social
!Soll ich die Tür öffnen?|Мне открыть дверь?
!Du sollst den Arzt anrufen.|Тебе следует позвонить врачу.
!Wir sollen hier warten.|Нам велели ждать здесь.
@freuen|A1|social
sich auf den Urlaub freuen|радоваться предстоящему отпуску
sich über das Geschenk freuen|радоваться подарку
sich auf das Wochenende freuen|радоваться предстоящим выходным
sich über die Nachricht freuen|радоваться новости
@kümmern|A1|home
sich um das Kind kümmern|заботиться о ребёнке
sich um meine Mutter kümmern|заботиться о моей маме
sich um die Pflanzen kümmern|ухаживать за растениями
sich um den Hund kümmern|ухаживать за собакой
@entschuldigen|A1|social
sich für den Fehler entschuldigen|извиниться за ошибку
sich für die Verspätung entschuldigen|извиниться за опоздание
sich bei meiner Freundin entschuldigen|извиниться перед моей подругой
sich beim Lehrer entschuldigen|извиниться перед учителем
@überweisen|A1|work
das Geld überweisen|перевести деньги
die Miete überweisen|перевести плату за аренду
Geld auf mein Konto überweisen|перевести деньги на мой счёт
die Kursgebühr überweisen|перевести оплату за курс
@übernachten|A1|travel
im Hotel übernachten|переночевать в гостинице
bei meiner Freundin übernachten|переночевать у моей подруги
in einem Zelt übernachten|переночевать в палатке
in Berlin übernachten|переночевать в Берлине
@verdienen|A1|work
Geld verdienen|зарабатывать деньги
mit meiner Arbeit Geld verdienen|зарабатывать деньги своим трудом
mehr Geld verdienen|зарабатывать больше денег
ein bisschen Geld verdienen|заработать немного денег
@zählen|A1|learning
bis zehn zählen|считать до десяти
das Geld zählen|пересчитать деньги
die Seiten zählen|посчитать страницы
auf Deutsch zählen|считать по-немецки
@lachen|A1|leisure
!Die Kinder lachen laut.|Дети громко смеются.
!Wir lachen über den Witz.|Мы смеёмся над шуткой.
!Sie lacht mit ihren Freunden.|Она смеётся вместе со своими друзьями.
@wünschen|A1|social
dir viel Glück wünschen|пожелать тебе удачи
dir einen schönen Tag wünschen|пожелать тебе хорошего дня
dir gute Besserung wünschen|пожелать тебе скорейшего выздоровления
dir eine gute Reise wünschen|пожелать тебе хорошей поездки
@anbieten|A1|social
ein Glas Wasser anbieten|предложить стакан воды
Hilfe anbieten|предложить помощь
meinem Gast einen Kaffee anbieten|предложить кофе моему гостю
einen freien Platz anbieten|предложить свободное место
@mitmachen|A1|leisure
beim Spiel mitmachen|участвовать в игре
beim Kurs mitmachen|участвовать в занятии
beim Training mitmachen|участвовать в тренировке
bei den Übungen mitmachen|принимать участие в упражнениях
@rauchen|A1|home
!Hier darf man nicht rauchen.|Здесь нельзя курить.
!Er raucht auf dem Balkon.|Он курит на балконе.
!Sie raucht nicht mehr.|Она больше не курит.
@heiraten|A1|social
meine Freundin heiraten|жениться на моей подруге
im Sommer heiraten|пожениться летом
auf dem Standesamt heiraten|заключить брак в ЗАГСе
@glauben|A1|social
!Ich glaube dir.|Я тебе верю.
!Sie glaubt ihrer Freundin.|Она верит своей подруге.
!Ich glaube das nicht.|Я в это не верю.
@schmecken|A1|food
!Die Suppe schmeckt gut.|Суп вкусный.
!Der Kuchen schmeckt mir.|Мне нравится вкус пирога.
!Das Essen schmeckt salzig.|Еда кажется солёной на вкус.
@riechen|A1|food
!Die Blumen riechen gut.|Цветы приятно пахнут.
!Der Kaffee riecht gut.|Кофе приятно пахнет.
!Es riecht nach Brot.|Пахнет хлебом.
@aussehen|A1|social
!Du siehst gut aus.|Ты хорошо выглядишь.
!Das Essen sieht lecker aus.|Еда выглядит аппетитно.
!Er sieht müde aus.|Он выглядит уставшим.
@dauern|A1|social
!Der Kurs dauert zwei Stunden.|Курс длится два часа.
!Die Reise dauert lange.|Поездка занимает много времени.
!Wie lange dauert der Film?|Сколько длится фильм?
@fehlen|A1|social
!Mir fehlt das Geld.|Мне не хватает денег.
!Du fehlst mir.|Я скучаю по тебе.
!Ein Schlüssel fehlt.|Не хватает одного ключа.
@enden|A1|learning
!Der Kurs endet um acht.|Курс заканчивается в восемь.
!Der Film endet gleich.|Фильм скоро закончится.
!Die Ferien enden am Sonntag.|Каникулы заканчиваются в воскресенье.
@regnen|A1|outdoors
!Es regnet den ganzen Tag.|Дождь идёт весь день.
!Es regnet heute nicht.|Сегодня дождя нет.
!Im April regnet es oft.|В апреле часто идёт дождь.
@scheinen|A1|outdoors
!Die Sonne scheint.|Светит солнце.
!Die Sonne scheint durch das Fenster.|Солнце светит через окно.
!Heute scheint die Sonne nicht.|Сегодня солнце не светит.
@heißen|A1|social
!Ich heiße Alex.|Меня зовут Алекс.
!Wie heißt die Straße?|Как называется улица?
!Was heißt das auf Deutsch?|Что это означает по-немецки?
@bedeuten|A1|learning
!Was bedeutet dieses Wort?|Что означает это слово?
!Was bedeutet das Schild?|Что означает этот знак?
!Das bedeutet viel für mich.|Это много для меня значит.
@meinen|A1|social
!Was meinst du damit?|Что ты имеешь в виду?
!Ich meine diesen Bus.|Я имею в виду этот автобус.
!Meinst du das ernst?|Ты серьёзно это имеешь в виду?
@lassen|A1|home
!Ich lasse das Fenster offen.|Я оставляю окно открытым.
!Wir lassen die Tasche hier.|Мы оставляем сумку здесь.
!Lass mich bitte in Ruhe.|Оставь меня, пожалуйста, в покое.
@tun|A1|social
!Was soll ich tun?|Что мне следует делать?
!Eine Pause tut gut.|Перерыв идёт на пользу.
!Das tut mir leid.|Мне жаль, что так вышло.
@vorstellen|A1|social
sich im Kurs vorstellen|представиться на курсе
sich bei den Kollegen vorstellen|представиться коллегам
meine Schwester vorstellen|представить мою сестру
sich auf Deutsch vorstellen|представиться по-немецки
@gewinnen|A1|leisure
!Wir gewinnen das Spiel.|Мы выигрываем игру.
!Sie gewinnt einen Preis.|Она выигрывает приз.
!Ich möchte beim Spiel gewinnen.|Я хочу выиграть в игре.
@kriegen|A1|social
!Ich kriege einen Brief.|Мне приходит письмо.
!Wir kriegen heute Besuch.|Сегодня к нам придут гости.
!Sie kriegt Blumen.|Она получает цветы.
@rufen|A1|social
um Hilfe rufen|позвать на помощь криком
ein Taxi rufen|вызвать такси
den Arzt rufen|позвать врача
die Kinder zum Essen rufen|позвать детей к столу
@wiedersehen|A1|social
meine Freunde wiedersehen|снова встретиться с моими друзьями
meine Eltern wiedersehen|снова увидеть моих родителей
dich bald wiedersehen|скоро снова увидеть тебя
meine Schwester wiedersehen|снова увидеть мою сестру
@geschehen|A2|social
!Was ist hier geschehen?|Что здесь произошло?
!Das geschieht nicht oft.|Это происходит нечасто.
!Es geschieht jeden Tag.|Это случается каждый день.
@abbiegen|A2|movement
an der Kreuzung links abbiegen|повернуть налево на перекрёстке
an der Ampel rechts abbiegen|повернуть направо на светофоре
in die nächste Straße abbiegen|свернуть на следующую улицу
hinter der Brücke links abbiegen|повернуть налево за мостом
@überqueren|A2|movement
die Straße überqueren|перейти улицу
die Brücke überqueren|перейти мост
die Kreuzung überqueren|пересечь перекрёсток
die Grenze überqueren|пересечь границу
@anhalten|A2|movement
an der Ampel anhalten|остановиться у светофора
vor dem Haus anhalten|остановиться перед домом
am Straßenrand anhalten|остановиться у обочины
an der Tankstelle anhalten|остановиться на заправке
@losfahren|A2|movement
mit dem Auto losfahren|отправиться на автомобиле
um sechs Uhr losfahren|отправиться в шесть часов
sofort losfahren|выехать немедленно
früh am Morgen losfahren|выехать рано утром
@zurückfahren|A2|movement
nach Hause zurückfahren|поехать обратно домой
mit dem Bus zurückfahren|поехать обратно на автобусе
zum Bahnhof zurückfahren|вернуться на вокзал на транспорте
nach Berlin zurückfahren|поехать обратно в Берлин
@zurückgehen|A2|movement
zum Eingang zurückgehen|пойти обратно к входу
in den Laden zurückgehen|вернуться пешком в магазин
nach Hause zurückgehen|пойти обратно домой
zur Haltestelle zurückgehen|пойти обратно к остановке
@zurückkommen|A2|movement
nach dem Essen zurückkommen|вернуться после еды
am Nachmittag zurückkommen|вернуться после обеда
aus dem Urlaub zurückkommen|вернуться из отпуска
vor dem Abendessen zurückkommen|вернуться перед ужином
@zurücklaufen|A2|movement
zum Haus zurücklaufen|побежать обратно к дому
zum Auto zurücklaufen|побежать обратно к автомобилю
zum Ausgang zurücklaufen|побежать обратно к выходу
in den Garten zurücklaufen|побежать обратно в сад
@weggehen|A2|movement
von hier weggehen|уйти отсюда
vor dem Ende weggehen|уйти до окончания
von der Party weggehen|уйти с вечеринки
leise weggehen|тихо уйти
@spazieren|A2|leisure
im Park spazieren gehen|гулять в парке
am Fluss spazieren gehen|гулять у реки
mit meinem Hund spazieren gehen|гулять с моей собакой
mit der Familie spazieren gehen|гулять с семьёй
durch die Altstadt spazieren gehen|гулять по старому городу
@joggen|A2|leisure
im Park joggen|бегать трусцой в парке
im Wald joggen|бегать трусцой в лесу
am Fluss joggen|бегать трусцой у реки
mit Freunden joggen|бегать трусцой с друзьями
@reiten|A2|leisure
auf einem Pferd reiten|ездить верхом на лошади
im Wald reiten|ездить верхом в лесу
mit Freunden reiten|ездить верхом вместе с друзьями
auf dem Reitplatz reiten|ездить верхом на площадке для верховой езды
@trainieren|A2|leisure
im Fitnessstudio trainieren|тренироваться в спортзале
für den Wettkampf trainieren|тренироваться к соревнованию
mit Gewichten trainieren|тренироваться с отягощениями
zu Hause trainieren|тренироваться дома
mit einem Trainer trainieren|тренироваться с тренером
@parken|A2|movement
auf dem Parkplatz parken|припарковаться на парковке
vor dem Supermarkt parken|припарковаться перед супермаркетом
in der Garage parken|припарковаться в гараже
neben dem Haus parken|припарковаться рядом с домом
@tanken|A2|movement
an der Tankstelle tanken|заправиться на заправке
vor der Fahrt tanken|заправиться перед поездкой
Diesel tanken|заправиться дизельным топливом
zehn Liter Benzin tanken|заправить десять литров бензина
@verreisen|A2|travel
mit meiner Familie verreisen|уехать в путешествие с моей семьёй
für zwei Wochen verreisen|уехать в путешествие на две недели
mit Freunden verreisen|уехать в путешествие с друзьями
im Sommer verreisen|уехать в путешествие летом
@buchen|A2|travel
ein Hotel buchen|забронировать гостиницу
einen Flug buchen|забронировать перелёт
eine Reise buchen|забронировать поездку
ein Einzelzimmer buchen|забронировать одноместный номер
einen Platz im Zug buchen|забронировать место в поезде
@reservieren|A2|shopping
einen Tisch reservieren|забронировать столик
einen Platz am Fenster reservieren|забронировать место у окна
zwei Plätze reservieren|забронировать два места
ein Doppelzimmer reservieren|забронировать двухместный номер
@erreichen|A2|movement
den Bahnhof rechtzeitig erreichen|добраться до вокзала вовремя
den Zug noch erreichen|ещё успеть на поезд
mit dem Bus das Zentrum erreichen|добраться до центра на автобусе
den Arzt telefonisch erreichen|связаться с врачом по телефону
@verlassen|A2|movement
das Haus verlassen|покинуть дом
die Wohnung verlassen|покинуть квартиру
das Büro verlassen|покинуть офис
den Raum verlassen|выйти из помещения
@verpassen|A2|movement
!Ich verpasse den Bus.|Я не успеваю на автобус.
!Wir verpassen den Zug.|Мы опаздываем на поезд.
!Er hat den Termin verpasst.|Он пропустил встречу.
!Ich möchte den Film nicht verpassen.|Я не хочу пропустить фильм.
@steigen|A2|movement
auf den Berg steigen|подняться на гору
auf die Leiter steigen|взобраться на лестницу
auf das Dach steigen|подняться на крышу
!Die Preise steigen.|Цены растут.
@folgen|A2|movement
dem Weg folgen|следовать по дороге
den Schildern folgen|следовать указателям
dem Reiseführer folgen|следовать за экскурсоводом
dem Bus mit dem Auto folgen|ехать на автомобиле следом за автобусом
@ziehen|A2|home
in eine größere Wohnung ziehen|переехать в более просторную квартиру
an der Tür ziehen|потянуть за дверь
den Koffer zum Bahnhof ziehen|тащить чемодан к вокзалу
die Vorhänge zur Seite ziehen|отодвинуть шторы в сторону
@einziehen|A2|home
in das neue Haus einziehen|въехать в новый дом
in die Wohnung einziehen|въехать в квартиру
mit meiner Familie einziehen|въехать вместе с моей семьёй
@ausgehen|A2|leisure
am Abend ausgehen|пойти вечером развлекаться
mit Freunden ausgehen|пойти развлекаться с друзьями
am Wochenende ausgehen|куда-нибудь сходить на выходных
in der Stadt ausgehen|пойти развлекаться в город
@erleben|A2|travel
einen schönen Tag erleben|провести прекрасный день
ein Abenteuer erleben|пережить приключение
etwas Neues erleben|испытать что-нибудь новое
ein Konzert live erleben|увидеть концерт вживую
@unternehmen|A2|leisure
etwas Schönes unternehmen|заняться чем-нибудь приятным
einen Ausflug unternehmen|совершить небольшую поездку
mit Freunden etwas unternehmen|заняться чем-нибудь вместе с друзьями
eine Reise unternehmen|предпринять путешествие
@entspannen|A2|leisure
sich auf dem Sofa entspannen|расслабиться на диване
sich im Garten entspannen|расслабиться в саду
sich nach der Arbeit entspannen|расслабиться после работы
sich beim Lesen entspannen|расслабиться за чтением
@ausruhen|A2|leisure
sich zu Hause ausruhen|отдохнуть дома
sich nach der Reise ausruhen|отдохнуть после поездки
sich im Schatten ausruhen|отдохнуть в тени
sich ein bisschen ausruhen|немного отдохнуть
@erholen|A2|health
sich im Urlaub erholen|восстановить силы в отпуске
sich nach dem Sport erholen|восстановить силы после спорта
sich von der Krankheit erholen|оправиться от болезни
sich in der Natur erholen|отдохнуть на природе
@aufpassen|A2|social
auf die Kinder aufpassen|присматривать за детьми
auf den Hund aufpassen|присматривать за собакой
im Unterricht aufpassen|быть внимательным на уроке
auf meine Tasche aufpassen|присматривать за моей сумкой
@pflegen|A2|health
die Pflanzen pflegen|ухаживать за растениями
die Haut pflegen|ухаживать за кожей
einen kranken Menschen pflegen|ухаживать за больным человеком
die Zähne gut pflegen|хорошо ухаживать за зубами
@bewegen|A2|health
sich mehr bewegen|больше двигаться
den Arm vorsichtig bewegen|осторожно двигать рукой
das Bein bewegen|двигать ногой
den Tisch ein wenig bewegen|немного передвинуть стол
@fühlen|A2|health
!Ich fühle mich besser.|Я чувствую себя лучше.
!Er fühlt sich müde.|Он чувствует себя уставшим.
!Wir fühlen uns hier wohl.|Нам здесь комфортно.
!Fühlst du dich krank?|Ты чувствуешь себя больным?
@behandeln|A2|health
!Der Arzt behandelt den Patienten.|Врач лечит пациента.
!Die Ärztin behandelt die Wunde.|Врач обрабатывает рану.
!Der Arzt behandelt meine Rückenschmerzen.|Врач лечит боль в моей спине.
@untersuchen|A2|health
!Die Ärztin untersucht mein Knie.|Врач осматривает моё колено.
!Der Arzt untersucht das Kind.|Врач осматривает ребёнка.
!Das Labor untersucht das Blut.|Лаборатория исследует кровь.
@verletzen|A2|health
!Ich habe mich am Knie verletzt.|Я повредил колено.
!Sie hat sich beim Sport verletzt.|Она получила травму во время спорта.
!Er hat sich an der Hand verletzt.|Он повредил руку.
@husten|A2|health
!Ich muss oft husten.|Мне приходится часто кашлять.
!Das Kind hustet seit gestern.|Ребёнок кашляет со вчерашнего дня.
!Er hustet die ganze Nacht.|Он кашляет всю ночь.
@niesen|A2|health
!Ich muss niesen.|Мне нужно чихнуть.
!Sie niest die ganze Zeit.|Она всё время чихает.
!Das Kind niest oft.|Ребёнок часто чихает.
@wehtun|A2|health
!Mein Rücken tut weh.|У меня болит спина.
!Der Kopf tut mir weh.|У меня болит голова.
!Tut dir der Fuß weh?|У тебя болит ступня?
@weinen|A2|social
!Das Kind weint vor Hunger.|Ребёнок плачет от голода.
!Sie weint vor Freude.|Она плачет от радости.
!Warum weinst du?|Почему ты плачешь?
@leidtun|A2|social
!Es tut mir leid.|Мне жаль.
!Das tut uns sehr leid.|Нам очень жаль.
!Tut dir das nicht leid?|Тебе разве не жаль?
@wecken|A2|home
sich um sieben Uhr wecken lassen|попросить, чтобы разбудили в семь часов
die Kinder wecken|разбудить детей
meine Schwester wecken|разбудить мою сестру
mit Musik die Kinder wecken|разбудить детей музыкой
@aufwachen|A2|home
!Ich wache früh auf.|Я рано просыпаюсь.
!Das Kind wacht in der Nacht auf.|Ребёнок просыпается ночью.
!Wir wachen um sieben auf.|Мы просыпаемся в семь.
!Ich wache vom Wecker auf.|Я просыпаюсь от будильника.
@einschlafen|A2|home
!Ich schlafe schnell ein.|Я быстро засыпаю.
!Das Baby schläft ein.|Малыш засыпает.
!Sie schläft auf dem Sofa ein.|Она засыпает на диване.
@aufwärmen|A2|food
das Essen aufwärmen|разогреть еду
die Suppe aufwärmen|разогреть суп
sich vor dem Training aufwärmen|размяться перед тренировкой
die Hände an der Heizung aufwärmen|согреть руки у батареи
@braten|A2|food
ein Ei braten|пожарить яйцо
Fleisch in der Pfanne braten|пожарить мясо на сковороде
Fisch braten|пожарить рыбу
Kartoffeln in Öl braten|пожарить картофель в масле
@schneiden|A2|food
das Brot schneiden|нарезать хлеб
die Zwiebel klein schneiden|мелко нарезать луковицу
den Kuchen in Stücke schneiden|разрезать пирог на кусочки
die Tomaten schneiden|нарезать помидоры
das Papier mit einer Schere schneiden|резать бумагу ножницами
@mischen|A2|food
Mehl und Zucker mischen|смешать муку и сахар
den Saft mit Wasser mischen|смешать сок с водой
die Zutaten in einer Schüssel mischen|смешать ингредиенты в миске
die Farben mischen|смешать краски
@probieren|A2|food
die Suppe probieren|попробовать суп
ein Stück Kuchen probieren|попробовать кусочек пирога
etwas Neues probieren|попробовать что-нибудь новое
das neue Rezept probieren|опробовать новый рецепт
@abwaschen|A2|home
das Geschirr abwaschen|вымыть посуду
die Teller abwaschen|вымыть тарелки
die Gläser abwaschen|вымыть стаканы
die Pfanne abwaschen|вымыть сковороду
@aufhängen|A2|home
die Wäsche aufhängen|развесить бельё
ein Bild an der Wand aufhängen|повесить картину на стену
die Jacke aufhängen|повесить куртку
die Vorhänge aufhängen|повесить шторы
@hängen|A2|home
!Das Bild hängt an der Wand.|Картина висит на стене.
!Die Jacke hängt an der Tür.|Куртка висит на двери.
!Die Tasche hängt am Stuhl.|Сумка висит на стуле.
@abschließen|A2|home
die Haustür abschließen|запереть входную дверь
das Fahrrad abschließen|запереть велосипед на замок
das Auto abschließen|запереть автомобиль
den Vertrag abschließen|заключить договор
@wegwerfen|A2|home
die alte Zeitung wegwerfen|выбросить старую газету
den Müll wegwerfen|выбросить мусор
die leere Flasche wegwerfen|выбросить пустую бутылку
das kaputte Spielzeug wegwerfen|выбросить сломанную игрушку
@einpacken|A2|home
die Geschenke einpacken|упаковать подарки
das Essen einpacken|упаковать еду
meine Kleidung einpacken|упаковать мою одежду
die Bücher in eine Kiste einpacken|упаковать книги в ящик
@auspacken|A2|home
den Koffer auspacken|распаковать чемодан
die Tasche auspacken|разобрать сумку
das Geschenk auspacken|распаковать подарок
die Einkäufe auspacken|разобрать покупки
@packen|A2|home
den Koffer packen|собрать чемодан
die Sachen für die Reise packen|собрать вещи для поездки
meinen Rucksack packen|собрать мой рюкзак
die Bücher in eine Tasche packen|сложить книги в сумку
@einschalten|A2|work
den Computer einschalten|включить компьютер
das Handy einschalten|включить мобильный телефон
die Lampe einschalten|включить лампу
den Drucker einschalten|включить принтер
@ausschalten|A2|work
den Fernseher ausschalten|выключить телевизор
das Handy ausschalten|выключить мобильный телефон
die Lampe ausschalten|выключить лампу
den Herd ausschalten|выключить плиту
@aufladen|A2|work
das Handy aufladen|зарядить телефон
den Akku aufladen|зарядить аккумулятор
das Tablet aufladen|зарядить планшет
die Batterie aufladen|зарядить батарею
@einstellen|A2|work
die Uhr richtig einstellen|правильно настроить часы
die Lautstärke einstellen|настроить громкость
die Temperatur einstellen|настроить температуру
die Kamera einstellen|настроить камеру
@speichern|A2|work
das Foto speichern|сохранить фотографию
die Datei speichern|сохранить файл
die Telefonnummer speichern|сохранить номер телефона
das Dokument auf dem Computer speichern|сохранить документ на компьютере
@herunterladen|A2|work
die Datei herunterladen|скачать файл
eine App herunterladen|скачать приложение
die Aufgabe herunterladen|скачать задание
das Ticket herunterladen|скачать билет
@hochladen|A2|work
das Foto hochladen|загрузить фотографию в интернет
das Video hochladen|загрузить видео в интернет
die Datei hochladen|загрузить файл в интернет
die Hausaufgabe hochladen|загрузить домашнее задание в интернет
@surfen|A2|leisure
im Internet surfen|просматривать сайты в интернете
auf meinem Tablet surfen|просматривать сайты на моём планшете
mit dem Handy surfen|пользоваться интернетом на телефоне
@chatten|A2|social
mit meinen Freunden chatten|общаться в чате с моими друзьями
auf Deutsch chatten|переписываться по-немецки
mit meiner Familie chatten|переписываться с моей семьёй
im Internet chatten|общаться в интернет-чате
@senden|A2|work
eine Datei senden|отправить файл
ein Foto per E-Mail senden|отправить фотографию по электронной почте
eine SMS senden|отправить СМС
das Video an meine Freunde senden|отправить видео моим друзьям
@verbinden|A2|work
das Handy mit dem WLAN verbinden|подключить телефон к Wi-Fi
den Drucker mit dem Computer verbinden|подключить принтер к компьютеру
die Tastatur mit dem Tablet verbinden|подключить клавиатуру к планшету
die beiden Kabel verbinden|соединить оба кабеля
@funktionieren|A2|work
!Das Handy funktioniert nicht.|Телефон не работает.
!Der Drucker funktioniert wieder.|Принтер снова работает.
!Das funktioniert gut.|Это хорошо работает.
!Die Heizung funktioniert nicht.|Отопление не работает.
@klappen|A2|work
!Alles klappt gut.|Всё получается хорошо.
!Es klappt leider nicht.|К сожалению, не получается.
!Das klappt bestimmt.|Это обязательно получится.
@klingeln|A2|home
!Das Telefon klingelt.|Звонит телефон.
!Es klingelt an der Tür.|Звонят в дверь.
!Der Wecker klingelt um sechs.|Будильник звонит в шесть.
@malen|A2|leisure
ein Bild malen|нарисовать картину красками
die Sonne malen|нарисовать солнце красками
mit Wasserfarben malen|рисовать акварелью
mit den Kindern malen|рисовать с детьми
@zeichnen|A2|leisure
eine Katze zeichnen|нарисовать кошку
mit einem Bleistift zeichnen|рисовать карандашом
einen Plan zeichnen|начертить план
eine Karte zeichnen|нарисовать карту
@basteln|A2|leisure
mit Papier basteln|мастерить из бумаги
mit den Kindern basteln|мастерить поделки с детьми
Geschenke basteln|мастерить подарки
Weihnachtsschmuck basteln|делать рождественские украшения
@bauen|A2|home
ein Haus bauen|построить дом
einen Tisch bauen|смастерить стол
ein Regal bauen|смастерить стеллаж
ein Modell aus Holz bauen|построить модель из дерева
@renovieren|A2|home
die Wohnung renovieren|сделать ремонт в квартире
die Küche renovieren|отремонтировать кухню
das Badezimmer renovieren|отремонтировать ванную комнату
das alte Haus renovieren|отремонтировать старый дом
@fotografieren|A2|leisure
die Landschaft fotografieren|фотографировать пейзаж
meine Familie fotografieren|фотографировать мою семью
im Park fotografieren|фотографировать в парке
mit dem Handy fotografieren|фотографировать телефоном
@sammeln|A2|leisure
Münzen sammeln|коллекционировать монеты
Briefmarken sammeln|коллекционировать марки
Pilze im Wald sammeln|собирать грибы в лесу
Informationen sammeln|собирать информацию
@mitspielen|A2|leisure
beim Fußball mitspielen|принять участие в футбольной игре
in der Mannschaft mitspielen|играть вместе с командой
beim Kartenspiel mitspielen|принять участие в карточной игре
@teilnehmen|A2|learning
am Kurs teilnehmen|участвовать в курсе
an der Prüfung teilnehmen|участвовать в экзамене
an der Besprechung teilnehmen|участвовать в совещании
an einem Wettbewerb teilnehmen|участвовать в конкурсе
an einem Training teilnehmen|участвовать в тренировке
@üben|A2|learning
die Aussprache üben|тренировать произношение
Klavier spielen üben|упражняться в игре на пианино
mit meiner Freundin Deutsch üben|практиковать немецкий с моей подругой
für die Prüfung üben|готовиться к экзамену с помощью упражнений
die neuen Wörter üben|практиковать новые слова
@übersetzen|A2|learning
den Text ins Russische übersetzen|перевести текст на русский язык
das Wort ins Deutsche übersetzen|перевести слово на немецкий язык
den Brief übersetzen|перевести письмо
die Sätze übersetzen|перевести предложения
@aussprechen|A2|learning
das Wort richtig aussprechen|правильно произнести слово
den Namen aussprechen|произнести имя
den Satz langsam aussprechen|медленно произнести предложение
die Silben deutlich aussprechen|чётко произнести слоги
@aufgeben|A2|work
ein Paket bei der Post aufgeben|отправить посылку на почте
eine Anzeige aufgeben|подать объявление
!Gib nicht auf!|Не сдавайся!
@aufschreiben|A2|learning
die Adresse aufschreiben|записать адрес
die Telefonnummer aufschreiben|записать номер телефона
die neuen Wörter aufschreiben|записать новые слова
den Termin aufschreiben|записать время встречи
@notieren|A2|learning
die Uhrzeit notieren|записать точное время
den Preis notieren|записать цену
die wichtigsten Informationen notieren|записать наиболее важную информацию
ein paar Wörter notieren|записать несколько слов
@markieren|A2|learning
die richtige Stelle markieren|отметить нужное место
die Fehler im Text markieren|выделить ошибки в тексте
das Wort gelb markieren|выделить слово жёлтым цветом
den Weg auf der Karte markieren|отметить дорогу на карте
@korrigieren|A2|learning
die Fehler korrigieren|исправить ошибки
den Text korrigieren|исправить текст
die Hausaufgaben korrigieren|проверить и исправить домашнюю работу
die falsche Antwort korrigieren|исправить неправильный ответ
@prüfen|A2|work
die Antwort prüfen|проверить ответ
die Rechnung prüfen|проверить счёт
die Daten prüfen|проверить данные
den Termin im Kalender prüfen|проверить дату встречи в календаре
@kontrollieren|A2|work
die Fahrkarte kontrollieren|проверить билет на проезд
den Ausweis kontrollieren|проверить удостоверение личности
die Temperatur kontrollieren|проверить температуру
den Reifendruck kontrollieren|проверить давление в шинах
@rechnen|A2|learning
mit kleinen Zahlen rechnen|считать с маленькими числами
im Kopf rechnen|считать в уме
mit dem Taschenrechner rechnen|считать с помощью калькулятора
mit Euro und Cent rechnen|считать в евро и центах
@lösen|A2|learning
ein Rätsel lösen|разгадать загадку
die Aufgabe lösen|решить задание
das Problem lösen|решить проблему
die Gleichung lösen|решить уравнение
@beantworten|A2|learning
die erste Frage beantworten|ответить на первый вопрос
meine E-Mails beantworten|ответить на мои электронные письма
alle Fragen beantworten|ответить на все вопросы
den Brief beantworten|ответить на письмо
@beschreiben|A2|learning
das Bild beschreiben|описать изображение
den Weg zum Bahnhof beschreiben|описать дорогу до вокзала
meine Wohnung beschreiben|описать мою квартиру
die Person beschreiben|описать человека
@begründen|A2|learning
meine Antwort begründen|обосновать мой ответ
meine Entscheidung begründen|обосновать моё решение
die Meinung begründen|обосновать мнение
den Antrag begründen|обосновать заявление
@vergleichen|A2|learning
die Preise vergleichen|сравнить цены
die beiden Bilder vergleichen|сравнить два изображения
die Ergebnisse vergleichen|сравнить результаты
die Antworten vergleichen|сравнить ответы
@merken|A2|learning
sich den Namen merken|запомнить имя
sich die Telefonnummer merken|запомнить номер телефона
sich die Regel merken|запомнить правило
sich die Adresse merken|запомнить адрес
@erinnern|A2|learning
!Ich erinnere mich an den Urlaub.|Я вспоминаю отпуск.
!Sie erinnert mich an den Termin.|Она напоминает мне о встрече.
!Er erinnert sich an die Schule.|Он вспоминает школу.
meinen Freund an den Termin erinnern|напомнить моему другу о встрече
@erfahren|A2|social
!Ich erfahre etwas Neues.|Я узнаю что-нибудь новое.
!Wir erfahren die Ergebnisse morgen.|Мы узнаем результаты завтра.
!Sie erfährt es am Telefon.|Она узнаёт это по телефону.
!Ich habe davon im Radio erfahren.|Я узнал об этом по радио.
@hoffen|A2|social
!Ich hoffe auf gutes Wetter.|Я надеюсь на хорошую погоду.
!Wir hoffen auf eine Antwort.|Мы надеемся на ответ.
!Ich hoffe auf einen freien Platz.|Я надеюсь на свободное место.
@interessieren|A2|leisure
!Ich interessiere mich für Musik.|Я интересуюсь музыкой.
!Sie interessiert sich für Geschichte.|Она интересуется историей.
!Wir interessieren uns für Technik.|Мы интересуемся техникой.
!Das interessiert mich nicht.|Это меня не интересует.
@träumen|A2|leisure
!Ich träume von einer Reise.|Я мечтаю о путешествии.
!Sie träumt von einem Haus am Meer.|Она мечтает о доме у моря.
!Er träumt von seinem Urlaub.|Он мечтает о своём отпуске.
@versuchen|A2|learning
!Ich versuche, Deutsch zu sprechen.|Я пытаюсь говорить по-немецки.
!Wir versuchen, früher aufzustehen.|Мы пытаемся вставать раньше.
!Er versucht, den Weg zu finden.|Он пытается найти дорогу.
!Sie versucht, ruhig zu bleiben.|Она старается сохранять спокойствие.
@schaffen|A2|work
!Ich schaffe die Aufgabe.|Я справляюсь с заданием.
!Wir schaffen das zusammen.|Мы справимся с этим вместе.
!Sie schafft die Arbeit bis morgen.|Она справится с работой к завтрашнему дню.
@bestehen|A2|learning
die Prüfung bestehen|сдать экзамен
!Das Haus besteht aus Holz.|Дом сделан из дерева.
!Die Gruppe besteht aus fünf Personen.|Группа состоит из пяти человек.
@durchfallen|A2|learning
!Er fällt bei der Prüfung durch.|Он проваливает экзамен.
!Ich möchte nicht durchfallen.|Я не хочу провалить экзамен.
!Sie ist bei der Prüfung durchgefallen.|Она не сдала экзамен.
@diskutieren|A2|social
über das Thema diskutieren|обсуждать тему
mit meinen Kollegen diskutieren|дискутировать с моими коллегами
über die Reise diskutieren|дискутировать о поездке
über den Plan diskutieren|обсуждать план
@reden|A2|social
mit meiner Mutter reden|разговаривать с моей мамой
über das Problem reden|разговаривать о проблеме
mit dem Chef reden|поговорить с начальником
über meine Pläne reden|рассказать о моих планах
@besprechen|A2|work
den Plan besprechen|обсудить план
die Aufgabe besprechen|обсудить задание
das Problem mit dem Lehrer besprechen|обсудить проблему с учителем
die Reise besprechen|обсудить поездку
@berichten|A2|social
von der Arbeit berichten|рассказать о работе
über das Ereignis berichten|рассказать о событии
über meine Erfahrungen berichten|рассказать о моём опыте
über den Unfall berichten|сообщить об аварии
@unterhalten|A2|social
sich mit meinem Nachbarn unterhalten|побеседовать с моим соседом
sich über Filme unterhalten|поговорить о фильмах
sich mit den Kollegen unterhalten|побеседовать с коллегами
sich auf Deutsch unterhalten|беседовать по-немецки
@zuhören|A2|social
dem Lehrer zuhören|слушать учителя
dem Arzt aufmerksam zuhören|внимательно слушать врача
meiner Freundin zuhören|слушать мою подругу
den Kindern zuhören|слушать детей
@zustimmen|A2|social
dem Vorschlag zustimmen|согласиться с предложением
dem Plan zustimmen|одобрить план
meinem Kollegen zustimmen|согласиться с моим коллегой
der Entscheidung zustimmen|согласиться с решением
@ablehnen|A2|social
das Angebot ablehnen|отклонить предложение
die Einladung ablehnen|отклонить приглашение
den Vorschlag ablehnen|отклонить инициативу
höflich ablehnen|вежливо отказаться
@vorschlagen|A2|social
einen Termin vorschlagen|предложить время встречи
einen anderen Weg vorschlagen|предложить другой путь
ein Spiel vorschlagen|предложить игру
einen Ausflug vorschlagen|предложить небольшую поездку
@vereinbaren|A2|work
einen Termin vereinbaren|договориться о времени приёма
ein Treffen vereinbaren|договориться о встрече
einen neuen Termin beim Arzt vereinbaren|записаться к врачу на другое время
einen Preis vereinbaren|договориться о цене
@bestätigen|A2|work
den Termin bestätigen|подтвердить встречу
die Reservierung bestätigen|подтвердить бронирование
die Anmeldung bestätigen|подтвердить регистрацию
den Erhalt der E-Mail bestätigen|подтвердить получение электронного письма
@absagen|A2|work
den Termin absagen|отменить встречу
die Reise absagen|отменить поездку
den Deutschkurs absagen|отменить курс немецкого языка
die Party absagen|отменить вечеринку
@verschieben|A2|work
den Termin auf Montag verschieben|перенести встречу на понедельник
die Prüfungszeit verschieben|перенести время экзамена
das Treffen auf nächste Woche verschieben|отложить встречу до следующей недели
die Reise verschieben|перенести поездку
@organisieren|A2|work
eine Party organisieren|организовать вечеринку
einen Ausflug organisieren|организовать небольшую поездку
das Treffen organisieren|организовать встречу
die Arbeit im Team organisieren|организовать работу в команде
@planen|A2|work
den Urlaub planen|планировать отпуск
die Reise planen|планировать поездку
das Wochenende planen|планировать выходные
ein Familienfest planen|запланировать семейный праздник
@vorbereiten|A2|work
das Essen vorbereiten|подготовить еду
die Präsentation vorbereiten|подготовить презентацию
sich auf die Prüfung vorbereiten|подготовиться к экзамену
sich auf das Gespräch vorbereiten|подготовиться к разговору
@erledigen|A2|work
die Hausarbeit erledigen|выполнить работу по дому
die Einkäufe erledigen|сделать необходимые покупки
den Auftrag erledigen|выполнить поручение
die Aufgaben erledigen|выполнить задания
@entscheiden|A2|social
sich für das Angebot entscheiden|выбрать это предложение
sich für ein Studium entscheiden|принять решение поступать в вуз
sich zwischen zwei Wohnungen entscheiden|выбрать между двумя квартирами
sich gegen die Reise entscheiden|решить не ехать в поездку
@auswählen|A2|shopping
eine Farbe auswählen|выбрать цвет
die richtige Größe auswählen|выбрать подходящий размер
einen Film auswählen|выбрать фильм
ein Gericht auswählen|выбрать блюдо
@wählen|A2|social
die Telefonnummer wählen|набрать номер телефона
den richtigen Weg wählen|выбрать правильный путь
ein Menü wählen|выбрать комплексное меню
eine neue Klassensprecherin wählen|выбрать новую старосту класса
@ändern|A2|work
den Plan ändern|изменить план
die Adresse ändern|изменить адрес
das Passwort ändern|сменить пароль
die Reservierung ändern|изменить бронирование
@wechseln|A2|work
das Geld wechseln|обменять деньги
den Arbeitsplatz wechseln|сменить место работы
die Bettwäsche wechseln|сменить постельное бельё
die Kleidung wechseln|сменить одежду
@tauschen|A2|shopping
die Plätze tauschen|поменяться местами
die Karten tauschen|поменяться картами
das Buch gegen ein anderes tauschen|обменять книгу на другую
die Schicht mit einem Kollegen tauschen|поменяться сменами с коллегой
@umtauschen|A2|shopping
die Schuhe umtauschen|обменять купленную обувь
die Jacke im Geschäft umtauschen|обменять куртку в магазине
das Geschenk umtauschen|обменять подарок
den Pullover gegen eine andere Größe umtauschen|обменять свитер на другой размер
@anprobieren|A2|shopping
die Hose anprobieren|примерить брюки
das Kleid anprobieren|примерить платье
ein Paar Schuhe anprobieren|примерить пару туфель
den Mantel anprobieren|примерить пальто
@ausgeben|A2|shopping
Geld für Bücher ausgeben|тратить деньги на книги
Geld für Lebensmittel ausgeben|тратить деньги на продукты
weniger Geld ausgeben|тратить меньше денег
zehn Euro für das Essen ausgeben|потратить десять евро на еду
@sparen|A2|shopping
für ein Auto sparen|копить на автомобиль
für den Urlaub sparen|копить на отпуск
beim Einkaufen sparen|экономить на покупках
Wasser sparen|экономить воду
Strom sparen|экономить электроэнергию
@abheben|A2|shopping
Geld am Automaten abheben|снять деньги в банкомате
hundert Euro abheben|снять сто евро
Geld vom Konto abheben|снять деньги со счёта
!Das Flugzeug hebt ab.|Самолёт взлетает.
@einzahlen|A2|shopping
Geld auf mein Konto einzahlen|внести деньги на мой счёт
Bargeld bei der Bank einzahlen|внести наличные в банке
fünfzig Euro einzahlen|внести пятьдесят евро
@beantragen|A2|work
einen neuen Pass beantragen|подать заявление на новый паспорт
ein Visum beantragen|подать заявление на визу
eine Aufenthaltserlaubnis beantragen|подать заявление на разрешение на проживание
Urlaub beantragen|подать заявление на отпуск
@informieren|A2|work
sich über den Kurs informieren|узнать информацию о курсе
sich über die Preise informieren|узнать информацию о ценах
sich über die Zugverbindungen informieren|узнать информацию о железнодорожных маршрутах
meine Kollegen über den Termin informieren|сообщить моим коллегам о встрече
@bewerben|A2|work
sich um eine Stelle bewerben|подать заявку на рабочее место
sich bei einer Firma bewerben|подать заявление о приёме в фирму
sich um einen Ausbildungsplatz bewerben|подать заявку на место профессионального обучения
@kündigen|A2|work
den Mietvertrag kündigen|расторгнуть договор аренды
den Handyvertrag kündigen|расторгнуть договор на мобильную связь
meinen Arbeitsvertrag kündigen|расторгнуть мой трудовой договор
@abmelden|A2|work
sich vom Kurs abmelden|отказаться от участия в курсе
sich aus dem Programm abmelden|выйти из программы под своей учётной записью
sich bei der Schule abmelden|сняться с регистрации в школе
@angeben|A2|work
meinen Namen angeben|указать моё имя
die Adresse angeben|указать адрес
die Telefonnummer angeben|указать номер телефона
das Geburtsdatum angeben|указать дату рождения
@beraten|A2|work
einen Kunden beraten|проконсультировать клиента
sich mit den Kollegen beraten|посоветоваться с коллегами
meinen Freund beraten|дать совет моему другу
@bedanken|A2|social
sich für die Hilfe bedanken|поблагодарить за оказанную помощь
sich für das Essen bedanken|поблагодарить за еду
sich beim Arzt bedanken|поблагодарить врача
sich für die schnelle Antwort bedanken|поблагодарить за оперативный ответ
@beschweren|A2|social
sich über den Lärm beschweren|пожаловаться на шум
sich beim Verkäufer beschweren|пожаловаться продавцу
sich über den Service beschweren|пожаловаться на обслуживание
sich über die kalte Suppe beschweren|пожаловаться на холодный суп
@ärgern|A2|social
!Ich ärgere mich über den Fehler.|Я злюсь из-за ошибки.
!Sie ärgert sich über den Lärm.|Она злится из-за шума.
!Er ärgert mich.|Он меня раздражает.
@streiten|A2|social
!Die Kinder streiten um ein Spielzeug.|Дети ссорятся из-за игрушки.
!Wir streiten über Geld.|Мы спорим из-за денег.
!Er streitet mit seinem Nachbarn.|Он ссорится со своим соседом.
@schimpfen|A2|social
!Der Vater schimpft mit dem Kind.|Отец ругает ребёнка.
!Sie schimpft über den Verkehr.|Она ругается на дорожное движение.
!Er schimpft über das Wetter.|Он ругается на погоду.
@beeilen|A2|movement
sich mit dem Essen beeilen|поторопиться с едой
sich bei der Arbeit beeilen|поторопиться на работе
sich beim Anziehen beeilen|поторопиться, одеваясь
@versprechen|A2|social
!Ich verspreche dir meine Hilfe.|Я обещаю тебе помочь.
!Er verspricht, pünktlich zu kommen.|Он обещает прийти вовремя.
!Sie verspricht, mich anzurufen.|Она обещает мне позвонить.
@lügen|A2|social
!Er lügt vor Gericht.|Он лжёт в суде.
!Du sollst nicht lügen.|Тебе не следует лгать.
!Sie lügt selten.|Она редко лжёт.
@stören|A2|social
!Der Lärm stört mich.|Шум мне мешает.
!Störe ich dich?|Я тебе мешаю?
!Bitte störe mich nicht.|Пожалуйста, не мешай мне.
@verbieten|A2|social
!Die Eltern verbieten das Rauchen.|Родители запрещают курение.
!Der Lehrer verbietet Handys im Unterricht.|Учитель запрещает телефоны на уроке.
!Das Schild verbietet das Parken.|Знак запрещает парковку.
@schenken|A2|social
meiner Mutter Blumen schenken|подарить цветы моей маме
meinem Freund ein Buch schenken|подарить книгу моему другу
dem Kind ein Spielzeug schenken|подарить ребёнку игрушку
einen Gutschein schenken|подарить подарочный сертификат
@teilen|A2|social
eine Pizza mit meiner Schwester teilen|разделить пиццу с моей сестрой
das Zimmer mit einer Freundin teilen|делить комнату с подругой
das Essen mit anderen teilen|делиться едой с другими
die Aufgabe in zwei Teile teilen|разделить задание на две части
@leihen|A2|social
sich ein Fahrrad leihen|взять велосипед взаймы
meinem Bruder Geld leihen|одолжить деньги моему брату
sich einen Stift leihen|взять ручку взаймы
sich ein Buch leihen|взять книгу взаймы
@ausleihen|A2|shopping
ein Buch in der Bibliothek ausleihen|взять книгу в библиотеке
ein Fahrrad ausleihen|взять велосипед напрокат
einen Film ausleihen|взять фильм напрокат
dem Nachbarn mein Werkzeug ausleihen|одолжить соседу мой инструмент
@zurückgeben|A2|shopping
das Buch zurückgeben|вернуть книгу
das geliehene Fahrrad zurückgeben|вернуть взятый напрокат велосипед
den Schlüssel zurückgeben|вернуть ключ
die Schuhe im Geschäft zurückgeben|вернуть обувь в магазин
@austauschen|A2|work
die alte Batterie austauschen|заменить старую батарейку
die Telefonnummern austauschen|обменяться номерами телефонов
die Glühbirne austauschen|заменить лампочку
Informationen austauschen|обменяться информацией
@verwenden|A2|work
eine neue App verwenden|использовать новое приложение
frische Zutaten verwenden|использовать свежие ингредиенты
weniger Zucker verwenden|использовать меньше сахара
das richtige Wort verwenden|использовать правильное слово
@liefern|A2|shopping
!Der Kurier liefert das Paket.|Курьер доставляет посылку.
!Das Restaurant liefert nach Hause.|Ресторан доставляет еду на дом.
!Die Firma liefert die Möbel.|Фирма доставляет мебель.
@erhalten|A2|work
!Ich erhalte eine E-Mail.|Я получаю электронное письмо.
!Wir erhalten die Bestätigung morgen.|Мы получим подтверждение завтра.
!Sie erhält einen Brief vom Amt.|Она получает письмо из ведомства.
@erwarten|A2|social
!Ich erwarte eine Antwort.|Я ожидаю ответа.
!Wir erwarten heute Besuch.|Мы сегодня ждём гостей.
!Sie erwartet ein Paket.|Она ожидает посылку.
@stattfinden|A2|work
!Der Kurs findet online statt.|Курс проходит онлайн.
!Das Konzert findet am Samstag statt.|Концерт состоится в субботу.
!Das Treffen findet im Büro statt.|Встреча проходит в офисе.
@beenden|A2|work
die Arbeit beenden|закончить работу
den Kurs beenden|завершить курс
das Gespräch beenden|закончить разговор
das Spiel beenden|завершить игру
@ansehen|A2|leisure
sich einen Dokumentarfilm ansehen|посмотреть документальный фильм
sich die Fotos ansehen|просмотреть фотографии
sich die Wohnung ansehen|посмотреть квартиру
sich das Video ansehen|посмотреть видео
@austragen|A2|work
Zeitungen austragen|разносить газеты
Briefe austragen|разносить письма
Werbung austragen|разносить рекламные листовки
@herstellen|A2|work
Möbel herstellen|изготавливать мебель
Produkte aus Holz herstellen|изготавливать изделия из дерева
Käse herstellen|производить сыр
Seife herstellen|производить мыло
@passieren|A2|social
!Was ist passiert?|Что случилось?
!Das passiert manchmal.|Это иногда случается.
!Der Unfall ist vor dem Haus passiert.|Авария произошла перед домом.
@fallen|A2|outdoors
!Das Blatt fällt vom Baum.|Лист падает с дерева.
!Der Ball fällt auf den Boden.|Мяч падает на пол.
!Die Tasche fällt vom Tisch.|Сумка падает со стола.
@wachsen|A2|outdoors
!Die Pflanzen wachsen schnell.|Растения быстро растут.
!Das Kind wächst.|Ребёнок растёт.
!Die Bäume wachsen im Garten.|Деревья растут в саду.
@blühen|A2|outdoors
!Die Blumen blühen im Frühling.|Цветы цветут весной.
!Die Rosen blühen im Garten.|Розы цветут в саду.
!Der Baum blüht schon.|Дерево уже цветёт.
@sinken|A2|outdoors
!Die Preise sinken.|Цены падают.
!Die Temperatur sinkt unter null.|Температура опускается ниже нуля.
!Der Wasserstand sinkt.|Уровень воды понижается.
@wehen|A2|outdoors
!Der Wind weht stark.|Дует сильный ветер.
!Der Wind weht vom Meer.|Ветер дует со стороны моря.
!Heute weht ein kalter Wind.|Сегодня дует холодный ветер.
@schneien|A2|outdoors
!Es schneit in den Bergen.|В горах идёт снег.
!Es schneit seit dem Morgen.|Снег идёт с утра.
!Im Winter schneit es oft.|Зимой часто идёт снег.
@verlieren|A2|home
!Ich verliere oft meinen Schlüssel.|Я часто теряю свой ключ.
!Er verliert das Spiel.|Он проигрывает игру.
!Sie hat ihren Ausweis verloren.|Она потеряла своё удостоверение.
@vermissen|A2|social
!Ich vermisse meine Familie.|Я скучаю по своей семье.
!Sie vermisst ihren Freund.|Она скучает по своему другу.
!Wir vermissen unsere Katze.|Мы скучаем по своей кошке.
@verlieben|A2|social
!Er verliebt sich in Anna.|Он влюбляется в Анну.
!Sie hat sich in ihn verliebt.|Она в него влюбилась.
!Ich bin in dich verliebt.|Я в тебя влюблён.
@sterben|A2|health
!Die Pflanze stirbt ohne Wasser.|Растение погибает без воды.
!Der Baum stirbt langsam.|Дерево медленно погибает.
!Sein Hund ist gestorben.|Его собака умерла.
@raten|A2|social
!Der Arzt rät zu mehr Bewegung.|Врач советует больше двигаться.
!Ich rate dir zu einer Pause.|Я советую тебе сделать перерыв.
!Rate mal!|Попробуй угадать!`.split(`
`)){if(t.startsWith(`@`)){let[e,n,r]=t.slice(1).split(`|`);if(!e||n!==`A1`&&n!==`A2`||!r)throw Error(`Invalid verb header: ${t}`);F=e,g=n,_=r;continue}let[n,r]=t.split(`|`);if(!n||!r||!F)throw Error(`Invalid verb context: ${t}`);let i=n.startsWith(`!`),a=i?n.slice(1):n,c=a.split(/\s+/u).length>6?`long`:`short`,l=e.length;s(a,r,g,F,_,c),i||o.has(F)||/\b(?:Polizei anrufen|um Hilfe rufen)\b/u.test(a)||l===e.length||v.push(e[e.length-1])}for(let t of v){let n=l[t.de];if(n){let[e,r,i]=n;s(e,r,t.level===`A2`||i===`A2`?`A2`:`A1`,t.lemma,t.topic,`long`);continue}let r=c.test(t.de)?a:i[t.topic]??a;if(!r.length)continue;let o=parseInt(t.id.slice(-4),16)%r.length;for(let n=0;n<r.length;n++){let i=r[(o+n)%r.length];if(i[0].endsWith(`noch`)&&/\bnoch\b/u.test(t.de))continue;let a=`${i[0]} ${f(t.de,t.lemma)}.`.replace(/\b(gern|noch|auch|endlich) (mich|mir)\b/gu,`$2 $1`);if(a.split(/\s+/u).length<6)continue;let c=`${u(i[1])} ${d(p(t.ru))}.`,l=t.level===`A2`||i[2]===`A2`?`A2`:`A1`,m=e.length;if(s(a,c,l,t.lemma,t.topic,`long`),e.length!==m)break}}for(let[t,n,r,i,a]of m){let o=e.length;if(s(i,a,`A2`,t,n,r),e.length!==o+1)throw Error(`Duplicate authored verb supplement: ${i}`)}return e}(),g=[],_={basic01:`rain`,basic02:`snow`,basic03:`sun-state`,basic04:`overcast`,basic05:`cold`,basic06:`warm`,basic07:`windy`,basic08:`hot`,basic10:`foggy`,basic11:`rain-no`,basic12:`snow-no`,basic13:`sun-state`,basic14:`cool`},v=(e,t,n,r,i)=>{g.push({id:`WTH-`+e,de:t,ru:n,level:r,topic:i,difficulty:t.split(/\s+/).length<=7?`short`:`long`,conflictGroup:function(e){let t=_[e.replace(/^phrase-/,``)];if(t)return`weather-present-`+t;let n=e.match(/^time-(?:sun|sunny)-(.+)$/);if(n)return n[1]===`now`?`weather-present-sun-state`:`weather-sun-state-`+n[1];let r=e.match(/^time-(.+)-now$/);if(r&&Object.values(_).includes(r[1]))return`weather-present-`+r[1]}(e)})},y=[[`today`,`Heute`,`Сегодня`],[`now`,`Jetzt`,`Сейчас`],[`morning`,`Am Morgen`,`Утром`],[`midday`,`Mittags`,`В полдень`],[`afternoon`,`Am Nachmittag`,`После обеда`],[`evening`,`Am Abend`,`Вечером`],[`night`,`In der Nacht`,`Ночью`],[`tomorrow`,`Morgen`,`Завтра`],[`weekend`,`Am Wochenende`,`На выходных`]],b=y.filter(e=>e[0]!==`night`);for(let[e,t,n,r,i]of[[`cold`,`ist es kalt`,`холодно`,`temperature`,`A1`],[`warm`,`ist es warm`,`тепло`,`temperature`,`A1`],[`cool`,`ist es kühl`,`прохладно`,`temperature`,`A2`],[`windy`,`ist es windig`,`ветрено`,`wind`,`A1`],[`overcast`,`ist es bewölkt`,`облачно`,`sky`,`A1`],[`rain`,`regnet es`,`идёт дождь`,`rain`,`A1`],[`snow`,`schneit es`,`идёт снег`,`snow`,`A1`],[`dry`,`bleibt es trocken`,`останется сухо`,`rain`,`A2`],[`foggy`,`ist es neblig`,`туманно`,`sky`,`A2`],[`rain-hard`,`regnet es stark`,`идёт сильный дождь`,`rain`,`A2`],[`snow-hard`,`schneit es stark`,`сильный снегопад`,`snow`,`A2`],[`rain-no`,`regnet es nicht`,`дождя нет`,`rain`,`A1`],[`snow-no`,`schneit es nicht`,`снег не идёт`,`snow`,`A1`]])for(let[a,o,s]of e===`dry`?y.filter(e=>[`afternoon`,`evening`,`night`,`tomorrow`,`weekend`].includes(e[0])):y){let c=a===`tomorrow`?{cold:`будет холодно`,warm:`будет тепло`,cool:`будет прохладно`,windy:`будет ветрено`,overcast:`будет облачно`,rain:`будет идти дождь`,snow:`будет идти снег`,foggy:`будет туманно`,"rain-hard":`будет идти сильный дождь`,"snow-hard":`будет сильный снегопад`,"rain-no":`дождя не будет`,"snow-no":`снег не будет идти`,dry:`останется сухо`}[e]??n:n;v(`time-`+e+`-`+a,o+` `+t+`.`,s+` `+c+`.`,i,r)}for(let[e,t,n,r,i]of[[`sunny`,`ist es sonnig`,`солнечно`,`sky`,`A1`],[`sun`,`scheint die Sonne`,`светит солнце`,`sky`,`A1`],[`hot`,`ist es heiß`,`жарко`,`temperature`,`A1`]])for(let[a,o,s]of b)v(`time-`+e+`-`+a,o+` `+t+`.`,s+` `+(a===`tomorrow`?{sunny:`будет солнечно`,sun:`будет светить солнце`,hot:`будет жарко`}[e]:n)+`.`,i,r);var x={spring:[`Im Frühling`,`Весной`],summer:[`Im Sommer`,`Летом`],autumn:[`Im Herbst`,`Осенью`],winter:[`Im Winter`,`Зимой`]};for(let[e,t]of Object.entries({spring:[[`warm`,`wird es wärmer`,`становится теплее`,`seasons`,`A2`],[`rain`,`regnet es oft`,`часто идёт дождь`,`seasons`,`A1`],[`cold`,`ist es morgens noch kalt`,`по утрам ещё холодно`,`seasons`,`A1`],[`sun`,`scheint die Sonne öfter`,`солнце светит чаще`,`seasons`,`A2`],[`wind`,`ist es manchmal windig`,`иногда ветрено`,`seasons`,`A1`],[`days`,`werden die Tage länger`,`дни становятся длиннее`,`seasons`,`A2`],[`flowers`,`blühen die Blumen`,`цветут цветы`,`seasons`,`A2`],[`snow`,`kann es noch schneien`,`ещё может пойти снег`,`seasons`,`A2`],[`weather`,`ändert sich das Wetter schnell`,`погода быстро меняется`,`seasons`,`A2`],[`evening`,`ist es abends noch kühl`,`вечерами ещё прохладно`,`seasons`,`A2`]],summer:[[`warm`,`ist es meistens warm`,`обычно тепло`,`seasons`,`A1`],[`hot`,`ist es oft heiß`,`часто жарко`,`seasons`,`A1`],[`sun`,`scheint oft die Sonne`,`часто светит солнце`,`seasons`,`A1`],[`storm`,`gibt es manchmal Gewitter`,`иногда бывают грозы`,`seasons`,`A2`],[`days`,`sind die Tage lang`,`дни длинные`,`seasons`,`A1`],[`dark`,`wird es spät dunkel`,`темнеет поздно`,`seasons`,`A2`],[`rain`,`regnet es manchmal stark`,`иногда идёт сильный дождь`,`seasons`,`A1`],[`outside`,`sind wir viel draußen`,`мы много времени проводим на улице`,`seasons`,`A1`],[`evening`,`ist es abends oft warm`,`вечерами часто тепло`,`seasons`,`A1`],[`heat`,`brauchen wir Sonnenschutz`,`нам нужна защита от солнца`,`seasons`,`A2`]],autumn:[[`cold`,`wird es kälter`,`становится холоднее`,`seasons`,`A2`],[`wind`,`ist es oft windig`,`часто ветрено`,`seasons`,`A1`],[`rain`,`regnet es oft`,`часто идёт дождь`,`seasons`,`A1`],[`fog`,`gibt es häufig Nebel`,`часто бывает туман`,`seasons`,`A2`],[`days`,`werden die Tage kürzer`,`дни становятся короче`,`seasons`,`A2`],[`leaves`,`fallen die Blätter von den Bäumen`,`листья опадают с деревьев`,`seasons`,`A2`],[`dark`,`wird es früher dunkel`,`темнеет раньше`,`seasons`,`A2`],[`sky`,`ist der Himmel oft grau`,`небо часто серое`,`seasons`,`A1`],[`coat`,`trage ich eine warme Jacke`,`я ношу тёплую куртку`,`seasons`,`A1`],[`morning`,`ist es morgens manchmal neblig`,`по утрам иногда туманно`,`seasons`,`A2`]],winter:[[`cold`,`ist es oft sehr kalt`,`часто очень холодно`,`seasons`,`A1`],[`snow`,`schneit es manchmal`,`иногда идёт снег`,`seasons`,`A1`],[`frost`,`gibt es nachts oft Frost`,`по ночам часто бывают морозы`,`seasons`,`A2`],[`ice`,`sind die Straßen manchmal glatt`,`дороги иногда скользкие`,`seasons`,`A2`],[`days`,`sind die Tage kurz`,`дни короткие`,`seasons`,`A1`],[`dark`,`wird es früh dunkel`,`темнеет рано`,`seasons`,`A1`],[`coat`,`brauchen wir warme Kleidung`,`нам нужна тёплая одежда`,`seasons`,`A1`],[`dry`,`kann die Luft sehr trocken sein`,`воздух может быть очень сухим`,`seasons`,`A2`],[`snow-no`,`liegt nicht überall Schnee`,`не везде лежит снег`,`seasons`,`A2`],[`inside`,`ist es drinnen viel wärmer`,`в помещении намного теплее`,`seasons`,`A2`]]})){let[n,r]=x[e];for(let[i,a,o,s,c]of t)v(`season-`+e+`-`+i,n+` `+a+`.`,r+` `+o+`.`,c,s)}for(let[e,t,n]of[[`zero`,`null Grad`,`ноль градусов`],[`plus-one`,`plus ein Grad`,`один градус тепла`],[`minus-one`,`minus ein Grad`,`один градус мороза`],[`plus-five`,`plus fünf Grad`,`пять градусов тепла`],[`minus-five`,`minus fünf Grad`,`пять градусов мороза`],[`plus-ten`,`plus zehn Grad`,`десять градусов тепла`],[`minus-ten`,`minus zehn Grad`,`десять градусов мороза`],[`fifteen`,`fünfzehn Grad`,`пятнадцать градусов`],[`twenty`,`zwanzig Grad`,`двадцать градусов`],[`twenty-five`,`fünfundzwanzig Grad`,`двадцать пять градусов`],[`thirty`,`dreißig Grad`,`тридцать градусов`]]){let r=e===`plus-one`||e===`minus-one`?`ist`:`sind`;v(`deg-`+e,`Es `+r+` `+t+`.`,n[0].toUpperCase()+n.slice(1)+`.`,`A1`,`temperature`)}for(let[e,t,n,r,i]of[[`night`,`In der Nacht`,`Ночью`,`minus zwei Grad`,`два градуса мороза`],[`morning`,`Am Morgen`,`Утром`,`plus drei Grad`,`три градуса тепла`],[`midday`,`Mittags`,`В полдень`,`achtzehn Grad`,`восемнадцать градусов`],[`afternoon`,`Am Nachmittag`,`После обеда`,`dreiundzwanzig Grad`,`двадцать три градуса`],[`evening`,`Am Abend`,`Вечером`,`vierzehn Grad`,`четырнадцать градусов`],[`tomorrow`,`Morgen`,`Завтра будет`,`minus vier Grad`,`четыре градуса мороза`]])v(`deg-time-`+e,t+` sind es `+r+`.`,n+` `+i+`.`,`A1`,`temperature`);for(let[e,t,n,r,i]of[[`basic01`,`Es regnet.`,`Идёт дождь.`,`A1`,`rain`],[`basic02`,`Es schneit.`,`Идёт снег.`,`A1`,`snow`],[`basic03`,`Es ist sonnig.`,`Солнечно.`,`A1`,`sky`],[`basic04`,`Es ist bewölkt.`,`Облачно.`,`A1`,`sky`],[`basic05`,`Es ist kalt.`,`Холодно.`,`A1`,`temperature`],[`basic06`,`Es ist warm.`,`Тепло.`,`A1`,`temperature`],[`basic07`,`Es ist windig.`,`Ветрено.`,`A1`,`wind`],[`basic08`,`Es ist heiß.`,`Жарко.`,`A1`,`temperature`],[`basic09`,`Es liegt kein Schnee.`,`Снега нет.`,`A1`,`snow`],[`basic10`,`Es ist neblig.`,`Туманно.`,`A2`,`sky`],[`basic11`,`Es regnet nicht.`,`Дождя нет.`,`A1`,`rain`],[`basic12`,`Es schneit nicht.`,`Снег не идёт.`,`A1`,`snow`],[`basic13`,`Die Sonne scheint.`,`Светит солнце.`,`A1`,`sky`],[`basic14`,`Es ist kühl.`,`Прохладно.`,`A2`,`temperature`],[`basic15`,`Es ist trocken.`,`Сухо.`,`A1`,`rain`],[`g01`,`Wie ist das Wetter?`,`Какая погода?`,`A1`,`general`],[`g02`,`Wie warm ist es draußen?`,`Насколько тепло на улице?`,`A1`,`temperature`],[`g03`,`Wie viel Grad sind es?`,`Сколько градусов?`,`A1`,`temperature`],[`g04`,`Was sagt der Wetterbericht?`,`Что говорит прогноз погоды?`,`A2`,`forecast`],[`g05`,`Wird es morgen regnen?`,`Завтра будет дождь?`,`A2`,`forecast`],[`g06`,`Schneit es bei euch?`,`У вас идёт снег?`,`A1`,`snow`],[`g07`,`Ist es draußen kalt?`,`На улице холодно?`,`A1`,`temperature`],[`g08`,`Brauchen wir einen Regenschirm?`,`Нам нужен зонт?`,`A1`,`rain`],[`g09`,`Ich schaue aus dem Fenster.`,`Я смотрю в окно.`,`A1`,`general`],[`g10`,`Das Wetter ist schön.`,`Погода хорошая.`,`A1`,`general`],[`g11`,`Das Wetter ist schlecht.`,`Погода плохая.`,`A1`,`general`],[`g12`,`Das Wetter ist heute besser.`,`Сегодня погода лучше.`,`A2`,`general`],[`g13`,`Das Wetter bleibt so.`,`Погода останется такой же.`,`A2`,`forecast`],[`g14`,`Es ist draußen angenehm.`,`На улице приятно.`,`A2`,`temperature`],[`g15`,`Es ist nicht zu heiß.`,`Не слишком жарко.`,`A1`,`temperature`],[`g16`,`Mir ist sehr kalt.`,`Мне очень холодно.`,`A1`,`temperature`],[`g17`,`Mir ist zu warm.`,`Мне слишком тепло.`,`A1`,`temperature`],[`g18`,`Das Wasser ist noch kalt.`,`Вода ещё холодная.`,`A1`,`temperature`],[`g19`,`Die Luft ist frisch.`,`Воздух свежий.`,`A1`,`temperature`],[`g20`,`Die Luft ist feucht.`,`Воздух влажный.`,`A2`,`temperature`],[`g21`,`Es ist heute schwül.`,`Сегодня душно (жарко и влажно).`,`A2`,`temperature`],[`g22`,`Die Temperatur liegt unter null Grad.`,`Температура ниже нуля.`,`A2`,`temperature`],[`g23`,`Die Temperatur steigt.`,`Температура повышается.`,`A2`,`temperature`],[`g24`,`Die Temperatur sinkt.`,`Температура понижается.`,`A2`,`temperature`],[`g25`,`Ich friere.`,`Я мёрзну.`,`A1`,`temperature`],[`g26`,`Ich schwitze.`,`Я потею.`,`A2`,`temperature`],[`r01`,`Es beginnt zu regnen.`,`Начинается дождь.`,`A2`,`rain`],[`r02`,`Es hört auf zu regnen.`,`Дождь прекращается.`,`A2`,`rain`],[`r03`,`Es regnet nur ein bisschen.`,`Идёт небольшой дождь.`,`A1`,`rain`],[`r04`,`Es regnet schon wieder.`,`Снова идёт дождь.`,`A1`,`rain`],[`r05`,`Es regnet seit einer Stunde.`,`Дождь идёт уже час.`,`A2`,`rain`],[`r06`,`Es regnet den ganzen Tag.`,`Дождь идёт весь день.`,`A1`,`rain`],[`r07`,`Es hat gestern geregnet.`,`Вчера шёл дождь.`,`A1`,`rain`],[`r08`,`Es hat letzte Nacht geregnet.`,`Прошлой ночью шёл дождь.`,`A2`,`rain`],[`r09`,`Der Regen wird stärker.`,`Дождь усиливается.`,`A2`,`rain`],[`r10`,`Der Regen wird schwächer.`,`Дождь становится слабее.`,`A2`,`rain`],[`r11`,`Meine Jacke ist nass.`,`Моя куртка мокрая.`,`A1`,`rain`],[`r12`,`Meine Schuhe sind nass.`,`Моя обувь мокрая.`,`A1`,`rain`],[`r13`,`Die Straße ist nass.`,`Дорога мокрая.`,`A1`,`rain`],[`r14`,`Der Boden trocknet langsam.`,`Земля медленно высыхает.`,`A2`,`rain`],[`r15`,`Die Kinder springen in Pfützen.`,`Дети прыгают в лужи.`,`A2`,`rain`],[`r16`,`Ich nehme einen Schirm mit.`,`Я беру с собой зонт.`,`A1`,`rain`],[`r17`,`Ich habe keinen Regenschirm.`,`У меня нет зонта.`,`A1`,`rain`],[`r18`,`Wir warten unter einem Dach.`,`Мы ждём под крышей.`,`A2`,`rain`],[`r19`,`Nach dem Regen ist die Luft frisch.`,`После дождя воздух свежий.`,`A2`,`rain`],[`r20`,`Es regnet, aber es ist warm.`,`Идёт дождь, но тепло.`,`A1`,`rain`],[`s01`,`Auf dem Dach liegt Schnee.`,`На крыше лежит снег.`,`A1`,`snow`],[`s02`,`Auf den Bäumen liegt Schnee.`,`На деревьях лежит снег.`,`A1`,`snow`],[`s03`,`Auf dem Boden liegt kein Schnee.`,`На земле нет снега.`,`A1`,`snow`],[`s04`,`Überall liegt Schnee.`,`Повсюду лежит снег.`,`A1`,`snow`],[`s05`,`Der Schnee ist schon geschmolzen.`,`Снег уже растаял.`,`A2`,`snow`],[`s06`,`Der Schnee schmilzt in der Sonne.`,`Снег тает на солнце.`,`A2`,`snow`],[`s07`,`Es hat viel geschneit.`,`Выпало много снега.`,`A1`,`snow`],[`s08`,`Es hat gestern nicht geschneit.`,`Вчера снег не шёл.`,`A1`,`snow`],[`s09`,`Heute fällt der erste Schnee.`,`Сегодня выпадает первый снег.`,`A2`,`snow`],[`s10`,`Es gibt dieses Jahr wenig Schnee.`,`В этом году мало снега.`,`A1`,`snow`],[`s11`,`Die Kinder bauen einen Schneemann.`,`Дети лепят снеговика.`,`A1`,`snow`],[`s12`,`Wir gehen im Schnee spazieren.`,`Мы гуляем по снегу.`,`A1`,`snow`],[`s13`,`Ich ziehe meine Winterstiefel an.`,`Я надеваю зимние сапоги.`,`A2`,`snow`],[`s14`,`Der Weg ist mit Schnee bedeckt.`,`Дорожка покрыта снегом.`,`A2`,`snow`],[`s15`,`Auf der Straße liegt Eis.`,`На дороге лежит лёд.`,`A2`,`snow`],[`s16`,`Das Wasser ist gefroren.`,`Вода замёрзла.`,`A2`,`snow`],[`s17`,`Pass auf, es ist glatt!`,`Осторожно, скользко!`,`A2`,`snow`],[`s18`,`Heute Nacht kann es frieren.`,`Сегодня ночью возможен мороз.`,`A2`,`snow`],[`s19`,`Wir räumen den Schnee weg.`,`Мы убираем снег.`,`A2`,`snow`],[`s20`,`Es schneit und der Wind weht.`,`Идёт снег и дует ветер.`,`A1`,`snow`],[`c01`,`Der Himmel ist blau.`,`Небо голубое.`,`A1`,`sky`],[`c02`,`Der Himmel ist grau.`,`Небо серое.`,`A1`,`sky`],[`c03`,`Am Himmel sind dunkle Wolken.`,`На небе тёмные облака.`,`A2`,`sky`],[`c04`,`Die Sonne kommt heraus.`,`Солнце выглядывает.`,`A2`,`sky`],[`c05`,`Die Sonne geht auf.`,`Солнце восходит.`,`A1`,`sky`],[`c06`,`Die Sonne geht unter.`,`Солнце садится.`,`A1`,`sky`],[`c07`,`Die Sonne scheint durch das Fenster.`,`Солнце светит через окно.`,`A2`,`sky`],[`c08`,`Heute gibt es kaum Wolken.`,`Сегодня почти нет облаков.`,`A2`,`sky`],[`c09`,`Es sind keine Wolken am Himmel.`,`На небе нет облаков.`,`A1`,`sky`],[`c10`,`Die Wolken ziehen schnell.`,`Облака быстро плывут.`,`A2`,`sky`],[`c11`,`Die Sonne ist hinter den Wolken.`,`Солнце за облаками.`,`A2`,`sky`],[`c12`,`Der Nebel ist dicht.`,`Туман густой.`,`A2`,`sky`],[`c13`,`Man kann nicht weit sehen.`,`Далеко ничего не видно.`,`A1`,`sky`],[`c14`,`Der Nebel verschwindet langsam.`,`Туман медленно рассеивается.`,`A2`,`sky`],[`c15`,`Am Himmel ist ein Regenbogen.`,`На небе радуга.`,`A2`,`sky`],[`w01`,`Der Wind weht stark.`,`Дует сильный ветер.`,`A1`,`wind`],[`w02`,`Der Wind weht aus dem Osten.`,`Ветер дует с востока.`,`A2`,`wind`],[`w03`,`Der Wind kommt vom Meer.`,`Ветер дует с моря.`,`A2`,`wind`],[`w04`,`Es gibt fast keinen Wind.`,`Ветра почти нет.`,`A1`,`wind`],[`w05`,`Der Wind wird stärker.`,`Ветер усиливается.`,`A2`,`wind`],[`w06`,`Der Wind lässt nach.`,`Ветер стихает.`,`A2`,`wind`],[`w07`,`Die Bäume bewegen sich im Wind.`,`Деревья качаются на ветру.`,`A2`,`wind`],[`w08`,`Der Wind ist heute sehr kalt.`,`Сегодня ветер очень холодный.`,`A1`,`wind`],[`w09`,`Wegen des Windes ist es kalt.`,`Из-за ветра холодно.`,`A2`,`wind`],[`w10`,`Er macht das Fenster zu.`,`Он закрывает окно.`,`A1`,`wind`],[`w11`,`Der Wind ist in der Nacht stärker.`,`Ночью ветер сильнее.`,`A2`,`wind`],[`w12`,`Ein Blatt Papier fliegt über die Straße.`,`Лист бумаги летит через дорогу.`,`A2`,`wind`],[`t01`,`Es gibt ein Gewitter.`,`Сейчас гроза.`,`A2`,`storm`],[`t02`,`Es blitzt und donnert.`,`Сверкает молния и гремит гром.`,`A2`,`storm`],[`t03`,`Ich höre Donner.`,`Я слышу гром.`,`A2`,`storm`],[`t04`,`Ich sehe einen Blitz.`,`Я вижу молнию.`,`A2`,`storm`],[`t05`,`Ein Gewitter kommt näher.`,`Гроза приближается.`,`A2`,`storm`],[`t06`,`Das Gewitter ist vorbei.`,`Гроза закончилась.`,`A2`,`storm`],[`t07`,`Ich habe Angst vor dem Donner.`,`Я боюсь грома.`,`A2`,`storm`],[`t08`,`Bei Gewitter bleiben wir drinnen.`,`Во время грозы мы остаёмся в помещении.`,`A2`,`storm`],[`t09`,`Heute gibt es Hagel.`,`Сегодня идёт град.`,`A2`,`storm`],[`t10`,`Es gibt eine Sturmwarnung.`,`Есть штормовое предупреждение.`,`A2`,`storm`],[`t11`,`Der Sturm kommt am Abend.`,`Шторм придёт вечером.`,`A2`,`storm`],[`t12`,`Gestern gab es ein starkes Gewitter.`,`Вчера была сильная гроза.`,`A2`,`storm`],[`f01`,`Morgen wird es wärmer.`,`Завтра станет теплее.`,`A2`,`forecast`],[`f02`,`Am Abend wird es kälter.`,`Вечером станет холоднее.`,`A2`,`forecast`],[`f03`,`Morgen soll es regnen.`,`По прогнозу завтра будет дождь.`,`A2`,`forecast`],[`f04`,`Morgen kann es schneien.`,`Завтра возможен снег.`,`A2`,`forecast`],[`f05`,`Am Wochenende soll die Sonne scheinen.`,`По прогнозу на выходных будет светить солнце.`,`A2`,`forecast`],[`f06`,`Heute bleibt es den ganzen Tag bewölkt.`,`Сегодня весь день останется облачно.`,`A2`,`forecast`],[`f07`,`Heute Nacht wird es trocken bleiben.`,`Сегодня ночью останется сухо.`,`A2`,`forecast`],[`f08`,`Morgen gibt es wahrscheinlich Nebel.`,`Завтра, вероятно, будет туман.`,`A2`,`forecast`],[`f09`,`Es wird heute nicht mehr regnen.`,`Сегодня дождя больше не будет.`,`A2`,`forecast`],[`f10`,`Ab morgen wird es wieder warm.`,`С завтрашнего дня снова будет тепло.`,`A2`,`forecast`],[`f11`,`Die nächsten Tage werden sonnig.`,`Следующие дни будут солнечными.`,`A2`,`forecast`],[`f12`,`Das Wetter ändert sich am Montag.`,`В понедельник погода изменится.`,`A2`,`forecast`],[`f13`,`Heute ist es wärmer als gestern.`,`Сегодня теплее, чем вчера.`,`A2`,`temperature`],[`f14`,`Morgen ist es kälter als heute.`,`Завтра будет холоднее, чем сегодня.`,`A2`,`temperature`],[`f15`,`Gestern war es sehr heiß.`,`Вчера было очень жарко.`,`A1`,`temperature`],[`f16`,`Heute ist es nicht so kalt wie gestern.`,`Сегодня не так холодно, как вчера.`,`A2`,`temperature`],[`f17`,`Am Morgen war der Himmel klar.`,`Утром небо было ясным.`,`A2`,`sky`],[`f18`,`Letzte Woche war es noch warm.`,`На прошлой неделе ещё было тепло.`,`A2`,`temperature`],[`f19`,`Im Süden ist es wärmer als im Norden.`,`На юге теплее, чем на севере.`,`A2`,`temperature`],[`f20`,`In den Bergen ist es oft kälter.`,`В горах часто холоднее.`,`A2`,`temperature`],[`a01`,`Wenn es regnet, bleiben wir zu Hause.`,`Когда идёт дождь, мы остаёмся дома.`,`A2`,`general`],[`a02`,`Bei schönem Wetter gehen wir spazieren.`,`В хорошую погоду мы идём гулять.`,`A2`,`general`],[`a03`,`Bei Regen fahre ich mit dem Bus.`,`В дождь я езжу на автобусе.`,`A2`,`rain`],[`a04`,`Ich setze mich in den Schatten.`,`Я сажусь в тень.`,`A2`,`sky`],[`a05`,`Es ist zu heiß zum Wandern.`,`Слишком жарко для пеших прогулок.`,`A2`,`temperature`],[`a06`,`Wir trinken viel Wasser bei dieser Hitze.`,`В такую жару мы пьём много воды.`,`A2`,`temperature`],[`a07`,`Es ist draußen kalt, aber im Zimmer warm.`,`На улице холодно, но в комнате тепло.`,`A2`,`temperature`],[`a08`,`Ich trage einen Mantel, weil es kalt ist.`,`Я ношу пальто, потому что холодно.`,`A2`,`temperature`],[`a09`,`Heute ist es zu windig zum Radfahren.`,`Сегодня слишком ветрено для езды на велосипеде.`,`A2`,`wind`],[`a10`,`Die Sonne scheint, deshalb gehen wir raus.`,`Светит солнце, поэтому мы выходим на улицу.`,`A2`,`sky`],[`a11`,`Wir bleiben drinnen, bis der Regen aufhört.`,`Мы остаёмся в помещении, пока дождь не прекратится.`,`A2`,`rain`],[`a12`,`Ich mache das Fenster auf, weil es warm ist.`,`Я открываю окно, потому что тепло.`,`A2`,`temperature`],[`a13`,`Heute nehme ich eine Mütze und Handschuhe mit.`,`Сегодня я беру с собой шапку и перчатки.`,`A1`,`snow`],[`a14`,`Bei Nebel fahren wir langsamer.`,`В туман мы едем медленнее.`,`A2`,`sky`],[`a15`,`Die Kinder spielen draußen, obwohl es kühl ist.`,`Дети играют на улице, хотя прохладно.`,`A2`,`general`],[`a16`,`Ich hoffe, dass morgen die Sonne scheint.`,`Надеюсь, что завтра будет светить солнце.`,`A2`,`forecast`],[`a17`,`Leider regnet es an meinem Geburtstag.`,`К сожалению, в мой день рождения идёт дождь.`,`A2`,`rain`],[`a18`,`Nach dem Schnee kommt meistens Regen.`,`После снега чаще всего идёт дождь.`,`A2`,`snow`],[`a19`,`Ich mag den Winter, weil ich Schnee mag.`,`Мне нравится зима, потому что я люблю снег.`,`A2`,`seasons`],[`a20`,`Die Luft ist jetzt nach dem Gewitter kühler.`,`После грозы воздух сейчас прохладнее.`,`A2`,`storm`],[`a21`,`Wir können bei diesem Wetter nicht schwimmen gehen.`,`В такую погоду мы не можем пойти купаться.`,`A2`,`general`],[`a22`,`Am Morgen ist es kalt, mittags aber warm.`,`Утром холодно, а в полдень тепло.`,`A2`,`temperature`],[`a23`,`Heute wechseln sich Sonne und Wolken ab.`,`Сегодня солнце и облака сменяют друг друга.`,`A2`,`sky`],[`a24`,`In der Sonne ist es angenehmer als im Schatten.`,`На солнце приятнее, чем в тени.`,`A2`,`temperature`]])v(`phrase-`+e,t,n,r,i);var S=[],C={"während der Arbeit":`work-in-progress`,"bei der Arbeit":`work-in-progress`,"im Haus":`inside-or-at-home`,"zu Hause":`inside-or-at-home`,"aus dem Haus":`from-home`,"von zu Hause":`from-home`,"auf die Straße":`go-out`,"nach draußen":`go-out`,"auf einer Bank":`bench-location`,"auf der Bank":`bench-location`,"auf eine Bank":`bench-goal`,"auf die Bank":`bench-goal`},w=e=>e.toLowerCase().replace(/ä/g,`ae`).replace(/ö/g,`oe`).replace(/ü/g,`ue`).replace(/ß/g,`ss`).replace(/[^a-z0-9]+/g,`-`).replace(/-$/,``),T=e=>e.split(` `),E={im:`in dem`,ins:`in das`,am:`an dem`,ans:`an das`,beim:`bei dem`,vom:`von dem`,zum:`zu dem`,zur:`zu der`};function D(e,t,n,r,i,a,o=[],s=`A1`){S.push({id:`PREP-`+w(e),de:e,ru:t,lemma:n,topic:r,level:s,parts:T(e),prompt:t,promptDe:i,explanation:function(e,t,n,r){let i=e.split(` `),a=i[0],o=i[1]||``,s=n===`Время и сроки`,c=(E[a]||a).split(` `)[0],l=i.filter(e=>E[e]).map(e=>e+` = `+E[e]).join(`; `),u=(E[a]||``).split(` `)[1]||o,d=e=>{let t={dem:`dem (мужской или средний род)`,der:`der (здесь женский род)`,den:e===`Dativ`?`den (множественное число)`:`den (мужской род)`,das:`das (средний род)`,die:e===`Akkusativ`?`die (женский род или множественное число)`:`die`,einem:`einem (мужской или средний род)`,einer:`einer (женский род)`,eine:`eine (женский род)`,ein:`ein (средний род)`,meiner:`meiner (женский род)`,meine:`meine (женский род)`,meinen:`meinen (мужской род)`};return t[u]?` Здесь форма: `+t[u]+`.`:``},f=(e,t,n=``)=>e+(t?d(t):``)+(l?` Слияние: `+l+`.`:``)+(n?` `+n:``);if(e===`zu Hause`)return`Устойчивое выражение места: zu Hause — дома (Wo?). Здесь zu не обозначает направление.`;if(e===`nach Hause`)return`Устойчивое выражение направления: nach Hause — домой (Wohin?). Слово Hause здесь без артикля.`;if(e===`von zu Hause`)return`Устойчивое выражение исходной точки: von zu Hause — из дома (Woher?). von добавляется к выражению zu Hause.`;if(e===`zu Fuß`)return`Устойчивое выражение способа движения: zu Fuß — пешком. Учится целиком, без артикля.`;if(/^(nach|von) (draußen|drinnen)$/.test(e))return(a===`nach`?`nach выражает направление (Wohin?)`:`von выражает исходную точку (Woher?)`)+`; draußen/drinnen — наречия, падеж и артикль им не требуются.`;if(e===`von Montag bis Freitag`)return`von … bis … задаёт начало и конец периода. Дни недели здесь без артиклей. Можно также Montag bis Freitag.`;if(e===`vom Morgen bis zum Abend`)return`von … bis zu … задаёт начало и конец периода. von и zu требуют Dativ; vom = von dem, zum = zu dem. Допустимо также vom Morgen bis Abend.`;if(e===`ab nächster Woche`)return`ab задаёт начальную границу времени: начиная со следующей недели. Обычно Dativ: nächster Woche; допустим также Akkusativ в форме ab nächste Woche, без артикля.`;if(e.endsWith(` entlang`))return`entlang после существительного указывает путь вдоль объекта и требует Akkusativ: `+i.slice(0,-1).join(` `)+`. Перед существительным возможно entlang с Genitiv: `+r[0]+`.`;if(c===`gegenüber`)return f(`gegenüber — напротив, требует Dativ. Может также стоять после существительного.`,`Dativ`);if(c===`bis`)return i[1]===`zum`||i[1]===`zur`?f(`bis zu обозначает конечную точку (до какого места?). Падеж задаёт zu: Dativ.`):`bis обозначает конечный срок: до какого дня? Название дня недели здесь употребляется без артикля.`;if(c===`um`&&e.endsWith(` Uhr`))return`um + время на часах: точно в указанное время, без артикля. Сравни gegen — примерно, ab — начиная с, bis — до.`;if(c===`gegen`&&e.endsWith(` Uhr`))return`gegen + время на часах: примерно в указанное время, без артикля. Сравни um — точно в указанное время.`;if(s){if(c===`an`)return f(`an + Dativ употребляется для дня недели, утра, вечера и выходных (Wann?).`,`Dativ`,r.length?`В конкретный указанный день допустима также полная форма an dem.`:`В обычном обозначении времени употребляется слитная форма am.`);if(c===`in`&&i[0]===`im`)return f(`in + Dativ обозначает месяц или время года (Wann?). В нейтральном обозначении месяца или сезона обычно используется im. Раздельное in dem выделяет конкретный месяц или сезон.`,`Dativ`);if(c===`in`&&e===`in der Nacht`)return f(`in + Dativ обозначает время внутри периода: ночью (Wann?).`,`Dativ`);if(c===`in`)return f(`in + Dativ обозначает интервал от настоящего момента до будущего события: через какое время?`,`Dativ`);if(c===`vor`)return f(`vor + Dativ обозначает время до начала события (перед чем?).`,`Dativ`);if(c===`nach`)return f(`nach + Dativ обозначает время после завершения события (после чего?).`,`Dativ`);if(c===`während`)return f(`während в стандартном письменном немецком требует Genitiv: во время события. У существительных женского рода артикль der совпадает по форме с Dativ.`,`Genitiv`);if(c===`seit`)return f(`seit + Dativ обозначает начало в прошлом и продолжение до настоящего времени.`,`Dativ`);if(c===`ab`)return`ab обозначает начало срока (с какого дня?). Название дня недели здесь без артикля. Если есть изменяемая именная группа, обычно используется Dativ.`;if(c===`bei`)return f(`bei + Dativ обозначает время или процесс, одновременно с которым происходит другое действие.`,`Dativ`)}if(e===`über die Brücke`)return f(`über + Akkusativ обозначает пересечение пути с одной стороны на другую: через мост.`,`Akkusativ`);if([`in`,`an`,`auf`,`unter`,`über`,`vor`,`hinter`,`neben`,`zwischen`].includes(c)){let e=[`dem`,`der`,`einer`,`einem`,`meiner`].includes(u)||c===`zwischen`&&u===`den`,t=e?`Dativ`:`Akkusativ`;return f(c+` — Wechselpräposition (предлог двух падежей), здесь `+{in:`внутри`,an:`у объекта, на его границе или поверхности`,auf:`сверху, с опорой на поверхность`,unter:`под объектом`,über:`выше объекта`,vor:`перед объектом`,hinter:`позади объекта`,neben:`рядом с объектом`,zwischen:`между объектами`}[c]+`. `+(e?`Wo? — уже находится в указанном месте, поэтому Dativ.`:`Wohin? — устанавливается новое пространственное положение, поэтому Akkusativ.`),t,c===`zwischen`?`Без артикля также возможна форма множественного числа; в Dativ обычно добавляется -n (если его ещё нет и множественное не на -s).`:``)}if(c===`aus`)return n===`Предметы и люди`?f(`aus + Dativ обозначает материал, из которого сделан предмет; название материала обычно без артикля.`,`Dativ`):i.length===2&&!E[a]?`aus указывает происхождение (Woher?): из города или страны. Такие географические названия здесь без артикля.`:f(`aus + Dativ — движение изнутри объекта наружу (Woher?), не положение и не цель.`,`Dativ`);if(c===`nach`)return`nach обозначает направление к городу или стране (Wohin?). Названия городов и этих стран без артикля; обычное сочетание nach + название.`;if(c===`zu`)return f(`zu + Dativ — движение к месту или человеку (Wohin?), не обязательно внутрь помещения.`,`Dativ`,e===`zur Arbeit`?`Нейтральное устойчивое выражение — zur Arbeit.`:``);if(c===`bei`)return f(e===`bei der Arbeit`?`bei + Dativ здесь обозначает процесс (за работой), а не цель движения.`:`bei + Dativ означает нахождение у человека (Wo?), не движение к нему.`,`Dativ`);if(c===`von`)return f(e===`von den Eltern`?`von + Dativ здесь обозначает источник подарка (Von wem? — от кого?).`:`von + Dativ обозначает исходную точку движения (Woher?): от человека или места.`,`Dativ`);if(c===`mit`)return f(n===`Дорога, люди и транспорт`?`mit + Dativ обозначает средство передвижения (Womit? — на чём?).`:e.includes(`Schwester`)||e.includes(`Kindern`)?`mit + Dativ обозначает совместное действие (Mit wem? — с кем?).`:`mit + Dativ здесь обозначает добавку к напитку (с чем?); название продукта обычно без артикля.`,`Dativ`,r.some(e=>e.split(` `).length===2)?`Неопределённая группа без артикля допускается в этом контексте.`:``);if(c===`für`)return f(`für + Akkusativ обозначает получателя или назначение (для кого?/для чего?).`,`Akkusativ`);if(c===`ohne`)return f(`ohne + Akkusativ обозначает отсутствие (без кого?/без чего?).`,`Akkusativ`,r.length?`В этом контексте возможна форма без артикля.`:``);if(c===`durch`)return f(`durch + Akkusativ обозначает путь через объект, внутрь и наружу, а не только положение в нём.`,`Akkusativ`);if(c===`um`)return f(`um + Akkusativ обозначает обход объекта, вокруг него или за угол.`,`Akkusativ`);if(c===`gegen`)return f(`gegen + Akkusativ обозначает направление движения на препятствие, столкновение с ним.`,`Akkusativ`);throw Error(`Missing preposition explanation: `+e+` (`+t+`)`)}(e,n,r,o),conflictGroup:C[e],alternatives:o.map(T),distractors:[...new Set(a)].filter(t=>t!==e&&!o.includes(t)).map(T),difficulty:e.split(` `).length>3?`long`:`short`})}var O={m:`dem`,f:`der`,n:`dem`},k={m:`den`,f:`die`,n:`das`};function A(e,t,n){return[e,n,t].join(` `)}var ee={"in dem":`im`,"in das":`ins`,"an dem":`am`,"an das":`ans`,"bei dem":`beim`,"von dem":`vom`,"zu dem":`zum`,"zu der":`zur`};function z(e,t,n){return(ee[e+` `+t]??e+` `+t)+` `+n}var M=`Где, куда, откуда`;function N(e,t,n,r,i,a=!0){let o=z(`in`,O[e],t),s=z(`in`,k[e],t),c=A(`aus`,t,O[e]),l=A(`in`,t,O[e]),u=A(`in`,t,k[e]);D(o,n,t,M,a?`Wo bin ich? Schon drinnen, nicht mehr vor der Tür: Ich bin ___.`:`Wo bin ich? Schon drin, nicht mehr am Eingang: Ich bin ___.`,[s,c,z(`vor`,O[e],t)],o===l?[]:[l]),D(s,r,t,M,a?`Wohin gehe ich? Ich öffne die Tür und gehe hinein: Ich gehe ___.`:`Wohin gehe ich? Noch draußen, ich möchte hinein: Ich gehe ___.`,[o,c,z(`vor`,k[e],t)],s===u?[]:[u]),D(c,i,t,M,a?`Woher komme ich? Ich war drinnen, jetzt gehe ich hinaus: Ich komme ___.`:`Woher komme ich? Ich war dort. Jetzt gehe ich hinaus: Ich komme ___.`,[o,s,A(`aus`,t,k[e])])}for(let[e,t,n,r,i,a]of[[`m`,`Park`,`в парке`,`в парк`,`из парка`,!1],[`m`,`Garten`,`в саду`,`в сад`,`из сада`,!1],[`m`,`Wald`,`в лесу`,`в лес`,`из леса`,!1],[`m`,`Supermarkt`,`в супермаркете`,`в супермаркет`,`из супермаркета`],[`m`,`Keller`,`в подвале`,`в подвал`,`из подвала`],[`m`,`Laden`,`в магазине`,`в магазин`,`из магазина`],[`m`,`Flur`,`в коридоре`,`в коридор`,`из коридора`],[`m`,`Aufzug`,`в лифте`,`в лифт`,`из лифта`],[`m`,`Kindergarten`,`в детском саду`,`в детский сад`,`из детского сада`],[`m`,`Saal`,`в зале`,`в зал`,`из зала`],[`f`,`Wohnung`,`в квартире`,`в квартиру`,`из квартиры`],[`f`,`Küche`,`на кухне`,`на кухню`,`из кухни`],[`f`,`Schule`,`в школе`,`в школу (внутрь здания)`,`из школы`],[`f`,`Bibliothek`,`в библиотеке`,`в библиотеку`,`из библиотеки`],[`f`,`Apotheke`,`в аптеке`,`в аптеку`,`из аптеки`],[`f`,`Bäckerei`,`в пекарне`,`в пекарню`,`из пекарни`],[`f`,`Garage`,`в гараже`,`в гараж`,`из гаража`],[`f`,`Halle`,`в большом крытом помещении`,`в большое крытое помещение`,`из большого крытого помещения`],[`f`,`Kirche`,`в церкви`,`в церковь`,`из церкви`],[`f`,`Buchhandlung`,`в книжном магазине`,`в книжный магазин`,`из книжного магазина`],[`f`,`Kantine`,`в столовой`,`в столовую`,`из столовой`],[`f`,`Turnhalle`,`в спортзале`,`в спортзал`,`из спортзала`],[`f`,`Werkstatt`,`в мастерской`,`в мастерскую`,`из мастерской`],[`f`,`Praxis`,`в кабинете врача`,`в кабинет врача`,`из кабинета врача`],[`n`,`Zimmer`,`в комнате`,`в комнату`,`из комнаты`],[`n`,`Haus`,`в доме (внутри)`,`в дом (внутрь)`,`из дома (из здания)`],[`n`,`Büro`,`в офисе`,`в офис`,`из офиса`],[`n`,`Hotel`,`в отеле`,`в отель`,`из отеля`],[`n`,`Kino`,`в кинотеатре`,`в кинотеатр`,`из кинотеатра`],[`n`,`Café`,`в кафе (где?)`,`в кафе (куда?)`,`из кафе`],[`n`,`Restaurant`,`в ресторане`,`в ресторан`,`из ресторана`],[`n`,`Museum`,`в музее`,`в музей`,`из музея`],[`n`,`Kaufhaus`,`в универмаге`,`в универмаг`,`из универмага`],[`n`,`Theater`,`в театре`,`в театр`,`из театра`],[`n`,`Krankenhaus`,`в больнице`,`в больницу`,`из больницы`],[`n`,`Treppenhaus`,`на лестничной клетке`,`на лестничную клетку`,`с лестничной клетки`],[`n`,`Bad`,`в ванной комнате`,`в ванную комнату`,`из ванной комнаты`],[`n`,`Schlafzimmer`,`в спальне`,`в спальню`,`из спальни`],[`n`,`Wohnzimmer`,`в гостиной`,`в гостиную`,`из гостиной`],[`n`,`Klassenzimmer`,`в классе (помещении)`,`в класс (помещение)`,`из класса (помещения)`],[`n`,`Schwimmbad`,`в бассейне (здании)`,`в бассейн (здание)`,`из бассейна (здания)`]])N(e,t,n,r,i,a);var P={auf:[`oben, nicht darunter`,`nach oben, nicht darunter`,`unter`],unter:[`tiefer, nicht daneben`,`nach unten in den freien Platz, nicht daneben`,`auf`],über:[`höher, ohne Kontakt`,`nach oben, ohne Kontakt`,`unter`],hinter:[`auf der anderen Seite, von hier nicht zu sehen`,`auf die andere Seite, weg von mir`,`vor`],vor:[`auf meiner Seite, direkt davor`,`auf die Seite hier bei mir, nicht nach hinten`,`hinter`],neben:[`direkt links oder rechts davon`,`direkt an die linke oder rechte Seite`,`hinter`],an:[`direkt daran, nicht weiter weg`,`ganz nah heran`,`hinter`]},h={auf:`aufs`,unter:`unters`,über:`übers`,vor:`vors`,hinter:`hinters`};function I(e,t,n,r,i,a,o){let[s,c,l]=P[e],u=z(e,O[t],n),d=z(e,k[t],n),f=A(e,n,k[t]),p=A(e,n,O[t]),m=[...f===d?[]:[f],...t===`n`&&h[e]?[h[e]+` `+n]:[]];D(u,r,n,M,`Wo genau? `+s+`. `+a,[d,z(l,O[t],n),z(l,k[t],n)],u===p?[]:[p],e===`auf`?`A1`:`A2`),D(d,i,n,M,`Wohin genau? `+c+`. `+o,[u,z(l,O[t],n),z(l,k[t],n)],m,e===`auf`?`A1`:`A2`)}for(let[e,t,n,r]of[[`m`,`Tisch`,`на столе`,`на стол`],[`m`,`Stuhl`,`на стуле`,`на стул`],[`m`,`Boden`,`на полу`,`на пол`],[`m`,`Teppich`,`на ковре`,`на ковёр`],[`m`,`Sessel`,`на кресле`,`на кресло`],[`m`,`Schreibtisch`,`на письменном столе`,`на письменный стол`],[`f`,`Bank`,`на скамейке`,`на скамейку`],[`f`,`Decke`,`на одеяле`,`на одеяло`],[`f`,`Treppe`,`на лестнице`,`на лестницу`],[`n`,`Sofa`,`на диване`,`на диван`],[`n`,`Bett`,`на кровати`,`на кровать`],[`n`,`Kissen`,`на подушке`,`на подушку`],[`n`,`Handtuch`,`на полотенце`,`на полотенце (куда?)`]])I(`auf`,e,t,n,r,`Die Tasche liegt ___.`,`Ich lege die Tasche ___.`);for(let[e,t,n,r,i,a,o,s]of[[`m`,`Tisch`,`под столом`,`под стол`,`за столом (позади стола)`,`за стол (на дальнюю сторону)`,`рядом со столом`,`рядом со столом (куда?)`],[`m`,`Stuhl`,`под стулом`,`под стул`,`позади стула`,`за стул`,`рядом со стулом`,`к стулу сбоку`],[`m`,`Sessel`,`под креслом`,`под кресло`,`позади кресла`,`за кресло`,`рядом с креслом`,`к креслу сбоку`],[`m`,`Schreibtisch`,`под письменным столом`,`под письменный стол`,`позади письменного стола`,`за письменный стол (на дальнюю сторону)`,`рядом с письменным столом`,`к письменному столу сбоку`],[`f`,`Bank`,`под скамейкой`,`под скамейку`,`позади скамейки`,`за скамейку`,`рядом со скамейкой`,`к скамейке сбоку`],[`n`,`Bett`,`под кроватью`,`под кровать`,`позади кровати`,`за кровать`,`рядом с кроватью`,`к кровати сбоку`],[`n`,`Sofa`,`под диваном`,`под диван`,`позади дивана`,`за диван`,`рядом с диваном`,`к дивану сбоку`]])for(let[c,l,u]of[[`unter`,n,r],[`hinter`,i,a],[`neben`,o,s]])I(c,e,t,l,u,`Der kleine Ball liegt ___.`,`Ich rolle den kleinen Ball ___.`);for(let[e,t,n,r]of[[`m`,`Spiegel`,`над зеркалом (где?)`,`над зеркалом (куда?)`],[`m`,`Herd`,`над плитой (где?)`,`над плитой (куда?)`],[`m`,`Tisch`,`над столом (где?)`,`над столом (куда?)`],[`f`,`Tür`,`над дверью (где?)`,`над дверью (куда?)`],[`n`,`Bett`,`над кроватью (где?)`,`над кроватью (куда?)`],[`n`,`Sofa`,`над диваном (где?)`,`над диваном (куда?)`]])I(`über`,e,t,n,r,`Die Lampe hängt ___.`,`Ich hänge die Lampe ___.`);for(let[e,t,n,r]of[[`f`,`Tür`,`перед дверью`,`к месту перед дверью`],[`f`,`Garage`,`перед гаражом`,`к месту перед гаражом`],[`m`,`Eingang`,`перед входом`,`к месту перед входом`],[`n`,`Haus`,`перед домом`,`к месту перед домом`],[`n`,`Tor`,`перед воротами`,`к месту перед воротами`],[`n`,`Fenster`,`перед окном`,`к месту перед окном`]])I(`vor`,e,t,n,r,`Das Fahrrad steht ___.`,`Ich stelle das Fahrrad ___.`);for(let[e,t,n,r,i,a]of[[`f`,`Wand`,`на стене`,`на стену`,`Das Bild hängt ___.`,`Ich hänge das Bild ___.`],[`f`,`Tafel`,`на доске`,`на доску`,`Der Zettel hängt ___.`,`Ich hänge den Zettel ___.`],[`m`,`See`,`у озера`,`к озеру, на берег`,`Das Zelt steht ___.`,`Wir fahren ___.`],[`m`,`Fluss`,`у реки`,`к реке, на берег`,`Das Zelt steht ___.`,`Wir fahren ___.`],[`n`,`Meer`,`у моря`,`к морю`,`Unser Ferienhaus liegt ___.`,`Wir fahren ___.`],[`n`,`Fenster`,`у окна`,`к окну`,`Ich stehe ___.`,`Ich trete ___.`]])I(`an`,e,t,n,r,i,a);for(let[e,t,n]of[[`Stühle`,`Stühlen`,`стульями`],[`Bäume`,`Bäumen`,`деревьями`],[`Häuser`,`Häusern`,`домами`],[`Tische`,`Tischen`,`столами`],[`Betten`,`Betten`,`кроватями`],[`Autos`,`Autos`,`машинами`],[`Regale`,`Regalen`,`стеллажами`],[`Bänke`,`Bänken`,`скамейками`]]){let r=`zwischen den `+t,i=`zwischen die `+e;D(r,`между `+n+` (где?)`,e,M,`Wo steht der Korb schon? Genau in der Mitte; eins links, eins rechts. Er steht ___.`,[i,`vor den `+t,`hinter den `+t],[`zwischen `+t],`A2`),D(i,`между `+n+` (куда?)`,e,M,`Wohin stelle ich den Korb? Genau in die Mitte; eins links, eins rechts. Ich stelle ihn ___.`,[r,`vor die `+e,`hinter die `+e],[`zwischen `+e],`A2`)}var L=`Время и сроки`;for(let[e,t,n,r,i]of[[`f`,`Arbeit`,`перед работой`,`после работы`,`во время работы`],[`f`,`Pause`,`перед перерывом`,`после перерыва`,`во время перерыва`],[`f`,`Reise`,`перед поездкой`,`после поездки`,`во время поездки`],[`f`,`Prüfung`,`перед экзаменом`,`после экзамена`,`во время экзамена`],[`f`,`Stunde`,`перед уроком`,`после урока`,`во время урока`],[`f`,`Schicht`,`перед рабочей сменой`,`после рабочей смены`,`во время рабочей смены`],[`f`,`Feier`,`перед праздником`,`после праздника`,`во время праздника`],[`f`,`Fahrt`,`перед поездкой на транспорте`,`после поездки на транспорте`,`во время поездки на транспорте`],[`f`,`Besprechung`,`перед совещанием`,`после совещания`,`во время совещания`],[`f`,`Aufführung`,`перед представлением`,`после представления`,`во время представления`],[`m`,`Unterricht`,`перед занятиями`,`после занятий`,``],[`m`,`Sprachkurs`,`перед языковым курсом`,`после языкового курса`,``],[`m`,`Termin`,`перед назначенной встречей`,`после назначенной встречи`,``],[`m`,`Film`,`перед фильмом`,`после фильма`,``],[`n`,`Essen`,`перед едой`,`после еды`,``],[`n`,`Frühstück`,`перед завтраком`,`после завтрака`,``],[`n`,`Mittagessen`,`перед обедом`,`после обеда`,``],[`n`,`Abendessen`,`перед ужином`,`после ужина`,``],[`n`,`Training`,`перед тренировкой`,`после тренировки`,``],[`n`,`Konzert`,`перед концертом`,`после концерта`,``]]){let a=`vor `+O[e]+` `+t,o=`nach `+O[e]+` `+t,s=[`mit `+O[e]+` `+t,o,`vor `+k[e]+` `+t],c=[`mit `+O[e]+` `+t,a,`nach `+k[e]+` `+t];D(a,n,t,L,`Es beginnt bald. Wann rufe ich noch schnell an? Kurz ___.`,s),D(o,r,t,L,`Es ist zu Ende. Wann rufe ich an? Direkt ___.`,c),i&&D(`während der `+t,i,t,L,`Es geht jetzt los. Mitten dabei klingelt das Handy. Wann klingelt es? ___.`,[a,o,`während die `+t],[],`A2`)}for(let[e,t,n]of[[`Montag`,`в понедельник`,`понедельника`],[`Dienstag`,`во вторник`,`вторника`],[`Mittwoch`,`в среду`,`среды`],[`Donnerstag`,`в четверг`,`четверга`],[`Freitag`,`в пятницу`,`пятницы`],[`Samstag`,`в субботу`,`субботы`],[`Sonntag`,`в воскресенье`,`воскресенья`]])D(`am `+e,t,e,L,`Genau an diesem Tag, sonst nicht. Wann treffen wir uns? ___.`,[`ab `+e,`bis `+e,`seit `+e],[`an dem `+e]),D(`ab `+e,`начиная `+(e===`Dienstag`||e===`Mittwoch`?`со `:`с `)+n,e,L,`Heute noch nicht. An diesem Tag beginnt es. Dann jeden Tag: ___.`,[`bis `+e,`seit `+e,`vor `+e]),D(`seit `+e,(e===`Dienstag`||e===`Mittwoch`?`со `:`с `)+n+` и до сих пор`,e,L,`An diesem Tag habe ich angefangen zu warten. Ich warte noch. Seit wann? ___.`,[`bis `+e,`ab `+e,`am `+e]),D(`bis `+e,`до `+n,e,L,`Das ist der letzte Tag. Danach gilt das Angebot nicht mehr. Bis wann? ___.`,[`ab `+e,`seit `+e,`am `+e]);for(let[e,t]of[[`Frühling`,`весной`],[`Sommer`,`летом`],[`Herbst`,`осенью`],[`Winter`,`зимой`],[`Januar`,`в январе`],[`Februar`,`в феврале`],[`März`,`в марте`],[`April`,`в апреле`],[`Mai`,`в мае`],[`Juni`,`в июне`],[`Juli`,`в июле`],[`August`,`в августе`],[`September`,`в сентябре`],[`Oktober`,`в октябре`],[`November`,`в ноябре`],[`Dezember`,`в декабре`]])D(`im `+e,t,e,L,`In diesem Monat oder in dieser Jahreszeit, nicht früher und nicht später. Wann? ___.`,[`ab `+e,`nach dem `+e,`vor dem `+e]);for(let[e,t,n,r]of[[`Tag`,`einem Tag`,`через день`,`уже один день`],[`Woche`,`einer Woche`,`через неделю`,`уже неделю`],[`Monat`,`einem Monat`,`через месяц`,`уже месяц`],[`Jahr`,`einem Jahr`,`через год`,`уже год`],[`Stunde`,`einer Stunde`,`через час`,`уже час`],[`Minute`,`einer Minute`,`через минуту`,`уже минуту`],[`Tage`,`zwei Tagen`,`через два дня`,`уже два дня`],[`Wochen`,`zwei Wochen`,`через две недели`,`уже две недели`],[`Monate`,`drei Monaten`,`через три месяца`,`уже три месяца`],[`Jahre`,`zwei Jahren`,`через два года`,`уже два года`]]){let i=`in `+t,a=`seit `+t,o=`vor `+t;D(i,n,e,L,`Ab heute: nicht jetzt, sondern später. Wann beginnt es? ___.`,[a,o,`mit `+t],[],`A2`),D(a,r+` (с начала и до сих пор)`,e,L,`Es hat damals angefangen und dauert bis jetzt an. Wie lange schon? ___.`,[i,o,`mit `+t],[],`A2`)}for(let[e,t]of[[`acht`,`восемь`],[`neun`,`девять`],[`zehn`,`десять`],[`zwölf`,`двенадцать`],[`sechs`,`шесть`]])D(`um `+e+` Uhr`,`ровно в `+t+` часов`,`Uhr`,L,`Genau diese Uhrzeit. Nicht früher und nicht später: Wann klingelt der Wecker? ___.`,[`bis `+e+` Uhr`,`ab `+e+` Uhr`,`seit `+e+` Uhr`]);var R=`Дорога, люди и транспорт`;for(let[e,t,n,r,i]of[[`m`,`Arzt`,`у врача`,`к врачу`,`от врача`],[`m`,`Zahnarzt`,`у стоматолога`,`к стоматологу`,`от стоматолога`],[`f`,`Ärztin`,`у женщины-врача`,`к женщине-врачу`,`от женщины-врача`],[`f`,`Zahnärztin`,`у женщины-стоматолога`,`к женщине-стоматологу`,`от женщины-стоматолога`],[`m`,`Friseur`,`у парикмахера`,`к парикмахеру`,`от парикмахера`],[`m`,`Bäcker`,`у пекаря`,`к пекарю`,`от пекаря`],[`f`,`Nachbarin`,`у соседки`,`к соседке`,`от соседки`],[`f`,`Lehrerin`,`у учительницы`,`к учительнице`,`от учительницы`],[`m`,`Lehrer`,`у учителя`,`к учителю`,`от учителя`]]){let a=z(`bei`,O[e],t),o=z(`zu`,O[e],t),s=z(`von`,O[e],t);for(let[c,l,u,d,f]of[[a,`bei`,n,`Besuch: Ich bin schon da. Die Person und ich sitzen zusammen. Wo bin ich? ___.`,[o,s,`ohne `+k[e]+` `+t]],[o,`zu`,r,`Besuch: Ich bin noch unterwegs. Die Person wartet auf mich. Wohin gehe ich? ___.`,[a,s,`ohne `+k[e]+` `+t]],[s,`von`,i,`Der Besuch ist zu Ende. Jetzt gehe ich nach Hause. Woher komme ich? ___.`,[a,o,`ohne `+k[e]+` `+t]]]){let n=A(l,t,O[e]);D(c,u,t,R,d,[...f],c===n?[]:[n])}}for(let[e,t,n]of[[`m`,`Bus`,`автобусе`],[`m`,`Zug`,`поезде`],[`n`,`Fahrrad`,`велосипеде`],[`n`,`Auto`,`машине`],[`f`,`Straßenbahn`,`трамвае`],[`f`,`U-Bahn`,`метро`],[`f`,`S-Bahn`,`городской электричке`],[`n`,`Motorrad`,`мотоцикле`],[`m`,`Motorroller`,`мотороллере`],[`n`,`Schiff`,`корабле`]])D(A(`mit`,t,O[e]),`на `+n+` (чем ехать?)`,t,R,`Ich gehe nicht zu Fuß. Womit fahre ich? Ich fahre ___.`,[A(`ohne`,t,k[e]),A(`mit`,t,k[e]),A(`aus`,t,O[e])]);for(let[e,t,n]of[[`Berlin`,`в Берлин`,`из Берлина`],[`Hamburg`,`в Гамбург`,`из Гамбурга`],[`Deutschland`,`в Германию`,`из Германии`],[`Italien`,`в Италию`,`из Италии`],[`Österreich`,`в Австрию`,`из Австрии`],[`Polen`,`в Польшу`,`из Польши`]])D(`nach `+e,t,e,R,`Wir sind noch nicht dort. Wohin fahren wir? ___.`,[`aus `+e,`in `+e,`von `+e]),D(`aus `+e,n,e,R,`Das ist meine Stadt oder mein Land. Ich komme von dort. Woher komme ich? ___.`,[`nach `+e,`in `+e,`zu `+e]);function t(e,t,n,r,i,a,o=``,s=`A1`){D(e,t,n,r,i,a.split(`|`),o?o.split(`|`):[],s)}t(`zu Hause`,`дома (где?)`,`Haus`,M,`Heute gehe ich nicht weg. Wo bleibe ich? Ich bleibe ___.`,`nach Hause|aus dem Haus|vor das Haus`,`zuhause|zu Haus|zuhaus`),t(`nach Hause`,`домой (куда?)`,`Haus`,M,`Mein Tag ist zu Ende. Ich will zurück in meine Wohnung. Wohin gehe ich? Ich gehe ___.`,`zu Hause|aus dem Haus|vor dem Haus`,`nachhause|nach Haus|nachhaus`),t(`von zu Hause`,`из дома (откуда?)`,`Haus`,M,`Ich war in meiner Wohnung. Jetzt gehe ich zur Schule. Woher komme ich? ___.`,`zu Hause|nach Hause|im Haus`,`von zuhause|von zu Haus|von zuhaus`),t(`zur Arbeit`,`на работу`,`Arbeit`,M,`Meine Arbeit beginnt bald. Wohin gehe ich morgens? Ich gehe ___.`,`nach der Arbeit|bei der Arbeit|vor der Arbeit`),t(`bei der Arbeit`,`за работой (в процессе)`,`Arbeit`,M,`Ich arbeite gerade, nicht erst später. Ich bin ___.`,`zur Arbeit|nach der Arbeit|vor der Arbeit`),t(`von der Arbeit`,`с работы`,`Arbeit`,M,`Meine Arbeit ist zu Ende. Jetzt gehe ich nach Hause. Woher komme ich? ___.`,`zur Arbeit|bei der Arbeit|vor der Arbeit`),t(`auf dem Parkplatz`,`на парковке`,`Parkplatz`,M,`Das Auto steht schon da. Wo parkt es? ___.`,`auf den Parkplatz|vom Parkplatz|hinter den Parkplatz`),t(`auf den Parkplatz`,`на парковку`,`Parkplatz`,M,`Wo soll ich parken? Ich fahre jetzt dorthin: ___.`,`auf dem Parkplatz|vom Parkplatz|hinter dem Parkplatz`),t(`vom Parkplatz`,`с парковки`,`Parkplatz`,M,`Das Auto stand dort. Jetzt fährt es weg. Woher kommt es? ___.`,`auf den Parkplatz|auf dem Parkplatz|zum Parkplatz`,`von dem Parkplatz`),t(`auf dem Platz`,`на площади`,`Platz`,M,`Hier ist ein großer Platz. Wir stehen schon in der Mitte. Wo stehen wir? ___.`,`auf den Platz|vom Platz|hinter den Platz`),t(`auf den Platz`,`на площадь`,`Platz`,M,`Dort ist ein großer Platz. Wir gehen aus der Straße dorthin. Wohin gehen wir? ___.`,`auf dem Platz|vom Platz|hinter dem Platz`),t(`auf der Straße`,`на улице (на самой улице)`,`Straße`,M,`Nicht im Haus: Die Menschen stehen schon draußen. Wo genau? ___.`,`auf die Straße|von der Straße|unter die Straße`),t(`auf die Straße`,`на улицу (из здания)`,`Straße`,M,`Der Hund war im Haus. Jetzt läuft er nach draußen, wo die Autos fahren. Wohin läuft er? ___.`,`auf der Straße|von der Straße|unter der Straße`),t(`auf dem Spielplatz`,`на детской площадке`,`Spielplatz`,M,`Die Kinder spielen schon hier. Wo sind sie? ___.`,`auf den Spielplatz|vom Spielplatz|hinter den Spielplatz`),t(`auf den Spielplatz`,`на детскую площадку`,`Spielplatz`,M,`Die Kinder wollen dort spielen. Wohin laufen sie? ___.`,`auf dem Spielplatz|vom Spielplatz|hinter dem Spielplatz`),t(`nach draußen`,`наружу`,`draußen`,M,`Ich bin im Haus. Jetzt möchte ich hinaus. Wohin gehe ich? ___.`,`von draußen|nach drinnen|von drinnen`),t(`nach drinnen`,`внутрь помещения`,`drinnen`,M,`Draußen ist es kalt. Ich möchte hinein. Wohin gehe ich? ___.`,`von drinnen|nach draußen|von draußen`),t(`von draußen`,`снаружи (откуда?)`,`draußen`,M,`Wir sind drinnen und hören laute Musik vor dem Haus. Woher kommt sie? ___.`,`nach draußen|von drinnen|nach drinnen`),t(`von drinnen`,`изнутри`,`drinnen`,M,`Wir stehen draußen und hören Musik aus dem Haus. Woher kommt sie? ___.`,`nach drinnen|von draußen|nach draußen`),t(`zur Haltestelle`,`к остановке`,`Haltestelle`,R,`Ich möchte den Bus nehmen. Die Haltestelle ist noch 100 Meter weg. Ich laufe ___.`,`an der Haltestelle|von der Haltestelle|hinter der Haltestelle`,`zu der Haltestelle`),t(`an der Haltestelle`,`на остановке`,`Haltestelle`,R,`Ich bin schon da und warte auf den Bus. Wo stehe ich? ___.`,`zur Haltestelle|von der Haltestelle|an die Haltestelle`),t(`zum Bahnhof`,`к вокзалу`,`Bahnhof`,R,`Dort will ich den Zug nehmen. Ich bin auf dem Weg. Wohin gehe ich? ___.`,`am Bahnhof|vom Bahnhof|vor dem Bahnhof`,`zu dem Bahnhof`),t(`am Bahnhof`,`у вокзала`,`Bahnhof`,R,`Ich bin nicht drin. Ich warte am Eingang. Wo bin ich? ___.`,`zum Bahnhof|vom Bahnhof|in den Bahnhof`,`an dem Bahnhof`),t(`vom Bahnhof`,`от вокзала`,`Bahnhof`,R,`Ich war am Eingang. Jetzt gehe ich weg. Woher komme ich? ___.`,`am Bahnhof|zum Bahnhof|in den Bahnhof`,`von dem Bahnhof`),t(`zu Fuß`,`пешком`,`Fuß`,R,`Wir gehen. Kein Auto, kein Bus, kein Fahrrad. Wie kommen wir hin? ___.`,`am Fuß|zum Fuß|mit Fuß`),t(`durch den Tunnel`,`через тоннель`,`Tunnel`,R,`Der Zug fährt hinein und auf der anderen Seite wieder hinaus. Wo fährt der Zug? ___.`,`vor dem Tunnel|in den Tunnel|um den Tunnel`),t(`durch den Park`,`через парк (насквозь)`,`Park`,R,`Wir gehen in den Park hinein und auf der anderen Seite wieder hinaus. Wo gehen wir? ___.`,`um den Park|im Park|in den Park`),t(`durch die Tür`,`через дверной проём`,`Tür`,R,`Zuerst auf dem Flur, dann im Zimmer. Die Tür ist offen. Ich gehe ___.`,`vor die Tür|an der Tür|hinter der Tür`),t(`über die Brücke`,`через мост`,`Brücke`,R,`Hier ist ein Fluss. Wir wollen auf die andere Seite. Nicht ins Wasser: Wir gehen ___.`,`unter der Brücke|vor der Brücke|bis zur Brücke`),t(`um die Ecke`,`за угол`,`Ecke`,R,`Ich gehe bis zum Ende der Straße, dann nach rechts. Wohin gehe ich? Gleich ___.`,`an der Ecke|vor der Ecke|bis zur Ecke`),t(`um den See`,`вокруг озера`,`See`,R,`Wir bleiben neben dem Wasser und kommen wieder an den Start. Wir laufen einmal ___.`,`an den See|im See|durch den See`),t(`gegen die Wand`,`о стену (столкновение)`,`Wand`,R,`Der Ball fliegt und trifft die Wand. Dann kommt er zurück. Er fliegt ___.`,`vor der Wand|hinter die Wand|von der Wand`),t(`bis zur Kreuzung`,`до перекрёстка`,`Kreuzung`,R,`Dort ist mein Ziel. Ich gehe nicht weiter. Wie weit gehe ich? ___.`,`von der Kreuzung|an der Kreuzung|hinter die Kreuzung`,`bis zu der Kreuzung`),t(`bis zum Eingang`,`до входа`,`Eingang`,R,`Am Eingang stoppe ich. Ich gehe nicht hinein. Wie weit gehe ich? ___.`,`vom Eingang|am Eingang|hinter den Eingang`,`bis zu dem Eingang`),t(`gegen acht Uhr`,`около восьми часов`,`Uhr`,L,`Vielleicht 7:55, vielleicht 8:05. Nicht ganz genau: Wann komme ich? ___.`,`um acht Uhr|ab acht Uhr|bis acht Uhr`),t(`in der Nacht`,`ночью`,`Nacht`,L,`Es ist dunkel, und alle schlafen. Wann passiert das? ___.`,`nach der Nacht|vor der Nacht|ab der Nacht`),t(`am Morgen`,`утром`,`Morgen`,L,`Ich stehe auf und frühstücke. Wann mache ich das? ___.`,`nach dem Morgen|vor dem Morgen|ab dem Morgen`),t(`am Abend`,`вечером`,`Abend`,L,`Nach dem Nachmittag, aber noch nicht in der Nacht. Wann? ___.`,`ab dem Abend|vor dem Abend|nach dem Abend`),t(`am Wochenende`,`в выходные`,`Wochenende`,L,`Samstag und Sonntag, nicht Montag bis Freitag: Wann haben wir frei? ___.`,`nach dem Wochenende|vor dem Wochenende|ab dem Wochenende`),t(`beim Frühstück`,`за завтраком`,`Frühstück`,L,`Ich esse morgens gerade und lese dabei. Wann lese ich? ___.`,`vor dem Frühstück|nach dem Frühstück|ohne das Frühstück`,`bei dem Frühstück`);var B=`Предметы и люди`;for(let[e,t,n]of[[`m`,`Vater`,`для отца`],[`f`,`Mutter`,`для матери`],[`f`,`Schwester`,`для сестры`],[`m`,`Bruder`,`для брата`],[`n`,`Kind`,`для ребёнка`],[`m`,`Gast`,`для гостя`],[`f`,`Lehrerin`,`для учительницы`],[`m`,`Lehrer`,`для учителя`],[`f`,`Nachbarin`,`для соседки`]])D(A(`für`,t,k[e]),n,t,B,`Diese Person soll mein Geschenk bekommen. Das Geschenk ist ___.`,[z(`von`,O[e],t),z(`bei`,O[e],t),A(`mit`,t,O[e])]);for(let[e,t,n]of[[`m`,`Schlüssel`,`ключа`],[`n`,`Handy`,`телефона`],[`f`,`Tasche`,`сумки`],[`f`,`Brille`,`очков`],[`n`,`Ticket`,`билета`],[`m`,`Pass`,`паспорта`],[`f`,`Jacke`,`куртки`],[`m`,`Regenschirm`,`зонта`]])D(A(`ohne`,t,k[e]),`без `+n,t,B,`Genau dieses Ding ist nicht dabei. Ich habe es zu Hause vergessen. Ich gehe ___.`,[A(`mit`,t,O[e]),A(`für`,t,k[e]),A(`ohne`,t,O[e])],[`ohne `+t]);for(let[e,t]of[[`Milch`,`молоком`],[`Zucker`,`сахаром`],[`Zitrone`,`лимоном`],[`Honig`,`мёдом`]])D(`mit `+e,`с `+t,e,B,`Ich gebe das in den Tee. Wie möchte ich den Tee? ___.`,[`ohne `+e,`für `+e,`aus `+e]);t(`ohne Zucker`,`без сахара`,`Zucker`,B,`Ich möchte den Tee nicht süß. Was sage ich? Bitte ___.`,`mit Zucker|aus Zucker|für Zucker`),t(`ohne Milch`,`без молока`,`Milch`,B,`Schwarzer Kaffee, keine Milch dazu. Wie trinke ich ihn? ___.`,`mit Milch|aus Milch|für Milch`),t(`aus Holz`,`из дерева (материал)`,`Holz`,B,`Das Material ist Holz. Der Stuhl ist ___.`,`mit Holz|ohne Holz|für Holz`),t(`aus Glas`,`из стекла (материал)`,`Glas`,B,`Das Material ist Glas. Die Flasche ist ___.`,`mit Glas|ohne Glas|für Glas`),t(`aus Metall`,`из металла`,`Metall`,B,`Das Material ist Metall. Der Schlüssel ist ___.`,`mit Metall|ohne Metall|für Metall`),t(`mit den Kindern`,`с детьми`,`Kinder`,B,`Ich spiele nicht allein. Wir spielen zusammen. Ich spiele ___.`,`ohne die Kinder|für die Kinder|von den Kindern`,`mit Kindern`),t(`für die Kinder`,`для детей`,`Kinder`,B,`Das sind Geschenke. Wer soll sie bekommen? Sie sind ___.`,`mit den Kindern|ohne die Kinder|von den Kindern`,`für Kinder`),t(`ohne die Kinder`,`без детей`,`Kinder`,B,`Nur die Eltern gehen mit. Wer kommt nicht mit? Wir gehen ___.`,`mit den Kindern|für die Kinder|bei den Kindern`,`ohne Kinder`),t(`bei den Eltern`,`у родителей`,`Eltern`,R,`Besuch: Mutter und Vater sitzen jetzt neben mir. Wo bin ich gerade? ___.`,`zu den Eltern|von den Eltern|mit den Eltern`),t(`zu den Eltern`,`к родителям`,`Eltern`,R,`Besuch: Mutter und Vater warten auf mich. Wohin fahre ich? ___.`,`bei den Eltern|von den Eltern|mit den Eltern`),t(`von den Eltern`,`от родителей`,`Eltern`,R,`Ein Geschenk: Wer hat es geschickt? Es ist ___.`,`bei den Eltern|zu den Eltern|für die Eltern`),t(`gegenüber der Schule`,`напротив школы`,`Schule`,M,`Das Haus steht auf der anderen Straßenseite, genau auf gleicher Höhe. Wo steht es? ___.`,`hinter der Schule|neben der Schule|in der Schule`,`der Schule gegenüber`,`A2`),t(`gegenüber dem Bahnhof`,`напротив вокзала`,`Bahnhof`,M,`Die Post liegt auf der anderen Straßenseite, direkt auf gleicher Höhe. Wo ist sie? ___.`,`hinter dem Bahnhof|neben dem Bahnhof|im Bahnhof`,`dem Bahnhof gegenüber`,`A2`),t(`die Straße entlang`,`вдоль улицы`,`Straße`,R,`Wir folgen derselben Straße. Immer geradeaus, nie quer hinüber. Wo gehen wir? ___.`,`über die Straße|bis zur Straße|von der Straße`,`entlang der Straße`,`A2`),t(`den Fluss entlang`,`вдоль реки`,`Fluss`,R,`Wir folgen dem Wasser am Ufer, nicht quer hinüber. Wo gehen wir? ___.`,`über den Fluss|zum Fluss|vom Fluss`,`entlang des Flusses`,`A2`),t(`vom Morgen bis zum Abend`,`с утра до вечера`,`Morgen, Abend`,L,`Es beginnt morgens und endet abends. Von wann bis wann? ___.`,`vom Abend bis zum Morgen|bis zum Morgen|ab dem Abend`,`vom Morgen bis Abend`,`A2`),t(`von Montag bis Freitag`,`с понедельника по пятницу`,`Montag, Freitag`,L,`Die Arbeitswoche beginnt am Montag und endet am Freitag. Welche Tage genau? ___.`,`von Freitag bis Montag|bis Montag|bis Freitag`,`Montag bis Freitag`,`A2`),t(`seit dem letzten Winter`,`с прошлой зимы`,`Winter`,L,`Es hat im vergangenen Winter begonnen und dauert noch an. Es dauert nun schon ___.`,`bis zum letzten Winter|im letzten Winter|vor dem letzten Winter`,``,`A2`),t(`ab nächster Woche`,`с начала следующей недели`,`Woche`,L,`Die Regel gilt jetzt noch nicht, aber nächste Woche und danach. Sie gilt ___.`,`bis nächste Woche|seit letzter Woche|vor der nächsten Woche`,`ab der nächsten Woche|ab nächste Woche`,`A2`),t(`nach dem langen Arbeitstag`,`после долгого рабочего дня`,`Arbeitstag`,L,`Der lange Tag im Büro ist zu Ende. Beschreibe auch den Tag (lang): Wann ruhe ich mich aus? ___.`,`vor dem langen Arbeitstag|während des langen Arbeitstags|nach den langen Arbeitstag`,``,`A2`),t(`mit meiner kleinen Schwester`,`с моей младшей сестрой`,`Schwester`,B,`Ich gehe nicht allein: Meine kleine Schwester kommt auch. Beschreibe sie auch (klein): Ich gehe ___.`,`ohne meine kleine Schwester|für meine kleine Schwester|von meiner kleinen Schwester`,``,`A2`),t(`für meinen großen Bruder`,`для моего старшего брата`,`Bruder`,B,`Mein großer Bruder soll das Geschenk bekommen. Beschreibe ihn auch (groß): Es ist ___.`,`von meinem großen Bruder|mit meinem großen Bruder|ohne meinen großen Bruder`,``,`A2`),t(`in einem kleinen Dorf`,`в небольшой деревне`,`Dorf`,M,`Es ist ein kleines Dorf, seinen Namen kenne ich nicht. Wo wohne ich? Beschreibe auch die Größe: ___.`,`in ein kleines Dorf|aus einem kleinen Dorf|in eine kleine Dorf`,``,`A2`),t(`in ein kleines Dorf`,`в небольшую деревню`,`Dorf`,M,`Ich will in einem kleinen Dorf wohnen. Welches, weiß ich noch nicht. Wohin ziehe ich? Beschreibe auch die Größe: ___.`,`in einem kleinen Dorf|aus einem kleinen Dorf|in einen kleinen Dorf`,``,`A2`),t(`auf einer Bank`,`на какой-то скамейке`,`Bank`,M,`Hier stehen viele Bänke. Eine Person sitzt oben, nicht daneben oder darunter. Welche Bank? Das weiß ich nicht. Wo sitzt sie? ___.`,`auf eine Bank|unter einer Bank|neben einer Bank`),t(`auf eine Bank`,`на какую-нибудь скамейку`,`Bank`,M,`Hier stehen viele Bänke. Ich möchte mich oben hinsetzen, nicht daneben oder darunter. Welche Bank? Das ist egal. Wohin setze ich mich? ___.`,`auf einer Bank|unter eine Bank|neben eine Bank`),t(`in meiner Jackentasche`,`в кармане моей куртки`,`Jackentasche`,M,`Der Schlüssel steckt schon drin. Die Jacke gehört mir. Wo ist der Schlüssel? ___.`,`in meine Jackentasche|aus meiner Jackentasche|an meiner Jackentasche`,``,`A2`),t(`in meine Jackentasche`,`в карман моей куртки`,`Jackentasche`,M,`Der Schlüssel ist noch in meiner Hand. Die Jacke gehört mir. Wohin stecke ich ihn? ___.`,`in meiner Jackentasche|aus meiner Jackentasche|an meine Jackentasche`,``,`A2`);var n={"verb-context":e,weather:g,"preposition-context":S},r=S,U={family:`VCTX-8d4a659e VCTX-ee65c824 VCTX-abd600ec VCTX-15e589ce VCTX-14ed70f1 VCTX-215e6ca5 VCTX-5865d350 VCTX-b6d4f336
  VCTX-87e2fa0a VCTX-401938fc VCTX-9b5c3ec7 VCTX-c29264c6 VCTX-4328d693 VCTX-5ab62401 VCTX-92d4e8ef VCTX-7a03dfac
  VCTX-810eadbd VCTX-a85679bd VCTX-1fff9970 VCTX-7ff108ea VCTX-e0a76cda VCTX-1fe36a6c VCTX-5ed97b8f VCTX-bce2a385
  VCTX-1bfdeffe VCTX-75a85ce6 VCTX-9be93949 VCTX-f1819b68 VCTX-6a9b8321 VCTX-055b97ec VCTX-cab35ee9 VCTX-fb094daa
  VCTX-649deafd VCTX-9c13423c VCTX-060d0d3e VCTX-b81c232a VCTX-47ee6551 VCTX-ae4f279a VCTX-9ef1c6d7 VCTX-5ff9d045
  VCTX-9634cf52 VCTX-a8afa00e VCTX-047651e5 VCTX-69a77cfb VCTX-6d92b32f VCTX-14bb0b8e VCTX-ee486350 VCTX-b742d3ee
  VCTX-043ceedf VCTX-f75ee9bb VCTX-54e8dc25 VCTX-b62e3f2a VCTX-b33c4675 VCTX-e03dc387 VCTX-f702ae9b VCTX-c0c67256
  VCTX-5bcc54bf VCTX-783a28fc VCTX-9f8f7987 VCTX-0ce8fcba VCTX-6bb3366c VCTX-e87c3705 VCTX-6c8f9db6 VCTX-e098b040
  VCTX-43c3bd00 VCTX-007e66f5 VCTX-eb93e46a VCTX-7776b91b VCTX-fde8cf57 VCTX-1b870fae VCTX-b6db3e43 VCTX-6f234d3c
  VCTX-21e25989 VCTX-5cf24dd9 VCTX-58fd9705 VCTX-4919710f VCTX-08e0a1ca VCTX-7de7646a VCTX-589bf1e1 VCTX-6b359540
  VCTX-a0682980 VCTX-8e752e85 VCTX-2165447f VCTX-3dd363d4 VCTX-1834dec4 VCTX-9e4afd35 VCTX-28557a3a VCTX-7ccb779f
  VCTX-bdec3272 VCTX-213f8691 VCTX-4ca836e2 VCTX-1e131a34 VCTX-a9f5efe5 VCTX-19d4eb9e VCTX-c0c1f447 VCTX-b6741e25
  VCTX-c91172c3 VCTX-e66c9599 VCTX-ad3ee396 VCTX-f66e9ea1 VCTX-7de90dc4 VCTX-f6648ac8 VCTX-a7ca88a7 VCTX-b14060ef
  VCTX-f614d1f2 VCTX-790d57eb VCTX-ac1b8896 VCTX-4ffbbaba VCTX-6c10b19e VCTX-b8208a41 VCTX-2122e751 VCTX-54c6f823
  VCTX-f14145f1 VCTX-9c5b748a VCTX-7258ecf4 VCTX-eb4bb01f VCTX-4aed1075 VCTX-6fb7db41 VCTX-dcb4676a VCTX-0b6d5718
  VCTX-15250ae6 VCTX-0c350679 VCTX-b83e4872 VCTX-1e459680 VCTX-49f57818 VCTX-9bf28d9e VCTX-5d0f981b VCTX-fce72b88
  VCTX-38d74539 VCTX-f6d74444 VCTX-8567d063 VCTX-96ddf984 VCTX-aa4bf0d9 VCTX-95eac87f VCTX-3432f308 VCTX-73804608
  VCTX-473e9d0b VCTX-da0b7e1b VCTX-9f8a0081 VCTX-2288ea18 VCTX-bbd6d5e1 VCTX-4aad28a5 VCTX-06e19454 VCTX-7d9f1faf
  VCTX-eea24fe1 VCTX-c53c50e1 VCTX-5f9e046a VCTX-266dff32 VCTX-79a027c9 VCTX-683982f6 VCTX-338956c0 VCTX-992c1fc8
  VCTX-8d28f36d VCTX-1d453f42 VCTX-a05e0a35 VCTX-025d05b6 VCTX-2b332f4d VCTX-30f2227c VCTX-de2494bc VCTX-a3b568f5
  VCTX-391cc58c VCTX-dc504098 VCTX-e9ceda44 VCTX-1b39b030 VCTX-a8b89c89 VCTX-7afd06f2 VCTX-7dbb6ec6 VCTX-c6fc3550
  VCTX-f8b377bf VCTX-63859970 VCTX-cef0cbc2 VCTX-4fb616ec VCTX-1d845f60 VCTX-c29be39e VCTX-3dcc6df0 VCTX-8e25b953
  VCTX-cea08a37 VCTX-2bc2c88f VCTX-0883db3b VCTX-9595b3a6 VCTX-01310ad3 VCTX-d65b694f VCTX-12e7ee5a VCTX-addc6b10
  VCTX-3512c40a VCTX-b7b353da VCTX-d8ad73da VCTX-9098b4a9 VCTX-7935ba0c VCTX-d3466f36 VCTX-ae238046 VCTX-923a120c
  VCTX-2f0fdd85 VCTX-4f1b3dfe VCTX-39560bcb VCTX-e1b3753e VCTX-c36f43be VCTX-414fb0a0 VCTX-3dae069e VCTX-97c1e1d9
  VCTX-cb8b3e74 VCTX-c22d33fd VCTX-b1d37f78 VCTX-af1e5940 VCTX-f46415ee VCTX-a212af2e VCTX-edd13e3e VCTX-211c1852
  VCTX-efbea885 VCTX-57a4508a VCTX-2bdf30f1 VCTX-b87950dc VCTX-6e5d67ed VCTX-28bb42ae VCTX-2964da3c VCTX-40b38d9c
  VCTX-3794350a VCTX-fabbc9a8 VCTX-c78200ed VCTX-098945ff VCTX-1f93da22 VCTX-17ed49ed VCTX-954b676e VCTX-6f3ee412
  VCTX-39de726e VCTX-d23e7598`.split(/\s+/u),housing:`VCTX-6ee0c195 VCTX-356e2b08 VCTX-9ed60f6d VCTX-41b54e9e VCTX-3989446a VCTX-ec83dd6b VCTX-bed32a37 VCTX-eda3a440
  VCTX-9506449e VCTX-e9bf1e53 VCTX-4fe610ec VCTX-30a172b0 VCTX-003df713 VCTX-418b8a29 VCTX-6f44325b VCTX-b770b7df
  VCTX-13171541 VCTX-715af721 VCTX-df2f60f1 VCTX-5e38d418 VCTX-19fe7090 VCTX-38815a38 VCTX-65a9214e VCTX-db9eda9e
  VCTX-39350045 VCTX-7ff108ea VCTX-f1a79e75 VCTX-76897e4f VCTX-e8564fc2 VCTX-bbd805d8 VCTX-7db800e1 VCTX-cfa4c23a
  VCTX-596b2665 VCTX-dd4a3d25 VCTX-b81df033 VCTX-cd42f836 VCTX-9975d997 VCTX-4c4d7c13 VCTX-f4b716b7 VCTX-3b147144
  VCTX-1c700cde VCTX-70c098d8 VCTX-e147516c VCTX-906213bf VCTX-6dbb178e VCTX-6bb3366c VCTX-ab40ff94 VCTX-f7955a50
  VCTX-2376fe4a VCTX-36910038 VCTX-f67eb7a9 VCTX-27414234 VCTX-e7a3e94d VCTX-a1abbd40 VCTX-dbac6cb4 VCTX-7fa68127
  VCTX-0d750998 VCTX-57088857 VCTX-0fa4cdda VCTX-6a1425ef VCTX-5ec7cce5 VCTX-6e240308 VCTX-425e9a84 VCTX-03a0c8ea
  VCTX-1cbb97c0 VCTX-78469c74 VCTX-18fc92a6 VCTX-fa5566f6 VCTX-035652a6 VCTX-dab11ba5 VCTX-4a833de7 VCTX-809623e0
  VCTX-9197720f VCTX-1ea98ffe VCTX-cd735a2d VCTX-7fffffe9 VCTX-9164b963 VCTX-2f12885a VCTX-4e100163 VCTX-a4b784f4
  VCTX-32751dbb VCTX-e7764620 VCTX-e02775f2 VCTX-b149b188 VCTX-f17d06c2 VCTX-c82a7781 VCTX-f519c8d8 VCTX-f5bfd36c
  VCTX-28ba4417 VCTX-701f6dad VCTX-0fc68255 VCTX-13f14405 VCTX-350abeba VCTX-5198daa8 VCTX-cf98dfd4 VCTX-03821c9f
  VCTX-5e5b3f33 VCTX-e66c9599 VCTX-be5699ab VCTX-02e7a179 VCTX-631dad6e VCTX-c21e0159 VCTX-161257f1 VCTX-df8394d1
  VCTX-fae24d9a VCTX-b3a86f47 VCTX-93922105 VCTX-c009a64d VCTX-6c61bbed VCTX-49db631b VCTX-52cea6b0 VCTX-6df61705
  VCTX-bd0e4656 VCTX-4c956fa5 VCTX-879a19c7 VCTX-5bba35cf VCTX-7887f49f VCTX-4432a853 VCTX-5cfd1b6c VCTX-96ddf984
  VCTX-b2af633d VCTX-fa7b884b VCTX-42b3b74e VCTX-fa4f69a3 VCTX-54b39b74 VCTX-8b946a92 VCTX-5750a1ba VCTX-f8e0091e
  VCTX-e96c7832 VCTX-57dcb8f6 VCTX-c5edb96c VCTX-a302b81d VCTX-cb6fe7ce VCTX-dce22a2e VCTX-39d843b5 VCTX-e7d32f05
  VCTX-4aaf2f95 VCTX-685927ee VCTX-2a3be0e6 VCTX-f69a3d48 VCTX-4a843143 VCTX-4c264ffb VCTX-310b611a VCTX-03bff10c
  VCTX-b41e1cf9 VCTX-004a31b4 VCTX-97678358 VCTX-68d1d2da VCTX-ed1645d6 VCTX-cc0877be VCTX-c737b2cb VCTX-13c87f77
  VCTX-a60925f7 VCTX-b35d0212 VCTX-dbcfcd16 VCTX-e8867e4b VCTX-65c18ebb VCTX-12e7ee5a VCTX-f8ab2c32 VCTX-517d8746
  VCTX-317d60de VCTX-b9cb8c66 VCTX-66c9af9d VCTX-33ef0892 VCTX-f8dce3a1 VCTX-fb171bbe VCTX-bc68d1e2 VCTX-0a7c019a
  VCTX-e9448ede VCTX-7f57c42c VCTX-a777a0ea VCTX-f489859b VCTX-cc6caecd VCTX-7ca8ae92 VCTX-0e5d42d9 VCTX-dde27b6e
  VCTX-b1dc5702 VCTX-f2cde1ea VCTX-29643bce VCTX-43ef3d4e VCTX-2bf96a0a VCTX-4a3fcc5e VCTX-fffc8a6e VCTX-fc7a0d19
  VCTX-4753ae04 VCTX-942cc83e VCTX-f2306522 VCTX-3dd11f06 VCTX-fa8c7851 VCTX-df117f42 VCTX-b791db3f VCTX-36de8976
  VCTX-77df4bfe VCTX-0559e79e VCTX-23edfafe VCTX-6daa3902 VCTX-a49c0db6 VCTX-ebe28d76 VCTX-89ccfb98 VCTX-b7ce5cc2
  VCTX-adb9194e VCTX-d8e06dde VCTX-ff429a62 VCTX-72c2c96c VCTX-df746e9c VCTX-c22d33fd VCTX-54495b78 VCTX-afc95846
  VCTX-172398f2 VCTX-41f982ec VCTX-6c856e95 VCTX-7ff74522 VCTX-75b746b9 VCTX-60fefcb1 VCTX-a92bb682 VCTX-1486f686
  VCTX-513a5c49 VCTX-20fdbb7a VCTX-1c891969 VCTX-e73d8255 VCTX-620f2e24 VCTX-9d38469f VCTX-39de726e VCTX-23ccd8ce
  VCTX-2f4fb007`.split(/\s+/u),shopping:`VCTX-cef3b180 VCTX-6c298534 VCTX-fc2bc3f9 VCTX-5ed78c0b VCTX-97298502 VCTX-bb66bced VCTX-1d56f7df VCTX-cd735a2d
  VCTX-1c630361 VCTX-e7b69d63 VCTX-06dca847 VCTX-a97cc214 VCTX-241979f9 VCTX-8ffd288b VCTX-49a8ff82 VCTX-260e6c43
  VCTX-ecc93a92 VCTX-98adfe7b VCTX-f69ea8bb VCTX-12ac801b VCTX-20577ab9 VCTX-3df5bd5e VCTX-d4ad69a1 VCTX-06ec1c24
  VCTX-05d08554 VCTX-95d48241 VCTX-e837116c VCTX-fa8c7851 VCTX-51438049 VCTX-b0a3e97d VCTX-200d9e2d VCTX-ff891be1
  VCTX-5af757cb VCTX-3398e8f1 VCTX-f26109a7 VCTX-8871579f VCTX-49e5dca5 VCTX-62750598`.split(/\s+/u),routine:`VCTX-abd600ec VCTX-a0afa9b9 VCTX-a300f55f VCTX-81a80085 VCTX-cd338280 VCTX-ec83dd6b VCTX-257dd77f VCTX-5ae443ce
  VCTX-9506449e VCTX-e9bf1e53 VCTX-5ea8b86b VCTX-dc2dd884 VCTX-0ce8fcba VCTX-0b81168d VCTX-6dbb178e VCTX-a55c36e4
  VCTX-7b652e8c VCTX-6bb3366c VCTX-9ddb061f VCTX-54c607e4 VCTX-f82c2d23 VCTX-4110e749 VCTX-63abbe2b VCTX-e55917a5
  VCTX-7ceda091 VCTX-22498c8f VCTX-5ae246a3 VCTX-ea478762 VCTX-1eb0a4b9 VCTX-900830b5 VCTX-425e9a84 VCTX-9ce43e7a
  VCTX-27675faa VCTX-db75999c VCTX-616dbf06 VCTX-03a0c8ea VCTX-a4e6952d VCTX-1cbb97c0 VCTX-fb1b8fc4 VCTX-c8558a8f
  VCTX-3f60a641 VCTX-c049bb34 VCTX-78469c74 VCTX-7776b91b VCTX-0910f68a VCTX-9a54f555 VCTX-fde8cf57 VCTX-18fc92a6
  VCTX-fa5566f6 VCTX-c0bcc11c VCTX-3cdd7e81 VCTX-c672b360 VCTX-035652a6 VCTX-dab11ba5 VCTX-be8299a1 VCTX-4a833de7
  VCTX-e7fc19ab VCTX-b2ff3639 VCTX-ab94ef26 VCTX-c72cd3c2 VCTX-e949bdb7 VCTX-f296342a VCTX-b3cee23b VCTX-c2f7ad60
  VCTX-790d57eb VCTX-ac1b8896 VCTX-4ffbbaba VCTX-04863c9f VCTX-6c10b19e VCTX-5a73c29d VCTX-25e434ba VCTX-d8a5bfd2
  VCTX-b8208a41 VCTX-c21e0159 VCTX-c7e93e70 VCTX-4d4e8dd3 VCTX-88d2e03a VCTX-a5e9f533 VCTX-7cb95127 VCTX-732bf2ee
  VCTX-5750a1ba VCTX-7df3f730 VCTX-710ce41f VCTX-d65b694f VCTX-02a9da44 VCTX-65c18ebb VCTX-abcf84ce VCTX-0e666496
  VCTX-12e7ee5a VCTX-a31e1b6b VCTX-ee5a9eff VCTX-667b8e6e VCTX-ed0cfe95 VCTX-32993a67 VCTX-793f153a VCTX-f489859b
  VCTX-cc6caecd VCTX-32f45d48 VCTX-ade7f98d VCTX-e82e1c47 VCTX-b1dc5702 VCTX-bd40f3b5 VCTX-879799a9 VCTX-c347d121
  VCTX-2da02296 VCTX-f2cde1ea VCTX-f5741c31 VCTX-29643bce VCTX-1d37cf53 VCTX-55355cb3 VCTX-6c6197c7 VCTX-14aeb0e2
  VCTX-43ef3d4e VCTX-d3466f36 VCTX-dcd73532 VCTX-864d7849 VCTX-ae238046 VCTX-2bf96a0a VCTX-4a3fcc5e VCTX-2e8fe46d
  VCTX-5ab645d6 VCTX-8d3cfdb1 VCTX-fffc8a6e VCTX-fc7a0d19 VCTX-653ad2a5 VCTX-4753ae04 VCTX-89b899e7 VCTX-47cf405d
  VCTX-4ea668ae VCTX-38c6aa36 VCTX-5555d07a VCTX-d5f0ab3f VCTX-9e7876ab VCTX-a212af2e VCTX-edd13e3e VCTX-211c1852
  VCTX-ff70b16e VCTX-14a23ff4 VCTX-ba06c4e2 VCTX-d753b100`.split(/\s+/u),leisure:`VCTX-ee65c824 VCTX-b6d4f336 VCTX-3d79295f VCTX-502ce289 VCTX-94106459 VCTX-3796da3a VCTX-20545aa3 VCTX-8e4a7ec5
  VCTX-7cdd912a VCTX-a64e2ec0 VCTX-8c49be70 VCTX-29bef88f VCTX-af94ff8d VCTX-a885a733 VCTX-1d7d2412 VCTX-1481f359
  VCTX-674a7aa5 VCTX-771061eb VCTX-90f827e7 VCTX-8ab3d13a VCTX-f8b2ca3d VCTX-50dc46ef VCTX-2ac0b3f6 VCTX-ef37b460
  VCTX-642039ff VCTX-ef469dcd VCTX-835c8162 VCTX-703d12d6 VCTX-e26aaa15 VCTX-ffb7efe1 VCTX-ef7c09a2 VCTX-39e6cb53
  VCTX-c3b043a6 VCTX-b902ebcd VCTX-6b865b01 VCTX-e2180298 VCTX-f331aaa1 VCTX-57f632d0 VCTX-7974314f VCTX-2147536a
  VCTX-fc452b5e VCTX-ce20ff57 VCTX-7abada8d VCTX-62dcb889 VCTX-5bda7df6 VCTX-4994e6bb VCTX-0ff36396 VCTX-38d74539
  VCTX-64720931 VCTX-725df612 VCTX-e72e963c VCTX-6a87ef6d VCTX-6da65934 VCTX-40963512 VCTX-53ceb09e VCTX-b7e62d9b
  VCTX-7d9f1faf VCTX-8b56ee45 VCTX-7b8193c5 VCTX-01f08f47 VCTX-7ab66cdc VCTX-0d238cba VCTX-26283436 VCTX-b636aff1
  VCTX-d05cc652 VCTX-496ec65d VCTX-83ce3b89 VCTX-f359140c VCTX-6cb41266 VCTX-7b9ece38 VCTX-39560bcb VCTX-f782fb33
  VCTX-971abb0c VCTX-891190d6 VCTX-3ab3606f VCTX-2493ddb1 VCTX-1edf8e06 VCTX-c0d2e122 VCTX-e36af4ec VCTX-89f738a3
  VCTX-f0331237 VCTX-efe73bcb VCTX-e44d9fe8 VCTX-e9ac80c8 VCTX-ebc830a2 VCTX-ba9af1a0 VCTX-0a46a33f VCTX-17ed49ed
  VCTX-42095332 VCTX-143158bf VCTX-d2895684`.split(/\s+/u),learning:`VCTX-15e589ce VCTX-215e6ca5 VCTX-5865d350 VCTX-d15763f4 VCTX-f3b2537f VCTX-c6b8e30c VCTX-ad5bd394 VCTX-df9c07cf
  VCTX-b625d693 VCTX-d7320d61 VCTX-d6bfdfa3 VCTX-672c3545 VCTX-d8eef79f VCTX-423a44c3 VCTX-7cc88d1e VCTX-26e9243b
  VCTX-924f4d98 VCTX-b3cccd81 VCTX-b2acdebf VCTX-e87c3705 VCTX-8fa764bd VCTX-5573369c VCTX-b2ff3639 VCTX-227945d4
  VCTX-b6224c4e VCTX-63a1d372 VCTX-517aa614 VCTX-3e3ef5c7 VCTX-1727d06e VCTX-f37441b9 VCTX-3124e545 VCTX-6c28770e
  VCTX-5086321c VCTX-8312aa49 VCTX-480b9b1a VCTX-4718cc27 VCTX-1b701ba5 VCTX-4fff7c1e VCTX-3c11c669 VCTX-067d633c
  VCTX-7eded551 VCTX-93aaf27c VCTX-b4e5cd51 VCTX-615ea3f7 VCTX-bbbbc411 VCTX-8403382f VCTX-d3e1bb57 VCTX-15180901
  VCTX-2eb2a069 VCTX-725df612 VCTX-b530ebc2 VCTX-ded9f892 VCTX-9b9bb461 VCTX-f8f9ba22 VCTX-40c59a9e VCTX-c64ce672
  VCTX-a702ca38 VCTX-e30ee555 VCTX-b393c74e VCTX-3e9b43e9 VCTX-6977d03c VCTX-738ddfc0 VCTX-67f09820 VCTX-4a082252
  VCTX-fd7b8cbc VCTX-30067836 VCTX-addc6b10 VCTX-b50d50cd VCTX-0d17ab62 VCTX-47cf405d VCTX-f54ea6eb VCTX-420a8619
  VCTX-91ec123e VCTX-be637270 VCTX-d3314f83 VCTX-fd15fe1d VCTX-0007f6e6 VCTX-77ac7d7a VCTX-037f30f6 VCTX-9ee8f1f8
  VCTX-11725ded VCTX-d032d9c0 VCTX-432867d9 VCTX-405023be VCTX-fa808d55 VCTX-7561ac3d VCTX-9f2e56d3 VCTX-aa718efc
  VCTX-e4a105b5 VCTX-895fa0a1 VCTX-e25dbc05 VCTX-a7e40b7f VCTX-42095332 VCTX-d563e165`.split(/\s+/u),social:`VCTX-8cfca0f7 VCTX-86e32c31 VCTX-853b5935 VCTX-246fa4ac VCTX-69a77cfb VCTX-2ff3b774 VCTX-0fbcc5e6 VCTX-db3c9781
  VCTX-218e974f VCTX-039759d7 VCTX-490a292a VCTX-544ae76b VCTX-05299589 VCTX-2738a4a8 VCTX-95ccd89b VCTX-fc411901
  VCTX-89843269 VCTX-46a7bb59 VCTX-13571b58 VCTX-1f3d67dc VCTX-28991e9e VCTX-f5e504be VCTX-6b8696d2 VCTX-0322cce5
  VCTX-ebd75848 VCTX-56c9fdd6 VCTX-a7aea4da VCTX-7afd06f2 VCTX-c02496d3 VCTX-fd6e68c1 VCTX-2954766b VCTX-daea2702
  VCTX-f7b764d1 VCTX-6bfe1840 VCTX-82ce520b VCTX-3f013359 VCTX-0e14861f VCTX-a73f00c5 VCTX-b881330f VCTX-6c515949
  VCTX-641717a1`.split(/\s+/u)},W=new Map;for(let[e,t]of Object.entries(U))for(let n of t){let t=W.get(n)||[];t.push(e),W.set(n,t)}function G(e){return[...new Set([...e.topic?[e.topic]:[],...W.get(e.id)||[]])]}function K(e){return[...new Set(e.flatMap(G))].sort()}var q={"verb-context":`Глаголы в контексте`,weather:`Погода`,"preposition-context":`Предлоги и падежи`},J=`context-2027-01-02-v1`,Y=e=>e.kinds?.includes(`long`)?`long`:e.kinds?.includes(`short`)?`short`:`all`;function X(e,t){let n=Y(t);return e.filter(e=>(n===`all`||e.difficulty===n)&&(t.route===`adaptive`||(t.level===`A1-A2`||e.level===`A1`)&&(!t.topics.length||G(e).some(e=>t.topics.includes(e)))))}function Z(e,t,n,r){let{states:i,completed:a}=H(t,n,r),o=e.map(e=>i.get(e.id)).filter(e=>e!==void 0);return{states:i,completed:a,seen:o.filter(e=>e.introduced||e.error).length,mastered:o.filter(e=>e.mastered).length,consolidated:o.filter(e=>e.consolidated).length,errors:o.filter(e=>e.error).length,due:o.filter(e=>e.dueKind!==`waiting`).length}}var Q=e=>/^WTH-phrase-basic(03|13)$/.test(e)?`WTH-basic-sun`:e.replace(/^WTH-time-(sunny|sun)-/,`WTH-time-sun-state-`);function te(e,t,n,r){return e.id!==t.id&&F(e.de)!==F(t.de)&&F(e.ru)!==F(t.ru)&&!(e.conflictGroup&&e.conflictGroup===t.conflictGroup)&&(n!==`weather`||Q(e.id)!==Q(t.id))&&(!r||n!==`verb-context`||!e.lemma||!t.lemma||e.lemma!==t.lemma)}function $(e,t,n,r,i,a,o){let s=[],c=0,l=0;for(let u of e){let e=u.reason===`new`,d=i.has(u.row.id);if(!(e&&c>=r||d&&l>=a||!s.every(e=>te(e.row,u.row,n,o)))&&(s.push(u),c+=Number(e),l+=Number(d),s.length===t))return s}return null}function ne(e,t,n){return!!$(e.map(e=>({row:e,reason:`practice`})),t,n,t,new Set,t,!1)}function re(e,t,n,r,i,a,o=new Date().toISOString(),s=Math.random,c=()=>crypto.randomUUID()){let l=X(t,n);if(l.length<r)return null;let u=j(o),{states:d,completed:f}=Z(l,a,u,e),p=e=>d.get(e.id),m=e=>!!(p(e)?.introduced||p(e)?.error),F=e=>({error:0,calendar:1,maintenance:2,round:3,waiting:4})[p(e)?.dueKind||`waiting`],g=V(l.filter(m),s).sort((e,t)=>F(e)-F(t)||(p(e)?.lastDay||``).localeCompare(p(t)?.lastDay||``)||(p(e)?.lastRound||0)-(p(t)?.lastRound||0)),_=V(l.filter(e=>!m(e)),s).sort((e,t)=>e.level.localeCompare(t.level)),v=new Set([...d].filter(([,e])=>e.lastDay===u&&e.lastRound===f).map(([e])=>e)),y=(e,t)=>({row:e,reason:t}),b,x=r;if(i===`mastered`)b=g.filter(e=>p(e)?.mastered).map(e=>y(e,F(e)<4?`due`:`practice`));else if(i===`errors`){let e=g.filter(e=>p(e)?.error);if(!e.length)return null;e.forEach(e=>v.delete(e.id)),b=[...e.map(e=>y(e,`error`)),...g.filter(e=>!p(e)?.error).map(e=>y(e,`context`)),..._.map(e=>y(e,`context`))]}else{let e=g.filter(e=>F(e)<4),t=g.filter(e=>F(e)===4),n=e.filter(e=>!v.has(e.id)).length;x=Math.min(r,_.length,Math.max(1,r-n)),b=[...e.map(e=>y(e,p(e)?.error?`error`:`due`)),..._.map(e=>y(e,`new`)),...t.map(e=>y(e,`practice`))]}let S=[...b.filter(e=>!v.has(e.row.id)),...b.filter(e=>v.has(e.row.id))],C=null;for(let t=0;t<=r&&!C;t++)for(let n of[!0,!1]){if(C)break;!(C=$(S,r,e,x,v,t,n))&&i===`smart`&&(C=$(S,r,e,r,v,t,n))}if(!C||i===`errors`&&!C.some(e=>e.reason===`error`))return null;let w=C.map(({row:e,reason:t})=>({id:e.id,de:e.de,ru:e.ru,pos:`phrase`,level:e.level,topics:n.route===`manual`&&n.topics.length?G(e).filter(t=>t===e.topic||n.topics.includes(t)):e.topic?[e.topic]:[],reason:t,kind:`phrase`,...e.explanation?{explanation:e.explanation}:{}})),T=C.map(e=>p(e.row)?.neededDirection),E=e=>T.filter(t=>t===e).length,D=E(`de-ru`)===E(`ru-de`)?f%2==0?`de`:`ru`:E(`de-ru`)>E(`ru-de`)?`de`:`ru`;return{id:c(),moduleId:e,title:q[e],version:1,catalogVersion:J,mode:i,route:n.route,leftLanguage:D,startedAt:o,date:u,requestedSize:r,cards:w,left:V(w.map(e=>e.id),s),right:V(w.map(e=>e.id),s),contextFilter:{level:n.level,topics:n.route===`adaptive`?[]:[...n.topics],difficulty:Y(n)}}}export{Y as a,K as c,J as i,r as l,Z as n,re as o,ne as r,q as s,X as t,n as u};