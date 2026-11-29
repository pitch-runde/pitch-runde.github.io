const DDD_WORDS=[
['Tisch','der','стол'],
['Stuhl','der','стул'],
['Termin','der','встреча, запись на приём'],
['Arzt','der','врач'],
['Bahnhof','der','вокзал'],
['Schlüssel','der','ключ'],
['Apfel','der','яблоко'],
['Kaffee','der','кофе'],
['Kuchen','der','пирог'],
['Garten','der','сад'],
['Brief','der','письмо'],
['Vertrag','der','договор'],
['Schmetterling','der','бабочка'],
['Lehrling','der','ученик на производстве'],
['Liebling','der','любимец'],
['Schrank','der','шкаф'],
['Kühlschrank','der','холодильник'],
['Balkon','der','балкон'],
['Nachbar','der','сосед'],
['Vermieter','der','арендодатель'],
['Müll','der','мусор'],
['Tee','der','чай'],
['Saft','der','сок'],
['Käse','der','сыр'],
['Salat','der','салат'],
['Löffel','der','ложка'],
['Hunger','der','голод'],
['Bus','der','автобус'],
['Zug','der','поезд'],
['Weg','der','путь, дорога'],
['Platz','der','площадь, место'],
['Flughafen','der','аэропорт'],
['Supermarkt','der','супермаркет'],
['Ausweis','der','удостоверение личности'],
['Pass','der','паспорт'],
['Antrag','der','заявление'],
['Chef','der','начальник'],
['Kollege','der','коллега'],
['Beruf','der','профессия'],
['Urlaub','der','отпуск'],
['Kunde','der','клиент'],
['Kopf','der','голова'],
['Bauch','der','живот'],
['Fuß','der','ступня, нога'],
['Zahn','der','зуб'],
['Husten','der','кашель'],
['Schmerz','der','боль'],
['Tag','der','день'],
['Morgen','der','утро'],
['Abend','der','вечер'],
['Monat','der','месяц'],
['Geburtstag','der','день рождения'],
['Mann','der','мужчина'],
['Freund','der','друг'],
['Vater','der','отец'],
['Mensch','der','человек'],
['Spaß','der','удовольствие, веселье'],
['Preis','der','цена'],
['Einkauf','der','покупка'],
['Regen','der','дождь'],
['Schnee','der','снег'],
['Fehler','der','ошибка'],
['Name','der','имя'],
['Grund','der','причина'],
['Frühling','der','весна'],
['Flasche','die','бутылка'],
['Tür','die','дверь'],
['Straße','die','улица'],
['Frage','die','вопрос'],
['Antwort','die','ответ'],
['Zeit','die','время'],
['Arbeit','die','работа'],
['Wohnung','die','квартира'],
['Rechnung','die','счёт'],
['Prüfung','die','экзамен'],
['Gesundheit','die','здоровье'],
['Freiheit','die','свобода'],
['Möglichkeit','die','возможность'],
['Freundlichkeit','die','дружелюбие'],
['Freundschaft','die','дружба'],
['Küche','die','кухня'],
['Heizung','die','отопление'],
['Miete','die','арендная плата'],
['Milch','die','молоко'],
['Suppe','die','суп'],
['Wurst','die','колбаса'],
['Tasse','die','чашка'],
['Stadt','die','город'],
['Haltestelle','die','остановка'],
['Bahn','die','поезд, железная дорога'],
['Apotheke','die','аптека'],
['Bank','die','банк'],
['Richtung','die','направление'],
['Verspätung','die','опоздание'],
['Anmeldung','die','регистрация'],
['Versicherung','die','страховка'],
['Unterschrift','die','подпись'],
['Bewerbung','die','заявка на работу'],
['Firma','die','фирма'],
['Pause','die','перерыв'],
['Aufgabe','die','задача'],
['Erfahrung','die','опыт'],
['Meinung','die','мнение'],
['Hand','die','рука, кисть'],
['Krankheit','die','болезнь'],
['Erkältung','die','простуда'],
['Praxis','die','врачебный кабинет'],
['Woche','die','неделя'],
['Stunde','die','час'],
['Nacht','die','ночь'],
['Uhr','die','часы'],
['Frau','die','женщина'],
['Mutter','die','мать'],
['Familie','die','семья'],
['Freundin','die','подруга'],
['Mannschaft','die','команда'],
['Angst','die','страх'],
['Freude','die','радость'],
['Liebe','die','любовь'],
['Laune','die','настроение'],
['Sicherheit','die','безопасность'],
['Gelegenheit','die','случай, возможность'],
['Schwierigkeit','die','трудность'],
['Kleidung','die','одежда'],
['Kasse','die','касса'],
['Idee','die','идея'],
['Adresse','die','адрес'],
['Sprache','die','язык'],
['Entschuldigung','die','извинение'],
['Einladung','die','приглашение'],
['Buch','das','книга'],
['Haus','das','дом'],
['Kind','das','ребёнок'],
['Auto','das','автомобиль'],
['Fenster','das','окно'],
['Wasser','das','вода'],
['Brot','das','хлеб'],
['Zimmer','das','комната'],
['Gespräch','das','разговор'],
['Formular','das','бланк'],
['Mädchen','das','девочка'],
['Brötchen','das','булочка'],
['Häuschen','das','домик'],
['Büchlein','das','книжечка'],
['Tischlein','das','столик'],
['Bett','das','кровать'],
['Bad','das','ванная'],
['Sofa','das','диван'],
['Licht','das','свет'],
['Handy','das','мобильный телефон'],
['Geschirr','das','посуда'],
['Ei','das','яйцо'],
['Fleisch','das','мясо'],
['Gemüse','das','овощи'],
['Obst','das','фрукты'],
['Glas','das','стакан, стекло'],
['Messer','das','нож'],
['Frühstück','das','завтрак'],
['Mittagessen','das','обед'],
['Essen','das','еда'],
['Fahrrad','das','велосипед'],
['Ticket','das','билет'],
['Taxi','das','такси'],
['Flugzeug','das','самолёт'],
['Geschäft','das','магазин, дело'],
['Restaurant','das','ресторан'],
['Hotel','das','гостиница'],
['Krankenhaus','das','больница'],
['Kino','das','кино'],
['Büro','das','офис'],
['Dokument','das','документ'],
['Konto','das','банковский счёт'],
['Geld','das','деньги'],
['Problem','das','проблема'],
['Projekt','das','проект'],
['Treffen','das','встреча'],
['Angebot','das','предложение'],
['Rezept','das','рецепт'],
['Medikament','das','лекарство'],
['Auge','das','глаз'],
['Herz','das','сердце'],
['Fieber','das','температура, жар'],
['Jahr','das','год'],
['Wochenende','das','выходные'],
['Ende','das','конец'],
['Baby','das','младенец'],
['Gefühl','das','чувство'],
['Glück','das','счастье, удача'],
['Leben','das','жизнь'],
['Wetter','das','погода'],
['Land','das','страна'],
['Wort','das','слово'],
['Spiel','das','игра'],
['Würstchen','das','сосиска'],
['Plätzchen','das','печенье']
];

const GOETHE_RULE_WORDS=[
['Absender','der','отправитель','a1','er'],
['Ahnung','die','понятие, предчувствие','a2','ung'],
['Anmeldung','die','регистрация','a1','ung'],
['Anrufbeantworter','der','автоответчик','a1','er'],
['Apartment','das','апартаменты','a1','ment'],
['Ausbildung','die','профобучение','a2','ung'],
['Ausländer','der','иностранец','a1','er'],
['Ausstellung','die','выставка','a2','ung'],
['Babysitter','der','няня','a2','er'],
['Bewerbung','die','заявка на работу','a2','ung'],
['Bruder','der','брат','a1','er'],
['Brötchen','das','булочка','a1','chen'],
['Bäckerei','die','пекарня','a1','ei'],
['Computer','der','компьютер','a1','er'],
['Datei','die','файл','a2','ei'],
['Datum','das','дата','a1','um'],
['Doktor','der','доктор','a1','or'],
['Drucker','der','принтер','a1','er'],
['Einkaufszentrum','das','торговый центр','a2','um'],
['Einladung','die','приглашение','a1','ung'],
['Empfänger','der','получатель','a1','er'],
['Entschuldigung','die','извинение','a1','ung'],
['Erfahrung','die','опыт','a2','ung'],
['Ermäßigung','die','скидка','a2','ung'],
['Fahrer','der','водитель','a1','er'],
['Familie','die','семья','a1','ie'],
['Fehler','der','ошибка','a1','er'],
['Fernseher','der','телевизор','a2','er'],
['Freundin','die','подруга','a2','in'],
['Führung','die','экскурсия, руководство','a1','ung'],
['Großvater','der','дедушка','a1','er'],
['Halbpension','die','полупансион','a1','sion'],
['Hamburger','der','гамбургер','a2','er'],
['Heizung','die','отопление','a2','ung'],
['Hunger','der','голод','a1','er'],
['Hähnchen','das','курица (жареная)','a1','chen'],
['Information','die','информация','a1','tion'],
['Instrument','das','инструмент','a2','ment'],
['Journalistin','die','журналистка','b1','in'],
['Kalender','der','календарь','a2','er'],
['Keller','der','подвал','a2','er'],
['Kellner','der','официант','b1','er'],
['Kellnerin','die','официантка','b1','in'],
['Kennzeichen','das','номерной знак','b1','chen'],
['Kleidung','die','одежда','a1','ung'],
['Koffer','der','чемодан','a1','er'],
['Kollegin','die','коллега','b1','in'],
['Kopie','die','копия','b1','ie'],
['Kopierer','der','копир','b1','er'],
['Korridor','der','коридор','b1','or'],
['Krankenpfleger','der','медбрат','b1','er'],
['Krankheit','die','болезнь','a2','heit'],
['Kreuzung','die','перекрёсток','a2','ung'],
['Kugelschreiber','der','шариковая ручка','a1','er'],
['Kundin','die','клиентка','b1','in'],
['Kursleiter','der','руководитель курса','b1','er'],
['Kursleiterin','die','руководительница курса','b1','in'],
['Käufer','der','покупатель','b1','er'],
['Käuferin','die','покупательница','b1','in'],
['Köchin','die','повариха','b1','in'],
['Körper','der','тело','a2','er'],
['Kündigung','die','увольнение','b1','ung'],
['Künstler','der','художник','b1','er'],
['Künstlerin','die','художница','b1','in'],
['Landschaft','die','пейзаж','a2','schaft'],
['Landung','die','посадка','b1','ung'],
['Laster','der','грузовик','b1','er'],
['Lautsprecher','der','динамик','b1','er'],
['Lehrer','der','учитель','a1','er'],
['Lehrling','der','ученик на производстве','b1','ling'],
['Leistung','die','достижение, услуга','b1','ung'],
['Leitung','die','руководство, линия','b1','ung'],
['Lerner','der','учащийся','b1','er'],
['Lernerin','die','учащаяся','b1','in'],
['Leser','der','читатель','b1','er'],
['Lieferung','die','доставка','b1','ung'],
['Linie','die','линия','b1','ie'],
['Lösung','die','решение','a1','ung'],
['Mahnung','die','напоминание (о долге)','b1','ung'],
['Maler','der','маляр, живописец','b1','er'],
['Mannschaft','die','команда','a2','schaft'],
['Mechaniker','der','механик','b1','er'],
['Medikament','das','лекарство','a2','ment'],
['Mehrheit','die','большинство','b1','heit'],
['Meinung','die','мнение','a2','ung'],
['Meister','der','мастер','b1','er'],
['Meldung','die','сообщение','b1','ung'],
['Metzger','der','мясник','b1','er'],
['Mieter','der','арендатор','b1','er'],
['Minderheit','die','меньшинство','b1','heit'],
['Mitarbeiter','der','сотрудник','a2','er'],
['Mitarbeiterin','die','сотрудница','b1','in'],
['Monitor','der','монитор','b1','or'],
['Motor','der','двигатель','a2','or'],
['Motorroller','der','мопед','a2','er'],
['Museum','das','музей','a2','um'],
['Musiker','der','музыкант','b1','er'],
['Musikerin','die','музыкантша','b1','in'],
['Mädchen','das','девочка','a1','chen'],
['Möglichkeit','die','возможность','b1','keit'],
['Neuigkeit','die','новость','b1','keit'],
['Nichtraucher','der','некурящий','b1','er'],
['Operation','die','операция','b1','tion'],
['Ordination','die','приёмная врача','b1','tion'],
['Ordner','der','папка','b1','er'],
['Ordnung','die','порядок','a1','ung'],
['Paradeiser','der','помидор','b1','er'],
['Partner','der','партнёр','a1','er'],
['Partnerin','die','партнёрша','a2','in'],
['Passagier','der','пассажир','b1','er'],
['Passagierin','die','пассажирка','b1','in'],
['Patientin','die','пациентка','b1','in'],
['Pension','die','пансион, пенсия','b1','sion'],
['Pensionistin','die','пенсионерка','b1','in'],
['Pfleger','der','санитар','b1','er'],
['Pflegerin','die','санитарка','b1','in'],
['Planung','die','планирование','b1','ung'],
['Politiker','der','политик','b1','er'],
['Politikerin','die','политик','b1','in'],
['Polizei','die','полиция','a1','ei'],
['Polizistin','die','полицейская','b1','in'],
['Portion','die','порция','a2','tion'],
['Praktikantin','die','стажёрка','b1','in'],
['Praktikum','das','стажировка','a1','um'],
['Professor','der','профессор','b1','or'],
['Profisportler','der','профессиональный спортсмен','b1','er'],
['Präsentation','die','презентация','b1','tion'],
['Prüfung','die','экзамен','a1','ung'],
['Pullover','der','свитер','a2','er'],
['Pöstler','der','почтальон','b1','er'],
['Qualifikation','die','квалификация','b1','tion'],
['Quittung','die','квитанция','b1','ung'],
['Radfahrer','der','велосипедист','b1','er'],
['Raucher','der','курильщик','b1','er'],
['Reaktion','die','реакция','b1','tion'],
['Rechner','der','калькулятор','b1','er'],
['Rechnung','die','счёт','a1','ung'],
['Reinigung','die','химчистка, уборка','a2','ung'],
['Reiseführer','der','путеводитель','a2','er'],
['Rentner','der','пенсионер','a2','er'],
['Reporter','der','репортёр','b1','er'],
['Reservierung','die','бронирование','b1','ung'],
['Rezeption','die','ресепшн','a1','tion'],
['Richter','der','судья','b1','er'],
['Richtung','die','направление','b1','ung'],
['Schalter','der','стойка, выключатель','a1','er'],
['Schauspieler','der','актёр','b1','er'],
['Schauspielerin','die','актриса','b1','in'],
['Scheidung','die','развод','b1','ung'],
['Schriftsteller','der','писатель','b1','er'],
['Schwangerschaft','die','беременность','b1','schaft'],
['Schwierigkeit','die','трудность','b1','keit'],
['Schüler','der','ученик','a1','er'],
['Sehenswürdigkeit','die','достопримечательность','a1','keit'],
['Sender','der','передатчик, телеканал','b1','er'],
['Sendung','die','передача','a2','ung'],
['Serie','die','сериал','b1','ie'],
['Sicherheit','die','безопасность','b1','heit'],
['Sieger','der','победитель','b1','er'],
['Siegerin','die','победительница','b1','in'],
['Situation','die','ситуация','a2','tion'],
['Sozialarbeiter','der','социальный работник','b1','er'],
['Sozialarbeiterin','die','социальная работница','b1','in'],
['Spezialistin','die','специалистка','b1','in'],
['Spieler','der','игрок','b1','er'],
['Spielerin','die','игрок','b1','in'],
['Sportler','der','спортсмен','b1','er'],
['Sportlerin','die','спортсменка','b1','in'],
['Station','die','станция, отделение','b1','tion'],
['Stecker','der','вилка (электр.)','b1','er'],
['Stimmung','die','настроение','b1','ung'],
['Stipendium','das','стипендия','a2','um'],
['Studentin','die','студентка','b1','in'],
['Studie','die','исследование','b1','ie'],
['Studium','das','учёба (в вузе)','a1','um'],
['Störung','die','помеха','b1','ung'],
['Sänger','der','певец','b1','er'],
['Sängerin','die','певица','b1','in'],
['Technologie','die','технология','b1','ie'],
['Teilnehmer','der','участник','b1','er'],
['Teilnehmerin','die','участница','b1','in'],
['Teller','der','тарелка','a2','er'],
['Terminkalender','der','ежедневник','b1','er'],
['Theorie','die','теория','b1','ie'],
['Therapie','die','терапия','b1','ie'],
['Touristin','die','туристка','b1','in'],
['Tradition','die','традиция','b1','tion'],
['Trainer','der','тренер','b1','er'],
['Trainerin','die','тренер','b1','in'],
['Trennung','die','расставание','b1','ung'],
['Täter','der','преступник','b1','er'],
['Täterin','die','преступница','b1','in'],
['Tätigkeit','die','деятельность','b1','keit'],
['Umgebung','die','окрестности','b1','ung'],
['Umleitung','die','объезд','b1','ung'],
['Umweltverschmutzung','die','загрязнение окружающей среды','b1','ung'],
['Unterhaltung','die','развлечение','b1','ung'],
['Unternehmer','der','предприниматель','b1','er'],
['Unternehmerin','die','предпринимательница','b1','in'],
['Unterstützung','die','поддержка','b1','ung'],
['Untersuchung','die','обследование','b1','ung'],
['Vater','der','отец','a1','er'],
['Verabredung','die','договорённость, свидание','b1','ung'],
['Veranstaltung','die','мероприятие','a2','ung'],
['Verbindung','die','связь, соединение','b1','ung'],
['Verbrecher','der','преступник','b1','er'],
['Verbrecherin','die','преступница','b1','in'],
['Verkehrszeichen','das','дорожный знак','b1','chen'],
['Verkäufer','der','продавец','a1','er'],
['Verletzung','die','травма','b1','ung'],
['Verlierer','der','проигравший','b1','er'],
['Verliererin','die','проигравшая','b1','in'],
['Vermieter','der','арендодатель','a1','er'],
['Vermieterin','die','арендодательница','b1','in'],
['Vermietung','die','сдача в аренду','b1','ung'],
['Vermittlung','die','посредничество','b1','ung'],
['Versammlung','die','собрание','b1','ung'],
['Versicherung','die','страховка','b1','ung'],
['Verspätung','die','опоздание','a2','ung'],
['Vertreter','der','представитель','b1','er'],
['Vertreterin','die','представительница','b1','in'],
['Vertretung','die','замена, представительство','b1','ung'],
['Verwaltung','die','администрация','b1','ung'],
['Visum','das','виза','b1','um'],
['Voraussetzung','die','предпосылка','b1','ung'],
['Vorbereitung','die','подготовка','b1','ung'],
['Vorstellung','die','представление','b1','ung'],
['Wahrheit','die','правда','b1','heit'],
['Wanderung','die','поход','b1','ung'],
['Wecker','der','будильник','b1','er'],
['Weiterbildung','die','повышение квалификации','b1','ung'],
['Werbung','die','реклама','b1','ung'],
['Wiederholung','die','повторение','b1','ung'],
['Wirkung','die','эффект','b1','ung'],
['Wirtin','die','хозяйка','b1','in'],
['Wissenschaft','die','наука','b1','schaft'],
['Wissenschaftler','der','учёный','b1','er'],
['Wissenschaftlerin','die','учёная','b1','in'],
['Wohnung','die','квартира','a1','ung'],
['Zahlung','die','оплата','b1','ung'],
['Zeichen','das','знак','b1','chen'],
['Zeichnung','die','рисунок','b1','ung'],
['Zeitung','die','газета','a1','ung'],
['Zentrum','das','центр','a2','um'],
['Zeugin','die','свидетельница','b1','in'],
['Zuhörer','der','слушатель','b1','er'],
['Zuhörerin','die','слушательница','b1','in'],
['Zuschauer','der','зритель','b1','er'],
['Zustimmung','die','согласие','b1','ung'],
['Übernachtung','die','ночёвка','b1','ung'],
['Überraschung','die','сюрприз','b1','ung'],
['Übersetzer','der','переводчик','b1','er'],
['Übersetzerin','die','переводчица','b1','in'],
['Übersetzung','die','перевод','a2','ung'],
['Überweisung','die','денежный перевод','b1','ung'],
['Überzeugung','die','убеждение','b1','ung'],
['Übung','die','упражнение','b1','ung']
];

const E_ENDING_WORDS=[
['Adresse','die','адрес','a1'],
['Anrede','die','обращение (в письме)','a1'],
['Ansage','die','объявление','a1'],
['Anzeige','die','объявление (газетное)','a1'],
['Apotheke','die','аптека','a2'],
['Aussage','die','высказывание','a1'],
['Banane','die','банан','a1'],
['Baustelle','die','стройка','a2'],
['Birne','die','груша','a1'],
['Bitte','die','просьба','a1'],
['Blume','die','цветок','a1'],
['Bluse','die','блузка','a2'],
['Bohne','die','фасоль','a2'],
['Briefmarke','die','почтовая марка','a1'],
['Brille','die','очки','a2'],
['Brücke','die','мост','a2'],
['Chipkarte','die','чип-карта','b1'],
['Creme','die','крем','a2'],
['Dame','die','дама','a1'],
['Durchsage','die','объявление (по громкой связи)','a1'],
['Dusche','die','душ','a1'],
['Ecke','die','угол','a1'],
['Fahrkarte','die','билет (на транспорт)','a1'],
['Farbe','die','цвет','a1'],
['Flasche','die','бутылка','a1'],
['Frage','die','вопрос','a1'],
['Fremdsprache','die','иностранный язык','b1'],
['Garage','die','гараж','a2'],
['Geldbörse','die','кошелёк','a2'],
['Geschichte','die','история','a2'],
['Gitarre','die','гитара','a2'],
['Gruppe','die','группа','a1'],
['Größe','die','размер','a1'],
['Halle','die','зал','a1'],
['Haltestelle','die','остановка','a1'],
['Hausaufgabe','die','домашнее задание','a1'],
['Homepage','die','домашняя страница (сайт)','a2'],
['Hose','die','брюки','a2'],
['Idee','die','идея','a2'],
['Jacke','die','куртка','a1'],
['Jugendherberge','die','молодёжное общежитие','a2'],
['Kanne','die','кувшин, чайник','b1'],
['Kantine','die','столовая','b1'],
['Karotte','die','морковь','b1'],
['Karriere','die','карьера','b1'],
['Karte','die','карта, билет','a1'],
['Kasse','die','касса','a1'],
['Kassette','die','кассета','b1'],
['Katastrophe','die','катастрофа','b1'],
['Katze','die','кошка','a2'],
['Kerze','die','свеча','b1'],
['Kette','die','цепочка','a2'],
['Kirche','die','церковь','a2'],
['Kiste','die','ящик','b1'],
['Klasse','die','класс','b1'],
['Klimaanlage','die','кондиционер','b1'],
['Kneipe','die','пивная, бар','b1'],
['Konfitüre','die','джем','b1'],
['Kontrolle','die','контроль','b1'],
['Krankenkasse','die','больничная касса','a2'],
['Kreditkarte','die','кредитная карта','b1'],
['Krise','die','кризис','b1'],
['Kurve','die','поворот, изгиб','b1'],
['Küche','die','кухня','a1'],
['Küste','die','побережье','b1'],
['Lampe','die','лампа','a2'],
['Laune','die','настроение','b1'],
['Lehrstelle','die','место для обучения (профессии)','b1'],
['Limonade','die','лимонад','b1'],
['Lippe','die','губа','b1'],
['Liste','die','список','b1'],
['Lüge','die','ложь','a2'],
['Marmelade','die','варенье','b1'],
['Maschine','die','машина, механизм','a1'],
['Menge','die','количество, толпа','a2'],
['Messe','die','ярмарка','a2'],
['Methode','die','метод','b1'],
['Metropole','die','мегаполис','b1'],
['Miete','die','аренда','a1'],
['Mitte','die','середина','a1'],
['Mode','die','мода','a2'],
['Muttersprache','die','родной язык','b1'],
['Möhre','die','морковь','b1'],
['Mülltonne','die','мусорный бак','b1'],
['Münze','die','монета','b1'],
['Mütze','die','шапка','a2'],
['Nachfrage','die','спрос','b1'],
['Nachhilfe','die','репетиторство','b1'],
['Nachspeise','die','десерт','b1'],
['Nase','die','нос','b1'],
['Nichte','die','племянница','b1'],
['Note','die','оценка (в школе)','a2'],
['Orange','die','апельсин','a2'],
['Panne','die','поломка','b1'],
['Pause','die','перерыв','a1'],
['Pfanne','die','сковорода','b1'],
['Pflanze','die','растение','a2'],
['Pflaume','die','слива','b1'],
['Pille','die','таблетка','b1'],
['Postkarte','die','открытка','a2'],
['Puppe','die','кукла','b1'],
['Recherche','die','исследование, поиск информации','b1'],
['Rede','die','речь','b1'],
['Reihe','die','ряд','a2'],
['Reihenfolge','die','порядок следования','b1'],
['Reise','die','путешествие','a1'],
['Reklame','die','реклама','b1'],
['Rente','die','пенсия','b1'],
['Reportage','die','репортаж','b1'],
['Rolle','die','роль, рулон','b1'],
['Rose','die','роза','a2'],
['Runde','die','круг, раунд','b1'],
['Sache','die','вещь, дело','a2'],
['Salbe','die','мазь','b1'],
['Scheibe','die','стекло, ломтик','b1'],
['Schere','die','ножницы','a2'],
['Schule','die','школа','a2'],
['Seife','die','мыло','a2'],
['Seite','die','страница, сторона','a2'],
['Socke','die','носок','b1'],
['Sonne','die','солнце','a1'],
['Sorge','die','забота, тревога','b1'],
['Speisekarte','die','меню','a1'],
['Sprache','die','язык','a1'],
['Sprechstunde','die','приём (у врача)','a2'],
['Spritze','die','укол, шприц','b1'],
['Steckdose','die','розетка','b1'],
['Stelle','die','место, должность','a1'],
['Stiege','die','лестница','b1'],
['Stimme','die','голос','b1'],
['Strafe','die','наказание, штраф','b1'],
['Straße','die','улица','a1'],
['Strecke','die','участок пути','b1'],
['Stufe','die','ступень','b1'],
['Stunde','die','час, урок','a1'],
['Summe','die','сумма','b1'],
['Suppe','die','суп','a2'],
['Szene','die','сцена','b1'],
['Tabelle','die','таблица','b1'],
['Tablette','die','таблетка','a2'],
['Tankstelle','die','заправка','b1'],
['Tante','die','тётя','b1'],
['Tasche','die','сумка','a1'],
['Tasse','die','чашка','a2'],
['Taste','die','клавиша','b1'],
['Tatsache','die','факт','b1'],
['Teilnahme','die','участие','b1'],
['Terrasse','die','терраса','b1'],
['Toilette','die','туалет','a1'],
['Tomate','die','помидор','a1'],
['Torte','die','торт','a2'],
['Treppe','die','лестница','a1'],
['Träne','die','слеза','b1'],
['Tüte','die','пакет','b1'],
['Umfrage','die','опрос','b1'],
['Urkunde','die','документ, грамота','b1'],
['Ursache','die','причина','b1'],
['Vase','die','ваза','b1'],
['Versichertenkarte','die','страховая карта','b1'],
['Visitenkarte','die','визитка','b1'],
['Ware','die','товар','b1'],
['Webseite','die','веб-страница','a2'],
['Wettervorhersage','die','прогноз погоды','b1'],
['Wiese','die','луг','b1'],
['Wolke','die','облако','a2'],
['Wunde','die','рана','b1'],
['Wäsche','die','бельё (стирка)','a2'],
['Zange','die','щипцы, плоскогубцы','b1'],
['Zeile','die','строка','b1'],
['Zigarette','die','сигарета','a1'],
['Zitrone','die','лимон','a2'],
['Zone','die','зона','b1'],
['Zweitsprache','die','второй язык','b1'],
['Überstunde','die','сверхурочный час','b1']
];

/* Üben: Der, die oder das? — eigenständiges Quiz, nutzt die .qz-*-Styles der Haupt-App mit.
   Admin-Gate (nicht mehr öffentlich) - siehe init() unten. */
(function(){
 const ROUND_SIZE=10;
 const ROOMS=["der","die","das"];
 function shuffleDdd(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}

 /* ---------- Gruppen nach Endungs-Regel, jetzt auf Basis der echten
    Goethe-Institut-Wortlisten (A1/A2/B1, aus den offiziellen Prüfungs-Wortlisten
    extrahiert - siehe GOETHE_RULE_WORDS oben). Von 1074 Substantiven A1-B1 haben
    genau 257 eine zuverlässige Endungs-Regel, 817 nicht - das bleibt ehrlich im UI
    sichtbar, auch wenn die 817 noch nicht einzeln als Übung spielbar sind (noch
    nicht übersetzt). Reihenfolge der Regeln ist bewusst: spezifischere Endungen
    vor der generischen "-er". ---------- */
 const GENDER_RULES=[
  {suffix:"chen",gender:"das",label:"-chen",hint:"Verkleinerungsform, fast immer das"},
  {suffix:"lein",gender:"das",label:"-lein",hint:"Verkleinerungsform, fast immer das"},
  {suffix:"ment",gender:"das",label:"-ment",hint:"meist das"},
  {suffix:"um",gender:"das",label:"-um",hint:"meist das"},
  {suffix:"schaft",gender:"die",label:"-schaft",hint:"immer die"},
  {suffix:"ung",gender:"die",label:"-ung",hint:"immer die"},
  {suffix:"heit",gender:"die",label:"-heit",hint:"immer die"},
  {suffix:"keit",gender:"die",label:"-keit",hint:"immer die"},
  {suffix:"tion",gender:"die",label:"-tion",hint:"immer die"},
  {suffix:"sion",gender:"die",label:"-sion",hint:"immer die"},
  {suffix:"ie",gender:"die",label:"-ie",hint:"meist die"},
  {suffix:"ei",gender:"die",label:"-ei",hint:"meist die"},
  {suffix:"in",gender:"die",label:"-in",hint:"weibliche Person, immer die"},
  {suffix:"ur",gender:"die",label:"-ur",hint:"immer die (Lehnwörter aus dem Französischen/Lateinischen)"},
  {suffix:"ismus",gender:"der",label:"-ismus",hint:"immer der"},
  {suffix:"ling",gender:"der",label:"-ling",hint:"fast immer der"},
  {suffix:"or",gender:"der",label:"-or",hint:"meist der"},
  {suffix:"er",gender:"der",label:"-er",hint:"Person oder Gerät, meist der"},
  {suffix:"e",gender:"die",label:"-e (unbetont)",hint:"meist die - trochäisch, unbetontes Schwa-e am Ende"}
 ];
 function classifyGender(word,article){
  const w=word.toLowerCase();
  for(const r of GENDER_RULES)if(w.endsWith(r.suffix)&&article===r.gender)return r;
  return null;
 }
 /* GOETHE_RULE_WORDS in DDD_WORDS-Format überführen (ohne Level/Regel-Spalte,
    die behalten wir separat in LEVEL_BY_WORD) und ins Haupt-Wortfeld mischen,
    damit "Alle Wörter" auch davon profitiert - Duplikate (Wort schon in den
    195 Alltagswörtern) werden übersprungen. */
 const LEVEL_BY_WORD={};
 GOETHE_RULE_WORDS.forEach(([word,,,level])=>{LEVEL_BY_WORD[word]=level});
 E_ENDING_WORDS.forEach(([word,,,level])=>{LEVEL_BY_WORD[word]=level});
 const existingWords=new Set(DDD_WORDS.map(w=>w[0]));
 GOETHE_RULE_WORDS.forEach(([word,article,meaning])=>{
  if(!existingWords.has(word)){DDD_WORDS.push([word,article,meaning]);existingWords.add(word)}
 });
 E_ENDING_WORDS.forEach(([word,article,meaning])=>{
  if(!existingWords.has(word)){DDD_WORDS.push([word,article,meaning]);existingWords.add(word)}
 });
 /* -ur: in unseren 1074 Goethe-Wörtern nur 6 Treffer, aber zu 100% die (passt zur
    bekannten Regel für franz./lat. Lehnwörter auf -ur) - ergänzt um bekannte
    Alltagswörter mit derselben Endung, damit die Gruppe groß genug zum Üben ist. */
 const URE_WORDS=[
  ["Reparatur","die","ремонт","a1"],["Kultur","die","культура","a2"],["Tour","die","тур, поездка","a2"],
  ["Spur","die","след","b1"],["Tastatur","die","клавиатура","b1"],["Temperatur","die","температура","b1"],
  ["Natur","die","природа"],["Figur","die","фигура"],["Zensur","die","оценка (школьная), цензура"],
  ["Agentur","die","агентство"],["Miniatur","die","миниатюра"],["Karikatur","die","карикатура"]
 ];
 URE_WORDS.forEach(([word,,,level])=>{if(level)LEVEL_BY_WORD[word]=level});
 URE_WORDS.forEach(([word,article,meaning])=>{
  if(!existingWords.has(word)){DDD_WORDS.push([word,article,meaning]);existingWords.add(word)}
 });
 /* 257 Endungsregel-Wörter (Goethe) + 174 "-e unbetont"-Wörter (dieselbe Quelle,
    separat gefunden - siehe Cambridge-Forschung zur Phonologie) = 431 von 1074
    Substantiven A1-B1 mit zuverlässiger Regel, 643 ohne. */
 const TOTAL_NOUNS_A1_B1=1074,TOTAL_WITH_RULE=257+174+6,TOTAL_WITHOUT_RULE=TOTAL_NOUNS_A1_B1-TOTAL_WITH_RULE;

 /* ---------- Gruppen nach Bedeutung statt Endung: Linguisten stufen das als
    schwächeren, aber echten zweiten Hinweis ein (Endung > Aussprache > Bedeutung,
    siehe Miami University/Cambridge-Forschung) - kein Ersatz für die Endungsregeln,
    sondern eine zusätzliche Schicht. Eigene Wortlisten pro Kategorie (lässt sich
    nicht wie die Endung aus der Zeichenkette ableiten), ergänzt um ein paar
    typische Beispiele, die noch nicht im Wortfeld waren. ---------- */
 const SEMANTIC_GROUPS_RAW=[
  {label:"Getränke",gender:"der",hint:"(meist) der - Kaffee, Tee, Wein & Co.",words:[
   ["Kaffee","der","кофе"],["Tee","der","чай"],["Saft","der","сок"],
   ["Wein","der","вино"],["Sekt","der","шампанское, игристое"],["Whisky","der","виски"],
   ["Wodka","der","водка"],["Rum","der","ром"],["Cognac","der","коньяк"],["Schnaps","der","шнапс"]
  ]},
  {label:"Jahreszeiten/Monate/Wochentage",gender:"der",hint:"immer der",words:[
   ["Frühling","der","весна"],["Sommer","der","лето"],["Herbst","der","осень"],["Winter","der","зима"],
   ["Januar","der","январь"],["Februar","der","февраль"],["März","der","март"],["April","der","апрель"],
   ["Mai","der","май"],["Juni","der","июнь"],["Juli","der","июль"],["August","der","август"],
   ["September","der","сентябрь"],["Oktober","der","октябрь"],["November","der","ноябрь"],["Dezember","der","декабрь"],
   ["Montag","der","понедельник"],["Dienstag","der","вторник"],["Mittwoch","der","среда"],["Donnerstag","der","четверг"],
   ["Freitag","der","пятница"],["Samstag","der","суббота"],["Sonntag","der","воскресенье"]
  ]},
  {label:"Wetter-Phänomene",gender:"der",hint:"(meist) der",words:[
   ["Regen","der","дождь"],["Schnee","der","снег"],["Wind","der","ветер"],["Sturm","der","буря"],
   ["Nebel","der","туман"],["Donner","der","гром"],["Blitz","der","молния"],["Frost","der","мороз"],["Tau","der","роса"]
  ]},
  {label:"Metalle/Elemente",gender:"das",hint:"(meist) das",words:[
   ["Gold","das","золото"],["Silber","das","серебро"],["Eisen","das","железо"],["Kupfer","das","медь"],
   ["Aluminium","das","алюминий"],["Blei","das","свинец"],["Zink","das","цинк"]
  ]},
  {label:"Bäume und Blumen",gender:"die",hint:"(meist) die",words:[
   ["Eiche","die","дуб"],["Birke","die","берёза"],["Tanne","die","ель"],["Buche","die","бук"],
   ["Rose","die","роза"],["Tulpe","die","тюльпан"],["Nelke","die","гвоздика"],["Lilie","die","лилия"]
  ]},
  {label:"Zahlen als Substantiv",gender:"die",hint:"immer die (die Eins, die Zwei …)",words:[
   ["Eins","die","единица"],["Zwei","die","двойка"],["Drei","die","тройка"],["Vier","die","четвёрка"],
   ["Fünf","die","пятёрка"],["Sechs","die","шестёрка"],["Sieben","die","семёрка"],["Acht","die","восьмёрка"],
   ["Neun","die","девятка"],["Zehn","die","десятка"]
  ]},
  {label:"Automarken",gender:"der",hint:"immer der (das Auto selbst ist die Ausnahme)",words:[
   ["Volkswagen","der","Фольксваген"],["Mercedes","der","Мерседес"],["BMW","der","БМВ"],
   ["Audi","der","Ауди"],["Porsche","der","Порше"],["Toyota","der","Тойота"]
  ]}
 ];
 SEMANTIC_GROUPS_RAW.forEach(g=>g.words.forEach(([word,article,meaning])=>{
  if(!existingWords.has(word)){DDD_WORDS.push([word,article,meaning]);existingWords.add(word)}
 }));
 /* Haeufigkeits-Rang aus einer offenen Untertitel-Frequenzliste (hermitdave/FrequencyWords,
    deu_subtitles 2018, CC-BY-SA) - niedrigerer Rang = haeufiger im gesprochenen Deutsch.
    Nicht gelistete Woerter (Eigennamen, seltene Fachbegriffe) bekommen ans Ende. */
 const WORD_FREQ_RANK={
  "Abend":253,
  "Absender":16348,
  "Acht":902,
  "Adresse":1449,
  "Agentur":5603,
  "Ahnung":397,
  "Aluminium":20190,
  "Angebot":1510,
  "Angst":266,
  "Anmeldung":18317,
  "Anrede":47138,
  "Anrufbeantworter":8503,
  "Ansage":11442,
  "Antrag":3023,
  "Antwort":941,
  "Anzeige":3495,
  "Apartment":4146,
  "Apfel":5227,
  "Apotheke":7609,
  "April":2993,
  "Arbeit":295,
  "Arzt":728,
  "Audi":24854,
  "Aufgabe":1413,
  "Auge":967,
  "August":3959,
  "Ausbildung":4056,
  "Ausländer":7530,
  "Aussage":2147,
  "Ausstellung":7172,
  "Ausweis":3248,
  "Auto":401,
  "BMW":13255,
  "Baby":370,
  "Babysitter":5692,
  "Bad":1827,
  "Bahn":4897,
  "Bahnhof":3750,
  "Balkon":7316,
  "Banane":9785,
  "Bank":1228,
  "Bauch":2383,
  "Baustelle":9110,
  "Beruf":2436,
  "Bett":553,
  "Bewerbung":11391,
  "Birne":8756,
  "Bitte":87,
  "Blei":9648,
  "Blitz":4307,
  "Blume":4645,
  "Bluse":9189,
  "Bohne":17719,
  "Brief":1086,
  "Briefmarke":20531,
  "Brille":2838,
  "Brot":2534,
  "Bruder":340,
  "Brötchen":8260,
  "Brücke":1655,
  "Buch":722,
  "Buche":20989,
  "Bus":1604,
  "Bäckerei":11354,
  "Büchlein":48631,
  "Büro":659,
  "Chef":1035,
  "Cognac":10179,
  "Computer":1230,
  "Creme":12473,
  "Dame":1050,
  "Datei":8129,
  "Datum":5266,
  "Dezember":5393,
  "Dienstag":3158,
  "Doktor":669,
  "Dokument":6779,
  "Donner":5825,
  "Donnerstag":3239,
  "Drei":257,
  "Drucker":15217,
  "Durchsage":8807,
  "Dusche":3225,
  "Ecke":1654,
  "Ei":2891,
  "Eiche":13670,
  "Einkauf":19965,
  "Einkaufszentrum":7758,
  "Einladung":2753,
  "Eins":392,
  "Eisen":6525,
  "Empfänger":11978,
  "Ende":385,
  "Entschuldigung":559,
  "Erfahrung":1768,
  "Erkältung":9393,
  "Essen":265,
  "Fahrer":2182,
  "Fahrkarte":10761,
  "Fahrrad":3639,
  "Familie":302,
  "Farbe":1873,
  "Februar":6444,
  "Fehler":642,
  "Fenster":979,
  "Fernseher":2588,
  "Fieber":3236,
  "Figur":3531,
  "Firma":1147,
  "Flasche":1617,
  "Fleisch":1581,
  "Flughafen":2170,
  "Flugzeug":1299,
  "Formular":10426,
  "Frage":355,
  "Frau":152,
  "Freiheit":1560,
  "Freitag":2096,
  "Fremdsprache":20498,
  "Freude":1432,
  "Freund":259,
  "Freundin":542,
  "Freundlichkeit":11593,
  "Freundschaft":2431,
  "Frost":6216,
  "Frühling":4986,
  "Frühstück":1632,
  "Fuß":1238,
  "Führung":3558,
  "Fünf":489,
  "Garage":3441,
  "Garten":1877,
  "Geburtstag":1191,
  "Gefühl":752,
  "Geld":192,
  "Geldbörse":16483,
  "Gelegenheit":1643,
  "Gemüse":4860,
  "Geschichte":495,
  "Geschirr":8357,
  "Geschäft":877,
  "Gespräch":1592,
  "Gesundheit":2966,
  "Gitarre":5010,
  "Glas":1388,
  "Glück":379,
  "Gold":1244,
  "Großvater":1779,
  "Grund":463,
  "Gruppe":1470,
  "Größe":2256,
  "Halle":6213,
  "Haltestelle":17740,
  "Hamburger":6999,
  "Hand":462,
  "Handy":898,
  "Haus":254,
  "Hausaufgabe":30983,
  "Heizung":9039,
  "Herbst":5803,
  "Herz":594,
  "Homepage":36316,
  "Hose":1796,
  "Hotel":936,
  "Hunger":1131,
  "Husten":5892,
  "Hähnchen":11477,
  "Häuschen":9644,
  "Idee":430,
  "Information":2769,
  "Instrument":8999,
  "Jacke":2449,
  "Jahr":464,
  "Januar":6147,
  "Journalistin":10755,
  "Jugendherberge":49800,
  "Juli":4000,
  "Juni":4579,
  "Kaffee":705,
  "Kalender":7533,
  "Kanne":15104,
  "Kantine":12787,
  "Karikatur":42877,
  "Karotte":20576,
  "Karriere":1967,
  "Karte":1207,
  "Kasse":5005,
  "Kassette":8634,
  "Katastrophe":3702,
  "Katze":1771,
  "Keller":1672,
  "Kellner":5359,
  "Kellnerin":6500,
  "Kennzeichen":6540,
  "Kerze":7058,
  "Kette":3570,
  "Kind":335,
  "Kino":2304,
  "Kirche":1184,
  "Kiste":2387,
  "Klasse":814,
  "Kleidung":2527,
  "Klimaanlage":8397,
  "Kneipe":7603,
  "Koffer":1883,
  "Kollege":3653,
  "Kollegin":6518,
  "Konfitüre":37883,
  "Konto":3658,
  "Kontrolle":1093,
  "Kopf":374,
  "Kopie":3611,
  "Kopierer":22469,
  "Korridor":11107,
  "Krankenhaus":810,
  "Krankenkasse":34378,
  "Krankenpfleger":27169,
  "Krankheit":2081,
  "Kreditkarte":5822,
  "Kreuzung":8329,
  "Krise":4551,
  "Kuchen":1867,
  "Kugelschreiber":19887,
  "Kultur":4424,
  "Kunde":3958,
  "Kundin":11895,
  "Kupfer":14849,
  "Kurve":7437,
  "Käse":2960,
  "Käufer":5878,
  "Köchin":8175,
  "Körper":791,
  "Küche":1340,
  "Kühlschrank":3319,
  "Kündigung":9607,
  "Künstler":2917,
  "Künstlerin":8672,
  "Küste":4070,
  "Lampe":4976,
  "Land":511,
  "Landschaft":8658,
  "Landung":6419,
  "Laster":4086,
  "Laune":3791,
  "Lautsprecher":5083,
  "Leben":134,
  "Lehrer":1744,
  "Lehrling":15419,
  "Leistung":4825,
  "Leitung":2722,
  "Lerner":38476,
  "Leser":11730,
  "Licht":769,
  "Liebe":187,
  "Liebling":912,
  "Lieferung":3897,
  "Lilie":29920,
  "Limonade":7664,
  "Linie":3276,
  "Lippe":13322,
  "Liste":1143,
  "Löffel":6235,
  "Lösung":1667,
  "Lüge":1645,
  "Mahnung":25218,
  "Mai":3698,
  "Maler":7168,
  "Mann":101,
  "Mannschaft":4540,
  "Marmelade":10188,
  "Maschine":1624,
  "Mechaniker":8103,
  "Medikament":6935,
  "Mehrheit":10047,
  "Meinung":871,
  "Meister":939,
  "Meldung":5667,
  "Menge":652,
  "Mensch":577,
  "Mercedes":8081,
  "Messe":6686,
  "Messer":1451,
  "Methode":4762,
  "Metropole":40067,
  "Metzger":11309,
  "Miete":3142,
  "Mieter":10128,
  "Milch":2027,
  "Minderheit":21615,
  "Mitarbeiter":3226,
  "Mitarbeiterin":15698,
  "Mittagessen":2489,
  "Mitte":2479,
  "Mittwoch":4088,
  "Mode":6277,
  "Monat":1026,
  "Monitor":9463,
  "Montag":2416,
  "Morgen":175,
  "Motor":2366,
  "Motorroller":38065,
  "Museum":3914,
  "Musiker":5498,
  "Musikerin":32863,
  "Mutter":196,
  "Muttersprache":31913,
  "Mädchen":250,
  "März":5623,
  "Möglichkeit":1296,
  "Müll":2475,
  "Mülltonne":14728,
  "Münze":5967,
  "Mütze":5433,
  "Nachbar":4595,
  "Nachfrage":8594,
  "Nachhilfe":15161,
  "Nachspeise":36550,
  "Nacht":218,
  "Name":439,
  "Nase":1225,
  "Natur":1812,
  "Nebel":4601,
  "Nelke":39385,
  "Neuigkeit":8606,
  "Neun":1414,
  "Nichte":4428,
  "Nichtraucher":26674,
  "Note":8128,
  "November":5323,
  "Obst":7234,
  "Oktober":4966,
  "Operation":1704,
  "Orange":6021,
  "Ordner":18488,
  "Ordnung":239,
  "Panne":11398,
  "Partner":1015,
  "Partnerin":5971,
  "Pass":647,
  "Passagier":10120,
  "Patientin":4425,
  "Pause":1669,
  "Pension":7162,
  "Pfanne":11590,
  "Pflanze":6908,
  "Pflaume":23593,
  "Pfleger":11844,
  "Pflegerin":20637,
  "Pille":5711,
  "Planung":11137,
  "Platz":613,
  "Plätzchen":9570,
  "Politiker":5015,
  "Politikerin":47934,
  "Polizei":405,
  "Polizistin":7176,
  "Porsche":10776,
  "Portion":10325,
  "Postkarte":13510,
  "Praktikantin":19116,
  "Praktikum":11295,
  "Praxis":4661,
  "Preis":1140,
  "Problem":309,
  "Professor":1223,
  "Projekt":2224,
  "Präsentation":9642,
  "Prüfung":3705,
  "Pullover":8529,
  "Puppe":3803,
  "Qualifikation":26533,
  "Quittung":8969,
  "Radfahrer":38729,
  "Raucher":19819,
  "Reaktion":3223,
  "Recherche":13289,
  "Rechner":16040,
  "Rechnung":2274,
  "Rede":615,
  "Regen":2162,
  "Reihe":1905,
  "Reihenfolge":9268,
  "Reinigung":7220,
  "Reise":1048,
  "Reiseführer":26207,
  "Reklame":17195,
  "Rente":5428,
  "Rentner":18003,
  "Reparatur":9916,
  "Reportage":20411,
  "Reporter":3724,
  "Reservierung":12230,
  "Restaurant":1809,
  "Rezept":4274,
  "Rezeption":11126,
  "Richter":1338,
  "Richtung":1116,
  "Rolle":1023,
  "Rose":1725,
  "Rum":989,
  "Runde":1772,
  "Sache":321,
  "Saft":4852,
  "Salat":4751,
  "Salbe":17524,
  "Samstag":2364,
  "Schalter":6326,
  "Schauspieler":2611,
  "Schauspielerin":4098,
  "Scheibe":6196,
  "Scheidung":2884,
  "Schere":6973,
  "Schlüssel":784,
  "Schmerz":1498,
  "Schmetterling":9101,
  "Schnaps":4793,
  "Schnee":2821,
  "Schrank":2745,
  "Schriftsteller":5047,
  "Schule":558,
  "Schwangerschaft":7100,
  "Schwierigkeit":23420,
  "Schüler":2249,
  "Sechs":656,
  "Seife":6303,
  "Seite":532,
  "Sekt":12694,
  "Sender":3864,
  "Sendung":2669,
  "September":4473,
  "Serie":3070,
  "Sicherheit":850,
  "Sieben":946,
  "Sieger":4868,
  "Siegerin":31070,
  "Silber":5644,
  "Situation":1350,
  "Socke":11110,
  "Sofa":4837,
  "Sommer":1780,
  "Sonne":1217,
  "Sonntag":2266,
  "Sorge":581,
  "Sozialarbeiter":19694,
  "Sozialarbeiterin":19655,
  "Spaß":516,
  "Speisekarte":12888,
  "Spezialistin":42147,
  "Spiel":537,
  "Spieler":3292,
  "Spielerin":41419,
  "Sportler":11368,
  "Sprache":1978,
  "Sprechstunde":23644,
  "Spritze":5483,
  "Spur":1422,
  "Stadt":368,
  "Station":2541,
  "Steckdose":28128,
  "Stecker":12176,
  "Stelle":700,
  "Stimme":847,
  "Stimmung":2912,
  "Stipendium":7856,
  "Strafe":2518,
  "Straße":731,
  "Strecke":4062,
  "Studentin":9049,
  "Studie":6864,
  "Studium":5820,
  "Stufe":4795,
  "Stuhl":2127,
  "Stunde":649,
  "Sturm":2631,
  "Störung":3199,
  "Summe":4574,
  "Supermarkt":6134,
  "Suppe":3170,
  "Szene":1991,
  "Sänger":8052,
  "Sängerin":8735,
  "Tabelle":31919,
  "Tablette":14138,
  "Tag":183,
  "Tankstelle":5950,
  "Tanne":44955,
  "Tante":1162,
  "Tasche":1126,
  "Tasse":3058,
  "Tastatur":19143,
  "Taste":16494,
  "Tatsache":2085,
  "Tau":13047,
  "Taxi":1594,
  "Technologie":3685,
  "Tee":1305,
  "Teilnahme":16833,
  "Teilnehmer":9697,
  "Teller":3594,
  "Temperatur":5583,
  "Termin":1934,
  "Terminkalender":16593,
  "Terrasse":9815,
  "Theorie":2551,
  "Therapie":3933,
  "Ticket":5084,
  "Tisch":925,
  "Toilette":2138,
  "Tomate":15839,
  "Torte":6099,
  "Tour":3177,
  "Touristin":32557,
  "Toyota":25883,
  "Tradition":4214,
  "Trainer":4180,
  "Trainerin":28985,
  "Treffen":414,
  "Trennung":5082,
  "Treppe":2671,
  "Träne":15189,
  "Tulpe":30607,
  "Täter":2597,
  "Täterin":45089,
  "Tätigkeit":16415,
  "Tür":400,
  "Tüte":5380,
  "Uhr":367,
  "Umfrage":19126,
  "Umgebung":3848,
  "Umleitung":31244,
  "Umweltverschmutzung":33844,
  "Unterhaltung":2711,
  "Unternehmer":15371,
  "Unterschrift":4414,
  "Unterstützung":2272,
  "Untersuchung":2396,
  "Urkunde":15441,
  "Urlaub":1734,
  "Ursache":3101,
  "Vase":9985,
  "Vater":177,
  "Verabredung":3301,
  "Veranstaltung":8665,
  "Verbindung":1114,
  "Verbrecher":3005,
  "Verbrecherin":27175,
  "Verkäufer":7434,
  "Verletzung":5588,
  "Verlierer":4552,
  "Verliererin":41510,
  "Vermieter":10646,
  "Vermieterin":20595,
  "Vermittlung":9645,
  "Versammlung":6285,
  "Versicherung":3709,
  "Verspätung":4520,
  "Vertrag":1945,
  "Vertreter":6458,
  "Vertreterin":39973,
  "Vertretung":15039,
  "Verwaltung":9345,
  "Vier":514,
  "Visitenkarte":13276,
  "Visum":14452,
  "Volkswagen":41956,
  "Voraussetzung":21618,
  "Vorbereitung":9073,
  "Vorstellung":2268,
  "Wahrheit":500,
  "Wanderung":23076,
  "Ware":3528,
  "Wasser":490,
  "Webseite":13982,
  "Wecker":8136,
  "Weg":128,
  "Wein":1247,
  "Werbung":4170,
  "Wetter":2507,
  "Wettervorhersage":35438,
  "Whisky":4559,
  "Wiederholung":14568,
  "Wiese":11170,
  "Wind":1598,
  "Winter":2555,
  "Wirkung":3929,
  "Wirtin":20289,
  "Wissenschaft":3100,
  "Wissenschaftler":3221,
  "Wissenschaftlerin":16346,
  "Woche":501,
  "Wochenende":1485,
  "Wodka":4785,
  "Wohnung":807,
  "Wolke":7396,
  "Wort":560,
  "Wunde":3275,
  "Wurst":8187,
  "Wäsche":3603,
  "Würstchen":5869,
  "Zahlung":12246,
  "Zahn":4885,
  "Zange":13527,
  "Zehn":645,
  "Zeichen":1337,
  "Zeichnung":8856,
  "Zeile":9169,
  "Zeit":136,
  "Zeitung":1586,
  "Zensur":25210,
  "Zentrum":4675,
  "Zeugin":5435,
  "Zigarette":3208,
  "Zimmer":512,
  "Zink":38015,
  "Zitrone":10204,
  "Zone":4017,
  "Zug":1071,
  "Zuhörer":15290,
  "Zuschauer":4485,
  "Zustimmung":6774,
  "Zwei":168,
  "der":9,
 };
 function wordFreqRank(word){const r=WORD_FREQ_RANK[word];return typeof r==="number"?r:999999}
 /* Kernregel: haeufige, alltagsrelevante Woerter zuerst - nicht nur in der
    "Alle Woerter"-Reihenfolge, sondern auch als Basis fuer jede Gruppen-Liste
    (buildGroups sortiert nichts neu, erbt also diese Reihenfolge). */
 DDD_WORDS.sort((a,b)=>wordFreqRank(a[0])-wordFreqRank(b[0]));

 function buildGroups(){
  const groups={},ungrouped=[];
  DDD_WORDS.forEach(entry=>{
   const rule=classifyGender(entry[0],entry[1]);
   if(rule){(groups[rule.label]=groups[rule.label]||{rule,words:[]}).words.push(entry)}
   else ungrouped.push(entry);
  });
  return{groups:Object.values(groups).sort((a,b)=>b.words.length-a.words.length),ungrouped};
 }
 const GENDER_GROUPS=buildGroups();
 const SEMANTIC_BY_WORD={};
 SEMANTIC_GROUPS_RAW.forEach(g=>g.words.forEach(([word])=>{SEMANTIC_BY_WORD[word]={label:g.label,hint:g.hint}}));
 /* Regel-Erklärung fürs Feedback nach einer Antwort: erst die stärkere
    Endungs-Regel versuchen, sonst die schwächere Bedeutungs-Regel. */
 function ruleExplanation(word,article){
  const suf=classifyGender(word,article);
  if(suf)return`Regel: Wörter auf „${suf.label}" – ${suf.hint}.`;
  const sem=SEMANTIC_BY_WORD[word];
  if(sem)return`Regel: ${sem.label} – ${sem.hint}.`;
  return null;
 }

 let deck=[],k=0,ok=0,answered=false,mode="drag",currentPool=DDD_WORDS,currentPoolLabel="";
 let pointerId=null,ghost=null,recognition=null;
 /* Kernregel: noch nie geübte Wörter zuerst, sortiert nach Häufigkeit (geerbt aus
    DDD_WORDS). So lernt man zuerst die häufigsten, noch unbekannten Wörter statt
    rein zufällig zwischen bekannten und unbekannten zu springen. */
 function prioritizedPool(pool){
  const records=(window.PR_SRS&&window.PR_SRS.allRecords)?window.PR_SRS.allRecords():{};
  const unseen=[],seen=[];
  pool.forEach(w=>{(records[`ddd:${w[0]}`]?seen:unseen).push(w)});
  return unseen.concat(seen);
 }
 function buildDeck(pool){
  currentPool=pool||currentPool;
  /* Nur aus den vordersten (häufigsten/unbekanntesten) Wörtern der aktuellen Liste
     ziehen, dann erst mischen - sonst würde das komplette Mischen die Priorisierung
     nach Häufigkeit wieder zunichtemachen. Bei kleinen Gruppen (Endungs-/Bedeutungs-
     Pools) ist das Fenster größer als die Gruppe, also wie vorher: ganze Gruppe mischen. */
  const windowSize=Math.max(ROUND_SIZE*3,ROUND_SIZE),pick=currentPool.slice(0,windowSize);
  deck=shuffleDdd(pick).slice(0,Math.min(ROUND_SIZE,pick.length));k=0;ok=0;
  if(window.PR_SRS&&window.PR_SRS.logEvent)window.PR_SRS.logEvent("ddd_round_start",{pool:currentPoolLabel||"alle"});
 }
 function speechSupported(){return typeof window!=="undefined"&&!!(window.SpeechRecognition||window.webkitSpeechRecognition)}
 function setModesDisabled(v){const a=$("dddModeDrag"),b=$("dddModeRecall");if(a)a.disabled=v;if(b)b.disabled=v}
 function paint(){
  answered=false;
  setModesDisabled(false);
  if(k>=deck.length){
   setModesDisabled(true);
   const n=deck.length,msg=ok===n?"Perfekt – die Artikel sitzen.":ok>=n*0.7?"Sehr gut. Schau dir die Fehler noch mal an.":"Übung macht den Meister. Noch eine Runde?";
   $("dddQuiz").innerHTML=`<p class="qz-end">${ok} von ${n} richtig</p><p class="qz-end-sub">${msg}</p><button type="button" class="qz-next" data-ddd="again">Nochmal</button>`;
   if(window.PR_SRS&&window.PR_SRS.logEvent)window.PR_SRS.logEvent("ddd_round_done",{ok,n});
   return;
  }
  const [word]=deck[k];
  const top=`<div class="qz-top"><span class="qz-n">Frage ${k+1} von ${deck.length}</span><span class="qz-bar"><i style="width:${k/deck.length*100}%"></i></span></div>`
   +(currentPoolLabel?`<p class="ddd-meta">${esc(currentPoolLabel)}</p>`:"");
  if(mode==="recall"){
   $("dddQuiz").innerHTML=top+`
    <div class="ddd-stage"><span class="ddd-tile" aria-hidden="true">${esc(word)}</span></div>
    <div class="ddd-recall">
     <p class="ddd-meta">Schreib oder sprich Artikel und Wort zusammen, z. B. „der Fehler".</p>
     <form class="ddd-recall-row" id="dddRecallForm">
      <label for="dddRecallInput" class="sr">Artikel und Wort</label>
      <input id="dddRecallInput" type="text" lang="de" autocomplete="off" autocapitalize="none" spellcheck="false" maxlength="40" placeholder="z. B. der Fehler">
      <button type="submit" class="draw">Prüfen</button>
     </form>
     ${speechSupported()?'<button type="button" class="ddd-mic" id="dddMic" aria-pressed="false">🎤 Artikel und Wort sprechen</button>':'<p class="ddd-meta">Sprechen geht in diesem Browser nicht. Schreib Artikel und Wort einfach.</p>'}
     <p class="ddd-meta" id="dddRecallHint" role="status"></p>
    </div>`;
   wireRecall();
  } else {
   $("dddQuiz").innerHTML=top+`
    <div class="ddd-stage"><button type="button" class="ddd-tile" id="dddTile">${esc(word)}</button></div>
    <div class="ddd-rooms" role="group" aria-label="Zieh das Wort auf seinen Artikel oder tipp den Artikel an">
     ${ROOMS.map(r=>`<button type="button" class="ddd-room" data-room="${r}">${r}</button>`).join("")}
    </div>`;
   wireDrag();
  }
 }
 function roomAt(x,y){const el=document.elementFromPoint(x,y);return el&&el.closest(".ddd-room")}
 function clearGhost(){if(ghost){ghost.remove();ghost=null}pointerId=null}
 function wireDrag(){
  const tile=$("dddTile");
  if(!tile)return;
  tile.addEventListener("pointerdown",e=>{
   if(e.button!==0||answered)return;
   pointerId=e.pointerId;
   try{tile.setPointerCapture(pointerId)}catch(_){/* ignore */}
   tile.classList.add("is-dragging");
   ghost=tile.cloneNode(true);
   ghost.removeAttribute("id");
   ghost.className="ddd-ghost";
   ghost.style.left=e.clientX+"px";ghost.style.top=e.clientY+"px";
   document.body.appendChild(ghost);
  });
  tile.addEventListener("pointermove",e=>{
   if(pointerId!==e.pointerId||!ghost)return;
   ghost.style.left=e.clientX+"px";ghost.style.top=e.clientY+"px";
   const room=roomAt(e.clientX,e.clientY);
   $("dddQuiz").querySelectorAll(".ddd-room").forEach(r=>r.classList.toggle("is-over",r===room));
  });
  function drop(e){
   if(pointerId!==e.pointerId)return;
   const room=roomAt(e.clientX,e.clientY);
   clearGhost();
   tile.classList.remove("is-dragging");
   $("dddQuiz").querySelectorAll(".ddd-room").forEach(r=>r.classList.remove("is-over"));
   if(room)answer(room.dataset.room);
  }
  tile.addEventListener("pointerup",drop);
  tile.addEventListener("pointercancel",()=>{clearGhost();tile.classList.remove("is-dragging")});
  $("dddQuiz").querySelectorAll(".ddd-room").forEach(r=>r.addEventListener("click",()=>{if(!answered)answer(r.dataset.room)}));
 }
 function normalizeAnswer(value,word){
  const v=(value||"").trim().toLocaleLowerCase("de-DE").replace(/[.!?,;:]+$/u,"").trim();
  const parts=v.split(/\s+/).filter(Boolean);
  if(parts.length<2)return{article:null,reason:"short"};
  const article=parts[0],rest=parts.slice(1).join(" ");
  if(!ROOMS.includes(article))return{article:null,reason:"short"};
  if(rest!==word.toLocaleLowerCase("de-DE"))return{article:null,reason:"word"};
  return{article,reason:null};
 }
 function submitRecall(value){
  if(answered)return;
  const [word]=deck[k];
  const{article,reason}=normalizeAnswer(value,word),hint=$("dddRecallHint");
  if(!article){
   if(hint)hint.textContent=reason==="word"?`Fast – schreib das Wort genauso wie oben: „${esc(word)}".`:`Schreib oder sag Artikel und Wort zusammen, z. B. „der Fehler".`;
   return;
  }
  if(hint)hint.textContent="";
  answer(article);
 }
 function stopMic(mic){
  mic=mic||$("dddMic");
  if(recognition){const r=recognition;recognition=null;r.onresult=null;r.onerror=null;r.onend=null;try{r.stop()}catch(_){/* already stopped */}}
  if(mic){mic.setAttribute("aria-pressed","false");mic.textContent="🎤 Artikel und Wort sprechen"}
 }
 function toggleMic(mic,input,hint){
  if(recognition){stopMic(mic);return}
  const Ctor=window.SpeechRecognition||window.webkitSpeechRecognition;
  let instance;
  try{instance=new Ctor()}catch(_){if(hint)hint.textContent="Spracherkennung ist gerade nicht verfügbar. Du kannst tippen.";return}
  recognition=instance;
  instance.lang="de-DE";instance.continuous=false;instance.interimResults=false;
  mic.setAttribute("aria-pressed","true");mic.textContent="⏹ Aufnahme abbrechen";
  if(hint)hint.textContent="Ich höre zu …";
  instance.onresult=e=>{const text=Array.from(e.results).map(r=>r[0].transcript).join(" ");input.value=text;stopMic(mic);submitRecall(text)};
  instance.onerror=e=>{
   stopMic(mic);
   const messages={"not-allowed":"Das Mikrofon ist nicht freigegeben. Erlaube den Zugriff oder tippe deine Antwort.","audio-capture":"Kein Mikrofon gefunden. Du kannst deine Antwort tippen.","no-speech":"Nichts gehört. Versuch es noch einmal oder tippe deine Antwort.",network:"Die Spracherkennung braucht eine Verbindung. Versuch es erneut oder tippe deine Antwort."};
   if(hint&&e.error!=="aborted")hint.textContent=messages[e.error]||"Spracherkennung fehlgeschlagen. Du kannst deine Antwort tippen.";
  };
  instance.onend=()=>stopMic(mic);
  try{instance.start()}catch(_){stopMic(mic);if(hint)hint.textContent="Das Mikrofon konnte nicht gestartet werden."}
 }
 function wireRecall(){
  const form=$("dddRecallForm"),input=$("dddRecallInput"),hint=$("dddRecallHint"),mic=$("dddMic");
  if(form)form.addEventListener("submit",e=>{e.preventDefault();submitRecall(input.value)});
  if(mic)mic.addEventListener("click",()=>toggleMic(mic,input,hint));
  if(input)input.focus();
 }
 function answer(room){
  if(answered)return;
  answered=true;
  setModesDisabled(true);
  stopMic();
  const [word,right,meaning]=deck[k],good=room===right;
  if(good)ok++;
  /* Regel 1 im Lernsystem-Regelwerk (DESIGN-NOTES.md): jede Antwort hier zählt
     genauso für die gemeinsame Hausaufgabe wie eine Antwort in "Wörter nach
     Themen" - window.PR_SRS kommt aus themen-woerter.js, falls vorhanden. */
  if(window.PR_SRS)window.PR_SRS.recordResult(`ddd:${word}`,good);
  if(mode==="drag"){
   $("dddTile").disabled=true;
   $("dddQuiz").querySelectorAll(".ddd-room").forEach(r=>{r.disabled=true;if(r.dataset.room===right)r.classList.add("ok");else if(r.dataset.room===room)r.classList.add("no");else r.classList.add("dim")});
  } else {
   const input=$("dddRecallInput"),mic=$("dddMic"),submitBtn=$("dddRecallForm")?.querySelector('button[type="submit"]');
   if(input)input.disabled=true;
   if(submitBtn)submitBtn.disabled=true;
   if(mic)mic.disabled=true;
  }
  const last=k===deck.length-1,rule=ruleExplanation(word,right);
  $("dddQuiz").insertAdjacentHTML("beforeend",`<p class="qz-fb"><b>${good?"Richtig!":"Nicht ganz."}</b> ${esc(right)} ${esc(word)} – ${esc(meaning)}</p>${rule?`<p class="ddd-meta">${esc(rule)}</p>`:""}<button type="button" class="qz-next" data-ddd="next">${last?"Ergebnis zeigen":"Weiter"}</button>`);
 }
 function setMode(next){
  if(mode===next||answered&&k<deck.length)return;
  mode=next;
  $("dddModeDrag").setAttribute("aria-pressed",mode==="drag"?"true":"false");
  $("dddModeRecall").setAttribute("aria-pressed",mode==="recall"?"true":"false");
  if(deck.length)paint();
 }
 function startPool(pool,label){
  currentPoolLabel=label||"";
  buildDeck(pool);
  $("dddQuizBlock").hidden=false;
  paint();
  $("dddQuizBlock").scrollIntoView({block:"nearest"});
 }
 /* Reale Zahlen je Niveau aus den Goethe-Wortlisten (A2/B1 jeweils nur die dort
    NEU hinzukommenden Substantive, nicht kumulativ) - fürs Theorie-Diagramm. */
 const LEVEL_STATS={a1:{total:305,withRule:46+43+1},a2:{total:255,withRule:41+45+2},b1:{total:514,withRule:170+86+3}};
 const LEVEL_LABELS={a1:"A1",a2:"A2",b1:"B1"};
 function wordLevel(word){return LEVEL_BY_WORD[word]||null}
 let praxisLevel="alle",praxisMode="alle";
 function chartRow(label,n,max,dim){
  return `<div class="ddd-chart-row${dim?" is-dim":""}">
    <span class="ddd-chart-label">${esc(label)}</span>
    <span class="ddd-chart-track"><span class="ddd-chart-bar" style="width:${Math.max(2,n/max*100)}%"></span></span>
    <span class="ddd-chart-n">${n}</span>
   </div>`;
 }
 /* Einstieg: Praxis (Training) oder Theorie (Zahlen/Regeln) - zwei getrennte Blöcke
    statt alles auf einem Bildschirm. */
 function renderModeChooser(){
  $("dddQuizBlock").hidden=false;
  $("dddQuiz").innerHTML=`
   <button type="button" class="thm-day" data-mode="praxis">
    <span class="thm-topic-thumb">🎯</span>
    <span class="v-txt"><span class="v-title">Praxis</span><span class="v-src">Üben - alle Wörter, nach Endung oder nach Bedeutung, nach Niveau filterbar</span></span>
   </button>
   <button type="button" class="thm-day" data-mode="theorie">
    <span class="thm-topic-thumb">📊</span>
    <span class="v-txt"><span class="v-title">Theorie</span><span class="v-src">Zahlen und Regeln je Niveau (A1/A2/B1)</span></span>
   </button>
  `;
  $("dddQuiz").querySelector('[data-mode="praxis"]').addEventListener("click",()=>{praxisLevel="alle";praxisMode="alle";renderPraxis()});
  $("dddQuiz").querySelector('[data-mode="theorie"]').addEventListener("click",renderTheorie);
  $("dddQuizBlock").scrollIntoView({block:"nearest"});
 }
 /* Praxis: zwei Filter (Niveau, Gruppierung) - die alten 195 Alltagswörter und die
    67 Bedeutungswörter haben kein Goethe-Niveau, zählen also nur bei "Alle". */
 function renderPraxis(){
  $("dddQuizBlock").hidden=false;
  const levelBtn=(key,label)=>`<button type="button" class="thm-dir-btn${praxisLevel===key?" is-active":""}" data-level="${key}">${esc(label)}</button>`;
  const modeBtn=(key,label)=>`<button type="button" class="thm-dir-btn${praxisMode===key?" is-active":""}" data-mode="${key}">${esc(label)}</button>`;
  const inLevel=word=>praxisLevel==="alle"||wordLevel(word)===praxisLevel;
  let body="";
  if(praxisMode==="alle"){
   const pool=DDD_WORDS.filter(w=>inLevel(w[0]));
   body=`<button type="button" class="thm-day" data-pool="pool">
     <span class="thm-day-dot">${pool.length}</span>
     <span class="v-txt"><span class="v-title">Los geht's</span><span class="v-src">Häufige, unbekannte Wörter zuerst</span></span>
    </button>`;
   window.__dddPool=prioritizedPool(pool);
  } else {
   const source=praxisMode==="endung"?GENDER_GROUPS.groups.map(g=>({key:`end:${g.rule.label}`,label:g.rule.label,sub:`${g.rule.gender} – ${g.rule.hint}`,gender:g.rule.gender,words:g.words})):
    SEMANTIC_GROUPS_RAW.map(g=>({key:`sem:${g.label}`,label:g.label,sub:`${g.gender} – ${g.hint}`,gender:g.gender,words:g.words}));
   /* Erst nach Geschlecht sortieren (der/die/das als eigene Abschnitte), erst
      innerhalb davon nach Wortanzahl - sonst sieht man das Muster nicht, dass
      bestimmte Endungen/Bedeutungen fast immer zu einem Geschlecht gehören. */
   const cardFor=g=>{
    const filtered=g.words.filter(w=>inLevel(w[0]));
    if(!filtered.length)return null;
    return{n:filtered.length,html:`<button type="button" class="ddd-rule-card" data-pool="${esc(g.key)}">
      <span class="ddd-rule-n">${filtered.length} Wörter</span>
      <span class="ddd-rule-suf">${esc(g.label)}</span>
      <span class="ddd-rule-hint">${esc(g.sub)}</span>
     </button>`};
   };
   const sections=["der","die","das"].map(gender=>{
    const cards=source.filter(g=>g.gender===gender).map(cardFor).filter(Boolean).sort((a,b)=>b.n-a.n);
    if(!cards.length)return"";
    return `<p class="ddd-gender-head" data-gender="${gender}"><span class="ddd-gender-dot"></span>${gender}</p>
     <div class="ddd-rule-grid">${cards.map(c=>c.html).join("")}</div>`;
   }).join("");
   body=sections||`<p class="ddd-meta">Keine Wörter für diese Kombination - anderes Niveau wählen.</p>`;
   window.__dddFilteredGroups=source.map(g=>({...g,words:g.words.filter(w=>inLevel(w[0]))}));
  }
  $("dddQuiz").innerHTML=`
   <p class="ddd-meta"><b>Niveau</b></p>
   <div class="thm-dir-switch">${levelBtn("alle","Alle")}${levelBtn("a1","A1")}${levelBtn("a2","A2")}${levelBtn("b1","B1")}</div>
   <p class="ddd-meta" style="margin-top:12px"><b>Gruppierung</b></p>
   <div class="thm-dir-switch">${modeBtn("alle","Alle Wörter")}${modeBtn("endung","Nach Endung")}${modeBtn("bedeutung","Nach Bedeutung")}</div>
   <div style="margin-top:16px">${body}</div>
  `;
  $("dddQuiz").querySelectorAll("[data-level]").forEach(b=>b.addEventListener("click",()=>{praxisLevel=b.dataset.level;renderPraxis()}));
  $("dddQuiz").querySelectorAll("[data-mode]").forEach(b=>b.addEventListener("click",()=>{praxisMode=b.dataset.mode;renderPraxis()}));
  const poolBtn=$("dddQuiz").querySelector('[data-pool="pool"]');
  if(poolBtn)poolBtn.addEventListener("click",()=>startPool(window.__dddPool,praxisLevel==="alle"?"":`Niveau ${LEVEL_LABELS[praxisLevel]}`));
  $("dddQuiz").querySelectorAll('[data-pool]:not([data-pool="pool"])').forEach(b=>b.addEventListener("click",()=>{
   const g=(window.__dddFilteredGroups||[]).find(g=>g.key===b.dataset.pool);
   if(g)startPool(g.words,`${g.label}: ${g.sub}.`);
  }));
  $("dddQuizBlock").scrollIntoView({block:"nearest"});
 }
 /* Theorie: drei Diagramme (A1/A2/B1) statt eines gemeinsamen - zeigt, dass die
    Regel-Quote je Niveau unterschiedlich ist (B1 z. B. doppelt so hoch wie A1/A2,
    wegen vieler abstrakter -ung/-heit/-tion-Wörter dort). */
 function renderTheorie(){
  $("dddQuizBlock").hidden=false;
  const levelCharts=["a1","a2","b1"].map(lvl=>{
   const s=LEVEL_STATS[lvl],pct=Math.round(s.withRule/s.total*100);
   return `<div class="ddd-word-card">
     <b>${LEVEL_LABELS[lvl]}</b> – ${s.total} Substantive, ${s.withRule} mit Regel (${pct}%)
     <div class="ddd-chart">
      ${chartRow("mit Regel",s.withRule,s.total,false)}
      ${chartRow("ohne Regel",s.total-s.withRule,s.total,true)}
     </div>
    </div>`;
  }).join("");
  const endungList=GENDER_GROUPS.groups.map(g=>`<li class="thm-chip ddd-theorie-chip"><span class="thm-chip-txt"><b>-${g.rule.label.replace('-','')}</b> – ${esc(g.rule.gender)}, ${esc(g.rule.hint)} (${g.words.length} Wörter)</span></li>`).join("");
  const semList=SEMANTIC_GROUPS_RAW.map(g=>`<li class="thm-chip ddd-theorie-chip"><span class="thm-chip-txt"><b>${esc(g.label)}</b> – ${esc(g.gender)}, ${esc(g.hint)} (${g.words.length} Wörter)</span></li>`).join("");
  $("dddQuiz").innerHTML=`
   <p class="ddd-meta"><b>Regel-Quote je Niveau</b> (von den Substantiven, die Goethe-Institut für dieses Niveau listet):</p>
   ${levelCharts}
   <p class="ddd-meta" style="margin-top:16px"><b>Regeln nach Endung</b> (stärkster Hinweis):</p>
   <ul class="thm-chips">${endungList}</ul>
   <p class="ddd-meta" style="margin-top:16px"><b>Regeln nach Bedeutung</b> (schwächerer, aber echter zweiter Hinweis):</p>
   <ul class="thm-chips">${semList}</ul>
   <p class="ddd-meta" style="margin-top:16px"><b>Aus der Forschung (Fedden, Guzmán Naranjo & Corbett 2025, Language):</b></p>
   <ul class="thm-chips">
    <li class="thm-chip"><span class="thm-chip-txt">Ein Boosting-Tree-Modell auf 30.576 Substantiven sagt den Artikel zu 96% richtig voraus - aus einer Kombination von Lautform, Morphologie und Bedeutung.</span></li>
    <li class="thm-chip"><span class="thm-chip-txt">Von diesen drei schlägt die <b>Lautform (Phonologie)</b> allein am stärksten aus - wichtiger als Bedeutung oder Wortbildung.</span></li>
    <li class="thm-chip"><span class="thm-chip-txt">Konkretes Beispiel: 93% der einsilbigen Wörter, die mit <b>kn-</b> beginnen, sind der (der Knopf, der Knochen) - einzige Ausnahme: das Knie.</span></li>
    <li class="thm-chip"><span class="thm-chip-txt">Einsilbige Wörter sind insgesamt zu 64% der - eine schwache, aber echte Tendenz.</span></li>
   </ul>
  `;
  $("dddQuizBlock").scrollIntoView({block:"nearest"});
 }
 async function init(){
  /* Admin-Gate wie bei "Wörter nach Themen" (window.PR_SRS kommt aus
     themen-woerter.js) - fail-closed: ohne diese Prüfung bleibt die Übung
     gesperrt, statt standardmäßig offen zu sein. */
  const unlocked=window.PR_SRS&&typeof window.PR_SRS.isAdminUnlocked==="function"?await window.PR_SRS.isAdminUnlocked():false;
  if(!unlocked)return;
  const locked=$("dddLocked"),entry=$("dddEntry");
  if(locked)locked.hidden=true;
  if(entry)entry.hidden=false;
  $("dddStart").addEventListener("click",renderModeChooser);
  $("dddModeDrag").addEventListener("click",()=>setMode("drag"));
  $("dddModeRecall").addEventListener("click",()=>setMode("recall"));
  $("dddQuiz").addEventListener("click",e=>{
   const b=e.target.closest("button[data-ddd]");if(!b)return;
   if(b.dataset.ddd==="again"){startPool(currentPool,currentPoolLabel);return}
   if(b.dataset.ddd==="next"){k++;paint();return}
  });
 }
 if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();
