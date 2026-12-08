/* Extra lessons for Pondtalk: 10 units of 3 lessons, added after the first 9.
   Every word row is [picture, en, es, fr, de, it, pt, ja], and each language is [word, explanation].
   Each lesson also has one sentence in the same language order.
   Only ADD at the end: saved progress remembers lessons by their number. */

const LANGS = ["en", "es", "fr", "de", "it", "pt", "ja"];

// Pictures for the first 20 words, used when you practise a language you already know.
export const BASE_PICTURES = ["🐱", "🐶", "💧", "🍞", "👩", "👨", "🤝", "🏠", "🌅", "😴", "🙏", "🥺", "🙋", "👉", "🙂❓", "🍽️", "🍎", "🥛", "🥤", "🧒"];

export const MORE_UNITS = [
{ title: "Animal Friends", lessons: [
{ title: "On the Farm",
  story: ["CH.10 THE FARM GATE", "Leap hops past the pond into a farm full of animals.", "So many new friends!"],
  words: [
    ["🐦", ["the bird", "A baby bird is called a “chick”."], ["el pájaro", "Masculine, so “el”. The j sounds like a strong h."], ["l'oiseau", "“l’” goes before a vowel. It sounds like “wah-zo”."], ["der Vogel", "Masculine, so “der”. Here V sounds like f."], ["l'uccello", "“l’” goes before a vowel. “cce” sounds like a long “che”."], ["o pássaro", "Masculine, so “o”. Stress the first part: PAS-sa-ro."], ["tori", "Also used for chicken meat: “toriniku”."]],
    ["🐟", ["the fish", "One fish, two fish: the word usually doesn’t change."], ["el pez", "A live fish is “pez”. Fish as food is “pescado”."], ["le poisson", "Double s sounds like s. “poison”, with one s, means poison."], ["der Fisch", "Masculine, so “der”. “sch” sounds like “sh”."], ["il pesce", "“sce” sounds like “she”."], ["o peixe", "Here “x” sounds like “sh”."], ["sakana", "Works for a fish in water or on a plate."]],
    ["🐴", ["the horse", "A young horse is a “foal”."], ["el caballo", "“ll” sounds like y in most places."], ["le cheval", "More than one is “les chevaux”."], ["das Pferd", "Neuter, so “das”. Say the P and the f together."], ["il cavallo", "Hold the double ll a little longer."], ["o cavalo", "Only one l in Portuguese."], ["uma", "The u sounds like “oo”: “oo-ma”."]],
    ["🐮", ["the cow", "Many cows together are called “cattle”."], ["la vaca", "Feminine, so “la”. The v sounds almost like b."], ["la vache", "Feminine, so “la”. “ch” sounds like “sh”."], ["die Kuh", "Feminine, so “die”. The h just makes the u long."], ["la mucca", "Feminine, so “la”. Hold the double cc."], ["a vaca", "Feminine, so “a”. Spelled the same as in Spanish."], ["ushi", "The same animal is “gyuu” in “gyuunyuu” (milk)."]],
  ],
  sentence: [["I see a horse", "Who (I), the action (see), then what you see."], ["yo veo un caballo", "“veo” means “I see”, from “ver”."], ["je vois un cheval", "“vois” means “I see”, from “voir”."], ["ich sehe ein Pferd", "“ein” goes with the neuter word “Pferd”."], ["io vedo un cavallo", "“vedo” means “I see”, from “vedere”."], ["eu vejo um cavalo", "“vejo” means “I see”, from “ver”."], ["watashi wa uma wo mimasu", "“wo” marks what you see, and the verb comes last."]] },
{ title: "Small & Big",
  story: ["CH.11 BIG AND SMALL", "Behind the barn Leap meets animals of every size, from a tiny mouse to a huge bear.", "Size matters. Mostly to the bear."],
  words: [
    ["🐷", ["the pig", "The meat of a pig is called “pork”."], ["el cerdo", "Some countries say “el puerco” or “el chancho”."], ["le cochon", "“on” is a nasal sound. The meat is “le porc”."], ["das Schwein", "Neuter, so “das”. “Schwein haben” means to be lucky."], ["il maiale", "Say all the vowels: ma-IA-le."], ["o porco", "The same word is used for the meat."], ["buta", "Pork is “butaniku”, pig meat."]],
    ["🐰", ["the rabbit", "A young rabbit is often called a “bunny”."], ["el conejo", "The j sounds like a strong h."], ["le lapin", "The final “in” is nasal."], ["das Kaninchen", "“-chen” means small, and those words are always neuter."], ["il coniglio", "“gli” sounds like the “lli” in “million”."], ["o coelho", "“lh” sounds like the “lli” in “million”."], ["usagi", "Say “oo-sa-gi”, with a hard g."]],
    ["🐭", ["the mouse", "The plural is irregular: one mouse, two mice."], ["el ratón", "In Spain it also means a computer mouse."], ["la souris", "Feminine. The final s is silent."], ["die Maus", "Feminine, so “die”. “au” sounds like “ow”."], ["il topo", "A computer mouse is just “il mouse”."], ["o rato", "In Brazil, an r at the start sounds like h."], ["nezumi", "Covers both mice and rats."]],
    ["🐻", ["the bear", "“bear” can also mean to carry or put up with."], ["el oso", "A female bear is “la osa”."], ["l'ours", "Here the final s is said: “oors”."], ["der Bär", "ä sounds like the e in “bed”, held long."], ["l'orso", "“l’” goes before a vowel."], ["o urso", "A female bear is “a ursa”."], ["kuma", "The mascot Kumamon is a bear."]],
  ],
  sentence: [["the rabbit is small", "Who, then “is”, then the describing word."], ["el conejo es pequeño", "“pequeño” matches the masculine “conejo”."], ["le lapin est petit", "“petit” is the masculine form."], ["das Kaninchen ist klein", "After “ist” the describing word takes no ending."], ["il coniglio è piccolo", "“è” with an accent means “is”."], ["o coelho é pequeno", "“é” means “is”. Without the accent, “e” means “and”."], ["usagi wa chiisai desu", "The describing word comes before “desu”."]] },
{ title: "Wild Animals",
  story: ["CH.12 INTO THE WILD", "A path leads to the zoo, where a lion yawns and a monkey grabs at Leap. Another frog waves hello!", "Wait, a cousin!"],
  words: [
    ["🦁", ["the lion", "A female lion is a “lioness”."], ["el león", "A female lion is “la leona”."], ["le lion", "The final “on” is nasal."], ["der Löwe", "ö is like saying “e” with round lips."], ["il leone", "Say each vowel: le-O-ne."], ["o leão", "“ão” is a nasal sound."], ["raion", "Borrowed from the English “lion”."]],
    ["🐘", ["the elephant", "It starts with a vowel sound: “an elephant”."], ["el elefante", "Spanish writes f where English writes “ph”."], ["l'éléphant", "“l’” goes before a vowel. The final t is silent."], ["der Elefant", "Masculine, so “der”. Stress the end."], ["l'elefante", "“l’” goes before a vowel."], ["o elefante", "Spelled as in Spanish, with “o” for “the”."], ["zou", "A long o: “zoh”."]],
    ["🐒", ["the monkey", "An “ape” is a bigger kind with no tail."], ["el mono", "In Spain “mono” can also mean “cute”."], ["le singe", "“in” is nasal and “ge” sounds like the s in “measure”."], ["der Affe", "Masculine, so “der”. Short a."], ["la scimmia", "Feminine. “sci” sounds like “she”."], ["o macaco", "“macaco” is also a car jack."], ["saru", "The r is a light tap of the tongue."]],
    ["🐸", ["the frog", "In English, frogs say “ribbit”."], ["la rana", "Feminine, so “la”. Roll the r at the start."], ["la grenouille", "“ouille” sounds like “oo-ee”."], ["der Frosch", "Masculine, so “der”. “sch” sounds like “sh”."], ["la rana", "Feminine, the same as in Spanish."], ["o sapo", "Used for toads too. A small frog can be “a rã”."], ["kaeru", "“kaeru” also means “to go home”."]],
  ],
  sentence: [["the lion drinks water", "After he, she or it the verb adds -s."], ["el león bebe agua", "“bebe” is the form for he, she or it."], ["le lion boit de l'eau", "French needs “de” before an amount of water."], ["der Löwe trinkt Wasser", "“trinkt” is the form for he, she or it."], ["il leone beve acqua", "“beve” is the form for he, she or it."], ["o leão bebe água", "“bebe” is the form for he, she or it."], ["raion wa mizu wo nomimasu", "“wo” marks what is drunk, and the verb goes last."]] },
] },
{ title: "Fruit & Veg", lessons: [
{ title: "Sweet Fruit",
  story: ["CH.13 FRUIT STAND", "The fruit seller piles up bananas, oranges, grapes and strawberries.", "My tummy says yes!"],
  words: [
    ["🍌", ["the banana", "Stress the middle: ba-NA-na."], ["el plátano", "In many countries it is “la banana”."], ["la banane", "Feminine, so “la”. The final e is silent."], ["die Banane", "Feminine, so “die”. The final e is said."], ["la banana", "Feminine, so “la”."], ["a banana", "The same word as English, with “a” for “the”."], ["banana", "Borrowed from English, with even beats: ba-na-na."]],
    ["🍊", ["the orange", "Names both the fruit and the colour."], ["la naranja", "Also the name of the colour orange."], ["l'orange", "Feminine, with “l’” before the vowel."], ["die Orange", "Said the French way. Also called “Apfelsine”."], ["l'arancia", "The fruit is “arancia”; the colour is “arancione”."], ["a laranja", "It starts with l, unlike in Spanish."], ["orenji", "Borrowed from English. A mandarin is “mikan”."]],
    ["🍇", ["the grapes", "Usually plural, because they grow in bunches."], ["las uvas", "Plural, so “las”. One grape is “la uva”."], ["le raisin", "French uses the singular. A dried one is “raisin sec”."], ["die Trauben", "Plural, so “die”. One is “die Traube”."], ["l'uva", "Italian uses the singular for grapes in general."], ["as uvas", "Plural, so “as”. One grape is “a uva”."], ["budou", "It ends with a long o."]],
    ["🍓", ["the strawberry", "“straw” + “berry”. The plural is “strawberries”."], ["la fresa", "In Argentina people say “la frutilla”."], ["la fraise", "“ai” sounds like the e in “bed”."], ["die Erdbeere", "Literally “earth berry”."], ["la fragola", "Stress the start: FRA-go-la."], ["o morango", "Masculine in Portuguese, so “o”."], ["ichigo", "Three even beats: i-chi-go."]],
  ],
  sentence: [["I eat a banana", "Who (I), the action (eat), then the thing."], ["yo como un plátano", "“como” means “I eat”."], ["je mange une banane", "“une” is “a” for feminine words."], ["ich esse eine Banane", "“eine” is “a” for feminine words."], ["io mangio una banana", "“una” is “a” for feminine words."], ["eu como uma banana", "“uma” is “a” for feminine words."], ["watashi wa banana wo tabemasu", "Literally “I banana eat”."]] },
{ title: "Juicy Picks",
  story: ["CH.14 HOT AFTERNOON", "It is hot, so Leap hunts for something juicy in the shade.", "That watermelon is bigger than me!"],
  words: [
    ["🍋", ["the lemon", "“lemonade” is the drink made from it."], ["el limón", "In some countries “limón” is also a lime."], ["le citron", "French says “citron”, not “limon”."], ["die Zitrone", "Z sounds like “ts”."], ["il limone", "Say the final e: li-MO-ne."], ["o limão", "In Brazil this usually means a green lime."], ["remon", "The English l becomes a Japanese r."]],
    ["🍉", ["the watermelon", "“water” + “melon”: it is mostly water."], ["la sandía", "The accent puts the stress on the i."], ["la pastèque", "Feminine, so “la”."], ["die Wassermelone", "German joins words: “Wasser” + “Melone”."], ["l'anguria", "Some regions say “il cocomero”."], ["a melancia", "Feminine, so “a”. Stress the i."], ["suika", "Written with the characters for “west melon”."]],
    ["🍍", ["the pineapple", "It is neither a pine nor an apple."], ["la piña", "ñ sounds like “ny”."], ["l'ananas", "The final s is often silent."], ["die Ananas", "Feminine, so “die”."], ["l'ananas", "“l’” goes before a vowel."], ["o abacaxi", "“x” sounds like “sh”."], ["painappuru", "From the English “pineapple”."]],
    ["🍑", ["the peach", "“peachy” can mean “just fine”."], ["el melocotón", "Latin America says “el durazno”."], ["la pêche", "The same word also means “fishing”."], ["der Pfirsich", "It starts with “pf” and ends with a soft hiss."], ["la pesca", "Spelled like the word for “fishing”."], ["o pêssego", "The accent shows the stress is on the first part."], ["momo", "A folk hero is Momotarou, the peach boy."]],
  ],
  sentence: [["the watermelon is big", "The thing, then “is”, then the describing word."], ["la sandía es grande", "“grande” is the same for masculine and feminine."], ["la pastèque est grande", "“grande” gets an e to match the feminine word."], ["die Wassermelone ist groß", "ß sounds like a sharp s."], ["l'anguria è grande", "“è” with an accent means “is”."], ["a melancia é grande", "“grande” is the same for masculine and feminine."], ["suika wa ookii desu", "“ookii” has a long o and a long i."]] },
{ title: "Vegetables",
  story: ["CH.15 VEGGIE GARDEN", "A gardener lets Leap pick vegetables. A rabbit is already there, munching.", "Hey, save me one!"],
  words: [
    ["🥕", ["the carrot", "It starts with a k sound."], ["la zanahoria", "The h is silent."], ["la carotte", "Feminine. The final e is silent."], ["die Karotte", "Also called “die Möhre”."], ["la carota", "Only one t in Italian."], ["a cenoura", "“ce” sounds like “se”."], ["ninjin", "Each n counts as its own beat: ni-n-ji-n."]],
    ["🥔", ["the potato", "The plural adds -es: “potatoes”."], ["la patata", "Latin America says “la papa”."], ["la pomme de terre", "Literally “apple of the earth”."], ["die Kartoffel", "Stress the middle: kar-TOF-fel."], ["la patata", "Feminine, so “la”."], ["a batata", "It starts with b, not p."], ["jagaimo", "“imo” is the family of potato-like roots."]],
    ["🍅", ["the tomato", "The plural adds -es: “tomatoes”."], ["el tomate", "It ends in -e and is masculine."], ["la tomate", "Feminine in French, though masculine in Spanish."], ["die Tomate", "Feminine, so “die”."], ["il pomodoro", "Literally “golden apple”."], ["o tomate", "Masculine, so “o”."], ["tomato", "Borrowed from English."]],
    ["🌽", ["the corn", "British English often says “maize”."], ["el maíz", "Two syllables: ma-ÍZ."], ["le maïs", "The two dots keep a and i apart. The s is said."], ["der Mais", "Masculine. “ai” sounds like “eye”."], ["il mais", "The cob is “la pannocchia”."], ["o milho", "“lh” sounds like the “lli” in “million”."], ["toumorokoshi", "It starts with a long o: “toh”."]],
  ],
  sentence: [["the rabbit eats a carrot", "“eats” has an -s after “the rabbit”."], ["el conejo come una zanahoria", "“come” is the form for he, she or it."], ["le lapin mange une carotte", "“une” matches the feminine “carotte”."], ["das Kaninchen isst eine Karotte", "“isst” is the form for he, she or it."], ["il coniglio mangia una carota", "“mangia” is the form for he, she or it."], ["o coelho come uma cenoura", "“come” is the form for he, she or it."], ["usagi wa ninjin wo tabemasu", "Who, then the thing eaten, then the verb."]] },
] },
{ title: "Mealtime", lessons: [
{ title: "Breakfast",
  story: ["CH.16 BREAKFAST BELL", "A bell rings at the inn. Eggs, cheese, rice and more are on the table.", "Breakfast is my favourite word!"],
  words: [
    ["🥚", ["the egg", "It starts with a vowel sound: “an egg”."], ["el huevo", "The h is silent: “WEH-vo”."], ["l'œuf", "“œu” is one sound. In “œufs” the f is silent."], ["das Ei", "“Ei” sounds like “eye”."], ["l'uovo", "The plural is feminine: “le uova”."], ["o ovo", "More than one is “os ovos”."], ["tamago", "Raw egg on rice is a popular breakfast."]],
    ["🧀", ["the cheese", "People say “cheese” when taking photos."], ["el queso", "“qu” sounds like k."], ["le fromage", "Masculine. The end sounds like “ahzh”."], ["der Käse", "ä sounds like the e in “bed”, held long."], ["il formaggio", "“ggi” sounds like a long j."], ["o queijo", "“qu” is k, and j sounds like the s in “measure”."], ["chiizu", "A long i, from the English “cheese”."]],
    ["🍚", ["the rice", "You can’t count rice: say “some rice”."], ["el arroz", "Roll the double rr."], ["le riz", "The z is silent: “ree”."], ["der Reis", "“Reise”, with an e, means “trip”."], ["il riso", "The same word also means “laughter”."], ["o arroz", "A final z sounds like s."], ["gohan", "Also the word for “a meal”."]],
    ["🍖", ["the meat", "“meat” and “meet” sound the same."], ["la carne", "Feminine, so “la”."], ["la viande", "“an” is nasal."], ["das Fleisch", "Neuter. It ends with a “sh” sound."], ["la carne", "Feminine, the same as in Spanish."], ["a carne", "In Brazil the final e sounds like “ee”."], ["niku", "Beef is “gyuuniku”, cow meat."]],
  ],
  sentence: [["I like cheese", "No “the” when you mean cheese in general."], ["me gusta el queso", "Literally “cheese is pleasing to me”."], ["j'aime le fromage", "“j’” is “je” before a vowel. French keeps “le” here."], ["ich mag Käse", "“mag” means “I like”, from “mögen”."], ["mi piace il formaggio", "Literally “cheese pleases me”."], ["eu gosto de queijo", "“gostar” always takes “de”."], ["watashi wa chiizu ga suki desu", "“ga” marks the thing you like, and “suki” means liked."]] },
{ title: "Lunch & Treats",
  story: ["CH.17 PICNIC", "Leap spreads a picnic blanket with soup, salad and two sweet treats.", "Dessert first? Shh."],
  words: [
    ["🍲", ["the soup", "With a spoon, you “eat” soup."], ["la sopa", "Feminine, so “la”."], ["la soupe", "“ou” sounds like “oo”."], ["die Suppe", "S sounds like z at the start."], ["la zuppa", "Z sounds like “ts”."], ["a sopa", "Feminine, so “a”."], ["suupu", "A long u, from the English “soup”."]],
    ["🥗", ["the salad", "Stress the start: SAL-ad."], ["la ensalada", "Stress the “la”: en-sa-LA-da."], ["la salade", "Also the word for lettuce."], ["der Salat", "Masculine, and also the word for lettuce."], ["l'insalata", "Stress the “la”: in-sa-LA-ta."], ["a salada", "Feminine, so “a”."], ["sarada", "From the English “salad”."]],
    ["🎂", ["the cake", "“a piece of cake” also means something very easy."], ["el pastel", "Many countries say “la torta”."], ["le gâteau", "“eau” sounds like “oh”."], ["der Kuchen", "A fancy cream cake is “die Torte”."], ["la torta", "Feminine, so “la”."], ["o bolo", "Masculine, so “o”."], ["keeki", "A long e, from the English “cake”."]],
    ["🍦", ["the ice cream", "Written as two words."], ["el helado", "The h is silent: e-LA-do."], ["la glace", "Also means “ice” and “mirror”."], ["das Eis", "Means both “ice” and “ice cream”."], ["il gelato", "“ge” sounds like the “je” in “jet”."], ["o sorvete", "In Portugal it is “o gelado”."], ["aisukuriimu", "From the English “ice cream”."]],
  ],
  sentence: [["the soup is hot", "“hot” is about heat here."], ["la sopa está caliente", "“está” is used for how something is right now."], ["la soupe est chaude", "“chaude” gets an e to match “soupe”."], ["die Suppe ist heiß", "“heiß” means hot. ß is a sharp s."], ["la zuppa è calda", "“calda” ends in -a to match “zuppa”."], ["a sopa está quente", "“está” is used for how something is right now."], ["suupu wa atsui desu", "“atsui” means hot."]] },
{ title: "Drinks",
  story: ["CH.18 CAFÉ CORNER", "At a little café Leap sniffs coffee, tea and juice, and knocks over the salt.", "Oops. Salty frog."],
  words: [
    ["☕", ["the coffee", "You can order with “a coffee, please”."], ["el café", "Also the word for a café."], ["le café", "The accent makes the final e sound like “ay”."], ["der Kaffee", "Masculine. Two f’s and two e’s."], ["il caffè", "In Italy a “caffè” is a small espresso."], ["o café", "“café da manhã” means breakfast in Brazil."], ["koohii", "Two long vowels: koh-hee."]],
    ["🍵", ["the tea", "“tea” sounds like the letter T."], ["el té", "The accent separates it from “te” (you)."], ["le thé", "The h is silent."], ["der Tee", "Masculine, with a long e."], ["il tè", "The accent separates it from “te” (you)."], ["o chá", "“ch” sounds like “sh”."], ["ocha", "The “o” adds politeness. It often means green tea."]],
    ["🍹", ["the juice", "“ui” sounds like “oo”."], ["el zumo", "Latin America says “el jugo”."], ["le jus", "The s is silent."], ["der Saft", "Masculine, so “der”."], ["il succo", "Hold the double cc, said like k."], ["o suco", "In Portugal it is “o sumo”."], ["juusu", "A long u, from the English “juice”."]],
    ["🧂", ["the salt", "It sounds like “sawlt”."], ["la sal", "Feminine, so “la”."], ["le sel", "Masculine in French, though feminine in Spanish."], ["das Salz", "Z sounds like “ts”."], ["il sale", "Say the final e."], ["o sal", "In Brazil a final l sounds like “oo”."], ["shio", "Say both vowels: shi-o."]],
  ],
  sentence: [["I drink coffee", "No “a” when you mean coffee in general."], ["yo bebo café", "“bebo” means “I drink”."], ["je bois du café", "“du” means “some” before a masculine word."], ["ich trinke Kaffee", "No article is needed for coffee in general."], ["io bevo caffè", "“bevo” means “I drink”."], ["eu bebo café", "“bebo” means “I drink”."], ["watashi wa koohii wo nomimasu", "“nomimasu” is the polite word for drink."]] },
] },
{ title: "Around the House", lessons: [
{ title: "Rooms",
  story: ["CH.19 HOME VISIT", "A neighbor invites Leap inside. The cat has already claimed the bed.", "Rude. I wanted that spot."],
  words: [
    ["🚪", ["the door", "“next door” means the house beside yours."], ["la puerta", "Feminine, so “la”."], ["la porte", "Feminine. The final e is silent."], ["die Tür", "ü is like saying “ee” with round lips."], ["la porta", "Feminine, so “la”."], ["a porta", "Feminine, so “a”."], ["doa", "From the English “door”."]],
    ["🛁", ["the bathtub", "“bath” + “tub”."], ["la bañera", "ñ sounds like “ny”."], ["la baignoire", "“gn” sounds like “ny”."], ["die Badewanne", "Literally “bath tub”."], ["la vasca", "In full: “la vasca da bagno”."], ["a banheira", "“nh” sounds like “ny”."], ["yubune", "The tub you soak in. The bath itself is “ofuro”."]],
    ["🛋️", ["the sofa", "Also called a “couch”."], ["el sofá", "The accent puts the stress at the end."], ["le canapé", "Also a small party snack."], ["das Sofa", "Neuter, so “das”."], ["il divano", "Masculine, so “il”."], ["o sofá", "Masculine, so “o”."], ["sofa", "From the English “sofa”."]],
    ["🛏️", ["the bed", "“go to bed” has no “the”."], ["la cama", "Feminine, so “la”."], ["le lit", "The t is silent: “lee”."], ["das Bett", "Neuter, so “das”."], ["il letto", "Hold the double tt."], ["a cama", "Feminine, so “a”."], ["beddo", "From the English “bed”. A floor mattress is “futon”."]],
  ],
  sentence: [["the cat is on the bed", "“on” means resting on top."], ["el gato está en la cama", "“está” is used for where something is."], ["le chat est sur le lit", "“sur” means on."], ["die Katze ist auf dem Bett", "After “auf” for a place, “das” becomes “dem”."], ["il gatto è sul letto", "“sul” is “su” + “il”: on the."], ["o gato está na cama", "“na” is “em” + “a”: on the."], ["neko wa beddo no ue ni imasu", "“no ue ni” means on top of, and “imasu” is for living things."]] },
{ title: "Small Things",
  story: ["CH.20 LOST KEY", "Night falls and Leap cannot find the key. A candle and a lamp help the search.", "It was in my pocket. I have no pocket!"],
  words: [
    ["🔑", ["the key", "“key” can also mean most important."], ["la llave", "“ll” sounds like y."], ["la clé", "Also spelled “clef”, with a silent f."], ["der Schlüssel", "Masculine, so “der”."], ["la chiave", "“chi” sounds like “key”."], ["a chave", "“ch” sounds like “sh”."], ["kagi", "Can also mean a lock."]],
    ["🕐", ["the clock", "One you wear on your wrist is a “watch”."], ["el reloj", "Used for clocks and watches."], ["l'horloge", "A watch is “la montre”."], ["die Uhr", "Means clock, watch and o’clock."], ["l'orologio", "Used for clocks and watches."], ["o relógio", "Used for clocks and watches."], ["tokei", "It ends with a long e."]],
    ["💡", ["the lamp", "Say the p clearly at the end."], ["la lámpara", "Stress the start: LÁM-pa-ra."], ["la lampe", "“am” is a nasal sound."], ["die Lampe", "Feminine, so “die”."], ["la lampada", "Stress the start."], ["a lâmpada", "Often means the light bulb itself."], ["ranpu", "From the English “lamp”."]],
    ["🕯️", ["the candle", "A birthday cake has candles."], ["la vela", "Also the word for a sail."], ["la bougie", "“ou” sounds like “oo”."], ["die Kerze", "Z sounds like “ts”."], ["la candela", "Feminine, so “la”."], ["a vela", "Also a boat’s sail."], ["rousoku", "It starts with a long o."]],
  ],
  sentence: [["I have a key", "“have” shows something is yours."], ["yo tengo una llave", "“tengo” means “I have”."], ["j'ai une clé", "“j’ai” is “je” + “ai”: I have."], ["ich habe einen Schlüssel", "A masculine thing you have takes “einen”."], ["io ho una chiave", "“ho” means “I have”. The h is silent."], ["eu tenho uma chave", "“tenho” means “I have”."], ["watashi wa kagi wo motteimasu", "“motteimasu” means holding or having."]] },
{ title: "Screens & Books",
  story: ["CH.21 RAINY DAY IN", "It pours outside. Leap curls up with a book while the television hums.", "One more chapter. Then bed."],
  words: [
    ["📱", ["the phone", "Short for “telephone”. “ph” sounds like f."], ["el teléfono", "A mobile is “el móvil” or “el celular”."], ["le téléphone", "“ph” sounds like f."], ["das Handy", "The German word for a mobile phone."], ["il telefono", "A mobile is also “il cellulare”."], ["o telefone", "A mobile is “o celular” in Brazil."], ["denwa", "Literally “electric talk”."]],
    ["💻", ["the computer", "From “compute”, to calculate."], ["el ordenador", "Latin America says “la computadora”."], ["l'ordinateur", "French has its own word for it."], ["der Computer", "Borrowed from English, and masculine."], ["il computer", "Borrowed from English."], ["o computador", "Stress the end: com-pu-ta-DOR."], ["pasokon", "Short for “personal computer”."]],
    ["📺", ["the television", "Often shortened to “TV”."], ["la televisión", "The set itself is also “el televisor”."], ["la télévision", "Often shortened to “la télé”."], ["der Fernseher", "Literally “far-seer”."], ["la televisione", "Often just “la TV”."], ["a televisão", "“ão” is nasal."], ["terebi", "Short for the English “television”."]],
    ["📖", ["the book", "“book” also means to reserve."], ["el libro", "Masculine, so “el”."], ["le livre", "“la livre”, feminine, means a pound."], ["das Buch", "Here “ch” is a throaty sound."], ["il libro", "Masculine, so “il”."], ["o livro", "Like Spanish “libro”, but with v."], ["hon", "A bookshop is “honya”."]],
  ],
  sentence: [["I read a book", "“read” sounds like “reed” here."], ["yo leo un libro", "“leo” means “I read”."], ["je lis un livre", "“lis” means “I read”. The s is silent."], ["ich lese ein Buch", "“lese” means “I read”."], ["io leggo un libro", "“leggo” means “I read”."], ["eu leio um livro", "“leio” means “I read”."], ["watashi wa hon wo yomimasu", "“yomimasu” means read."]] },
] },
{ title: "Getting Dressed", lessons: [
{ title: "Clothes",
  story: ["CH.22 DRESS UP", "A festival is coming, so Leap tries on a shirt, trousers and even a dress.", "Shoes on a frog? Watch me."],
  words: [
    ["👕", ["the shirt", "A soft one with short sleeves is a “T-shirt”."], ["la camisa", "A T-shirt is “la camiseta”."], ["la chemise", "A T-shirt is “le tee-shirt”."], ["das Hemd", "Neuter, so “das”."], ["la camicia", "A T-shirt is “la maglietta”."], ["a camisa", "A T-shirt is “a camiseta”."], ["shatsu", "From the English “shirt”."]],
    ["👖", ["the trousers", "Always plural. Americans say “pants”."], ["los pantalones", "Plural, so “los”."], ["le pantalon", "Singular in French."], ["die Hose", "Singular in German."], ["i pantaloni", "Plural, so “i”."], ["a calça", "Often singular. “ç” sounds like s."], ["zubon", "Jeans are “jiinzu”."]],
    ["👗", ["the dress", "“to dress” also means to put clothes on."], ["el vestido", "Masculine, so “el”."], ["la robe", "Feminine. The final e is silent."], ["das Kleid", "The plural “Kleider” can mean clothes."], ["il vestito", "Also used for a suit."], ["o vestido", "Masculine, so “o”."], ["wanpiisu", "From “one-piece”."]],
    ["👞", ["the shoes", "One is a “shoe”; two make a pair."], ["los zapatos", "Plural, so “los”. One shoe is “el zapato”."], ["les chaussures", "Plural, so “les”."], ["die Schuhe", "One shoe is “der Schuh”."], ["le scarpe", "One shoe is “la scarpa”."], ["os sapatos", "Plural, so “os”."], ["kutsu", "Take them off before entering a Japanese home."]],
  ],
  sentence: [["the dress is beautiful", "“beautiful” describes the dress."], ["el vestido es bonito", "“bonito” matches the masculine “vestido”."], ["la robe est belle", "“belle” is the feminine form of “beau”."], ["das Kleid ist schön", "“schön” means beautiful or nice."], ["il vestito è bello", "“bello” matches the masculine “vestito”."], ["o vestido é bonito", "“bonito” matches the masculine “vestido”."], ["wanpiisu wa kirei desu", "“kirei” means pretty, and also clean."]] },
{ title: "Warm Things",
  story: ["CH.23 CHILLY MORNING", "Frost covers the pond. Leap wraps up in a hat, socks, a coat and gloves.", "Brrr. Frogs hate this."],
  words: [
    ["🎩", ["the hat", "One with only a front brim is a “cap”."], ["el sombrero", "From “sombra”, shade."], ["le chapeau", "“Chapeau !” also means “well done”."], ["der Hut", "A woolly hat is “die Mütze”."], ["il cappello", "“capello”, with one p, means a single hair."], ["o chapéu", "The ending “éu” is one sound."], ["boushi", "It starts with a long o."]],
    ["🧦", ["the socks", "One sock, two socks."], ["los calcetines", "Latin America often says “las medias”."], ["les chaussettes", "From the same root as “chaussure” (shoe)."], ["die Socken", "S sounds like z."], ["i calzini", "Plural, so “i”."], ["as meias", "“meia” also means half."], ["kutsushita", "Literally “under the shoe”."]],
    ["🧥", ["the coat", "A short coat is often a “jacket”."], ["el abrigo", "From “abrigar”, to keep warm."], ["le manteau", "“eau” sounds like “oh”."], ["der Mantel", "Masculine, so “der”."], ["il cappotto", "Double p and double t."], ["o casaco", "Masculine, so “o”."], ["kooto", "A long o, from the English “coat”."]],
    ["🧤", ["the gloves", "Gloves have fingers; “mittens” don’t."], ["los guantes", "“gua” sounds like “gwa”."], ["les gants", "The final “ts” is silent."], ["die Handschuhe", "Literally “hand shoes”."], ["i guanti", "“gua” sounds like “gwa”."], ["as luvas", "Plural, so “as”."], ["tebukuro", "Literally “hand bag”: “te” + “fukuro”."]],
  ],
  sentence: [["I have a coat", "“a” because it is one coat."], ["yo tengo un abrigo", "“tengo” means “I have”."], ["j'ai un manteau", "“un” is “a” for masculine words."], ["ich habe einen Mantel", "A masculine thing you have takes “einen”."], ["io ho un cappotto", "“ho” means “I have”."], ["eu tenho um casaco", "“tenho” means “I have”."], ["watashi wa kooto wo motteimasu", "“motteimasu” means holding or having."]] },
{ title: "Accessories",
  story: ["CH.24 LOOKING SHARP", "Leap loses an umbrella and finds glasses, a bag and a shiny ring.", "Fancy frog, coming through!"],
  words: [
    ["👓", ["the glasses", "Always plural when you wear them."], ["las gafas", "Latin America says “los lentes”."], ["les lunettes", "Literally “little moons”."], ["die Brille", "Singular in German."], ["gli occhiali", "“gli” is the plural “the” before a vowel."], ["os óculos", "Plural, so “os”."], ["megane", "“me” means eye."]],
    ["👜", ["the bag", "A woman’s bag is often a “handbag”."], ["el bolso", "“la bolsa” is more like a shopping bag."], ["le sac", "The c is said: “sak”."], ["die Tasche", "Also means a pocket."], ["la borsa", "Feminine, so “la”."], ["a bolsa", "Feminine, so “a”."], ["kaban", "Some people say “baggu”, from English."]],
    ["☂️", ["the umbrella", "It starts with a vowel sound: “an umbrella”."], ["el paraguas", "Literally “stops water”."], ["le parapluie", "“para” (against) + “pluie” (rain)."], ["der Regenschirm", "“Regen” (rain) + “Schirm” (screen)."], ["l'ombrello", "From “ombra”, shade."], ["o guarda-chuva", "Literally “rain guard”."], ["kasa", "Clear plastic ones are very common in Japan."]],
    ["💍", ["the ring", "“ring” is also the sound of a phone."], ["el anillo", "“ll” sounds like y."], ["la bague", "A wedding ring is “l’alliance”."], ["der Ring", "Close to English."], ["l'anello", "“l’” goes before a vowel."], ["o anel", "In Brazil a final l sounds like “oo”."], ["yubiwa", "“yubi” (finger) + “wa” (circle)."]],
  ],
  sentence: [["where is the umbrella", "In a question, “is” comes before the thing."], ["dónde está el paraguas", "“dónde” (where) needs its accent in a question."], ["où est le parapluie", "“où” with an accent means where."], ["wo ist der Regenschirm", "“wo” means where, not who."], ["dov'è l'ombrello", "“dov’è” is “dove” + “è”: where is."], ["onde está o guarda-chuva", "“onde” means where."], ["kasa wa doko desu ka", "“doko” is where, and “ka” makes it a question."]] },
] },
{ title: "Out and About", lessons: [
{ title: "Big Wheels",
  story: ["CH.25 STATION STOP", "Leap reaches the station. Cars honk, a bus waits and a train rushes by.", "All aboard the frog express!"],
  words: [
    ["🚗", ["the car", "Go “by car”, with no “the”."], ["el coche", "Latin America says “el carro” or “el auto”."], ["la voiture", "“oi” sounds like “wa”."], ["das Auto", "Neuter, so “das”."], ["la macchina", "“cch” is a long k. It also means machine."], ["o carro", "In Brazil the double rr sounds like h."], ["kuruma", "It also means a wheel."]],
    ["🚌", ["the bus", "You get “on” a bus."], ["el autobús", "The accent puts the stress at the end."], ["le bus", "The s is said."], ["der Bus", "Masculine, so “der”."], ["l'autobus", "Often just “il bus”."], ["o ônibus", "In Portugal it is “o autocarro”."], ["basu", "From the English “bus”."]],
    ["🚆", ["the train", "“train” also means to practise."], ["el tren", "Masculine, so “el”."], ["le train", "“ain” is nasal."], ["der Zug", "Z sounds like “ts”."], ["il treno", "Say the final o."], ["o trem", "In Portugal it is “o comboio”."], ["densha", "Literally “electric car”."]],
    ["✈️", ["the airplane", "Often just “plane”."], ["el avión", "The accent puts the stress at the end."], ["l'avion", "“l’” goes before a vowel."], ["das Flugzeug", "Literally “flight thing”."], ["l'aereo", "Say each vowel: a-E-re-o."], ["o avião", "“ão” is nasal."], ["hikouki", "Literally “flying machine”."]],
  ],
  sentence: [["the train is fast", "“fast” describes the train."], ["el tren es rápido", "“rápido” means fast."], ["le train est rapide", "“rapide” is the same for masculine and feminine."], ["der Zug ist schnell", "“schnell” means fast."], ["il treno è veloce", "“veloce” means fast."], ["o trem é rápido", "“rápido” means fast."], ["densha wa hayai desu", "“hayai” means both fast and early."]] },
{ title: "More Rides",
  story: ["CH.26 RACE TO THE PORT", "The ferry leaves soon! Leap chooses between a bike, a motorcycle and a taxi.", "Hurry, hop, hurry!"],
  words: [
    ["🚲", ["the bicycle", "Usually shortened to “bike”."], ["la bicicleta", "Often shortened to “la bici”."], ["le vélo", "“la bicyclette” is a longer word for it."], ["das Fahrrad", "Literally “drive wheel”."], ["la bicicletta", "Double t. Often “la bici”."], ["a bicicleta", "Feminine, so “a”."], ["jitensha", "Literally “self-turning vehicle”."]],
    ["⛵", ["the boat", "A very big one is a “ship”."], ["el barco", "A small boat is also “la barca”."], ["le bateau", "“eau” sounds like “oh”."], ["das Boot", "A long o sound."], ["la barca", "A large ship is “la nave”."], ["o barco", "Masculine, so “o”."], ["fune", "Two beats: fu-ne."]],
    ["🚕", ["the taxi", "Also called a “cab”."], ["el taxi", "The x sounds like “ks”."], ["le taxi", "Stress the end."], ["das Taxi", "Neuter, so “das”."], ["il taxi", "Also written “il tassì”."], ["o táxi", "Written with an accent."], ["takushii", "From the English “taxi”, with a long i."]],
    ["🏍️", ["the motorcycle", "Also called a “motorbike”."], ["la moto", "Short for “motocicleta”, so it stays feminine."], ["la moto", "Short for “motocyclette”, so feminine."], ["das Motorrad", "Literally “motor wheel”."], ["la moto", "Short for “motocicletta”, so feminine."], ["a moto", "Short for “motocicleta”, so feminine."], ["baiku", "From “bike”, but it means a motorbike!"]],
  ],
  sentence: [["I take a taxi", "We “take” a bus, a train or a taxi."], ["yo tomo un taxi", "“tomo” means “I take”."], ["je prends un taxi", "“prends” means “I take”."], ["ich nehme ein Taxi", "“nehme” means “I take”."], ["io prendo un taxi", "“prendo” means “I take”."], ["eu pego um táxi", "In Brazil “pegar” is the usual word for catching a ride."], ["watashi wa takushii ni norimasu", "“ni norimasu” means get on or ride."]] },
{ title: "Places",
  story: ["CH.27 ASKING THE WAY", "Leap is lost in town between a school, a hospital, a bank and a hotel.", "Excuse me, which way to the pond?"],
  words: [
    ["🏫", ["the school", "“at school” has no “the”."], ["la escuela", "Also “el colegio”."], ["l'école", "“l’” goes before a vowel."], ["die Schule", "Feminine, so “die”."], ["la scuola", "“scuo” sounds like “skwo”."], ["a escola", "Stress the “co”: es-CO-la."], ["gakkou", "A short pause before k, then a long o."]],
    ["🏥", ["the hospital", "British people say “in hospital” when ill."], ["el hospital", "The h is silent."], ["l'hôpital", "The little hat on ô marks a lost s."], ["das Krankenhaus", "Literally “sick people house”."], ["l'ospedale", "No h in Italian."], ["o hospital", "The h is silent."], ["byouin", "“biyouin”, with an extra i, is a beauty salon!"]],
    ["🏦", ["the bank", "Also the side of a river."], ["el banco", "Also a bench."], ["la banque", "Feminine. “banc” means bench."], ["die Bank", "Also a bench, with a different plural."], ["la banca", "“il banco” is a counter or desk."], ["o banco", "Also a bench or stool."], ["ginkou", "Literally “silver business”."]],
    ["🏨", ["the hotel", "Stress the end: ho-TEL."], ["el hotel", "The h is silent."], ["l'hôtel", "“l’” because the h is silent."], ["das Hotel", "Here the h is said."], ["l'albergo", "Italians also say “l’hotel”."], ["o hotel", "The h is silent."], ["hoteru", "A traditional inn is “ryokan”."]],
  ],
  sentence: [["where is the bank", "The question word comes first."], ["dónde está el banco", "“dónde está” asks where something is."], ["où est la banque", "“la” matches the feminine “banque”."], ["wo ist die Bank", "“wo ist” asks where something is."], ["dov'è la banca", "“dov’è” means where is."], ["onde está o banco", "“onde está” asks where something is."], ["ginkou wa doko desu ka", "Name the place first, then ask “doko desu ka”."]] },
] },
{ title: "Nature & Weather", lessons: [
{ title: "The Sky",
  story: ["CH.28 NIGHT SKY", "Leap lies on a lily pad watching the sun go down and the stars come out.", "I tried counting. I lost at four."],
  words: [
    ["☀️", ["the sun", "“sun” and “son” sound the same."], ["el sol", "Masculine, so “el”."], ["le soleil", "It ends with a y sound."], ["die Sonne", "Feminine in German, unlike in French or Spanish."], ["il sole", "Say the final e."], ["o sol", "In Brazil a final l sounds like “oo”."], ["taiyou", "People also say “ohisama”."]],
    ["🌕", ["the moon", "A long “oo” sound."], ["la luna", "Feminine, so “la”."], ["la lune", "Say the u with round lips."], ["der Mond", "Masculine in German. The d sounds like t."], ["la luna", "Feminine, as in Spanish."], ["a lua", "Portuguese has no n here: “lua”."], ["tsuki", "Also used for a month."]],
    ["⭐", ["the star", "Also a famous person."], ["la estrella", "“ll” sounds like y."], ["l'étoile", "“oi” sounds like “wa”."], ["der Stern", "“St” sounds like “sht”."], ["la stella", "Hold the double ll."], ["a estrela", "Only one l."], ["hoshi", "Two beats: ho-shi."]],
    ["🌧️", ["the rain", "“rain” and “reign” sound the same."], ["la lluvia", "“ll” sounds like y."], ["la pluie", "“ui” sounds like “wee”."], ["der Regen", "The g is hard, as in “go”."], ["la pioggia", "“ggia” sounds like “ja”."], ["a chuva", "“ch” sounds like “sh”."], ["ame", "With a different tone, “ame” also means candy."]],
  ],
  sentence: [["I see the moon", "“the moon” because there is only one."], ["yo veo la luna", "“la” matches the feminine “luna”."], ["je vois la lune", "“vois” means “I see”."], ["ich sehe den Mond", "A masculine thing you see takes “den”."], ["io vedo la luna", "“vedo” means “I see”."], ["eu vejo a lua", "“a” means “the” before “lua”."], ["watashi wa tsuki wo mimasu", "“wo” marks what you look at."]] },
{ title: "Weather",
  story: ["CH.29 STORM WARNING", "Clouds gather, the wind howls and snow starts to fall. Leap builds a fire.", "Frogs and snow do not mix."],
  words: [
    ["❄️", ["the snow", "It rhymes with “go”."], ["la nieve", "Feminine, so “la”."], ["la neige", "“ei” sounds like the e in “bed”."], ["der Schnee", "“Sch” sounds like “sh”."], ["la neve", "Say both e’s."], ["a neve", "Feminine, so “a”."], ["yuki", "Also a common first name."]],
    ["☁️", ["the cloud", "“ou” sounds like “ow”."], ["la nube", "Feminine, so “la”."], ["le nuage", "Masculine in French."], ["die Wolke", "W sounds like v."], ["la nuvola", "Stress the start: NU-vo-la."], ["a nuvem", "The ending “em” is nasal."], ["kumo", "With a different tone, “kumo” also means spider."]],
    ["💨", ["the wind", "It has a short i, as in “sit”."], ["el viento", "The v sounds almost like b."], ["le vent", "The t is silent."], ["der Wind", "W sounds like v."], ["il vento", "Say both vowels."], ["o vento", "Masculine, so “o”."], ["kaze", "“kaze” can also mean a cold."]],
    ["🔥", ["the fire", "“fire” also means to dismiss from a job."], ["el fuego", "“fue” sounds like “fweh”."], ["le feu", "Also a traffic light."], ["das Feuer", "“eu” sounds like “oy”."], ["il fuoco", "“fuo” sounds like “fwo”."], ["o fogo", "Masculine, so “o”."], ["hi", "Said like the English “he”."]],
  ],
  sentence: [["the snow is white", "“white” describes the snow."], ["la nieve es blanca", "“blanca” ends in -a to match “nieve”."], ["la neige est blanche", "“blanche” is the feminine of “blanc”."], ["der Schnee ist weiß", "“weiß” means white. ß is a sharp s."], ["la neve è bianca", "“bianca” matches the feminine “neve”."], ["a neve é branca", "“branca” matches the feminine “neve”."], ["yuki wa shiroi desu", "“shiroi” means white, and comes before “desu”."]] },
{ title: "Outdoors",
  story: ["CH.30 THE LONG HIKE", "Past the trees and roses, Leap climbs a mountain and sees the sea for the first time.", "That is one BIG pond."],
  words: [
    ["🌳", ["the tree", "“tr” sounds close to “chr”."], ["el árbol", "Stress the start: ÁR-bol."], ["l'arbre", "“l’” goes before a vowel."], ["der Baum", "“au” sounds like “ow”."], ["l'albero", "Stress the start: AL-be-ro."], ["a árvore", "Feminine in Portuguese, unlike Spanish."], ["ki", "Said like the English “key”."]],
    ["🌹", ["the rose", "Also the past of “rise”."], ["la rosa", "Also the colour pink."], ["la rose", "The s sounds like z."], ["die Rose", "Feminine, so “die”."], ["la rosa", "Feminine, so “la”."], ["a rosa", "Also the colour pink."], ["bara", "Another famous flower is “sakura”, cherry blossom."]],
    ["⛰️", ["the mountain", "Stress the start: MOUN-tain."], ["la montaña", "ñ sounds like “ny”."], ["la montagne", "“gn” sounds like “ny”."], ["der Berg", "Masculine. An “Eisberg” is an iceberg."], ["la montagna", "“gn” sounds like “ny”."], ["a montanha", "“nh” sounds like “ny”."], ["yama", "Mount Fuji is “Fujisan”."]],
    ["🌊", ["the sea", "“sea” and “see” sound the same."], ["el mar", "Usually masculine."], ["la mer", "Sounds like “mère”, mother."], ["das Meer", "“die See” also means the sea."], ["il mare", "Say the final e."], ["o mar", "Masculine, so “o”."], ["umi", "Say “oo-mee”."]],
  ],
  sentence: [["the tree is old", "“old” describes the tree."], ["el árbol es viejo", "“viejo” matches the masculine “árbol”."], ["l'arbre est vieux", "“vieux” is the masculine form."], ["der Baum ist alt", "“alt” means old."], ["l'albero è vecchio", "“vecchio” matches the masculine “albero”."], ["a árvore é velha", "“velha” ends in -a because “árvore” is feminine."], ["ki wa furui desu", "“furui” means old, for things."]] },
] },
{ title: "My Body", lessons: [
{ title: "Face",
  story: ["CH.31 MIRROR POND", "Leap looks into still water and points at each part of the face.", "Handsome. Obviously."],
  words: [
    ["👁️", ["the eye", "“eye” sounds like the letter I."], ["el ojo", "The j sounds like a strong h."], ["l'œil", "The plural is irregular: “les yeux”."], ["das Auge", "“au” sounds like “ow”."], ["l'occhio", "“cch” sounds like a long k."], ["o olho", "“lh” sounds like the “lli” in “million”."], ["me", "A very short word: “meh”."]],
    ["👂", ["the ear", "Also the head of a corn plant."], ["la oreja", "The outer ear. Inside is “el oído”."], ["l'oreille", "It ends with a y sound."], ["das Ohr", "The h makes the o long."], ["l'orecchio", "“cch” sounds like a long k."], ["a orelha", "“lh” sounds like the “lli” in “million”."], ["mimi", "The same sound twice."]],
    ["👃", ["the nose", "“nose” and “knows” sound the same."], ["la nariz", "Feminine, so “la”."], ["le nez", "The z is silent: “nay”."], ["die Nase", "Feminine, so “die”."], ["il naso", "Masculine in Italian."], ["o nariz", "Masculine in Portuguese, feminine in Spanish."], ["hana", "With a different tone, “hana” also means flower."]],
    ["👄", ["the mouth", "It ends with the “th” sound."], ["la boca", "Feminine, so “la”."], ["la bouche", "“ou” is “oo” and “ch” is “sh”."], ["der Mund", "Masculine. The d sounds like t."], ["la bocca", "Double c, a long k."], ["a boca", "Only one c."], ["kuchi", "An entrance is “iriguchi”, an entering mouth."]],
  ],
  sentence: [["I have two eyes", "The plural adds -s: eyes."], ["yo tengo dos ojos", "“dos” is two, and “ojos” adds -s."], ["j'ai deux yeux", "“yeux” is the plural of “œil”."], ["ich habe zwei Augen", "“Augen” is the plural of “Auge”."], ["io ho due occhi", "The plural changes -o to -i: “occhi”."], ["eu tenho dois olhos", "“dois” is two for masculine words."], ["watashi wa me ga futatsu arimasu", "“futatsu” counts two things."]] },
{ title: "Hands & Feet",
  story: ["CH.32 EXERCISE TIME", "The dog challenges Leap to a stretching contest. Hands up, feet out!", "I have excellent legs."],
  words: [
    ["✋", ["the hand", "“give a hand” means to help."], ["la mano", "Feminine even though it ends in -o."], ["la main", "“ain” is nasal."], ["die Hand", "The d sounds like t."], ["la mano", "Feminine even though it ends in -o."], ["a mão", "“ão” is nasal."], ["te", "A very short word: “teh”."]],
    ["🦶", ["the foot", "The plural is irregular: one foot, two feet."], ["el pie", "One syllable: “pyeh”."], ["le pied", "The d is silent."], ["der Fuß", "ß sounds like a sharp s."], ["il piede", "Two syllables: PIE-de."], ["o pé", "Very short, with an open e."], ["ashi", "Means both foot and leg."]],
    ["💪", ["the arm", "“arms” can also mean weapons."], ["el brazo", "Tap the r after the b."], ["le bras", "The s is silent."], ["der Arm", "Masculine, so “der”."], ["il braccio", "The plural is feminine: “le braccia”."], ["o braço", "“ç” sounds like s."], ["ude", "Say “oo-deh”."]],
    ["🦴", ["the bone", "It rhymes with “phone”."], ["el hueso", "The h is silent: “WEH-so”."], ["l'os", "In the singular the s is said."], ["der Knochen", "In German the K is said."], ["l'osso", "A body’s bones are “le ossa”."], ["o osso", "Double s is a sharp s."], ["hone", "Two beats: ho-ne."]],
  ],
  sentence: [["the dog has a bone", "He, she and it take “has”, not “have”."], ["el perro tiene un hueso", "“tiene” means “has”."], ["le chien a un os", "“a” without an accent means “has”."], ["der Hund hat einen Knochen", "A masculine thing you have takes “einen”."], ["il cane ha un osso", "“ha” means “has”. The h is silent."], ["o cachorro tem um osso", "“tem” means “has”."], ["inu wa hone wo motteimasu", "“motteimasu” means holding or having."]] },
{ title: "Inside",
  story: ["CH.33 DOCTOR'S CHART", "At the clinic Leap studies a poster about what is inside everyone.", "My tongue is the star of the show."],
  words: [
    ["🦷", ["the tooth", "The plural is irregular: teeth."], ["el diente", "Masculine, so “el”."], ["la dent", "The t is silent."], ["der Zahn", "Z sounds like “ts”."], ["il dente", "“al dente” means firm to the tooth."], ["o dente", "Masculine, so “o”."], ["ha", "A toothbrush is “haburashi”."]],
    ["👅", ["the tongue", "Can also mean a language: “mother tongue”."], ["la lengua", "Also means a language."], ["la langue", "Also means a language."], ["die Zunge", "Z sounds like “ts”."], ["la lingua", "Also means a language."], ["a língua", "Also means a language."], ["shita", "“shita” can also mean “under”."]],
    ["❤️", ["the heart", "“by heart” means from memory."], ["el corazón", "The accent puts the stress at the end."], ["le cœur", "“par cœur” means by heart."], ["das Herz", "Z sounds like “ts”."], ["il cuore", "“cuo” sounds like “kwo”."], ["o coração", "“ç” is s and “ão” is nasal."], ["haato", "The heart shape. The organ is “shinzou”."]],
    ["🧠", ["the brain", "Also used for a clever person."], ["el cerebro", "Stress the middle: ce-RE-bro."], ["le cerveau", "“eau” sounds like “oh”."], ["das Gehirn", "Neuter, so “das”."], ["il cervello", "“ce” sounds like “che”."], ["o cérebro", "Stress the start: CÉ-re-bro."], ["nou", "A long o: “noh”."]],
  ],
  sentence: [["the heart is red", "“red” describes the heart."], ["el corazón es rojo", "“rojo” matches the masculine “corazón”."], ["le cœur est rouge", "“rouge” is the same for masculine and feminine."], ["das Herz ist rot", "“rot” means red."], ["il cuore è rosso", "“rosso” means red. Hold the double s."], ["o coração é vermelho", "“vermelho” is the usual word for red."], ["haato wa akai desu", "“akai” means red, and comes before “desu”."]] },
] },
{ title: "People & Jobs", lessons: [
{ title: "Helpers",
  story: ["CH.34 TOWN HEROES", "Leap meets the people who keep the town healthy, taught, safe and fed.", "Can a frog be a hero? Asking for me."],
  words: [
    ["👩‍⚕️", ["the doctor", "Used for men and women."], ["el médico", "Also “el doctor”. A woman is “la médica”."], ["le médecin", "The final “in” is nasal."], ["der Arzt", "A woman is “die Ärztin”."], ["il medico", "Stress the start: ME-di-co."], ["o médico", "A woman is “a médica”."], ["isha", "Politely “oishasan”."]],
    ["👩‍🏫", ["the teacher", "From “teach” + “-er”."], ["el profesor", "A woman is “la profesora”."], ["le professeur", "Often shortened to “le prof”."], ["der Lehrer", "A woman is “die Lehrerin”."], ["l'insegnante", "The same word for men and women."], ["o professor", "A woman is “a professora”."], ["sensei", "Also a title for doctors and masters."]],
    ["👮", ["the police officer", "Also “policeman” or “policewoman”."], ["el policía", "“la policía” is the police, or a policewoman."], ["le policier", "A woman is “la policière”."], ["der Polizist", "A woman is “die Polizistin”."], ["il poliziotto", "A woman is “la poliziotta”."], ["o policial", "In Portugal people say “o polícia”."], ["keikan", "A friendly word is “omawarisan”."]],
    ["👨‍🍳", ["the cook", "A trained one is a “chef”. A “cooker” is a stove."], ["el cocinero", "A woman is “la cocinera”."], ["le cuisinier", "A woman is “la cuisinière”, also a stove."], ["der Koch", "A woman is “die Köchin”."], ["il cuoco", "A woman is “la cuoca”."], ["o cozinheiro", "“nh” sounds like “ny”."], ["ryourinin", "Literally “cooking person”."]],
  ],
  sentence: [["the teacher is my friend", "“my” shows whose friend."], ["el profesor es mi amigo", "“mi” means “my”."], ["le professeur est mon ami", "“mon” is “my” before a masculine word."], ["der Lehrer ist mein Freund", "“mein” means “my”."], ["l'insegnante è il mio amico", "Italian usually puts “il” before “mio”."], ["o professor é meu amigo", "“meu” means “my” for masculine words."], ["sensei wa watashi no tomodachi desu", "“watashi no” means “my”."]] },
{ title: "More Jobs",
  story: ["CH.35 FESTIVAL CREW", "Preparing the festival takes a farmer, a firefighter, a singer and a painter.", "I volunteer as chief taster."],
  words: [
    ["👨‍🌾", ["the farmer", "Someone who runs a farm."], ["el granjero", "Also “el agricultor”."], ["le fermier", "Also “l’agriculteur”."], ["der Bauer", "Also a pawn in chess."], ["il contadino", "A woman is “la contadina”."], ["o fazendeiro", "From “fazenda”, a farm."], ["nouka", "Also a farming household."]],
    ["👨‍🚒", ["the firefighter", "An older word is “fireman”."], ["el bombero", "From “bomba”, a pump."], ["le pompier", "From “pompe”, a pump."], ["der Feuerwehrmann", "“Feuerwehr” is the fire brigade."], ["il pompiere", "Also “il vigile del fuoco”."], ["o bombeiro", "From “bomba”, a pump."], ["shouboushi", "Literally “fire-fighting expert”."]],
    ["👨‍🎤", ["the singer", "There is no hard g: “SING-er”."], ["el cantante", "From “cantar”, to sing."], ["le chanteur", "A woman is “la chanteuse”."], ["der Sänger", "A woman is “die Sängerin”."], ["il cantante", "From “cantare”, to sing."], ["o cantor", "A woman is “a cantora”."], ["kashu", "Two beats: ka-shu."]],
    ["👨‍🎨", ["the painter", "Paints pictures or walls."], ["el pintor", "A woman is “la pintora”."], ["le peintre", "“ein” is nasal."], ["der Maler", "From “malen”, to paint."], ["il pittore", "A woman is “la pittrice”."], ["o pintor", "A woman is “a pintora”."], ["gaka", "An artist who paints pictures."]],
  ],
  sentence: [["the singer is happy", "“happy” says how the singer feels."], ["el cantante está contento", "“está” is used for feelings."], ["le chanteur est content", "“content” means pleased or happy."], ["der Sänger ist froh", "“froh” means glad."], ["il cantante è contento", "“contento” means pleased or happy."], ["o cantor está feliz", "“feliz” means happy."], ["kashu wa ureshii desu", "“ureshii” means glad."]] },
{ title: "Family & Royals",
  story: ["CH.36 ROYAL INVITE", "A golden note arrives: the king and queen want to meet Leap's whole family.", "Quick, where is my crown?"],
  words: [
    ["👶", ["the baby", "The plural is “babies”."], ["el bebé", "The accent puts the stress at the end."], ["le bébé", "Both accents make an “ay” sound."], ["das Baby", "Neuter, like “das Kind”."], ["il neonato", "Literally “newborn”. Also “il bebè”."], ["o bebê", "In Portugal it is written “bebé”."], ["akachan", "From “aka” (red), the colour of a newborn."]],
    ["👪", ["the family", "The plural is “families”."], ["la familia", "Feminine, so “la”."], ["la famille", "“ille” sounds like “ee-y”."], ["die Familie", "Four syllables: fa-MI-li-e."], ["la famiglia", "“gli” sounds like the “lli” in “million”."], ["a família", "The accent shows the stress."], ["kazoku", "Three beats: ka-zo-ku."]],
    ["🤴", ["the king", "In chess, the piece you must protect."], ["el rey", "The plural is “los reyes”."], ["le roi", "“oi” sounds like “wa”."], ["der König", "The ending “ig” often sounds like a soft hiss."], ["il re", "Very short, and the same in the plural."], ["o rei", "It rhymes with “hey”."], ["ousama", "“ou” (king) + the very polite “sama”."]],
    ["👸", ["the queen", "“qu” sounds like “kw”."], ["la reina", "The female form of “rey”."], ["la reine", "“ei” sounds like the e in “bed”."], ["die Königin", "“-in” makes the female form."], ["la regina", "Also a first name."], ["a rainha", "“nh” sounds like “ny”."], ["joou", "Literally “woman king”."]],
  ],
  sentence: [["the king has a house", "“has” goes with he, she and it."], ["el rey tiene una casa", "“tiene” means “has”, and “casa” is feminine."], ["le roi a une maison", "“a” means “has”."], ["der König hat ein Haus", "“ein” goes with the neuter word “Haus”."], ["il re ha una casa", "“ha” means “has”."], ["o rei tem uma casa", "“tem” means “has”."], ["ousama wa ie wo motteimasu", "“wo” marks what is owned."]] },
] },
{ title: "Fun & School", lessons: [
{ title: "Play",
  story: ["CH.37 PARTY TIME", "It is Leap's birthday! There is music, a ball game, gifts and a few coins.", "For me? All of it?"],
  words: [
    ["⚽", ["the ball", "Can also mean a big dance party."], ["la pelota", "A big game ball is also “el balón”."], ["le ballon", "A small ball is “la balle”."], ["der Ball", "Masculine. Also a dance."], ["la palla", "Double l. “pala”, with one l, is a shovel."], ["a bola", "Feminine, so “a”."], ["booru", "A long o, from the English “ball”."]],
    ["🎵", ["the music", "Stress the start: MU-sic."], ["la música", "Feminine, so “la”."], ["la musique", "“qu” sounds like k."], ["die Musik", "Stress the end: mu-SIK."], ["la musica", "Stress the start: MU-si-ca."], ["a música", "Also means a song."], ["ongaku", "Literally “sound enjoyment”."]],
    ["🎁", ["the gift", "Also called a “present”."], ["el regalo", "From “regalar”, to give as a present."], ["le cadeau", "The plural “cadeaux” sounds the same."], ["das Geschenk", "From “schenken”, to give."], ["il regalo", "Masculine, so “il”."], ["o presente", "Also means the present time."], ["purezento", "From the English “present”."]],
    ["💰", ["the money", "You can’t count it: “some money”."], ["el dinero", "Singular, even for a lot."], ["l'argent", "Also the word for silver."], ["das Geld", "The d sounds like t."], ["i soldi", "Plural in Italian."], ["o dinheiro", "“nh” sounds like “ny”."], ["okane", "The “o” makes it polite."]],
  ],
  sentence: [["I like music", "No “the” for music in general."], ["me gusta la música", "Literally “music is pleasing to me”."], ["j'aime la musique", "French keeps “la” when talking in general."], ["ich mag Musik", "No article is needed here."], ["mi piace la musica", "Literally “music pleases me”."], ["eu gosto de música", "“gostar” always takes “de”."], ["watashi wa ongaku ga suki desu", "“ga” marks what you like."]] },
{ title: "At the Desk",
  story: ["CH.38 THANK-YOU NOTES", "Time to say thanks for the gifts, with paper, a pencil and a pair of scissors.", "My handwriting is very froggy."],
  words: [
    ["✏️", ["the pencil", "A “pen” uses ink; a pencil doesn’t."], ["el lápiz", "The plural is “lápices”."], ["le crayon", "Masculine, so “le”."], ["der Bleistift", "Literally “lead stick”."], ["la matita", "Feminine in Italian."], ["o lápis", "The same in the plural."], ["enpitsu", "Literally “lead brush”."]],
    ["📄", ["the paper", "Also short for “newspaper”."], ["el papel", "Stress the end."], ["le papier", "The r is silent."], ["das Papier", "Stress the end."], ["la carta", "Also means a playing card."], ["o papel", "Masculine, so “o”."], ["kami", "“kami” can also mean hair or a god."]],
    ["✂️", ["the scissors", "Always plural: “a pair of scissors”."], ["las tijeras", "Plural, so “las”."], ["les ciseaux", "Plural, so “les”."], ["die Schere", "Singular in German."], ["le forbici", "Stress the start: FOR-bi-ci."], ["a tesoura", "Singular in Portuguese."], ["hasami", "Also the pincers of a crab."]],
    ["✉️", ["the letter", "Also one of A, B, C."], ["la carta", "Also a playing card or a menu."], ["la lettre", "Double t, and the final e is silent."], ["der Brief", "It means a letter, not “short”."], ["la lettera", "Stress the start: LET-te-ra."], ["a carta", "Also a playing card."], ["tegami", "Literally “hand paper”."]],
  ],
  sentence: [["I write a letter", "The w in “write” is silent."], ["yo escribo una carta", "“escribo” means “I write”."], ["j'écris une lettre", "“j’écris” is “je” + “écris”: I write."], ["ich schreibe einen Brief", "A masculine thing you write takes “einen”."], ["io scrivo una lettera", "“scrivo” means “I write”."], ["eu escrevo uma carta", "“escrevo” means “I write”."], ["watashi wa tegami wo kakimasu", "“kakimasu” means write."]] },
{ title: "Adventure Kit",
  story: ["CH.39 THE NEXT POND", "With a guitar, a camera, a map and a flag, Leap sets off to find new ponds.", "Adventure! Pack snacks."],
  words: [
    ["🎸", ["the guitar", "The u is silent: “gi-TAR”."], ["la guitarra", "Roll the double rr."], ["la guitare", "Feminine. The u is silent."], ["die Gitarre", "Written without a u."], ["la chitarra", "“chi” sounds like “key”."], ["o violão", "An acoustic guitar. An electric one is “a guitarra”."], ["gitaa", "From the English “guitar”, with a long a."]],
    ["📷", ["the camera", "Often said in two beats: “CAM-ra”."], ["la cámara", "Can also mean a chamber."], ["l'appareil photo", "Literally “photo device”."], ["die Kamera", "Written with K."], ["la macchina fotografica", "Literally “photographic machine”."], ["a câmera", "In Portugal it is “a câmara”."], ["kamera", "From the English “camera”."]],
    ["🗺️", ["the map", "A book of maps is an “atlas”."], ["el mapa", "Masculine even though it ends in -a."], ["la carte", "Also a card or a menu."], ["die Karte", "A map in full is “die Landkarte”."], ["la mappa", "Double p."], ["o mapa", "Masculine even though it ends in -a."], ["chizu", "Literally “land drawing”."]],
    ["🚩", ["the flag", "A short a, as in “cat”."], ["la bandera", "Feminine, so “la”."], ["le drapeau", "“eau” sounds like “oh”."], ["die Flagge", "Also called “die Fahne”."], ["la bandiera", "Feminine, so “la”."], ["a bandeira", "Feminine, so “a”."], ["hata", "Two beats: ha-ta."]],
  ],
  sentence: [["I read the map", "“the map” because we both know which one."], ["yo leo el mapa", "“mapa” takes “el”."], ["je lis la carte", "“carte” takes “la”."], ["ich lese die Karte", "A feminine thing keeps “die” when you read it."], ["io leggo la mappa", "“leggo” means “I read”."], ["eu leio o mapa", "“leio” means “I read”."], ["watashi wa chizu wo yomimasu", "“yomimasu” means read."]] },
] },
];

const capital = (s) => s[0].toUpperCase() + s.slice(1);

/* Append the extra content to the app's lists (same order as the first 20 words and 9 sentences). */
export function addMoreContent({ WORDS, WORD_NOTES, PICTURES, BUILD_SENTENCES, SENTENCE_NOTES, LESSON_DEFS, STORIES }) {
  for (const unit of MORE_UNITS) {
    for (const lesson of unit.lessons) {
      const first = WORDS.en.length;
      for (const [picture, ...forms] of lesson.words) {
        PICTURES.push(picture);
        LANGS.forEach((code, k) => { WORDS[code].push(forms[k][0]); WORD_NOTES[code].push(forms[k][1]); });
      }
      LESSON_DEFS.push([lesson.title, lesson.words.map((_, n) => first + n)]);
      STORIES.push(lesson.story);
      LANGS.forEach((code, k) => {
        const target = lesson.sentence[k][0].split(" ");
        const used = new Set(target.map((w) => w.toLowerCase()));
        // Wrong tiles are other words from this lesson.
        const extra = lesson.words.map((w) => w[k + 1][0].split(" ").pop()).filter((w) => !used.has(w.toLowerCase())).slice(0, 3);
        // Each entry carries the prompt shown to a learner: Spanish for the English course, English for the rest.
        BUILD_SENTENCES[code].push([capital(lesson.sentence[code === "en" ? 1 : 0][0]), target, extra]);
        SENTENCE_NOTES[code].push(lesson.sentence[k][1]);
      });
    }
  }
}
