const points = [
  {
    text: "To proces zacieśniania się powiązań gospodarczych, politycznych, społecznych i kulturowych między państwami oraz społeczeństwami na całym świecie. Dzięki rozwojowi transportu, internetu i nowoczesnych technologii odległe miejsca stały się znacznie bardziej dostępne. Świat określa się mianem „globalnej wioski”, ponieważ wydarzenia w jednym kraju mogą szybko wpływać na życie ludzi w innych częściach świata."
  },
  {
    text: "Globalizacja obejmuje pięć głównych płaszczyzn:\n1. Gospodarcza – rozwój handlu międzynarodowego, przepływ kapitału, towarów i usług.\n2. Kulturowa – rozpowszechnianie filmów, muzyki, mody, zwyczajów i języków.\n3. Polityczna – współpraca państw i organizacji międzynarodowych, np. ONZ i Unii Europejskiej.\n4. Technologiczna i informacyjna – rozwój internetu, komunikacji i szybki przepływ informacji.\n5. Społeczna – migracje, turystyka, wymiana doświadczeń i nawiązywanie kontaktów między ludźmi z różnych krajów."
  },
  {
    text: "Jednym z głównych motorów globalizacji są Korporacje Transnarodowe, np. Apple, Nestlé, Toyota i Nike. Mają one siedziby w określonych krajach, ale prowadzą działalność gospodarczą w wielu państwach, posiadając tam fabryki, biura i sklepy. Dzięki nim rozwija się handel międzynarodowy, powstają miejsca pracy, a technologie i kapitał przepływają między krajami. Największe korporacje osiągają przychody liczone w setkach miliardów dolarów i mają ogromny wpływ na światową gospodarkę."
  },
  {
    text: "Smartfon to jeden z najlepszych przykładów globalizacji. Jego projekt może powstawać w USA, kobalt wykorzystywany do produkcji baterii jest wydobywany m.in. w Demokratycznej Republice Konga, a lit pozyskuje się m.in. w Chile. Zaawansowane procesory produkuje się na Tajwanie, a wyświetlacze m.in. w Korei Południowej. Montaż urządzeń odbywa się m.in. w Chinach i Indiach. Poszczególne części pokonują tysiące kilometrów, zanim gotowy telefon trafi do sklepów na całym świecie. Jest to przykład międzynarodowego łańcucha dostaw."
  },
  {
    text: "Zwykłe spodnie są przykładem międzynarodowego podziału pracy, czyli rozdzielania poszczególnych etapów produkcji między różne kraje. Bawełna może być uprawiana w Indiach lub USA, przędza produkowana w kolejnym państwie, materiał tkany i barwiony w innym, a szycie odbywa się np. w Bangladeszu ze względu na niższe koszty pracy. Gotowe spodnie są następnie transportowane do sklepów na całym świecie. Dzięki temu przedsiębiorstwa mogą korzystać z zasobów i specjalizacji różnych państw."
  },
  {
    text: "Globalizacja nie oznacza, że wszędzie musi być identycznie. Glokalizacja polega na dostosowywaniu globalnych produktów i usług do lokalnej kultury, tradycji oraz gustów konsumentów. Przykładowo w Polsce McDonald's oferuje sezonowego Burgera Drwala, na Filipinach można spotkać McSpaghetti, w Indiach popularne są dania wegetariańskie, np. McSpicy Paneer, a w Japonii dostępne są burgery z sosem teriyaki. Pokazuje to, że globalne marki uwzględniają lokalne różnice kulturowe."
  },
  {
    text: "Globalizacja produkcji może prowadzić do wyzysku pracowników i łamania praw człowieka. Firmy często przenoszą produkcję do krajów, w których koszty pracy są niższe. Symbolem negatywnych skutków takiego zjawiska jest katastrofa budowlana w Rana Plaza w Bangladeszu w 2013 roku. Zawalił się tam ośmiopiętrowy budynek, w którym działały fabryki odzieżowe produkujące ubrania dla znanych marek. Zginęło ponad 1100 osób, a tysiące zostały ranne. Wydarzenie to zwróciło uwagę świata na warunki pracy w przemyśle odzieżowym."
  },
  {
    text: "Produkcja i transport milionów ton towarów na całym świecie przyczyniają się do emisji gazów cieplarnianych. Transport lotniczy ma szczególnie dużą emisję CO2 w przeliczeniu na tonokilometr, natomiast transport morski przewozi ogromne ilości ładunków i również wpływa na środowisko. Dodatkowo globalny konsumpcjonizm napędza nadprodukcję odpadów. Przykładem są ogromne składowiska zużytej i niesprzedanej odzieży na pustyni Atakama w Chile. Jednym ze sposobów mierzenia wpływu człowieka i produktów na klimat jest ślad węglowy."
  },
  {
    text: "Homogenizacja kultury oznacza upodabnianie się stylu życia, zwyczajów i wzorców konsumpcji w różnych częściach świata. Przykładem jest amerykanizacja i westernizacja, przez które mieszkańcy Warszawy, Tokio czy São Paulo mogą oglądać te same seriale, nosić podobne marki ubrań i korzystać z tych samych platform internetowych. Może to prowadzić do osłabienia lokalnych tradycji, języków i zwyczajów. Z drugiej strony globalizacja umożliwia również rozpowszechnianie lokalnych kultur, kuchni i tradycji na całym świecie."
  },
  {
    text: "Globalizacja przynosi zarówno korzyści, jak i zagrożenia. Do jej najważniejszych zalet należą rozwój handlu międzynarodowego, łatwiejszy dostęp do produktów, powstawanie nowych miejsc pracy, transfer technologii, rozwój turystyki i szybszy przepływ informacji. Do wad zaliczamy natomiast wyzysk pracowników, nierówności gospodarcze, zanieczyszczenie środowiska, nadmierną konsumpcję i osłabianie niektórych lokalnych tradycji. Globalizacja sprawia, że państwa i społeczeństwa są coraz bardziej od siebie zależne, dlatego decyzje podejmowane w jednym miejscu mogą mieć konsekwencje na całym świecie."
  }
];

const box = document.getElementById("infoBox");
const title = document.getElementById("infoTitle");
const text = document.getElementById("infoText");

function showPoint(index) {
  if (title) {
    title.textContent = document.querySelectorAll("button")[index]?.textContent || "";
  }
  text.textContent = points[index].text;

  box.classList.remove("show");
  void box.offsetWidth;
  box.classList.add("show");
}
