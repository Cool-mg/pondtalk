import React, { useState, useEffect, useMemo, useRef } from "react";
import {
  Flame, Gem, Heart, Lock, Check, Star, Trophy, X, RotateCcw,
  PartyPopper, BookOpen, LogOut, Globe, User, KeyRound, Volume2, VolumeX, Target, Zap,
  Snowflake, ShoppingBag, Dumbbell, Lightbulb, Eye, EyeOff,
} from "lucide-react";
import { BASE_PICTURES, MORE_UNITS, addMoreContent } from "./vocab-more.js";

/* ---------------------------------------------------------
   DESIGN TOKENS
--------------------------------------------------------- */
const C = {
  paper: "#FFFCF5", ink: "#1C1B29", inkSoft: "#6B6880",
  brand: "#4F3FF0", brandDark: "#3B2ECC",
  success: "#29CC7A", successDark: "#1FA863",
  error: "#FF4B6E", errorDark: "#E8395A",
  gold: "#FFC93C", goldDark: "#E8AE1A",
  muted: "#ECE8FB", mutedBorder: "#DCD6F5", cardBorder: "#E7E3F5",
};

/* ---------------------------------------------------------
   VOCAB — shared word groups, translated per language.
   The learner picks the language to learn and the one they
   speak best; lessons translate from the second to the first.
--------------------------------------------------------- */
const EN_WORDS = [
  "the cat", "the dog", "water", "bread", "the woman", "the man", "friend", "house",
  "good morning", "good night", "thank you", "please", "I am", "you are",
  "how are you", "I eat", "apple", "the milk", "I drink water", "the child",
];

const TRANSLATIONS = {
  es: ["el gato", "el perro", "el agua", "el pan", "la mujer", "el hombre", "el amigo", "la casa",
    "buenos días", "buenas noches", "gracias", "por favor", "yo soy", "tú eres",
    "cómo estás", "yo como", "la manzana", "la leche", "yo bebo agua", "el niño"],
  fr: ["le chat", "le chien", "l'eau", "le pain", "la femme", "l'homme", "l'ami", "la maison",
    "bonjour", "bonne nuit", "merci", "s'il vous plaît", "je suis", "tu es",
    "comment ça va", "je mange", "la pomme", "le lait", "je bois de l'eau", "l'enfant"],
  de: ["die Katze", "der Hund", "das Wasser", "das Brot", "die Frau", "der Mann", "der Freund", "das Haus",
    "guten Morgen", "gute Nacht", "danke", "bitte", "ich bin", "du bist",
    "wie geht es dir", "ich esse", "der Apfel", "die Milch", "ich trinke Wasser", "das Kind"],
  it: ["il gatto", "il cane", "l'acqua", "il pane", "la donna", "l'uomo", "l'amico", "la casa",
    "buongiorno", "buonanotte", "grazie", "per favore", "io sono", "tu sei",
    "come stai", "io mangio", "la mela", "il latte", "io bevo acqua", "il bambino"],
  pt: ["o gato", "o cachorro", "a água", "o pão", "a mulher", "o homem", "o amigo", "a casa",
    "bom dia", "boa noite", "obrigado", "por favor", "eu sou", "você é",
    "como você está", "eu como", "a maçã", "o leite", "eu bebo água", "a criança"],
  ja: ["neko", "inu", "mizu", "pan", "onna no hito", "otoko no hito", "tomodachi", "ie",
    "ohayou gozaimasu", "oyasumi nasai", "arigatou", "onegaishimasu", "watashi wa", "anata wa",
    "ogenki desu ka", "watashi wa tabemasu", "ringo", "gyuunyuu", "mizu wo nomimasu", "kodomo"],
};

const BUILD_SENTENCES = {
  es: [
    ["I am a friend", ["yo", "soy", "un", "amigo"], ["tú", "casa", "pan"]],
    ["The cat drinks water", ["el", "gato", "bebe", "agua"], ["niño", "leche", "gracias"]],
    ["Good morning, friend", ["buenos", "días", "amigo"], ["noches", "favor", "yo"]],
    ["I eat bread", ["yo", "como", "pan"], ["agua", "tú", "casa"]],
    ["How are you", ["cómo", "estás"], ["gracias", "favor", "soy"]],
    ["Thanks a lot, friend", ["muchas", "gracias", "amigo"], ["favor", "noches", "yo"]],
    ["I am the child", ["yo", "soy", "el", "niño"], ["tú", "amigo", "pan"]],
    ["Please, water", ["por", "favor", "agua"], ["gracias", "pan", "casa"]],
    ["The friend eats bread", ["el", "amigo", "come", "pan"], ["yo", "como", "agua"]],
  ],
  fr: [
    ["I am a friend", ["je", "suis", "un", "ami"], ["tu", "maison", "pain"]],
    ["The cat drinks water", ["le", "chat", "boit", "de", "l'eau"], ["enfant", "lait", "merci"]],
    ["Good morning, friend", ["bonjour", "mon", "ami"], ["bonne", "nuit", "merci"]],
    ["I eat bread", ["je", "mange", "du", "pain"], ["eau", "tu", "maison"]],
    ["How are you", ["comment", "ça", "va"], ["merci", "bien", "suis"]],
    ["Thanks a lot, friend", ["merci", "beaucoup", "ami"], ["bien", "nuit", "je"]],
    ["I am the child", ["je", "suis", "l'enfant"], ["tu", "ami", "pain"]],
    ["Please, water", ["de", "l'eau", "s'il", "vous", "plaît"], ["merci", "pain", "maison"]],
    ["The friend eats bread", ["l'ami", "mange", "le", "pain"], ["je", "eau", "maison"]],
  ],
  de: [
    ["I am a friend", ["ich", "bin", "ein", "Freund"], ["du", "Haus", "Brot"]],
    ["The cat drinks water", ["die", "Katze", "trinkt", "Wasser"], ["Kind", "Milch", "danke"]],
    ["Good morning, friend", ["guten", "Morgen", "Freund"], ["gute", "Nacht", "danke"]],
    ["I eat bread", ["ich", "esse", "Brot"], ["Wasser", "du", "Haus"]],
    ["How are you", ["wie", "geht", "es", "dir"], ["danke", "bitte", "bin"]],
    ["Thanks a lot, friend", ["vielen", "Dank", "Freund"], ["bitte", "Nacht", "ich"]],
    ["I am the child", ["ich", "bin", "das", "Kind"], ["du", "Freund", "Brot"]],
    ["Please, water", ["bitte", "das", "Wasser"], ["danke", "Brot", "Haus"]],
    ["The friend eats bread", ["der", "Freund", "isst", "Brot"], ["ich", "Wasser", "Haus"]],
  ],
  it: [
    ["I am a friend", ["io", "sono", "un", "amico"], ["tu", "casa", "pane"]],
    ["The cat drinks water", ["il", "gatto", "beve", "acqua"], ["bambino", "latte", "grazie"]],
    ["Good morning, friend", ["buongiorno", "amico"], ["buonanotte", "grazie", "io"]],
    ["I eat bread", ["io", "mangio", "pane"], ["acqua", "tu", "casa"]],
    ["How are you", ["come", "stai"], ["grazie", "bene", "sono"]],
    ["Thanks a lot, friend", ["grazie", "mille", "amico"], ["favore", "notte", "io"]],
    ["I am the child", ["io", "sono", "il", "bambino"], ["tu", "amico", "pane"]],
    ["Please, water", ["per", "favore", "acqua"], ["grazie", "pane", "casa"]],
    ["The friend eats bread", ["l'amico", "mangia", "pane"], ["io", "acqua", "casa"]],
  ],
  pt: [
    ["I am a friend", ["eu", "sou", "um", "amigo"], ["você", "casa", "pão"]],
    ["The cat drinks water", ["o", "gato", "bebe", "água"], ["criança", "leite", "obrigado"]],
    ["Good morning, friend", ["bom", "dia", "amigo"], ["boa", "noite", "obrigado"]],
    ["I eat bread", ["eu", "como", "pão"], ["água", "você", "casa"]],
    ["How are you", ["como", "você", "está"], ["obrigado", "bem", "sou"]],
    ["Thanks a lot, friend", ["muito", "obrigado", "amigo"], ["favor", "noite", "eu"]],
    ["I am the child", ["eu", "sou", "a", "criança"], ["você", "amigo", "pão"]],
    ["Please, water", ["por", "favor", "água"], ["obrigado", "pão", "casa"]],
    ["The friend eats bread", ["o", "amigo", "come", "pão"], ["eu", "água", "casa"]],
  ],
  ja: [
    ["I am a friend", ["watashi", "wa", "tomodachi", "desu"], ["anata", "ie", "pan"]],
    ["The cat drinks water", ["neko", "wa", "mizu", "wo", "nomimasu"], ["kodomo", "gyuunyuu", "arigatou"]],
    ["Good morning, friend", ["ohayou", "gozaimasu", "tomodachi"], ["oyasumi", "onegaishimasu", "watashi"]],
    ["I eat bread", ["watashi", "wa", "pan", "wo", "tabemasu"], ["mizu", "anata", "ie"]],
    ["How are you", ["ogenki", "desu", "ka"], ["arigatou", "onegaishimasu", "tomodachi"]],
    ["Thanks a lot, friend", ["hontouni", "arigatou", "tomodachi"], ["onegaishimasu", "oyasumi", "watashi"]],
    ["I am the child", ["watashi", "wa", "kodomo", "desu"], ["anata", "tomodachi", "pan"]],
    ["Please, water", ["mizu", "onegaishimasu"], ["arigatou", "pan", "ie"]],
    ["The friend eats bread", ["tomodachi", "wa", "pan", "wo", "tabemasu"], ["watashi", "mizu", "ie"]],
  ],
  // English course translates FROM Spanish, since a course needs a source language.
  en: [
    ["Yo soy un amigo", ["I", "am", "a", "friend"], ["you", "house", "bread"]],
    ["El gato bebe agua", ["the", "cat", "drinks", "water"], ["child", "milk", "thanks"]],
    ["Buenos días, amigo", ["good", "morning", "friend"], ["night", "please", "I"]],
    ["Yo como pan", ["I", "eat", "bread"], ["water", "you", "house"]],
    ["Cómo estás", ["how", "are", "you"], ["thanks", "please", "am"]],
    ["Muchas gracias, amigo", ["thanks", "a", "lot", "friend"], ["please", "night", "I"]],
    ["Yo soy el niño", ["I", "am", "the", "child"], ["you", "friend", "bread"]],
    ["Por favor, agua", ["please", "the", "water"], ["thanks", "bread", "house"]],
    ["El amigo come pan", ["the", "friend", "eats", "bread"], ["I", "water", "house"]],
  ],
};

/* ---------------------------------------------------------
   EXPLANATIONS — why an answer is right. Shown after every question.
   WORD_NOTES follows the 20-word order above; SENTENCE_NOTES follows BUILD_SENTENCES.
--------------------------------------------------------- */
const WORD_NOTES = {
  es: [
    "“el” is “the” for masculine words. A female cat is “la gata”.",
    "The double rr in “perro” is rolled. With one r, “pero” means “but”.",
    "“agua” is feminine, but takes “el” because it starts with a stressed “a” sound.",
    "“pan” is masculine even though it doesn’t end in -o, so it takes “el”.",
    "“la” is “the” for feminine words. “mujer” can also mean “wife”.",
    "The h is silent: say “OM-breh”.",
    "The -o ending is for a male friend. A female friend is “la amiga”.",
    "Words ending in -a are usually feminine, so “la”. “en casa” means “at home”.",
    "Literally “good days”. “día” is masculine, so it’s “buenos”.",
    "“noche” is feminine, so “buenas”. You can say it as hello or goodbye at night.",
    "Always ends in s. “muchas gracias” means “thanks a lot”.",
    "Literally “as a favour”. It can go at the start or end of a request.",
    "“soy” comes from “ser”, used for who or what you are. “yo” is often left out.",
    "“tú” is the casual “you”. Without the accent, “tu” means “your”.",
    "“estás” comes from “estar”, used for how you feel right now.",
    "“como” means “I eat”, from “comer”. The -o ending already says “I”.",
    "Feminine, so “la”. The z sounds like s in Latin America.",
    "“leche” ends in -e, which doesn’t show gender, so learn it as “la leche”.",
    "“bebo” means “I drink”. No “el” is needed for some water.",
    "ñ sounds like “ny” in “canyon”. A girl is “la niña”.",
  ],
  fr: [
    "“le” is “the” for masculine words. The final t is silent: “sha”.",
    "Masculine, so “le”. It sounds like “shyan” with a nasal ending.",
    "“la” shrinks to “l’” before a vowel. All of “eau” sounds like “oh”.",
    "Masculine, so “le”. “ain” is a nasal sound.",
    "Feminine, so “la”. Say “fam”. It can also mean “wife”.",
    "“le” becomes “l’” because the h is silent.",
    "“l’” goes before a vowel. A female friend is “l’amie”, which sounds the same.",
    "Feminine, so “la”. “à la maison” means “at home”.",
    "“bon” (good) + “jour” (day). It works all day, not only in the morning.",
    "“nuit” is feminine, so “bonne”. Say it when going to bed.",
    "“merci beaucoup” means “thank you very much”.",
    "Literally “if it pleases you”. With friends it’s “s’il te plaît”.",
    "“suis” comes from “être” (to be). French needs the “je”.",
    "“es” sounds like “eh”. “tu” is for friends and family.",
    "Literally “how is it going”. A short “ça va ?” works too.",
    "From “manger” (to eat). The final e is silent.",
    "Feminine, so “la”. A “pomme de terre” (earth apple) is a potato.",
    "Masculine, so “le”. “ait” sounds like “eh”.",
    "“de l’” means “some”. French needs it before an amount you can’t count.",
    "“l’” goes before a vowel. The word works for a boy or a girl.",
  ],
  de: [
    "Feminine, so “die”. All German nouns start with a capital.",
    "Masculine, so “der”. The final d sounds like t.",
    "Neuter, so “das”. German w sounds like English v.",
    "Neuter, so “das”. The noun keeps its capital B.",
    "Feminine, so “die”. “Frau” also means “Mrs” and “wife”.",
    "“Mann” (man) has two n’s. “man” with one n means “one” or “people”.",
    "“eu” sounds like “oy”. A female friend is “die Freundin”.",
    "Neuter, so “das”. “zu Hause” means “at home”.",
    "“Morgen” is masculine, so the greeting uses “guten”.",
    "“Nacht” is feminine, so it’s “gute”, not “guten”.",
    "“danke schön” is a warmer “thank you very much”.",
    "Means “please”, and also “you’re welcome”.",
    "“bin” is the “I” form of “sein” (to be).",
    "“bist” goes with “du”, the casual “you”. The polite form is “Sie sind”.",
    "Literally “how goes it to you”. To be polite, use “Ihnen” instead of “dir”.",
    "From “essen” (to eat). The “ich” form ends in -e.",
    "Masculine, so “der”. More than one is “die Äpfel”.",
    "Feminine, so “die”. The ch is a soft hiss.",
    "“trinke” means “I drink”. No article is needed for some water.",
    "Neuter even though it’s a person, so “das”.",
  ],
  it: [
    "“il” is “the” for masculine words. Hold the double tt a little longer.",
    "Masculine even though it ends in -e. Here “c” sounds like k.",
    "“la” becomes “l’” before a vowel. “cqu” sounds like “kkw”.",
    "Masculine, so “il”. Say both vowels: “PA-neh”.",
    "Feminine, so “la”. Hold the double nn a little longer.",
    "“l’” goes before a vowel. More than one is “gli uomini”.",
    "“l’” goes before a vowel. A female friend is “l’amica”.",
    "Feminine, so “la”. “a casa” means “at home”.",
    "“buon” (good) + “giorno” (day), written as one word.",
    "“buona” + “notte” (night), written as one word. Say it at bedtime.",
    "The z sounds like “ts”. “grazie mille” means “thanks a lot”.",
    "Literally “as a favour”. “per piacere” works too.",
    "“sono” comes from “essere” (to be). “io” is often left out.",
    "“sei” goes with the casual “tu”. “sei” also means the number six.",
    "“stai” comes from “stare”, used for how you feel.",
    "From “mangiare”. “gi” before a vowel sounds like the j in “jam”.",
    "Feminine, so “la”. It has only one l.",
    "Masculine, so “il”. Hold the double tt.",
    "“bevo” means “I drink”, from “bere”. No article is needed for some water.",
    "A boy or a child. A girl is “la bambina”.",
  ],
  pt: [
    "“o” is “the” for masculine words. A female cat is “a gata”.",
    "“ch” sounds like “sh”. In Portugal people usually say “o cão”.",
    "Feminine, so “a”. The accent shows where the stress goes.",
    "“ão” is a nasal sound: let the air go through your nose.",
    "Feminine, so “a”. “lh” sounds like the “lli” in “million”.",
    "The h is silent and the ending “em” is nasal.",
    "The -o ending is for a male friend. A female friend is “a amiga”.",
    "Feminine, so “a”. One s between vowels sounds like z.",
    "“dia” is masculine even though it ends in -a, so “bom”.",
    "“noite” is feminine, so “boa”, not “bom”.",
    "Literally “obliged”. Men say “obrigado”, women say “obrigada”.",
    "Literally “as a favour”. It’s spelled the same as in Spanish.",
    "“sou” comes from “ser” (to be), used for who or what you are.",
    "“você” takes the same verb form as he and she: “é”. Without the accent, “e” means “and”.",
    "“está” comes from “estar”, used for how you feel right now.",
    "“como” means “I eat”, from “comer”. The same word can also mean “how”.",
    "“ç” sounds like s, and “ã” is nasal.",
    "Masculine in Portuguese, so “o”. (In Spanish, milk is feminine.)",
    "“bebo” means “I drink”. No article is needed for some water.",
    "Always takes “a”, even for a boy.",
  ],
  ja: [
    "Japanese has no word for “the”, so “neko” covers “a cat” and “the cat”.",
    "No article and no plural: “inu” can be one dog or many.",
    "Cool or room-temperature water. Hot water is “oyu”.",
    "Borrowed from the Portuguese word “pão”.",
    "Literally “woman person”, a polite way to say “a woman”. “no” links the words.",
    "“otoko” is male, “no” links the words, “hito” is person.",
    "Works for one friend or several, male or female.",
    "Say both vowels: “i-e”. It means the house itself.",
    "The polite morning greeting. Friends just say “ohayou”.",
    "Said before sleeping. It is related to “yasumu” (to rest).",
    "Add “gozaimasu” to make it more polite.",
    "Used when asking for something, usually at the end of the request.",
    "“watashi” is I, and “wa” marks the topic: “as for me…”.",
    "“anata” is you, and “wa” marks the topic. People often use a name instead.",
    "“genki” is well, “desu” is are, and “ka” turns it into a question.",
    "Topic first, verb last. “-masu” is the polite ending.",
    "No article: “ringo” is “an apple” or “the apple”.",
    "Literally “cow milk”. “uu” is a long u.",
    "“wo” marks what you drink, and the verb comes last.",
    "One child or several: there is no separate plural.",
  ],
  en: [
    "“the” is the same for every noun. English has no masculine or feminine “the”.",
    "“the dog” is a particular dog. “a dog” is any dog.",
    "You can’t count water, so it usually has no “a” and no plural.",
    "You can’t count bread. Say “some bread” or “a slice of bread”.",
    "One woman, two women (said “WIM-in”).",
    "The plural is irregular: one man, two men.",
    "The same word for men and women. It sounds like “frend”.",
    "“house” is the building. “home” is where you live: “I’m going home”.",
    "Used until about noon.",
    "Only for bedtime or goodbye. To say hello at night, use “good evening”.",
    "“thanks” is the casual way to say it.",
    "Put it at the start or end of a request to be polite.",
    "“I” is always a capital letter. The short form is “I’m”.",
    "The short form is “you’re”. “your” means something belongs to you.",
    "A common hello. A usual reply is “I’m fine, thanks”.",
    "After “I” it’s “eat”. After “he” or “she” it’s “eats”.",
    "It starts with a vowel sound, so say “an apple”, not “a apple”.",
    "You can’t count milk, so in everyday talk there is no “a milk”.",
    "The order is who, action, thing. No “the” for water in general.",
    "The plural is irregular: one child, two children.",
  ],
};
const SENTENCE_NOTES = {
  es: [
    "yo (I), soy (am), un (a), amigo (friend): the same order as English.",
    "“el gato” comes first, then “bebe” (drinks), the form for he, she or it.",
    "The greeting comes first and the person you’re greeting comes last.",
    "yo (I), como (eat), pan (bread): the same order as English.",
    "cómo (how) + estás (are you). The -ás ending already means “you”.",
    "“muchas” ends in -as to match “gracias”.",
    "“el niño” is “the child”. “un niño” would be “a child”.",
    "“por favor” stays together, next to what you’re asking for.",
    "“come” is the form for he or she. “como” is only for “I”.",
  ],
  fr: [
    "je (I), suis (am), un (a), ami (friend): the same order as English.",
    "le chat (the cat), boit (drinks), de l’eau (some water). French needs the “de”.",
    "The greeting comes first. “mon ami” means “my friend”.",
    "je (I), mange (eat), du pain (some bread). “du” is “de” + “le”.",
    "comment (how), ça (it), va (goes).",
    "“merci beaucoup” stays together, then the person.",
    "“enfant” starts with a vowel, so “le” shrinks into “l’enfant”.",
    "Say what you want first (de l’eau), then “s’il vous plaît”.",
    "“l’ami” is the friend, “mange” is eats, “le pain” is the bread.",
  ],
  de: [
    "ich (I), bin (am), ein (a), Freund (friend): the same order as English.",
    "die Katze (the cat), trinkt (drinks), Wasser. “trinkt” is for he, she or it.",
    "The greeting comes first, then who you’re greeting.",
    "ich (I), esse (eat), Brot (bread). Nouns keep their capital.",
    "Literally “how goes it to you”: wie, geht, es, dir.",
    "“vielen Dank” means “many thanks”, then the person.",
    "“Kind” is neuter, so “the child” is “das Kind”.",
    "“bitte” comes first, then what you want.",
    "“isst” is for he or she. “esse” is only for “ich”.",
  ],
  it: [
    "io (I), sono (am), un (a), amico (friend): the same order as English.",
    "il gatto (the cat), beve (drinks), acqua (water).",
    "The greeting comes first, then the person.",
    "io (I), mangio (eat), pane (bread).",
    "come (how) + stai (are you). The verb already means “you”.",
    "“grazie mille” is literally “a thousand thanks”.",
    "“il” means “the”, so this is “the child”, not “a child”.",
    "“per favore” stays together, next to what you want.",
    "“mangia” is for he or she. “mangio” is only for “io”.",
  ],
  pt: [
    "eu (I), sou (am), um (a), amigo (friend): the same order as English.",
    "o gato (the cat), bebe (drinks), água (water).",
    "The greeting comes first, then the person.",
    "eu (I), como (eat), pão (bread).",
    "como (how), você (you), está (are). The question keeps this order.",
    "“muito obrigado” means “thank you very much”.",
    "“a criança” takes “a” for “the”, even for a boy.",
    "“por favor” stays together, next to what you want.",
    "“come” is for he or she. “como” is only for “eu”.",
  ],
  ja: [
    "Topic first (watashi wa), then what you are, and “desu” (am) at the end.",
    "neko wa (the cat), mizu wo (water, the thing drunk), nomimasu (drinks). The verb goes last.",
    "The greeting comes first, then who you’re greeting.",
    "watashi wa (I), pan wo (bread), tabemasu (eat): literally “I bread eat”.",
    "ogenki (well), desu (are), ka (makes it a question).",
    "hontouni (really) + arigatou (thanks), then the person.",
    "watashi wa (I), kodomo (child), desu (am). “desu” closes the sentence.",
    "Name what you want (mizu), then ask with “onegaishimasu”.",
    "The verb stays “tabemasu”: it doesn’t change for he or she.",
  ],
  en: [
    "Who (I), the verb (am), then “a friend”.",
    "Who (the cat), the verb (drinks), what (water). He, she and it add -s.",
    "The greeting comes first, then who you’re greeting.",
    "Who (I), the verb (eat), what (bread).",
    "In a question, “are” comes before “you”.",
    "“thanks a lot” is a friendly “thank you very much”.",
    "“the child” is a particular child. “a child” is any child.",
    "“please” can come first, then what you want.",
    "“eats” has an -s because the friend is a he or a she.",
  ],
};

const LESSON_DEFS = [
  ["Animals & Water", [0, 1, 2, 3]],
  ["People & Home", [4, 5, 6, 7]],
  ["Greetings", [8, 9, 10, 11]],
  ["Basic Verbs", [12, 13, 14, 15]],
  ["Food & Drink", [16, 17, 18, 19]],
  ["Mix Review", [0, 4, 8, 12]],
  ["Daily Phrases", [1, 5, 9, 13]],
  ["Review Round", [2, 6, 10, 14]],
  ["Big Challenge", [3, 7, 11, 15]],
];

/* Every course: { name, flag, subtitle?, source[], target[], sentences[] }
   source = the words the prompt is shown in. target = the words being learned. */
const COURSES = {
  es: { name: "Spanish", flag: "🇪🇸" },
  fr: { name: "French", flag: "🇫🇷" },
  de: { name: "German", flag: "🇩🇪" },
  it: { name: "Italian", flag: "🇮🇹" },
  pt: { name: "Portuguese", flag: "🇧🇷" },
  ja: { name: "Japanese", flag: "🇯🇵", subtitle: "romaji" },
  en: { name: "English", flag: "🇬🇧" },
};
// The same words in every language, in the same order, so any pair of languages makes a course.
const WORDS = { en: EN_WORDS, ...TRANSLATIONS };
const PICTURES = [...BASE_PICTURES]; // one per word, same order
const FIRST_WORDS = 20, FIRST_SENTENCES = 9, UNIT_WORDS = 12; // the original course, then 12 new words per unit
const isPicture = (text) => /\p{Extended_Pictographic}/u.test(text);
// "native" is the language the learner speaks best. Learning that same language means practising it with pictures.
const nativeFor = (target, native) => (native && COURSES[native] ? native : target === "en" ? "es" : "en");
// Sentence i written in the learner's own language.
function sentencePrompt(native, i) {
  if (native === "en") return BUILD_SENTENCES.es[i][0];
  if (native === "es") return BUILD_SENTENCES.en[i][0];
  const text = BUILD_SENTENCES[native][i][1].join(" ");
  return text[0].toUpperCase() + text.slice(1);
}

function buildPool(code, native) {
  const picture = native === code; // no translation to show, so a picture stands in for it
  return WORDS[code].map((to, i) => ({ from: picture ? PICTURES[i] : WORDS[native][i], to, note: WORD_NOTES[code][i], picture }));
}
function pickDistractors(pool, idx, n) {
  // Wrong choices come from the word's own block (the first 20, or its unit), not from far ahead.
  const size = idx < FIRST_WORDS ? FIRST_WORDS : UNIT_WORDS;
  const start = idx < FIRST_WORDS ? 0 : idx - ((idx - FIRST_WORDS) % UNIT_WORDS);
  const res = [];
  let offset = 3;
  while (res.length < n) {
    const cand = start + ((idx - start + offset) % size);
    if (cand !== idx && !res.includes(cand)) res.push(cand);
    offset++;
  }
  return res.map((i) => pool[i].to);
}
function rotate(arr, n) {
  const k = ((n % arr.length) + arr.length) % arr.length;
  return arr.slice(k).concat(arr.slice(0, k));
}
function makeSelect(pool, idx, wrong = 3) {
  const answer = pool[idx].to;
  const options = rotate([answer, ...pickDistractors(pool, idx, wrong)], idx);
  return { type: "select", prompt: pool[idx].from, answer, options, note: pool[idx].note };
}
function makeBuild(promptText, target, extra, note) {
  return { type: "build", promptEn: promptText, target, bank: rotate([...target, ...extra], target.length), note };
}
/* Mix up the word tiles, never leaving the whole answer sitting there in order. */
function scramble(bank, target) {
  const answer = ` ${target.join(" ")} `;
  let mixed = shuffle(bank);
  for (let n = 0; n < 20 && ` ${mixed.join(" ")} `.includes(answer); n++) mixed = shuffle(bank);
  return mixed;
}
/* Listen: hear the target-language word, pick its meaning in the source language. */
function makeListen(pool, idx, wrong = 3) {
  const answer = pool[idx].from;
  const others = pickDistractors(pool, idx, wrong).map((t) => pool.find((p) => p.to === t).from);
  return { type: "listen", say: pool[idx].to, answer, options: rotate([answer, ...others], idx + 1), note: pool[idx].note };
}
/* Type: see the source word, type the translation yourself. */
function makeType(pool, idx) {
  return { type: "type", prompt: pool[idx].from, answer: pool[idx].to, note: pool[idx].note };
}
/* Lenient comparison: ignores case, accents and punctuation ("l'eau" == "Leau", "dias" == "días"). */
function normAnswer(str) {
  return str.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase().replace(/[^\p{L}\p{N}\s]/gu, "").replace(/\s+/g, " ").trim();
}
/* -> "exact" | "close" (right letters, wrong accents/case) | "wrong" */
function gradeTyped(input, answer) {
  const a = input.trim().replace(/\s+/g, " ");
  if (a.toLowerCase() === answer.toLowerCase()) return "exact";
  return normAnswer(a) !== "" && normAnswer(a) === normAnswer(answer) ? "close" : "wrong";
}
/* Say what went wrong with a typed answer. */
function explainTyped(input, exercise, pool) {
  const typed = input.trim().replace(/\s+/g, " ").normalize("NFC");
  const answer = exercise.answer.normalize("NFC");
  const other = pool.find((p) => normAnswer(p.to) === normAnswer(typed));
  if (other) return other.picture
    ? `“${other.to}” is a real word, but it is ${other.from}, not ${exercise.prompt}.`
    : `“${other.to}” is a real word, but it means “${other.from}”, not “${exercise.prompt}”.`;
  const plain = (c) => c.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();
  let n = 0;
  while (n < typed.length && n < answer.length && plain(typed[n]) === plain(answer[n])) n++;
  if (n === 0) return `You typed “${typed}”. The answer starts differently, with “${answer[0]}”.`;
  if (n === answer.length) return `You typed “${typed}”. That has extra letters after “${answer}”.`;
  return `You typed “${typed}”. It is right up to “${answer.slice(0, n).trim()}”, then it goes wrong.`;
}
/* Point at the first word that is out of place in a built sentence. */
function explainBuild(built, target) {
  const i = built.findIndex((w, k) => w !== target[k]);
  if (i < 0) return "";
  const picked = built[i];
  return target.includes(picked)
    ? `Word ${i + 1} should be “${target[i]}”. “${picked}” belongs in the sentence, but not in that spot.`
    : `Word ${i + 1} should be “${target[i]}”. “${picked}” doesn’t belong in this sentence at all.`;
}
/* Match: pair every source word with its translation. */
function makeMatch(pool, idxs) {
  const pairs = idxs.map((i) => ({ from: pool[i].from, to: pool[i].to, note: pool[i].note }));
  return { type: "match", pairs, rightOrder: rotate(pairs.map((p) => p.to), 2) };
}
function buildLessonsForLanguage(code, native) {
  const pool = buildPool(code, native);
  const sentences = BUILD_SENTENCES[code];
  return LESSON_DEFS.map(([title, idxs], i) => {
    const [, target, extra] = sentences[i];
    const promptText = sentencePrompt(native, i);
    return {
      id: `${code}-l${i}`,
      title,
      exercises: [
        ...idxs.map((idx) => makeSelect(pool, idx)),
        makeMatch(pool, idxs),
        makeListen(pool, idxs[2]),
        // From lesson 3 on, also make the learner recall a word from memory.
        ...(i >= 2 ? [makeType(pool, idxs[3])] : []),
        makeBuild(promptText, target, extra, SENTENCE_NOTES[code][i]),
      ],
    };
  });
}
function buildUnitsForLanguage(code, native) {
  const lessons = buildLessonsForLanguage(code, native);
  const colors = [[C.brand, C.brandDark], [C.gold, C.goldDark], [C.error, C.errorDark]];
  const titles = ["Basics", "Everyday Words", "Daily Life", ...MORE_UNITS.map((u) => u.title)];
  return titles.map((title, u) => ({ title, accent: colors[u % 3][0], accentDark: colors[u % 3][1], lessons: lessons.slice(u * 3, u * 3 + 3) }));
}
function flattenUnits(units) {
  return units.flatMap((u, ui) => u.lessons.map((l, li) => ({ ...l, ui, li })));
}
/* ---------------------------------------------------------
   MID-UNIT TESTS: one per unit, after its second lesson. TESTS[n] belongs to unit n,
   so the first is easy and the last is hard. Tests are optional and separate from the
   lesson list (saved progress uses lesson numbers). No retries inside a test, no hearts lost.
   lessons = whose words and sentences can be asked. The other numbers are how many of each question.
--------------------------------------------------------- */
const TEST_AFTER = 2; // lessons of a unit to finish before its test opens
const TESTS = [
  { level: "Easy", color: C.success, dark: C.successDark, text: "#157A47", lessons: [0, 1], pick: 4, choices: 3, listen: 1, type: 0, match: 3, build: 0, decoys: 0, hint: true, pass: 60, xp: 20, gems: 5 },
  { level: "Medium", color: C.gold, dark: C.goldDark, text: "#8A6100", lessons: [2, 3, 4], pick: 3, choices: 4, listen: 1, type: 2, match: 4, build: 1, decoys: 0, hint: true, pass: 70, xp: 35, gems: 8 },
  { level: "Hard", color: C.error, dark: C.errorDark, text: "#C4244A", lessons: [0, 1, 2, 3, 4, 5, 6, 7], pick: 0, choices: 4, listen: 2, type: 6, match: 0, build: 2, decoys: 2, hint: false, pass: 80, xp: 50, gems: 12 },
];
const testLength = (t) => t.pick + t.listen + t.type + (t.match ? 1 : 0) + t.build;
const testPassMark = (t, total) => Math.ceil((total * t.pass) / 100);
/* A fresh shuffle every attempt. Each word is asked once, so no question gives away another. */
function buildTest(code, native, ui, canListen) {
  const t = TESTS[ui];
  const pool = buildPool(code, native);
  const words = shuffle([...new Set(t.lessons.flatMap((i) => LESSON_DEFS[i][1]))]);
  const take = (n) => words.splice(0, n);
  const mixed = (ex) => ({ ...ex, options: shuffle(ex.options) });
  // A picture alone can be hard to name ("you are" is 👉), so picture mode keeps the first-letter hint.
  const typed = (i) => ({ ...makeType(pool, i), noHint: !t.hint && !pool[i].picture });
  const picked = (i) => mixed(makeSelect(pool, i, t.choices - 1));
  // No voice for this language: swap in a written question of similar difficulty, so the length stays the same.
  const heard = (i) => (canListen ? mixed(makeListen(pool, i, t.choices - 1)) : t.type ? typed(i) : picked(i));
  const sentence = (i) => {
    const [, target, extra] = BUILD_SENTENCES[code][i];
    const used = new Set([...target, ...extra].map((w) => w.toLowerCase()));
    const decoys = shuffle([...new Set(BUILD_SENTENCES[code].slice(0, FIRST_SENTENCES).flatMap((s) => s[1]))].filter((w) => !used.has(w.toLowerCase()))).slice(0, t.decoys);
    const ex = makeBuild(sentencePrompt(native, i), target, [...extra, ...decoys], SENTENCE_NOTES[code][i]);
    return { ...ex, bank: scramble(ex.bank, ex.target) };
  };
  return shuffle([
    ...take(t.pick).map(picked),
    ...take(t.listen).map(heard),
    ...take(t.type).map(typed),
    ...(t.match ? [makeMatch(pool, take(t.match))] : []),
    ...shuffle(t.lessons).slice(0, t.build).map(sentence),
  ]);
}
const OFFSETS = [0, 64, 96, 64, 0, -64, -96, -64];

/* ---------------------------------------------------------
   DATE / STREAK HELPERS
--------------------------------------------------------- */
// Local calendar date (not UTC) so streaks roll over at the user's own midnight.
function dateStr(d) {
  const p = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}
function todayStr() { return dateStr(new Date()); }
function yesterdayStr() {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return dateStr(d);
}
// Whole calendar days from a to b (both "YYYY-MM-DD"); noon avoids DST edge cases.
function daysBetween(a, b) {
  return Math.round((new Date(`${b}T12:00:00`) - new Date(`${a}T12:00:00`)) / 86400000);
}
/* A streak counts days you actually STUDIED (finished a lesson), not days you opened the app.
   On launch, a gap of N missed days is covered by N streak freezes if you own enough;
   otherwise the streak resets to 0. Returns the (possibly updated) streak fields. */
function reconcileStreak({ streak = 0, lastStudy = null, freezes = 0 }) {
  if (!lastStudy || !streak) return { streak: 0, lastStudy, freezes, usedFreezes: 0 };
  const missed = daysBetween(lastStudy, todayStr()) - 1; // 0 = studied today or yesterday
  if (missed <= 0) return { streak, lastStudy, freezes, usedFreezes: 0 };
  if (freezes >= missed) return { streak, lastStudy: yesterdayStr(), freezes: freezes - missed, usedFreezes: missed };
  return { streak: 0, lastStudy, freezes, usedFreezes: 0 };
}
/* Finishing a lesson: first one of the day extends the streak. */
function streakAfterStudy(streak, lastStudy) {
  const today = todayStr();
  if (lastStudy === today) return { streak: Math.max(streak, 1), lastStudy };
  if (lastStudy === yesterdayStr()) return { streak: streak + 1, lastStudy: today };
  return { streak: 1, lastStudy: today };
}
const DAILY_GOAL = 50;
const FREEZE_COST = 20;
const MAX_FREEZES = 2;
const XP_PER_LEVEL = 250; // a lesson is worth ~100-125 XP, so a level is about two lessons
const levelOf = (xp) => Math.floor(xp / XP_PER_LEVEL) + 1;
const xpInLevel = (xp) => xp % XP_PER_LEVEL;
const comboBonus = (combo) => (combo >= 3 ? 5 : 0); // +5 XP for every correct answer from the 3rd in a row

/* "Did you know?" cards shown after each lesson, so a finished lesson teaches one more thing. */
const TIPS = {
  es: ["Spanish asks questions with a mark at both ends: ¿Cómo estás? The upside-down ¿ tells you a question is coming.", "Nouns have gender: el gato, la casa. Words ending in -o are usually masculine, -a usually feminine.", "'Tú' is casual and 'usted' is polite. Use usted with elders or in formal places."],
  fr: ["French final consonants are often silent: 'petit' sounds like 'puh-tee'. Liaison revives them before a vowel.", "'L'eau' and 'l'ami' drop the vowel of 'le/la' before a vowel sound. That's called elision.", "'Tu' is friends and family; 'vous' is polite or plural. 's'il vous plaît' literally means 'if it pleases you'."],
  de: ["Every German noun is capitalised: der Hund, das Wasser. It makes nouns easy to spot!", "German has three genders: der, die, das. Learn each noun together with its article.", "'Guten Morgen' is used until about 10 a.m. After that, 'Guten Tag' takes over."],
  it: ["Double consonants matter in Italian: 'pala' (shovel) and 'palla' (ball) are different words.", "Italian is written the way it sounds, so once you know the letters you can read almost anything aloud.", "'Buongiorno' is for the day, 'buonasera' for the evening, 'buonanotte' only when going to bed."],
  pt: ["The ã in 'pão' is a nasal vowel. Let some air out through your nose as you say it.", "Brazilian Portuguese says 'você' for 'you'. In Portugal, many people prefer 'tu' with friends.", "'Obrigado' changes with the speaker: men say obrigado, women say obrigada."],
  ja: ["Japanese has three scripts: hiragana, katakana and kanji. Here we use romaji (Latin letters) to start gently.", "'Wa' marks the topic of a sentence and 'wo' marks what the action is done to: 'pan wo tabemasu'.", "Japanese verbs go at the END of the sentence: 'watashi wa pan wo tabemasu', literally 'I bread eat'."],
  en: ["English has no 'tú/usted' split: 'you' works for everyone, from friends to the king.", "English spelling is tricky: 'through', 'though' and 'tough' all end in -ough but sound different.", "English verbs barely change: 'I eat, you eat, we eat'. Only 'he/she/it eats' gets an -s."],
};

/* ---------------------------------------------------------
   STORAGE — uses the host's window.storage when present
   (Claude artifacts), otherwise falls back to localStorage.
   A missing key resolves to null either way.
--------------------------------------------------------- */
const store = {
  async get(key) {
    try {
      if (window.storage) {
        const r = await window.storage.get(key, false);
        return r?.value ?? null;
      }
      return window.localStorage.getItem(key);
    } catch { return null; }
  },
  async set(key, value) {
    try {
      if (window.storage) await window.storage.set(key, value, false);
      else window.localStorage.setItem(key, value);
    } catch { /* storage unavailable — progress just won't persist */ }
  },
};

/* ---------------------------------------------------------
   SIGN-IN SECURITY
   Honest scope: everything lives in this device's browser storage, so this protects accounts from
   casual access, shoulder-surfing and shared devices. It cannot stop someone who can read the
   browser's raw storage (that needs a real server).
   - Passwords are never stored: only a salted PBKDF2-SHA256 hash (150k rounds, random 16-byte salt).
   - Old SHA-256 / djb2 hashes still work once, then are upgraded to PBKDF2 on that sign-in.
   - Repeated wrong passwords lock the account for a growing delay (30s, 1m, 2m ... max 15m).
   - "Keep me signed in" is an expiring session (14 days), not a permanent bypass.
--------------------------------------------------------- */
const PBKDF2_ITER = 150000;
const SESSION_DAYS = 14;
const MAX_FREE_TRIES = 3;
const COMMON_PASSWORDS = ["password", "12345678", "123456789", "qwertyui", "iloveyou", "11111111", "abcd1234", "password1", "letmein1", "pondtalk", "lingoleap"];
const hasCrypto = () => typeof crypto !== "undefined" && !!crypto.subtle && !!crypto.getRandomValues;
const toHex = (buf) => [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
const fromHex = (h) => new Uint8Array((h.match(/../g) || []).map((x) => parseInt(x, 16)));
function safeEqual(a, b) { // compare without bailing at the first differing character
  if (typeof a !== "string" || typeof b !== "string" || a.length !== b.length) return false;
  let d = 0;
  for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return d === 0;
}
async function derive(pass, salt, iter) {
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(pass), "PBKDF2", false, ["deriveBits"]);
  return toHex(await crypto.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", salt, iterations: iter }, key, 256));
}
async function makeCredential(pass) {
  const salt = crypto.getRandomValues(new Uint8Array(16));
  return JSON.stringify({ v: 2, iter: PBKDF2_ITER, salt: toHex(salt), hash: await derive(pass, salt, PBKDF2_ITER) });
}
// NOTE: the "lingoleap:" prefix below is the app's old name. It must stay, or old accounts could no longer sign in.
// Hashes written by earlier versions of the app (unsalted), kept only so those accounts can sign in once.
async function legacySha(name, pass) {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(`lingoleap:${name.toLowerCase()}:${pass}`));
  return toHex(buf);
}
function legacyDjb(name, pass) {
  let h = 5381;
  for (const ch of `lingoleap:${name.toLowerCase()}:${pass}`) h = ((h << 5) + h + ch.charCodeAt(0)) | 0;
  return "x" + (h >>> 0).toString(16);
}
/* -> { ok, upgrade } ; upgrade = the stored credential was an old format and should be rewritten. */
async function checkCredential(name, pass, stored) {
  let rec = null;
  try { rec = stored && stored.startsWith("{") ? JSON.parse(stored) : null; } catch { rec = null; }
  if (rec && rec.v === 2) {
    const h = await derive(pass, fromHex(rec.salt), rec.iter || PBKDF2_ITER);
    return { ok: safeEqual(h, rec.hash), upgrade: (rec.iter || 0) < PBKDF2_ITER };
  }
  const old = stored && stored.startsWith("x") ? legacyDjb(name, pass) : await legacySha(name, pass);
  return { ok: safeEqual(old, stored || ""), upgrade: true };
}
function validateNewAccount(name, pass) {
  if (!/^[A-Za-z0-9_.-]{3,24}$/.test(name)) return "Username: 3–24 letters, numbers, dots, dashes or underscores.";
  if (pass.length < 8) return "Password must be at least 8 characters.";
  if (pass.toLowerCase().includes(name.toLowerCase())) return "Password can't contain your username.";
  if (COMMON_PASSWORDS.includes(pass.toLowerCase())) return "That password is too common. Pick something harder to guess.";
  if (!/[A-Za-z]/.test(pass) || !/[0-9]/.test(pass)) return "Use both letters and numbers in your password.";
  return "";
}
function passwordStrength(pass) { // 0-4, for the meter on the sign-up form
  let n = 0;
  if (pass.length >= 8) n++;
  if (pass.length >= 12) n++;
  if (/[A-Z]/.test(pass) && /[a-z]/.test(pass)) n++;
  if (/[0-9]/.test(pass) && /[^A-Za-z0-9]/.test(pass)) n++;
  return COMMON_PASSWORDS.includes(pass.toLowerCase()) ? 0 : n;
}
const lockMessage = (ms) => {
  const s = Math.ceil(ms / 1000);
  return `Too many wrong passwords. Try again in ${s >= 60 ? Math.ceil(s / 60) + " min" : s + " s"}.`;
};

/* ---------------------------------------------------------
   SPEECH + SOUND
--------------------------------------------------------- */
const TTS_LANG = { es: "es-ES", fr: "fr-FR", de: "de-DE", it: "it-IT", pt: "pt-BR", ja: "ja-JP", en: "en-US" };
const canSpeak = () => typeof window !== "undefined" && "speechSynthesis" in window && typeof SpeechSynthesisUtterance !== "undefined";
/* The API existing is not enough: Android WebViews and emulators often expose speechSynthesis
   with ZERO voices, so "listen" questions would play nothing and be impossible. Only count speech
   as available when a voice for the course language is actually installed. */
function hasVoiceFor(code) {
  try {
    const want = (TTS_LANG[code] || "en-US").toLowerCase();
    const base = want.split("-")[0];
    return window.speechSynthesis.getVoices().some((v) => (v.lang || "").toLowerCase().replace("_", "-").startsWith(base));
  } catch { return false; }
}
// Romaji read by a Japanese voice sounds wrong, so Japanese gets no audio.
const speechOk = (code) => canSpeak() && code !== "ja" && hasVoiceFor(code);
function speak(text, code) {
  if (!speechOk(code)) return;
  try {
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = TTS_LANG[code] || "en-US";
    u.rate = 0.9;
    window.speechSynthesis.speak(u);
  } catch { /* ignore */ }
}
// Short vibration on phones. Android needs the VIBRATE permission in the manifest; elsewhere it is a no-op.
function buzz(pattern, muted) {
  if (muted) return;
  try { if (navigator.vibrate) navigator.vibrate(pattern); } catch { /* ignore */ }
}
let audioCtx = null;
function beep(kind, muted) {
  if (muted) return;
  try {
    audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
    const notes = { good: [523, 784], bad: [220, 165], done: [523, 659, 784, 1047], combo: [659, 784, 988, 1319], buy: [784, 1047, 1319], badge: [523, 659, 784, 1047, 1319],
      hit: [330, 494, 988], ko: [988, 784, 988, 1319, 1568], hurt: [196, 147, 110], vs: [147, 147, 220, 294] }[kind] || [440]; // boss fights
    notes.forEach((f, i) => {
      const o = audioCtx.createOscillator(), g = audioCtx.createGain();
      o.type = kind === "bad" || kind === "hurt" ? "sawtooth" : "square";
      o.frequency.value = f;
      const t = audioCtx.currentTime + i * 0.09;
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.06, t + 0.01);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.16);
      o.connect(g); g.connect(audioCtx.destination);
      o.start(t); o.stop(t + 0.18);
    });
  } catch { /* ignore */ }
}

/* ---------------- PIXEL ART SPRITES ---------------- */
const PX = "'Press Start 2P', monospace";
const FROG = [
"..OOOO....OOOO..",".OLLWWO..OLLWWO.",".OLWKKO..OLWKKO.","OLLGGGGGGGGGGGDO",
"OLGGGGGGGGGGGGDO","OLGGPPGGGGPPGGDO","OLGGGGGGGGGGGGDO","OLGGMGGGGGGMGGDO",
"OLGGGMMMMMMGGGDO",".OGBBBBBBBBBBDO.","..ODDBBBBBBDDO..",".OGGGOO..OOGGGO.",
".OLGGGO..OGGGGO.",".OOOOOO..OOOOOO."];
const FROG_PAL = {O:"#123524",L:"#7DF5B0",G:"#29CC7A",D:"#1A8F57",W:"#fff",K:"#1C1B29",P:"#FF8FA3",B:"#D5FBE6",M:"#1C1B29",R:"#FF5D73",T:"#9BE8FF"};
function frogRows(mood) {
  const r = [...FROG];
  if (mood === "happy") r[8] = "OLGGGMRRRRMGGGDO";
  if (mood === "sad") { // heavy eyelids, two tear streams and a frown
    r[1] = ".OGGGGO..OGGGGO.";
    r[3] = "OLGTGGGGGGGGTGDO"; r[4] = "OLGTGGGGGGGGTGDO"; r[5] = "OLGTPPGGGGPPTGDO"; r[6] = "OLTTGGGGGGGGTTDO";
    r[7] = "OLGGGMMMMMMGGGDO"; r[8] = "OLGGMGGGGGGMGGDO";
  }
  return r;
}

/* ---------------- HEARTS ----------------
   Hearts carry over between lessons and one comes back every 5 minutes, even while the app is closed.
   "at" is when the current 5-minute wait started (null when full). */
const MAX_HEARTS = 5;
const HEART_MS = 5 * 60 * 1000;
const HEART_REFILL_COST = 30;
const FULL_LIFE = { hearts: MAX_HEARTS, at: null };
function regenHearts({ hearts, at }, now) {
  if (hearts >= MAX_HEARTS) return FULL_LIFE;
  const start = !at || at > now ? now : at; // missing, or the device clock moved backwards
  const gained = Math.floor((now - start) / HEART_MS);
  const total = Math.min(MAX_HEARTS, hearts + gained);
  return total >= MAX_HEARTS ? FULL_LIFE : { hearts: total, at: start + gained * HEART_MS };
}
const mmss = (ms) => { const sec = Math.max(0, Math.ceil(ms / 1000)); return `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, "0")}`; };

/* ---------------- WARDROBE ----------------
   Hats are drawn on 4 extra rows ABOVE the frog (so the base FROG sprite never changes).
   Glasses replace pixels on rows 1-2. Skins just recolour the palette.
   Every row string must be exactly 16 characters wide. */
const HAT_ROWS = 4;
const COSMETICS = {
  skin_blue:   { slot: "skin", name: "Sky Frog",     cost: 25,  pal: { O: "#0D2D4D", L: "#9BE3FF", G: "#35A7F0", D: "#1E73B8", B: "#E3F6FF" } },
  skin_pink:   { slot: "skin", name: "Bubblegum",    cost: 25,  pal: { O: "#5A1736", L: "#FFC2DD", G: "#FF6FAF", D: "#D14585", B: "#FFE6F1" } },
  skin_purple: { slot: "skin", name: "Night Frog",   cost: 40,  pal: { O: "#2A145C", L: "#C9B5FF", G: "#8B5CF6", D: "#5B35B8", B: "#EADFFF" } },
  skin_gold:   { slot: "skin", name: "Golden Frog",  cost: 100, pal: { O: "#6B4300", L: "#FFF1A8", G: "#FFC93C", D: "#D79A12", B: "#FFF6D0" } },
  hat_party:   { slot: "hat",  name: "Party Hat",    cost: 30,
    rows: [".......yy.......", ".......jj.......", "......jhij......", ".....jhihhj....."],
    pal: { y: "#FFC93C", j: "#7A1630", h: "#FF4B6E", i: "#FFFFFF" } },
  hat_crown:   { slot: "hat",  name: "Royal Crown",  cost: 80,
    rows: ["................", "....y..yy..y....", "....yyyyyyyy....", "....YrYYYYrY...."],
    pal: { y: "#FFC93C", Y: "#C98A00", r: "#FF4B6E" } },
  hat_wizard:  { slot: "hat",  name: "Wizard Hat",   cost: 60,
    rows: [".......qq.......", "......qppq......", ".....qppspq.....", "...qqqqqqqqqq..."],
    pal: { q: "#3B1C86", p: "#7C4DFF", s: "#FFC93C" } },
  // Boss loot: never sold. "boss" is the test whose boss drops it. Hat colours use lowercase letters so they can't recolour the frog.
  hat_pirate:  { slot: "hat",  name: "Pirate Hat",   boss: 0,
    rows: [".....hhhhhh.....", "....hhwwwwhh....", "....hhhwwhhh....", "..yyyyyyyyyyyy.."],
    pal: { h: "#1C1B29", w: "#FFFFFF", y: "#FFC93C" } },
  hat_viking:  { slot: "hat",  name: "Viking Helm",  boss: 1,
    rows: [".i............i.", ".ii..ssssss..ii.", "..iissssssssii..", "....yyyyyyyy...."],
    pal: { i: "#E8D3A2", s: "#8D9AB3", y: "#C98A00" } },
  hat_storm:   { slot: "hat",  name: "Storm Crown",  boss: 2,
    rows: ["...c...cc...c...", "...cc.cccc.cc...", "...cccccccccc...", "...jyjjyyjjyj..."],
    pal: { c: "#4CC9F0", j: "#FFC93C", y: "#FF4B6E" } },
  eyes_shades: { slot: "eyes", name: "Cool Shades",  cost: 35,
    rows: { 1: "..kwkkkkkkwkkk..", 2: "..kkkkk..kkkkk.." },
    pal: { k: "#1C1B29", w: "#FFFFFF" } },
};
/* ---------------- BADGES ----------------
   Each badge is a pure test over the player's totals. They are checked in ONE place (an effect in App),
   so it doesn't matter whether a lesson, a purchase or a game caused the change. */
const BADGES = [
  { id: "first_leap",   icon: "🐸", name: "First Leap",    desc: "Finish your first lesson",         test: (c) => c.lessons >= 1 },
  { id: "on_a_roll",    icon: "🔥", name: "On a Roll",     desc: "Reach a 3-day streak",             test: (c) => c.streak >= 3 },
  { id: "perfect_pond", icon: "💎", name: "Perfect Pond",  desc: "Finish a lesson with no mistakes", test: (c) => c.stats.perfect >= 1 },
  { id: "combo_king",   icon: "⚡", name: "Combo King",    desc: "Get 6 answers right in a row",     test: (c) => c.stats.bestCombo >= 6 },
  { id: "gem_hoarder",  icon: "💰", name: "Gem Hoarder",   desc: "Hold 50 gems at once",             test: (c) => c.gems >= 50 },
  { id: "fashion_frog", icon: "🎩", name: "Fashion Frog",  desc: "Buy something from the wardrobe",  test: (c) => Object.keys(c.owned).some((id) => !!COSMETICS[id]?.cost) },
  { id: "memory_master",icon: "🃏", name: "Memory Master", desc: "Get 3 stars in Memory Pond",       test: (c) => c.stats.memory3 >= 1 },
  { id: "polyglot",     icon: "🌍", name: "Polyglot",      desc: "Finish lessons in 2 languages",    test: (c) => c.langs >= 2 },
  { id: "level_5",      icon: "🏆", name: "Level 5",       desc: "Reach level 5",                    test: (c) => levelOf(c.xp) >= 5 },
];
function shuffle(arr) { // Fisher-Yates
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
const COSMETIC_SLOTS = [["skin", "Colours"], ["hat", "Hats"], ["eyes", "Glasses"]];
const DEFAULT_LOOK = { skin: null, hat: null, eyes: null }; // null = classic green / nothing
const SkinCtx = React.createContext(DEFAULT_LOOK);

/* Compose the frog (plus hat, glasses and skin colours) into one sprite grid + palette. */
function composeFrog(mood, look) {
  const base = frogRows(mood).map((r) => [...r]);
  const hat = look.hat && COSMETICS[look.hat];
  const eyes = look.eyes && COSMETICS[look.eyes];
  const top = Array.from({ length: HAT_ROWS }, (_, i) => [...(hat ? hat.rows[i] : ".".repeat(16))]);
  if (eyes) for (const [y, row] of Object.entries(eyes.rows)) [...row].forEach((ch, x) => { if (ch !== ".") base[Number(y)][x] = ch; });
  const skin = look.skin && COSMETICS[look.skin];
  return {
    rows: [...top, ...base].map((r) => r.join("")),
    pal: { ...FROG_PAL, ...(skin ? skin.pal : {}), ...(hat ? hat.pal : {}), ...(eyes ? eyes.pal : {}) },
  };
}
const HEART = [".OO.OO.","OLRRRRO","ORRRRRO",".ORRRO.","..ORO..","...O..."];
const HEART_PAL = {O:"#7A1630",R:"#FF4B6E",L:"#FFB3C1"};
const HEART_OFF = {O:"#B7B3C9",R:"#E7E3F5",L:"#F4F2FA"};
const GEM = ["..OOO..",".OLLWO.","OLLBBBO",".OBBBO.","..OBO..","...O..."];
const GEM_PAL = {O:"#1B1550",L:"#9AA8FF",W:"#fff",B:"#4F3FF0"};
const FLAME = ["...O...","..OYO..",".OYYYO.","OYYRYYO","OYRRRYO",".OYRYO.","..OOO.."];
const FLAME_PAL = {O:"#8A3A00",Y:"#FFC93C",R:"#FF6B3D"};
function PixelSprite({ rows, pal, px = 4 }) {
  const rects = [];
  rows.forEach((r, y) => [...r].forEach((ch, x) => { if (pal[ch]) rects.push(<rect key={x + "-" + y} x={x} y={y} width="1.03" height="1.03" fill={pal[ch]} />); }));
  return <svg width={rows[0].length * px} height={rows.length * px} viewBox={`0 0 ${rows[0].length} ${rows.length}`} shapeRendering="crispEdges" style={{ display: "block" }} aria-hidden="true">{rects}</svg>;
}
function PixelFrog({ px = 6, mood = "idle", look: lookProp, still = false }) {
  const ctxLook = React.useContext(SkinCtx);
  const { rows, pal } = composeFrog(mood, lookProp || ctxLook);
  return (
    <div style={{ perspective: 300, width: 16 * px, height: 14 * px + 12, position: "relative", flexShrink: 0 }}>
      <div style={{ position: "absolute", bottom: 0, left: "12%", width: "76%", height: px * 1.2, borderRadius: "50%", background: "rgba(28,27,41,.25)", animation: still ? "none" : "shadowPulse 2s ease-in-out infinite" }} />
      <div style={{ marginTop: -HAT_ROWS * px, animation: still ? "none" : mood === "sad" ? "frogSob 1.1s ease-in-out infinite" : "frogBob 2s ease-in-out infinite", transformStyle: "preserve-3d", filter: `drop-shadow(0 4px 0 ${pal.O}) drop-shadow(0 9px 0 rgba(18,53,36,.35))` }}>
        <PixelSprite rows={rows} pal={pal} px={px} />
      </div>
    </div>
  );
}

/* Lesson progress as a pond: one lily pad per question, and the frog hops to the next pad
   after every correct answer. A flame trails him while the combo is on. */
function PondProgress({ solved, total, combo, sad }) {
  const look = React.useContext(SkinCtx);
  const { rows, pal } = composeFrog(sad ? "sad" : "idle", look);
  const pads = Math.max(2, total + 1); // a start pad plus one per question
  const at = (i) => `${((i + 0.5) / pads) * 100}%`;
  const here = Math.min(solved, pads - 1);
  return (
    <div role="progressbar" aria-valuemin={0} aria-valuemax={total} aria-valuenow={solved} aria-label="Lesson progress"
      style={{ flex: 1, height: 64, position: "relative", background: "linear-gradient(#BFE6FF, #8FD0F7)", borderRadius: 14, border: "2px solid #6DB9E8" }}>
      {Array.from({ length: pads }, (_, i) => {
        const done = i < here, last = i === pads - 1;
        return (
          <div key={i} style={{ position: "absolute", left: at(i), top: 50, width: 30, height: 12, marginLeft: -15, borderRadius: "50%", background: last ? C.gold : done ? "#1FA863" : "#29CC7A", border: `2px solid ${last ? C.goldDark : "#1A8F57"}`, boxShadow: "0 2px 0 rgba(18,53,36,.3)", transition: "background 300ms" }}>
            {last && <Star size={12} color="#fff" fill="#fff" style={{ position: "absolute", left: 7, top: -15 }} />}
          </div>
        );
      })}
      <div style={{ position: "absolute", left: at(here), bottom: 10, transform: "translateX(-50%)", transition: "left 380ms cubic-bezier(.3,.7,.4,1)" }}>
        <div key={solved} style={{ animation: solved ? "frogHop 380ms ease-out" : "none", position: "relative" }}>
          {combo >= 3 && <div style={{ position: "absolute", left: -20, top: 10, animation: "flicker 500ms steps(2) infinite" }}><PixelSprite rows={FLAME} pal={FLAME_PAL} px={3} /></div>}
          <div style={{ marginTop: -HAT_ROWS * 3 }}><PixelSprite rows={rows} pal={pal} px={3} /></div>
        </div>
      </div>
    </div>
  );
}
const bubbleStyle = { flex: 1, background: "#fff", border: "2px solid #DCD6F5", borderRadius: "14px 14px 14px 4px", padding: "10px 12px", fontWeight: 700, fontSize: 14, lineHeight: 1.4, boxShadow: "0 3px 0 #DCD6F5" };
function Block({ n, label, accent, tone, children }) {
  return (
    <div style={{ background: tone || "#fff", border: `2px solid ${accent ? C.brand : C.cardBorder}`, borderRadius: 14, padding: "12px 14px", marginBottom: 12, boxShadow: `0 4px 0 ${accent ? C.brandDark : "#E7E3F5"}` }}>
      <p style={{ margin: "0 0 8px", fontFamily: PX, fontSize: 9, lineHeight: 1.5, color: accent ? C.brand : C.inkSoft }}>{n ? n + " · " : ""}{label}</p>
      {children}
    </div>
  );
}
const STORIES = [
["CH.1 MARKET MORNING","Leap wakes up hungry and heads to the village market. A cat naps by the stall and a dog guards the water barrel.","Ribbit! Help me name what I see!"],
["CH.2 NEW NEIGHBORS","At the market Leap meets a woman, a man and a friend, and spots a little house to rest in.","Everyone speaks differently here. Teach me!"],
["CH.3 SAY HELLO","The sun rises. Leap wants to be polite: greetings, please and thank you.","Manners first, then snacks!"],
["CH.4 WHO AM I?","A traveler asks Leap who he is and how he feels. Time to talk about being and eating.","Let's introduce ourselves!"],
["CH.5 LUNCH TIME","The baker holds out an apple, some milk and fresh bread. A child asks for a drink.","I'm so hungry I could eat a fly!"],
["CH.6 MARKET MIX-UP","The stalls got shuffled! Leap needs everything he learned to sort them out.","Remember what we learned?"],
["CH.7 DAILY CHAT","Leap chats with the dog, the man and the neighbors about the day.","Chatty frog mode: on!"],
["CH.8 ROUND TWO","A street festival begins. Review time with water, friends and thanks.","Almost a pro frog now!"],
["CH.9 BIG LEAP","The festival boss challenges Leap to a big quiz to win the golden lily pad.","This is it. Big leap time!"],
];
// Lessons 10 and up live in vocab-more.js; add them to the lists above.
addMoreContent({ WORDS, WORD_NOTES, PICTURES, BUILD_SENTENCES, SENTENCE_NOTES, LESSON_DEFS, STORIES });
function SpeakButton({ text, code, size = 16 }) {
  if (!speechOk(code)) return null;
  return (
    <button
      type="button" aria-label={`Hear “${text}”`} title="Hear it"
      onClick={(e) => { e.stopPropagation(); speak(text, code); }}
      style={{ background: C.muted, border: "none", borderRadius: 10, width: size + 16, height: size + 16, display: "inline-flex", alignItems: "center", justifyContent: "center", cursor: "pointer", flexShrink: 0 }}
    >
      <Volume2 size={size} color={C.brand} />
    </button>
  );
}
function StoryScreen({ chapter, text, leapLine, words, code, onStart, onBack }) {
  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", padding: "20px 22px 22px", gap: 6, overflowY: "auto", minHeight: 0 }}>
      <button onClick={onBack} style={{ alignSelf: "flex-start", background: "none", border: "none", cursor: "pointer", padding: 4 }} aria-label="Back"><X size={22} color={C.inkSoft} /></button>
      <span style={{ alignSelf: "flex-start", background: C.muted, color: C.brandDark, fontFamily: PX, fontSize: 9, padding: "8px 10px", borderRadius: 8, marginBottom: 10 }}>{chapter}</span>
      <div style={{ display: "flex", alignItems: "flex-end", gap: 10, marginBottom: 16 }}>
        <PixelFrog px={6} mood="happy" /><div style={bubbleStyle}>{leapLine}</div>
      </div>
      <Block label="THE STORY"><p style={{ margin: 0, fontSize: 15, lineHeight: 1.5 }}>{text}</p></Block>
      <Block label="NEW WORDS IN THIS SCENE" accent>
        {words.map((w, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, padding: "6px 0", fontSize: 15, borderTop: i ? `1px solid ${C.muted}` : "none" }}>
            <SpeakButton text={w.to} code={code} size={14} />
            <b style={{ flex: 1 }}>{w.to}</b><span style={{ color: C.inkSoft, fontSize: isPicture(w.from) ? 28 : undefined }}>{w.from}</span>
          </div>
        ))}
      </Block>
      <div style={{ flex: 1 }} />
      <ChunkyButton onClick={onStart} bg={C.brand} bgDark={C.brandDark}>START SCENE</ChunkyButton>
    </div>
  );
}

/* ---------------------------------------------------------
   SMALL UI PRIMITIVES
--------------------------------------------------------- */
function ChunkyButton({ children, onClick, disabled, bg, bgDark, style, ...rest }) {
  const [pressed, setPressed] = useState(false);
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      onMouseDown={() => setPressed(true)}
      onMouseUp={() => setPressed(false)}
      onMouseLeave={() => setPressed(false)}
      style={{
        fontFamily: PX, fontSize: 12, letterSpacing: 0.5,
        color: disabled ? "#B7B3C9" : "#fff",
        background: disabled ? "#E7E3F5" : bg,
        borderBottom: disabled ? "4px solid #D6D1EE" : `4px solid ${bgDark}`,
        borderTop: "none", borderLeft: "none", borderRight: "none",
        borderRadius: 16, padding: "15px 20px", boxShadow: disabled ? "none" : "inset 0 3px 0 rgba(255,255,255,0.3)",
        cursor: disabled ? "not-allowed" : "pointer",
        transform: pressed && !disabled ? "translateY(3px)" : "translateY(0)",
        transition: "transform 90ms ease", width: "100%", ...style,
      }}
      {...rest}
    >
      {children}
    </button>
  );
}
function HeartRow({ hearts }) {
  return (
    <div style={{ display: "flex", gap: 3 }}>
      {[0, 1, 2, 3, 4].map((i) => (
        <PixelSprite key={i} rows={HEART} pal={i < hearts ? HEART_PAL : HEART_OFF} px={3} />
      ))}
    </div>
  );
}
function StatPill({ icon, value }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
      {icon}
      {value !== null && <span style={{ fontFamily: "'Fredoka', sans-serif", fontWeight: 600, fontSize: 14 }}>{value}</span>}
    </div>
  );
}

/* ---------------------------------------------------------
   MAIN APP
--------------------------------------------------------- */
export default function App() {
  useEffect(() => {
    const link = document.createElement("link");
    link.href = "https://fonts.googleapis.com/css2?family=Press+Start+2P&family=Fredoka:wght@500;600;700&family=Nunito:wght@400;600;700;800&display=swap";
    link.rel = "stylesheet";
    document.head.appendChild(link);
    return () => document.head.removeChild(link);
  }, []);

  const [screen, setScreen] = useState("language"); // the app opens on the language picker
  const [pickedLang, setPickedLang] = useState(null); // course chosen on the picker, not applied yet
  const [pickedNative, setPickedNative] = useState(null); // "I speak" choice made before signing in
  const [native, setNative] = useState(null); // saved: the language the learner speaks best
  const [username, setUsername] = useState(null);
  const [loaded, setLoaded] = useState(false);
  const [authError, setAuthError] = useState("");
  const [authBusy, setAuthBusy] = useState(false);

  const [xp, setXp] = useState(0);
  const [gems, setGems] = useState(0);
  const [streak, setStreak] = useState(0);
  const [language, setLanguage] = useState(null);
  const [courses, setCourses] = useState({}); // { es: { pointer, completed: [], tests: [] } }  tests = units whose mid test is passed
  const [daily, setDaily] = useState({ date: todayStr(), xp: 0 });
  const [muted, setMuted] = useState(false);
  const [freezes, setFreezes] = useState(0);     // streak freezes bought with gems
  const [owned, setOwned] = useState({});        // { hat_party: true, ... } wardrobe items bought with gems
  const [look, setLook] = useState(DEFAULT_LOOK); // what the frog is wearing: { skin, hat, eyes }
  const [badges, setBadges] = useState({});      // { first_leap: "2026-12-03", ... }
  const [stats, setStats] = useState({ lessons: 0, perfect: 0, bestCombo: 0, memory3: 0 }); // lifetime counters for badges
  const [memory, setMemory] = useState({ date: null, plays: 0 }); // Memory Pond gem rewards given today
  const [toasts, setToasts] = useState([]);      // badge pop-ups waiting to show (first one is on screen)
  const [showTrophies, setShowTrophies] = useState(false);
  const [game, setGame] = useState(null);        // Memory Pond cards for the current game
  const silentBadges = useRef(true);             // first badge check after loading a profile is silent
  const [lastStudy, setLastStudy] = useState(null); // last day a lesson was finished
  const [missed, setMissed] = useState({});      // { es: { "the cat": 2, ... } } words to review
  const [notice, setNotice] = useState("");      // one-line banner on the path screen
  const [showShop, setShowShop] = useState(false);
  const [booting, setBooting] = useState(true);  // restoring the last session
  const [, setVoiceTick] = useState(0);          // re-render when the browser finishes loading voices
  const [phone, setPhone] = useState(typeof window !== "undefined" && window.innerWidth <= 700); // phone-sized: fill the screen like a native app
  useEffect(() => {
    const onResize = () => setPhone(window.innerWidth <= 700);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const [activeIdx, setActiveIdx] = useState(null);
  const [practice, setPractice] = useState(null); // a generated "review mistakes" lesson, or null
  const [testRun, setTestRun] = useState(null);   // the mid-unit test being taken { ui, exercises }, or null
  const [queue, setQueue] = useState([]);       // exercises still to do; missed ones get re-queued
  const [life, setLifeState] = useState(FULL_LIFE); // { hearts, at }
  const hearts = life.hearts;
  const [now, setNow] = useState(() => Date.now()); // drives the countdown
  const [oops, setOops] = useState(false);   // Leap looks sad for a moment after a wrong match
  const [exIdx, setExIdx] = useState(0);
  const [selected, setSelected] = useState(null);
  const [typed, setTyped] = useState("");
  const [typeGrade, setTypeGrade] = useState(null); // "exact" | "close" | "wrong"
  const [buildAns, setBuildAns] = useState([]);
  const [checked, setChecked] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [sessionXp, setSessionXp] = useState(0);
  const [sessionCorrect, setSessionCorrect] = useState(0); // first-try only
  const [sessionTotal, setSessionTotal] = useState(0);
  const [solved, setSolved] = useState(0);      // exercises finished correctly; drives the progress bar so it never goes backwards
  const [combo, setCombo] = useState(0);        // first-try answers in a row
  const [pop, setPop] = useState(null);         // last reward popup { id, xp, combo }
  const [bestCombo, setBestCombo] = useState(0);
  const [reward, setReward] = useState(null);   // frozen result of the finished lesson, for the complete screen
  const heartsTimer = useRef(null);
  const lifeRef = useRef(FULL_LIFE);            // always-current hearts, safe to read from rapid-fire handlers
  const oopsTimer = useRef(null);
  const retryRef = useRef(null);                // the lesson to reopen from the out-of-hearts screen
  function setLife(next) { lifeRef.current = next; setLifeState(next); }
  // Hand out any hearts earned since we last looked.
  function syncHearts() {
    const next = regenHearts(lifeRef.current, Date.now());
    if (next.hearts !== lifeRef.current.hearts || next.at !== lifeRef.current.at) setLife(next);
    return next;
  }

  const fromLang = nativeFor(language, native); // what lessons translate from
  const units = useMemo(() => (language ? buildUnitsForLanguage(language, fromLang) : []), [language, fromLang]);
  const allLessons = useMemo(() => (units.length ? flattenUnits(units) : []), [units]);
  const pointer = courses[language]?.pointer ?? 0;
  const completedSet = useMemo(() => new Set(courses[language]?.completed ?? []), [courses, language]);
  const pool = useMemo(() => (language ? buildPool(language, fromLang) : []), [language, fromLang]);

  const passedTests = courses[language]?.tests ?? []; // unit numbers whose test has been passed
  const lesson = testRun || practice || (activeIdx !== null ? allLessons[activeIdx] : null);
  const exercise = queue[exIdx] || null;
  const dailyXp = daily.date === todayStr() ? daily.xp : 0;
  // Only words that exist in the current pair (after changing "I speak", older misses wait until you switch back).
  const missedList = useMemo(() => Object.keys(missed[language] || {}).filter((w) => pool.some((p) => p.from === w)), [missed, language, pool]);

  useEffect(() => () => { clearTimeout(heartsTimer.current); clearTimeout(oopsTimer.current); }, []);
  const countingDown = screen === "path" || screen === "hearts";
  useEffect(() => {
    if (!loaded || hearts >= MAX_HEARTS) return;
    const tick = () => { syncHearts(); if (countingDown) setNow(Date.now()); };
    tick();
    const t = setInterval(tick, 1000);
    return () => clearInterval(t);
  }, [loaded, hearts >= MAX_HEARTS, countingDown]); // eslint-disable-line react-hooks/exhaustive-deps
  const nextHeartIn = life.at ? Math.min(HEART_MS, Math.max(0, life.at + HEART_MS - now)) : 0;

  /* ---- badges: the single place that checks and awards them ---- */
  useEffect(() => {
    if (!loaded) return;
    const done = Object.values(courses).map((c) => (c.completed || []).length);
    const ctx = { stats, streak, gems, xp, owned, lessons: Math.max(stats.lessons, done.reduce((a, b) => a + b, 0)), langs: done.filter((n) => n > 0).length };
    const fresh = BADGES.filter((b) => !badges[b.id] && b.test(ctx));
    if (!fresh.length) { silentBadges.current = false; return; }
    setBadges((prev) => { const n = { ...prev }; fresh.forEach((b) => { if (!n[b.id]) n[b.id] = todayStr(); }); return n; });
    if (silentBadges.current) { silentBadges.current = false; return; } // badges earned before this update: no pop-up storm
    setToasts((q) => [...q, ...fresh.map((b) => ({ id: b.id + Date.now(), badge: b }))]);
    beep("badge", muted); buzz([30, 50, 30], muted);
  }, [loaded, stats, streak, gems, xp, owned, courses, badges]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    if (!toasts.length) return;
    const t = setTimeout(() => setToasts((q) => q.slice(1)), 3600);
    return () => clearTimeout(t);
  }, [toasts[0]?.id]); // eslint-disable-line react-hooks/exhaustive-deps

  // Browsers load speech voices asynchronously; re-render once they arrive so audio features switch on.
  useEffect(() => {
    if (!canSpeak()) return;
    const bump = () => setVoiceTick((t) => t + 1);
    window.speechSynthesis.addEventListener?.("voiceschanged", bump);
    return () => window.speechSynthesis.removeEventListener?.("voiceschanged", bump);
  }, []);

  /* ---- auth + persistence ---- */
  function loadProfile(clean, data, picked, pickedNat) {
    // Fields added in later versions get defaults so older saves keep loading.
    // Streak is re-checked on every launch: freezes cover missed days, otherwise it resets.
    const s = reconcileStreak({ streak: data.streak || 0, lastStudy: data.lastStudy ?? data.lastLogin ?? null, freezes: data.freezes || 0 });
    setUsername(clean);
    setXp(data.xp || 0);
    setGems(data.gems || 0);
    setStreak(s.streak);
    setLastStudy(s.lastStudy);
    setFreezes(s.freezes);
    setMissed(data.missed || {});
    const savedHearts = Number.isInteger(data.hearts) ? Math.max(0, Math.min(MAX_HEARTS, data.hearts)) : MAX_HEARTS;
    setLife(regenHearts({ hearts: savedHearts, at: Number.isFinite(data.heartsAt) ? data.heartsAt : null }, Date.now()));
    setNow(Date.now());
    // Wardrobe: keep only real items, and only equip what is actually owned (guards against edited/corrupt saves).
    const own = Object.fromEntries(Object.keys(data.owned || {}).filter((k) => COSMETICS[k]).map((k) => [k, true]));
    setOwned(own);
    const lk = data.look || {};
    setLook({ skin: own[lk.skin] && COSMETICS[lk.skin].slot === "skin" ? lk.skin : null, hat: own[lk.hat] && COSMETICS[lk.hat].slot === "hat" ? lk.hat : null, eyes: own[lk.eyes] && COSMETICS[lk.eyes].slot === "eyes" ? lk.eyes : null });
    setBadges(data.badges || {});
    setStats({ lessons: 0, perfect: 0, bestCombo: 0, memory3: 0, ...(data.stats || {}) });
    setMemory(data.memory || { date: null, plays: 0 });
    silentBadges.current = true; // badges earned before this update are granted quietly
    const lang = picked || data.language || null;
    const saved = data.courses || {};
    setLanguage(lang);
    setNative(pickedNat || data.native || null);
    setCourses(lang && !saved[lang] ? { ...saved, [lang]: { pointer: 0, completed: [] } } : saved); // other languages keep their progress
    setDaily(data.daily || { date: todayStr(), xp: 0 });
    setMuted(!!data.muted);
    setNotice(s.usedFreezes ? `❄️ ${s.usedFreezes === 1 ? "A streak freeze" : s.usedFreezes + " streak freezes"} saved your ${s.streak}-day streak!` : (data.streak > 0 && s.streak === 0 ? "Your streak ended. Finish a lesson to start a new one!" : ""));
    setLoaded(true);
    setScreen(lang ? "path" : "setup"); // no course yet = first time on this account
  }

  // Stay signed in on this device, but only while the saved session is still valid.
  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        const sess = JSON.parse((await store.get("session:last")) || "null");
        if (sess && sess.user && sess.exp > Date.now()) {
          const raw = await store.get(`profile:${sess.user.toLowerCase()}`);
          const data = raw ? JSON.parse(raw) : null;
          if (alive && data) {
            await store.set("session:last", JSON.stringify({ user: sess.user, exp: Date.now() + SESSION_DAYS * 864e5 })); // sliding expiry
            loadProfile(sess.user, data);
          }
        } else if (sess) await store.set("session:last", "");
      } catch { /* fall through to the sign-in screen (also covers the old plain-text session format) */ }
      if (alive) setBooting(false);
    })();
    return () => { alive = false; };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  async function handleAuth(mode, name, pass, remember) {
    const clean = name.trim();
    if (!clean) { setAuthError("Enter a username to continue."); return; }
    if (!pass) { setAuthError("Enter your password."); return; }
    if (!hasCrypto()) { setAuthError("Secure sign-in needs https or localhost. Open the app from a secure address."); return; }
    if (mode === "signup") {
      const problem = validateNewAccount(clean, pass);
      if (problem) { setAuthError(problem); return; }
    }
    setAuthBusy(true);
    setAuthError("");
    try {
      const key = clean.toLowerCase();
      const [stored, rawProfile, rawLock] = await Promise.all([store.get(`auth:${key}`), store.get(`profile:${key}`), store.get(`lock:${key}`)]);
      let data = null;
      try { data = rawProfile ? JSON.parse(rawProfile) : null; } catch { data = null; }
      let lock = { fails: 0, until: 0 };
      try { lock = rawLock ? { ...lock, ...JSON.parse(rawLock) } : lock; } catch { /* ignore */ }

      let credential = null;
      if (mode === "signup") {
        if (stored || data) { setAuthError("That username is taken. Try signing in instead."); return; }
        credential = await makeCredential(pass);
      } else {
        // Same wording whether the name or the password is wrong, so nobody can probe which names exist.
        if (!stored && !data) { setAuthError("Wrong username or password."); return; }
        if (lock.until > Date.now()) { setAuthError(lockMessage(lock.until - Date.now())); return; }
        if (stored) {
          const res = await checkCredential(clean, pass, stored);
          if (!res.ok) {
            const fails = lock.fails + 1;
            const delay = fails >= MAX_FREE_TRIES ? Math.min(900000, 30000 * 2 ** (fails - MAX_FREE_TRIES)) : 0;
            await store.set(`lock:${key}`, JSON.stringify({ fails, until: delay ? Date.now() + delay : 0 }));
            const left = MAX_FREE_TRIES - fails;
            setAuthError(delay ? lockMessage(delay) : `Wrong username or password. ${left} ${left === 1 ? "try" : "tries"} left before a short lockout.`);
            return;
          }
          if (res.upgrade) credential = await makeCredential(pass); // move old hashes to PBKDF2
        } else {
          credential = await makeCredential(pass); // very old profile that never had a password: it takes this one
        }
      }
      if (credential) await store.set(`auth:${key}`, credential);
      await store.set(`lock:${key}`, "");
      data = data || { xp: 0, gems: 0, streak: 0, lastStudy: null, freezes: 0, missed: {}, owned: {}, look: DEFAULT_LOOK, badges: {}, memory: { date: null, plays: 0 }, native: null, hearts: MAX_HEARTS, heartsAt: null, language: null, courses: {}, daily: { date: todayStr(), xp: 0 }, muted: false };
      await store.set(`profile:${key}`, JSON.stringify(data));
      await store.set("session:last", remember ? JSON.stringify({ user: clean, exp: Date.now() + SESSION_DAYS * 864e5 }) : "");
      // A new account that skipped the starting-screen questions gets the setup page; one that answered both goes straight to the path.
      if (mode === "signup" && !(pickedLang && pickedNative)) loadProfile(clean, data);
      else {
        loadProfile(clean, data, pickedLang, pickedNative);
        setPickedLang(null); setPickedNative(null);
      }
    } finally {
      setAuthBusy(false);
    }
  }

  useEffect(() => {
    if (!loaded || !username) return;
    const payload = { xp, gems, streak, lastStudy, freezes, missed, owned, look, badges, stats, memory, native, language, courses, daily, muted, hearts: life.hearts, heartsAt: life.at };
    store.set(`profile:${username.toLowerCase()}`, JSON.stringify(payload));
  }, [xp, gems, streak, lastStudy, freezes, missed, owned, look, badges, stats, memory, native, language, courses, daily, muted, life, loaded, username]);

  function handleLogout() {
    clearTimeout(heartsTimer.current);
    store.set("session:last", "");
    setLoaded(false);
    setUsername(null);
    setScreen("language");
    setPickedLang(null); setPickedNative(null); setNative(null); setAuthError("");
    setLife(FULL_LIFE); setOops(false);
    setXp(0); setGems(0); setStreak(0); setLanguage(null); setCourses({});
    setLastStudy(null); setFreezes(0); setMissed({}); setNotice(""); setShowShop(false);
    setOwned({}); setLook(DEFAULT_LOOK); setBadges({}); setStats({ lessons: 0, perfect: 0, bestCombo: 0, memory3: 0 });
    setMemory({ date: null, plays: 0 }); setToasts([]); setShowTrophies(false); setGame(null);
    setDaily({ date: todayStr(), xp: 0 }); setMuted(false);
    setActiveIdx(null); setPractice(null); setTestRun(null); setQueue([]);
  }

  function buyItem(id) {
    const it = COSMETICS[id];
    if (!it || !it.cost || owned[id] || gems < it.cost) return; // boss loot has no price
    setGems((g) => g - it.cost);
    setOwned((o) => ({ ...o, [id]: true }));
    setLook((l) => ({ ...l, [it.slot]: id })); // wear it right away
    beep("buy", muted); buzz([20, 30, 20], muted);
  }
  // Wear an owned item; tapping the one already worn takes it off (skins go back to classic green).
  function wearItem(id) {
    const it = COSMETICS[id];
    if (!it || !owned[id]) return;
    setLook((l) => ({ ...l, [it.slot]: l[it.slot] === id ? null : id }));
    beep("good", muted);
  }
  function buyFreeze() {
    if (gems < FREEZE_COST || freezes >= MAX_FREEZES) return;
    setGems((g) => g - FREEZE_COST);
    setFreezes((f) => f + 1);
    beep("good", muted);
  }

  function startCourse(code) {
    setPickedLang(null);
    setLanguage(code);
    setCourses((prev) => (prev[code] ? prev : { ...prev, [code]: { pointer: 0, completed: [] } }));
    setScreen("path");
  }
  // These two serve the starting screens, which only show before sign-in.
  function chooseLanguage(code) {
    setPickedLang(code); setAuthError(""); setScreen("native");
  }
  function chooseNative(code) {
    setPickedNative(code); setScreen("auth");
  }

  function finishSetup(known, learn) {
    setNative(known);
    setPickedNative(null);
    startCourse(learn);
  }

  function addXp(n) {
    setXp((x) => x + n);
    setDaily((d) => (d.date === todayStr() ? { ...d, xp: d.xp + n } : { date: todayStr(), xp: n }));
  }
  function loseHeart() {
    const cur = syncHearts();
    const left = Math.max(0, cur.hearts - 1);
    setLife({ hearts: left, at: cur.at ?? Date.now() }); // the wait starts with the first lost heart only
    setNow(Date.now());
    return left;
  }
  const wordKey = (ex) => (ex.type === "select" || ex.type === "type" ? ex.prompt : ex.type === "listen" ? ex.answer : null);

  /* ---- lesson flow ---- */
  function startQueue(lsn) {
    // Drop listening questions where this device has no voice for the language.
    const list = lsn.exercises.filter((e) => e.type !== "listen" || speechOk(language));
    // A fresh tile order every time a lesson starts.
    setQueue(list.map((e) => ({ ...e, ...(e.type === "build" ? { bank: scramble(e.bank, e.target) } : {}), retry: false })));
    setSessionTotal(list.length);
    setOops(false); setExIdx(0); setSelected(null); setBuildAns([]); setTyped(""); setTypeGrade(null);
    setChecked(false); setSessionXp(0); setSessionCorrect(0); setSolved(0); setCombo(0); setBestCombo(0);
  }
  function openLesson(idx) {
    clearTimeout(heartsTimer.current);
    setNotice("");
    retryRef.current = { idx };
    if (syncHearts().hearts === 0) { setNow(Date.now()); setScreen("hearts"); return; }
    setPractice(null);
    setTestRun(null);
    setActiveIdx(idx);
    startQueue(allLessons[idx]);
    setScreen("story");
  }
  /* Mistakes in a test cost no hearts, but starting one needs a heart, so it can't be used to skip the wait. */
  function openTest(ui, first = "testIntro") {
    clearTimeout(heartsTimer.current);
    setNotice("");
    retryRef.current = { test: ui };
    if (syncHearts().hearts === 0) { setNow(Date.now()); setScreen("hearts"); return; }
    const run = { id: `test-${ui}`, ui, exercises: buildTest(language, fromLang, ui, speechOk(language)) };
    setPractice(null);
    setActiveIdx(null);
    setTestRun(run);
    startQueue(run);
    setScreen(first);
  }
  /* A custom lesson built from the words this learner has missed the most. */
  function startPractice() {
    const words = Object.entries(missed[language] || {}).sort((a, b) => b[1] - a[1]).map(([w]) => w);
    const picks = words.map((w) => pool.findIndex((p) => p.from === w)).filter((i) => i >= 0).slice(0, 6);
    if (!picks.length) return;
    retryRef.current = { practice: true };
    if (syncHearts().hearts === 0) { setNow(Date.now()); setScreen("hearts"); return; }
    const lsn = {
      id: "practice", title: "Review mistakes",
      exercises: [...picks.map((i) => makeSelect(pool, i)), ...picks.slice(0, 3).map((i) => makeType(pool, i))],
    };
    clearTimeout(heartsTimer.current);
    setNotice("");
    setPractice(lsn);
    setTestRun(null);
    setActiveIdx(null);
    startQueue(lsn);
    setScreen("lesson");
  }
  /* ---- Memory Pond: only words from lessons already finished, so it reinforces what you learned ---- */
  function unlockedWordIdxs() {
    const set = new Set();
    (courses[language]?.completed ?? []).forEach((li) => (LESSON_DEFS[li]?.[1] || []).forEach((i) => set.add(i)));
    return [...set];
  }
  function startMemory() {
    const idxs = unlockedWordIdxs();
    if (idxs.length < 4 || !pool.length) return;
    const picks = shuffle(idxs).slice(0, 6);
    const cards = shuffle(picks.flatMap((i) => [{ pair: i, text: pool[i].from, side: "from" }, { pair: i, text: pool[i].to, side: "to" }])).map((c, id) => ({ ...c, id }));
    setGame({ cards, pairs: picks.length, key: Date.now() });
    setPractice(null);
    setScreen("memory");
  }
  // Gems only for the first 2 games each day (2/4/6 for 1/2/3 stars), so it can't be farmed.
  const memoryPlaysToday = memory.date === todayStr() ? memory.plays : 0;
  const memoryGems = (stars) => (memoryPlaysToday < 2 ? stars * 2 : 0);
  function finishMemory(stars, gemGain) {
    setMemory({ date: todayStr(), plays: memoryPlaysToday + 1 });
    if (gemGain) setGems((g) => g + gemGain);
    if (stars === 3) setStats((s) => ({ ...s, memory3: s.memory3 + 1 }));
  }

  function goPath() { clearTimeout(heartsTimer.current); setPractice(null); setTestRun(null); setScreen("path"); }
  const exitLesson = goPath;

  // Android Back button (sent by main.jsx as a cancelable "ll-back" event): step back one screen.
  const backRef = useRef(() => false);
  backRef.current = () => {
    if (showShop) { setShowShop(false); return true; }
    if (showTrophies) { setShowTrophies(false); return true; }
    if (screen === "lesson" || screen === "story" || screen === "hearts" || screen === "complete" || screen === "memory" || screen === "testIntro" || screen === "testFailed") { goPath(); return true; }
    if (screen === "setup" && language) { goPath(); return true; }
    if (screen === "auth") { setScreen(pickedLang ? "native" : "language"); return true; }
    if (screen === "native") { setScreen("language"); return true; }
    return false; // on the path, first-time setup or the starting picker: let the app minimise
  };
  useEffect(() => {
    const onBack = (e) => { if (backRef.current()) e.preventDefault(); };
    window.addEventListener("ll-back", onBack);
    return () => window.removeEventListener("ll-back", onBack);
  }, []);
  function resetExerciseUI() { setSelected(null); setBuildAns([]); setTyped(""); setTypeGrade(null); setChecked(false); }

  function recordAnswer(correct, grade) {
    setIsCorrect(correct);
    setChecked(true);
    setTypeGrade(grade || null);
    const key = wordKey(exercise);
    if (correct) {
      const noBonus = exercise.retry || !!testRun; // tests only score right or wrong: no combos, no XP per answer
      const nextCombo = noBonus ? 0 : combo + 1;
      beep(testRun ? hitSound() : nextCombo >= 3 ? "combo" : "good", muted);
      buzz(nextCombo >= 3 ? [25, 40, 25] : 20, muted);
      setPop({ id: Date.now(), xp: noBonus ? 0 : 10 + comboBonus(nextCombo), combo: nextCombo });
      setSolved((n) => n + 1);
      if (!exercise.retry) {
        setCombo(nextCombo);
        setBestCombo((b) => Math.max(b, nextCombo));
        setSessionXp((x) => x + 10 + comboBonus(nextCombo));
        setSessionCorrect((c) => c + 1);
        // Nailing a word in review practice clears it from the mistakes list.
        if (practice && key) setMissed((m) => { const cur = { ...(m[language] || {}) }; delete cur[key]; return { ...m, [language]: cur }; });
      }
    } else {
      beep(testRun ? "hurt" : "bad", muted);
      buzz(90, muted);
      setCombo(0);
      if (key) setMissed((m) => ({ ...m, [language]: { ...(m[language] || {}), [key]: ((m[language] || {})[key] || 0) + 1 } }));
      if (!testRun) { // a test asks each question once and costs no hearts
        loseHeart();
        setQueue((q) => [...q, { ...exercise, retry: true }]); // see it again at the end
      }
    }
  }

  function handleCheck() {
    if (exercise.type === "type") {
      const grade = gradeTyped(typed, exercise.answer);
      recordAnswer(grade !== "wrong", grade);
      return;
    }
    const correct = exercise.type === "build"
      ? buildAns.join(" ") === exercise.target.join(" ")
      : selected === exercise.answer;
    recordAnswer(correct);
  }

  // The hit that empties the boss's health bar gets its own fanfare.
  const hitSound = () => (sessionCorrect + 1 === testPassMark(TESTS[testRun.ui], sessionTotal) ? "ko" : "hit");

  // Match exercise: a wrong pair costs a heart; finishing clean counts as first-try correct.
  function handleMatchWrong() {
    beep(testRun ? "hurt" : "bad", muted);
    setCombo(0);
    setOops(true);
    clearTimeout(oopsTimer.current);
    oopsTimer.current = setTimeout(() => setOops(false), 1200);
    if (testRun) return; // no hearts lost in a test; the slip costs this question's point instead
    // loseHeart reads a ref, not the render closure, so rapid wrong taps can't read a stale count.
    if (loseHeart() === 0) {
      clearTimeout(heartsTimer.current);
      heartsTimer.current = setTimeout(() => setScreen("hearts"), 700);
    }
  }
  function handleMatchDone(mistakes) {
    const clean = mistakes === 0 && !exercise.retry;
    setIsCorrect(testRun ? clean : true);
    setChecked(true);
    setSolved((n) => n + 1);
    const nextCombo = clean && !testRun ? combo + 1 : 0;
    beep(testRun ? (clean ? hitSound() : "hurt") : nextCombo >= 3 ? "combo" : "good", muted);
    buzz(nextCombo >= 3 ? [25, 40, 25] : 20, muted);
    setPop({ id: Date.now(), xp: clean && !testRun ? 10 + comboBonus(nextCombo) : 0, combo: nextCombo });
    if (clean) {
      setCombo(nextCombo);
      setBestCombo((b) => Math.max(b, nextCombo));
      setSessionXp((x) => x + 10 + comboBonus(nextCombo));
      setSessionCorrect((c) => c + 1);
    }
  }

  function finishTest() {
    const { ui } = testRun;
    const t = TESTS[ui];
    const score = { test: ui, correct: sessionCorrect, total: sessionTotal, need: testPassMark(t, sessionTotal) };
    if (score.correct < score.need) { setReward(score); setScreen("testFailed"); return; }
    const first = !passedTests.includes(ui); // XP and gems only the first time, so a test can't be farmed
    setCourses((prev) => {
      const cur = prev[language] || { pointer: 0, completed: [] };
      return { ...prev, [language]: { ...cur, tests: Array.from(new Set([...(cur.tests || []), ui])) } };
    });
    const xpGain = first ? t.xp : 0;
    const goalBonus = dailyXp < DAILY_GOAL && dailyXp + xpGain >= DAILY_GOAL ? 5 : 0;
    const gemGain = (first ? t.gems : 0) + goalBonus;
    const st = streakAfterStudy(streak, lastStudy);
    // The boss drops its hat on any win where you don't have it yet (so tests passed before bosses existed can earn it).
    const loot = owned[BOSSES[ui].loot] ? null : BOSSES[ui].loot;
    if (loot) setOwned((o) => ({ ...o, [loot]: true }));
    setStreak(st.streak);
    setLastStudy(st.lastStudy);
    addXp(xpGain);
    setGems((g) => g + gemGain);
    setReward({
      ...score, xp: xpGain, gems: gemGain, perfect: false, streak: st.streak, streakGrew: lastStudy !== todayStr(),
      goalBonus, bestCombo: 0, isPractice: false, tip: "", loot,
    });
    beep("done", muted);
    setScreen("complete");
  }

  function handleContinue() {
    if (!testRun && lifeRef.current.hearts <= 0 && !isCorrect) { setScreen("hearts"); return; }
    if (exIdx + 1 >= queue.length) {
      if (testRun) { finishTest(); return; }
      const isPractice = !!practice;
      if (!isPractice) {
        setCourses((prev) => {
          const cur = prev[language] || { pointer: 0, completed: [] };
          const newCompleted = Array.from(new Set([...cur.completed, activeIdx]));
          const newPointer = activeIdx === cur.pointer ? cur.pointer + 1 : cur.pointer;
          return { ...prev, [language]: { ...cur, pointer: newPointer, completed: newCompleted } }; // keeps passed tests
        });
      }
      const perfect = sessionCorrect === sessionTotal;
      const xpGain = sessionXp + (isPractice ? 10 : 20) + (perfect ? 10 : 0);
      const goalBonus = dailyXp < DAILY_GOAL && dailyXp + xpGain >= DAILY_GOAL ? 5 : 0; // first time hitting today's goal
      const gemGain = (isPractice ? 3 : 5) + (perfect ? 2 : 0) + goalBonus;
      // Studying (not just opening the app) is what grows the streak.
      const st = streakAfterStudy(streak, lastStudy);
      const tips = TIPS[language] || [];
      if (!isPractice) setStats((s) => ({ ...s, lessons: s.lessons + 1, perfect: s.perfect + (perfect ? 1 : 0), bestCombo: Math.max(s.bestCombo, bestCombo) }));
      setStreak(st.streak);
      setLastStudy(st.lastStudy);
      addXp(xpGain);
      setGems((g) => g + gemGain);
      setReward({
        xp: xpGain, gems: gemGain, perfect, correct: sessionCorrect, total: sessionTotal, streak: st.streak,
        streakGrew: lastStudy !== todayStr(), goalBonus, bestCombo, isPractice,
        tip: tips.length ? tips[(isPractice ? Math.floor(Math.random() * tips.length) : activeIdx) % tips.length] : "",
      });
      beep("done", muted);
      setScreen("complete");
    } else {
      setExIdx((i) => i + 1);
      resetExerciseUI();
    }
  }

  function retryLesson() {
    const r = retryRef.current;
    if (r?.practice) startPractice();
    else if (r?.test !== undefined) openTest(r.test);
    else if (r && allLessons[r.idx]) openLesson(r.idx);
    else goPath();
  }
  function refillHearts() {
    if (gems < HEART_REFILL_COST || lifeRef.current.hearts >= MAX_HEARTS) return;
    setGems((g) => g - HEART_REFILL_COST);
    setLife(FULL_LIFE);
    beep("buy", muted);
    retryLesson(); // lifeRef is already full, so the lesson opens
  }

  function toggleBuildWord(word, fromBank, i) {
    if (checked) return;
    if (fromBank) setBuildAns((a) => [...a, word]);
    else setBuildAns((a) => a.filter((_, idx) => idx !== i));
  }
  const bankRemaining = useMemo(() => {
    if (!exercise || exercise.type !== "build") return [];
    const used = [...buildAns];
    return exercise.bank.filter((w) => {
      const pos = used.indexOf(w);
      if (pos === -1) return true;
      used.splice(pos, 1);
      return false;
    });
  }, [exercise, buildAns]);

  return (
    <div style={{
      minHeight: "100vh", background: "radial-gradient(#D6CFF5 1.5px, transparent 1.5px) 0 0/18px 18px, linear-gradient(#EAF4FF, #F6F0FF 60%, #FFFCF5)",
      display: "flex", justifyContent: "center", alignItems: "flex-start", padding: phone ? 0 : "12px",
      fontFamily: "'Nunito', sans-serif", color: C.ink,
    }}>
      <style>{`
        @keyframes pulseRing { 0%{box-shadow:0 0 0 0 rgba(79,63,240,0.45);} 70%{box-shadow:0 0 0 16px rgba(79,63,240,0);} 100%{box-shadow:0 0 0 0 rgba(79,63,240,0);} }
        @keyframes popIn { from{transform:scale(0.6);opacity:0;} to{transform:scale(1);opacity:1;} }
        @keyframes shakeX { 0%,100%{transform:translateX(0);} 25%{transform:translateX(-6px);} 75%{transform:translateX(6px);} }
        @keyframes confettiFall { from{transform:translateY(-20px) rotate(0deg);opacity:1;} to{transform:translateY(340px) rotate(340deg);opacity:0;} }
        @keyframes floatStar { 0%,100%{transform:translateY(0);} 50%{transform:translateY(-6px);} }
        @keyframes frogBob{0%,100%{transform:translateY(0) rotateY(-16deg);}50%{transform:translateY(-8px) rotateY(16deg);}}
        @keyframes shadowPulse{0%,100%{transform:scale(1);opacity:.9;}50%{transform:scale(.8);opacity:.5;}}
        @keyframes shake { 0%,100%{transform:translateX(0);} 25%{transform:translateX(-5px);} 75%{transform:translateX(5px);} }
        @keyframes frogHop { 0%{transform:translateY(0) scale(1,1);} 30%{transform:translateY(-18px) scale(.92,1.1);} 70%{transform:translateY(-6px);} 100%{transform:translateY(0) scale(1.08,.92);} }
        @keyframes flicker { 0%{transform:translateY(0);} 100%{transform:translateY(-3px) scale(1.1);} }
        @keyframes floatUp { 0%{transform:translate(-50%,6px) scale(.6);opacity:0;} 20%{transform:translate(-50%,-10px) scale(1.15);opacity:1;} 100%{transform:translate(-50%,-46px) scale(1);opacity:0;} }
        @keyframes burst { 0%{transform:translate(0,0) scale(1);opacity:1;} 100%{transform:translate(var(--dx),var(--dy)) scale(.2) rotate(200deg);opacity:0;} }
        @keyframes toastIn { 0%{transform:translate(-50%,-90px);opacity:0;} 12%{transform:translate(-50%,0);opacity:1;} 88%{transform:translate(-50%,0);opacity:1;} 100%{transform:translate(-50%,-90px);opacity:0;} }
        @keyframes cardPop { 0%{transform:scale(1);} 50%{transform:scale(1.12);} 100%{transform:scale(1);} }
        @keyframes sheetUp { from{transform:translateY(40px);opacity:0;} to{transform:translateY(0);opacity:1;} }
        @keyframes frogSob { 0%,100%{transform:translateY(3px) rotate(0);} 25%{transform:translateY(5px) rotate(-5deg);} 75%{transform:translateY(5px) rotate(5deg);} }
        @keyframes pondFall { 0%{transform:translateY(-190px) rotate(-12deg);} 55%{transform:translateY(34px) rotate(24deg);} 72%{transform:translateY(6px) rotate(10deg);} 100%{transform:translateY(18px) rotate(14deg);} }
        @keyframes floatIdle { 0%,100%{margin-top:0;} 50%{margin-top:5px;} }
        @keyframes ripple { 0%{transform:translate(-50%,-50%) scale(.2);opacity:0;} 15%{opacity:1;} 100%{transform:translate(-50%,-50%) scale(1.6);opacity:0;} }
        @keyframes wiggle { 0%,100%{transform:rotate(0);} 25%{transform:rotate(-8deg);} 75%{transform:rotate(8deg);} }
        button { font-family: inherit; }
        .node-btn:active { transform: translateY(2px); }
        .flag-btn:hover { transform: translateY(-3px); }
        button:focus-visible, input:focus-visible { outline: 3px solid ${C.brand}; outline-offset: 2px; }
        .match-bad { animation: shake 300ms ease; }
        @keyframes tongueOut { 0%{width:0;opacity:1;} 38%{width:var(--len);opacity:1;} 55%{width:var(--len);opacity:1;} 99%{width:6px;opacity:1;} 100%{width:0;opacity:0;} }
        @keyframes bossIdle { 0%,100%{transform:translateY(0);} 50%{transform:translateY(-4px);} }
        @keyframes bossHurt { 0%,25%{transform:translateX(0);filter:none;} 40%{transform:translateX(12px);filter:brightness(3);} 55%{transform:translateX(-5px);filter:none;} 70%{transform:translateX(7px);filter:brightness(2.2);} 100%{transform:translateX(0);filter:none;} }
        @keyframes bossLunge { 0%{transform:translateX(0) scale(1);} 18%{transform:translateX(14px) scale(.95);} 48%{transform:translateX(var(--lunge)) scale(1.18);} 100%{transform:translateX(0) scale(1);} }
        @keyframes koFall { 0%,30%{transform:translateY(0) rotate(0);filter:brightness(3);} 45%{transform:translateY(-18px) rotate(20deg);filter:none;} 100%{transform:translateY(10px) rotate(86deg);filter:grayscale(.7);} }
        @keyframes frogKnock { 0%,38%{transform:translateX(0) rotate(0);} 52%{transform:translateX(-12px) rotate(-20deg);} 100%{transform:translateX(0) rotate(0);} }
        @keyframes redFlash { 0%,38%{opacity:0;} 48%{opacity:.55;} 100%{opacity:0;} }
        @keyframes damage { 0%{opacity:0;transform:translateY(6px) scale(.4);} 30%{opacity:1;transform:translateY(-6px) scale(1.35);} 70%{opacity:1;transform:translateY(-14px) scale(1);} 100%{opacity:0;transform:translateY(-26px);} }
        @keyframes slam { 0%{opacity:0;transform:scale(3.5) rotate(-18deg);} 65%{opacity:1;transform:scale(.85) rotate(-6deg);} 100%{opacity:1;transform:scale(1) rotate(-6deg);} }
        @keyframes fromLeft { from{transform:translateX(-170px);} to{transform:translateX(0);} }
        @keyframes fromRight { from{transform:translateX(190px);} to{transform:translateX(0);} }
        @keyframes spin { to{transform:rotate(360deg);} }
        @keyframes rain { from{transform:translate(0,0) rotate(14deg);} to{transform:translate(-115px,460px) rotate(14deg);} }
        @keyframes lightning { 0%,90%,100%{opacity:0;} 91%{opacity:.75;} 93%{opacity:0;} 94%{opacity:.45;} 97%{opacity:0;} }
        @media (max-height: 620px) { .boss-arena { zoom: .74; } } /* short screens, or the keyboard is up */
        @media (prefers-reduced-motion: reduce) {
          *, *::before, *::after { animation-duration: 0.001ms !important; animation-iteration-count: 1 !important; transition-duration: 0.001ms !important; }
        }
      `}</style>

      <div style={{
        width: "100%", maxWidth: phone ? "none" : 420, background: C.paper, borderRadius: phone ? 0 : 28,
        border: phone ? "none" : `4px solid ${C.ink}`, boxShadow: phone ? "none" : `0 10px 0 ${C.ink}, 0 30px 50px rgba(28,27,41,0.25)`,
        overflow: "hidden", height: phone ? "100vh" : "min(800px, calc(100vh - 36px))", minHeight: 480, display: "flex", flexDirection: "column", position: "relative",
      }}>
        <SkinCtx.Provider value={look}>
        {toasts.length > 0 && <BadgeToast key={toasts[0].id} badge={toasts[0].badge} />}
        {booting && (
          <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center" }}><PixelFrog px={7} mood="happy" /></div>
        )}
        {!booting && screen === "auth" && <AuthScreen onSubmit={handleAuth} error={authError} busy={authBusy} picked={pickedLang} pickedNative={pickedNative} onChangeLanguage={() => setScreen("language")} />}
        {!booting && screen === "setup" && (
          <SetupScreen username={username} initialKnown={language ? fromLang : pickedNative} initialLearn={language || pickedLang} onDone={finishSetup} onBack={language ? goPath : null} onLogout={handleLogout} />
        )}
        {!booting && screen === "native" && (
          <NativeScreen target={pickedLang} current={pickedNative} onChoose={chooseNative} onBack={() => setScreen("language")} />
        )}
        {!booting && screen === "language" && (
          <LanguageScreen current={pickedLang} onChoose={chooseLanguage}
            onSignIn={() => { setPickedLang(null); setPickedNative(null); setAuthError(""); setScreen("auth"); }} />
        )}
        {screen === "path" && (
          <PathScreen
            hearts={hearts} nextHeartIn={nextHeartIn}
            username={username} xp={xp} gems={gems} streak={streak} dailyXp={dailyXp}
            freezes={freezes} notice={notice} onDismissNotice={() => setNotice("")}
            missedCount={missedList.length} onPractice={startPractice} onShop={() => setShowShop(true)}
            memoryReady={unlockedWordIdxs().length >= 4} onMemory={startMemory} badgeCount={Object.keys(badges).length} onTrophies={() => setShowTrophies(true)}
            muted={muted} onToggleMute={() => setMuted((m) => !m)}
            units={units} completed={completedSet} pointer={pointer}
            flag={COURSES[language]?.flag} langName={COURSES[language]?.name}
            onOpen={openLesson}
            passedTests={passedTests} onTest={openTest}
            onSwitchLanguage={() => setScreen("setup")}
            onLogout={handleLogout}
          />
        )}
        {screen === "path" && showShop && (
          <ShopSheet gems={gems} freezes={freezes} owned={owned} look={look} onBuy={buyFreeze} onBuyItem={buyItem} onWear={wearItem}
            onClassic={() => setLook((l) => ({ ...l, skin: null }))} onClose={() => setShowShop(false)} />
        )}
        {screen === "path" && showTrophies && <TrophySheet badges={badges} onClose={() => setShowTrophies(false)} />}
        {screen === "story" && lesson && (
          <StoryScreen
            chapter={STORIES[activeIdx]?.[0]} text={STORIES[activeIdx]?.[1]} leapLine={STORIES[activeIdx]?.[2]}
            words={lesson.exercises.filter((e) => e.type === "select").map((e) => ({ from: e.prompt, to: e.answer }))}
            code={language}
            onStart={() => setScreen("lesson")} onBack={goPath}
          />
        )}
        {screen === "testIntro" && testRun && (
          <TestIntroScreen ui={testRun.ui} total={sessionTotal} passed={passedTests.includes(testRun.ui)} owned={owned} code={language} native={fromLang} muted={muted} onStart={() => setScreen("lesson")} onBack={goPath} />
        )}
        {screen === "lesson" && lesson && exercise && (
          <LessonScreen
            oops={oops}
            test={testRun ? TESTS[testRun.ui] : null} testUi={testRun?.ui} correct={sessionCorrect}
            story={practice ? "Let's fix the words that tripped us up!" : STORIES[activeIdx]?.[2]} pool={pool} langName={COURSES[language]?.name} code={language}
            total={sessionTotal} solved={testRun ? exIdx + (checked ? 1 : 0) : solved} combo={combo} pop={pop} exercise={exercise} exIdx={exIdx} hearts={hearts}
            selected={selected} setSelected={setSelected} typed={typed} setTyped={setTyped} typeGrade={typeGrade}
            buildAns={buildAns} bankRemaining={bankRemaining} toggleBuildWord={toggleBuildWord}
            checked={checked} isCorrect={isCorrect}
            onCheck={handleCheck} onContinue={handleContinue}
            onMatchWrong={handleMatchWrong} onMatchDone={handleMatchDone}
            onExit={exitLesson}
          />
        )}
        {screen === "complete" && reward && (
          <CompleteScreen reward={reward} dailyXp={dailyXp} code={language} native={fromLang} onWear={wearItem} onContinue={goPath} />
        )}
        {screen === "testFailed" && reward && (
          <TestFailedScreen reward={reward} code={language} native={fromLang} onRetry={() => openTest(reward.test, "lesson")} onExit={goPath} />
        )}
        {screen === "hearts" && <HeartsScreen hearts={hearts} nextIn={nextHeartIn} gems={gems} canWinGems={unlockedWordIdxs().length >= 4 && memoryGems(1) > 0} onRefill={refillHearts} onRetry={retryLesson} onExit={goPath} />}
        {screen === "memory" && game && (
          <MemoryGame key={game.key} cards={game.cards} pairs={game.pairs} code={language} muted={muted}
            gemsFor={memoryGems} onFinish={finishMemory} onAgain={startMemory} onExit={goPath} />
        )}
        </SkinCtx.Provider>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------
   AUTH SCREEN (sign in / sign up)
--------------------------------------------------------- */
function AuthScreen({ onSubmit, error, busy, picked, pickedNative, onChangeLanguage }) {
  // Someone who just picked a language is most likely new, so open on "Create Account".
  const [mode, setMode] = useState(picked ? "signup" : "signin");
  const [name, setName] = useState("");
  const [pass, setPass] = useState("");
  const [show, setShow] = useState(false);
  const [remember, setRemember] = useState(true);
  const strength = passwordStrength(pass);
  const strengthLabel = ["Too weak", "Weak", "Okay", "Good", "Strong"][strength];
  const strengthColor = [C.error, C.error, C.gold, C.success, C.successDark][strength];

  return (
    <form
      onSubmit={(e) => { e.preventDefault(); if (!busy) onSubmit(mode, name, pass, remember); }}
      style={{ flex: 1, minHeight: 0, overflowY: "auto", display: "flex", flexDirection: "column", justifyContent: "safe center", padding: 34 }}
    >
      <div style={{ textAlign: "center", marginBottom: 30 }}>
        <div style={{ display: "flex", justifyContent: "center", marginBottom: 12 }}><PixelFrog px={7} mood="happy" /></div>
        <div style={{ fontFamily: PX, fontSize: 18, color: C.brand }}>Pondtalk</div>
        <div style={{ color: C.inkSoft, fontSize: 13.5, marginTop: 4 }}>Learn a language, one leap at a time</div>
        <button type="button" onClick={onChangeLanguage} style={{ marginTop: 12, background: C.muted, border: "none", borderRadius: 12, padding: "8px 14px", cursor: "pointer", fontWeight: 700, fontSize: 13, color: C.ink }}>
          {picked && pickedNative ? <>{COURSES[picked].flag} {picked === pickedNative ? `Practising ${COURSES[picked].name} with pictures` : `Learning ${COURSES[picked].name} from ${COURSES[pickedNative].name}`} · <span style={{ color: C.brand }}>Change</span></> : <span style={{ color: C.brand }}>‹ Back to languages</span>}
        </button>
      </div>

      <div style={{ display: "flex", background: C.muted, borderRadius: 14, padding: 4, marginBottom: 22 }}>
        {["signin", "signup"].map((m) => (
          <button
            key={m}
            type="button"
            aria-pressed={mode === m}
            onClick={() => setMode(m)}
            style={{
              flex: 1, padding: "9px 0", borderRadius: 10, border: "none", cursor: "pointer",
              fontFamily: "'Fredoka', sans-serif", fontWeight: 600, fontSize: 13.5,
              background: mode === m ? "#fff" : "transparent",
              color: mode === m ? C.brand : C.inkSoft,
              boxShadow: mode === m ? "0 2px 6px rgba(79,63,240,0.15)" : "none",
            }}
          >
            {m === "signin" ? "Sign In" : "Create Account"}
          </button>
        ))}
      </div>

      <label htmlFor="ll-user" style={{ fontSize: 12.5, fontWeight: 700, color: C.inkSoft, marginBottom: 6 }}>USERNAME</label>
      <div style={{ display: "flex", alignItems: "center", gap: 10, border: `1.5px solid ${C.cardBorder}`, borderRadius: 12, padding: "12px 14px", marginBottom: 16 }}>
        <User size={17} color={C.inkSoft} />
        <input
          id="ll-user" autoComplete="username" autoFocus
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="e.g. maria_learns"
          style={{ border: "none", outline: "none", fontSize: 14.5, flex: 1, fontFamily: "'Nunito', sans-serif", background: "transparent" }}
        />
      </div>

      <label htmlFor="ll-pass" style={{ fontSize: 12.5, fontWeight: 700, color: C.inkSoft, marginBottom: 6 }}>PASSWORD</label>
      <div style={{ display: "flex", alignItems: "center", gap: 10, border: `1.5px solid ${C.cardBorder}`, borderRadius: 12, padding: "12px 14px", marginBottom: 10 }}>
        <KeyRound size={17} color={C.inkSoft} />
        <input
          id="ll-pass" type={show ? "text" : "password"} autoComplete={mode === "signin" ? "current-password" : "new-password"}
          value={pass}
          onChange={(e) => setPass(e.target.value)}
          placeholder="••••••••"
          style={{ border: "none", outline: "none", fontSize: 14.5, flex: 1, minWidth: 0, fontFamily: "'Nunito', sans-serif", background: "transparent" }}
        />
        <button type="button" onClick={() => setShow((v) => !v)} aria-label={show ? "Hide password" : "Show password"} aria-pressed={show} style={{ background: "none", border: "none", cursor: "pointer", padding: 2, display: "flex" }}>
          {show ? <EyeOff size={18} color={C.inkSoft} /> : <Eye size={18} color={C.inkSoft} />}
        </button>
      </div>

      {mode === "signup" && (
        <div style={{ marginBottom: 10 }}>
          <div style={{ display: "flex", gap: 4 }} role="img" aria-label={`Password strength: ${strengthLabel}`}>
            {[1, 2, 3, 4].map((i) => <div key={i} style={{ flex: 1, height: 5, borderRadius: 3, background: pass && i <= strength ? strengthColor : C.muted, transition: "background 200ms" }} />)}
          </div>
          <div style={{ fontSize: 11.5, color: C.inkSoft, marginTop: 5, fontWeight: 600 }}>
            {pass ? strengthLabel + " · " : ""}8+ characters with letters and numbers. Not your username.
          </div>
        </div>
      )}

      <label style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 12.5, color: C.inkSoft, fontWeight: 700, cursor: "pointer", marginBottom: 6 }}>
        <input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} style={{ width: 16, height: 16, accentColor: C.brand }} />
        Keep me signed in on this device for 14 days
      </label>

      {error && <div role="alert" style={{ color: C.errorDark, fontSize: 13, margin: "6px 0 10px", fontWeight: 600 }}>{error}</div>}

      <div style={{ marginTop: 12 }}>
        <ChunkyButton type="submit" disabled={busy} bg={C.brand} bgDark={C.brandDark}>
          {busy ? "LOADING..." : mode === "signin" ? "SIGN IN" : "CREATE ACCOUNT"}
        </ChunkyButton>
      </div>
      <div style={{ textAlign: "center", color: C.inkSoft, fontSize: 12, marginTop: 16, lineHeight: 1.5 }}>
        Your XP, gems, streak and lesson progress save automatically to this account on this device.
      </div>
    </form>
  );
}

/* ---------------------------------------------------------
   LANGUAGE / FLAG PICKER
--------------------------------------------------------- */
function LanguageScreen({ current, onChoose, onSignIn }) {
  const entries = Object.entries(COURSES);
  return (
    <div style={{ flex: 1, minHeight: 0, display: "flex", flexDirection: "column", padding: "30px 26px", overflowY: "auto" }}>
      <div style={{ textAlign: "center", marginBottom: 22 }}>
        <div style={{ display: "flex", justifyContent: "center", marginBottom: 12 }}><PixelFrog px={6} mood="happy" /></div>
        <div style={{ fontFamily: PX, fontSize: 18, color: C.brand }}>Pondtalk</div>
        <div style={{ fontFamily: "'Fredoka', sans-serif", fontWeight: 700, fontSize: 21, marginTop: 14 }}>What do you want to learn?</div>
        <div style={{ color: C.inkSoft, fontSize: 13.5, marginTop: 3 }}>Tap a flag to start</div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
        {entries.map(([code, l], i) => {
          const isLastOdd = i === entries.length - 1 && entries.length % 2 === 1;
          return (
            <button
              key={code}
              className="flag-btn"
              onClick={() => onChoose(code)}
              style={{
                gridColumn: isLastOdd ? "1 / -1" : "auto",
                background: current === code ? C.muted : "#fff",
                border: `2px solid ${current === code ? C.brand : C.cardBorder}`,
                borderRadius: 18, padding: "22px 10px", cursor: "pointer",
                display: "flex", flexDirection: "column", alignItems: "center", gap: 6,
                transition: "transform 150ms ease",
              }}
            >
              <span style={{ fontSize: 40, lineHeight: 1 }}>{l.flag}</span>
              <span style={{ fontFamily: "'Fredoka', sans-serif", fontWeight: 600, fontSize: 14.5 }}>{l.name}</span>
              {l.subtitle && <span style={{ fontSize: 10.5, color: C.inkSoft, fontWeight: 600 }}>{l.subtitle}</span>}
            </button>
          );
        })}
      </div>
      <button onClick={onSignIn} style={{ marginTop: 18, background: "none", border: "none", cursor: "pointer", color: C.brand, fontWeight: 700, fontSize: 13.5, padding: 8, flexShrink: 0 }}>
        I already have an account
      </button>
    </div>
  );
}

/* ---------------------------------------------------------
   "WHICH LANGUAGE DO YOU SPEAK BEST?" (your main language)
--------------------------------------------------------- */
function NativeScreen({ target, current, onChoose, onBack }) {
  // English first. Choosing the language you want to learn means practising it with pictures.
  const codes = ["en", ...Object.keys(COURSES).filter((c) => c !== "en")];
  return (
    <div style={{ flex: 1, minHeight: 0, display: "flex", flexDirection: "column", padding: "22px 26px 30px", overflowY: "auto" }}>
      <button onClick={onBack} style={{ alignSelf: "flex-start", background: "none", border: "none", cursor: "pointer", color: C.brand, fontWeight: 700, fontSize: 13.5, padding: "6px 0", flexShrink: 0 }}>‹ Back</button>
      <div style={{ textAlign: "center", margin: "4px 0 20px" }}>
        <div style={{ display: "flex", justifyContent: "center", marginBottom: 12 }}><PixelFrog px={5} mood="happy" /></div>
        <div style={{ fontFamily: "'Fredoka', sans-serif", fontWeight: 700, fontSize: 21 }}>Which language do you speak best?</div>
        <div style={{ color: C.inkSoft, fontSize: 13.5, marginTop: 4 }}>This is your main language. {target ? `${COURSES[target].name} lessons will translate from it. Pick ${COURSES[target].name} to practise it with pictures.` : ""}</div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {codes.map((code) => (
          <button
            key={code}
            className="flag-btn"
            aria-pressed={current === code}
            onClick={() => onChoose(code)}
            style={{
              display: "flex", alignItems: "center", gap: 14, padding: "12px 18px", borderRadius: 16, cursor: "pointer", flexShrink: 0,
              background: current === code ? C.muted : "#fff", border: `2px solid ${current === code ? C.brand : C.cardBorder}`, transition: "transform 150ms ease",
            }}
          >
            <span style={{ fontSize: 28, lineHeight: 1 }}>{COURSES[code].flag}</span>
            <span style={{ fontFamily: "'Fredoka', sans-serif", fontWeight: 600, fontSize: 15 }}>{COURSES[code].name}</span>
            {code === "ja" && <span style={{ fontSize: 11, color: C.inkSoft, fontWeight: 600 }}>romaji</span>}
            {code === target && <span style={{ fontSize: 11, color: C.brand, fontWeight: 700, marginLeft: "auto" }}>with pictures</span>}
          </button>
        ))}
      </div>
    </div>
  );
}

/* ---------------------------------------------------------
   LANGUAGE SETUP — shown after sign-up when the two languages weren't picked
   beforehand, and again (with onBack) when the flag on the path is tapped.
--------------------------------------------------------- */
function SetupScreen({ username, initialKnown, initialLearn, onDone, onBack, onLogout }) {
  const [known, setKnown] = useState(initialKnown);
  const [learn, setLearn] = useState(initialLearn);
  const codes = ["en", ...Object.keys(COURSES).filter((c) => c !== "en")];
  const ready = !!known && !!learn;
  const question = (id, number, title, why, value, onPick) => (
    <div style={{ marginBottom: 22 }}>
      <div id={id} style={{ fontFamily: "'Fredoka', sans-serif", fontWeight: 700, fontSize: 17 }}>{number}. {title}</div>
      <div style={{ color: C.inkSoft, fontSize: 12.5, lineHeight: 1.45, margin: "3px 0 10px" }}>{why}</div>
      <div role="radiogroup" aria-labelledby={id} style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
        {codes.map((code) => {
          const on = value === code;
          return (
            <button key={code} type="button" role="radio" aria-checked={on} onClick={() => onPick(code)}
              style={{ display: "flex", alignItems: "center", gap: 7, padding: "9px 12px", borderRadius: 12, cursor: "pointer",
                background: on ? C.muted : "#fff", border: `2px solid ${on ? C.brand : C.cardBorder}`, color: C.ink }}>
              <span style={{ fontSize: 19, lineHeight: 1 }}>{COURSES[code].flag}</span>
              <span style={{ fontFamily: "'Fredoka', sans-serif", fontWeight: 600, fontSize: 13.5 }}>{COURSES[code].name}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
  return (
    <div style={{ flex: 1, minHeight: 0, display: "flex", flexDirection: "column" }}>
      <div style={{ flex: 1, minHeight: 0, overflowY: "auto", padding: "22px 22px 6px" }}>
        <div style={{ display: "flex", alignItems: "flex-end", gap: 10, marginBottom: 20 }}>
          <PixelFrog px={5} mood="happy" />
          <div style={bubbleStyle}>{onBack ? "Switching ponds? Your progress in each language is saved." : `Welcome, ${username}! Two quick questions before we hop in.`}</div>
        </div>
        {question("setup-known", 1, "Which language do you know?", "Pick the one you speak best. Lessons will translate words from it.", known, setKnown)}
        {question("setup-learn", 2, "Which language do you want to learn?", "Your lessons will teach you this one. You can switch later by tapping its flag.", learn, setLearn)}
        {ready && known === learn && (
          <div role="status" style={{ background: C.muted, borderRadius: 12, padding: "10px 12px", marginBottom: 14, fontSize: 13, fontWeight: 700, lineHeight: 1.45 }}>
            🖼️ You already know {COURSES[learn].name}, so pictures replace the translations.
          </div>
        )}
      </div>
      <div style={{ padding: "12px 22px 18px", borderTop: `1px solid ${C.cardBorder}` }}>
        <ChunkyButton onClick={() => onDone(known, learn)} disabled={!ready} bg={C.brand} bgDark={C.brandDark}>
          {ready ? "START LEARNING" : "ANSWER BOTH"}
        </ChunkyButton>
        <button type="button" onClick={onBack || onLogout} style={{ display: "block", margin: "8px auto 0", background: "none", border: "none", cursor: "pointer", color: C.inkSoft, fontWeight: 700, fontSize: 12.5, padding: 4 }}>
          {onBack ? "‹ Back" : "Log out"}
        </button>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------
   PATH SCREEN
--------------------------------------------------------- */
function PathScreen({ hearts, nextHeartIn, username, xp, gems, streak, dailyXp, freezes, notice, onDismissNotice, missedCount, onPractice, onShop, memoryReady, onMemory, badgeCount, onTrophies, muted, onToggleMute, units, completed, pointer, flag, langName, onOpen, passedTests, onTest, onSwitchLanguage, onLogout }) {
  const allLessons = useMemo(() => flattenUnits(units), [units]);
  const listRef = useRef(null);
  const currentRef = useRef(null);
  // With this many lessons, scroll straight to the current one (the first few already show from the top).
  useEffect(() => {
    const list = listRef.current, node = currentRef.current;
    if (pointer > 2 && list && node) list.scrollTop = node.offsetTop - list.clientHeight / 2;
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  const goalPct = Math.min(100, (dailyXp / DAILY_GOAL) * 100);
  const goalMet = dailyXp >= DAILY_GOAL;
  const iconBtn = { background: "none", border: "none", cursor: "pointer", padding: 2, display: "flex" };
  return (
    <>
      <div style={{ padding: "18px 20px 12px", borderBottom: `1px solid ${C.cardBorder}` }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <button onClick={onSwitchLanguage} className="flag-btn" aria-label={`Switch language (currently ${langName})`} style={{ background: C.muted, border: "none", borderRadius: 12, padding: "6px 10px", display: "flex", alignItems: "center", gap: 6, cursor: "pointer" }}>
            <span style={{ fontSize: 20 }}>{flag}</span>
            <span style={{ fontSize: 11.5, fontWeight: 700, color: C.inkSoft }}>{langName}</span>
          </button>
          <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
            <span title="Streak" aria-label={`${streak} day streak${freezes ? `, ${freezes} freeze${freezes > 1 ? "s" : ""} ready` : ""}`} style={{ display: "flex", alignItems: "center", gap: 3 }}>
              <StatPill icon={<PixelSprite rows={FLAME} pal={FLAME_PAL} px={3} />} value={streak} />
              {freezes > 0 && <span style={{ display: "flex", alignItems: "center", color: "#3AA7E8", fontSize: 11, fontWeight: 800 }}><Snowflake size={12} />{freezes}</span>}
            </span>
            <button onClick={onShop} style={{ ...iconBtn, alignItems: "center", gap: 5 }} title="Shop" aria-label={`${gems} gems. Open shop`}>
              <PixelSprite rows={GEM} pal={GEM_PAL} px={3} />
              <span style={{ fontFamily: "'Fredoka', sans-serif", fontWeight: 600, fontSize: 14, color: C.ink }}>{gems}</span>
              <ShoppingBag size={15} color={C.inkSoft} />
            </button>
            <button onClick={onToggleMute} style={iconBtn} aria-label={muted ? "Turn sound on" : "Turn sound off"} title={muted ? "Sound off" : "Sound on"}>
              {muted ? <VolumeX size={17} color={C.inkSoft} /> : <Volume2 size={17} color={C.inkSoft} />}
            </button>
            <button onClick={onLogout} style={iconBtn} title="Log out" aria-label="Log out">
              <LogOut size={17} color={C.inkSoft} />
            </button>
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginTop: 12 }}>
          <span title={`${xpInLevel(xp)}/${XP_PER_LEVEL} XP to level ${levelOf(xp) + 1}`} style={{ background: C.brand, color: "#fff", fontFamily: PX, fontSize: 8, padding: "6px 7px", borderRadius: 6, whiteSpace: "nowrap" }}>LV {levelOf(xp)}</span>
          <div style={{ flex: 1 }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11.5, fontWeight: 700, color: C.inkSoft, marginBottom: 4 }}>
              <span style={{ display: "flex", alignItems: "center", gap: 4 }}>{goalMet ? <Check size={12} color={C.successDark} strokeWidth={3} /> : <Target size={12} />} Daily goal</span>
              <span>{Math.min(dailyXp, DAILY_GOAL)}/{DAILY_GOAL} XP</span>
            </div>
            <div style={{ height: 8, background: C.muted, borderRadius: 6, overflow: "hidden" }} role="progressbar" aria-valuemin={0} aria-valuemax={DAILY_GOAL} aria-valuenow={Math.min(dailyXp, DAILY_GOAL)} aria-label="Daily XP goal">
              <div style={{ height: "100%", width: `${goalPct}%`, background: goalMet ? C.success : C.gold, borderRadius: 6, transition: "width 400ms ease" }} />
            </div>
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 8 }}>
          <div style={{ flex: 1, height: 5, background: C.muted, borderRadius: 4, overflow: "hidden" }} role="progressbar" aria-valuemin={0} aria-valuemax={XP_PER_LEVEL} aria-valuenow={xpInLevel(xp)} aria-label="Progress to next level">
            <div style={{ height: "100%", width: `${(xpInLevel(xp) / XP_PER_LEVEL) * 100}%`, background: C.brand, transition: "width 400ms ease" }} />
          </div>
          <span style={{ fontSize: 11, color: C.inkSoft, fontWeight: 600, whiteSpace: "nowrap" }}>{xp} XP · {username}</span>
        </div>
        <div role="group" aria-label={`${hearts} of ${MAX_HEARTS} hearts`} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: 10 }}>
          <HeartRow hearts={hearts} />
          <span style={{ fontSize: 11.5, fontWeight: 700, color: hearts === 0 ? C.errorDark : C.inkSoft }}>{hearts >= MAX_HEARTS ? "Hearts full" : `Next heart in ${mmss(nextHeartIn)}`}</span>
        </div>
      </div>

      <div ref={listRef} style={{ flex: 1, minHeight: 0, overflowY: "auto", padding: "20px 20px 100px", position: "relative" }}>
        {notice && (
          <div role="status" style={{ display: "flex", alignItems: "center", gap: 8, background: "#E8F5FF", border: "2px solid #B9E0FA", borderRadius: 12, padding: "10px 12px", marginBottom: 14, fontSize: 13, fontWeight: 700, color: "#1F6FA8" }}>
            <span style={{ flex: 1 }}>{notice}</span>
            <button onClick={onDismissNotice} aria-label="Dismiss" style={{ background: "none", border: "none", cursor: "pointer", padding: 2, display: "flex" }}><X size={16} color="#1F6FA8" /></button>
          </div>
        )}
        <div style={{ display: "flex", gap: 10, marginBottom: 14 }}>
          <button onClick={onMemory} disabled={!memoryReady} className="flag-btn" aria-label={memoryReady ? "Play Memory Pond" : "Memory Pond unlocks after your first lesson"}
            style={{ flex: 1, display: "flex", alignItems: "center", gap: 8, background: memoryReady ? "#EAF4FF" : C.muted, border: `2px solid ${memoryReady ? "#6DB9E8" : C.cardBorder}`, borderRadius: 14, padding: "10px 12px", cursor: memoryReady ? "pointer" : "not-allowed", textAlign: "left", opacity: memoryReady ? 1 : 0.7 }}>
            <span style={{ fontSize: 24 }}>{memoryReady ? "🃏" : "🔒"}</span>
            <span>
              <span style={{ display: "block", fontFamily: "'Fredoka', sans-serif", fontWeight: 700, fontSize: 14, color: "#1F6FA8" }}>Memory Pond</span>
              <span style={{ fontSize: 11, color: C.inkSoft, fontWeight: 600 }}>{memoryReady ? "Flip & match · win gems" : "Finish lesson 1"}</span>
            </span>
          </button>
          <button onClick={onTrophies} className="flag-btn" aria-label={`Trophies, ${badgeCount} earned`}
            style={{ flex: 1, display: "flex", alignItems: "center", gap: 8, background: "#FFF8E1", border: `2px solid ${C.gold}`, borderRadius: 14, padding: "10px 12px", cursor: "pointer", textAlign: "left" }}>
            <span style={{ fontSize: 24 }}>🏅</span>
            <span>
              <span style={{ display: "block", fontFamily: "'Fredoka', sans-serif", fontWeight: 700, fontSize: 14, color: "#8A6100" }}>Trophies</span>
              <span style={{ fontSize: 11, color: C.inkSoft, fontWeight: 600 }}>{badgeCount}/{BADGES.length} earned</span>
            </span>
          </button>
        </div>
        {missedCount > 0 && (
          <button onClick={onPractice} className="flag-btn" style={{ width: "100%", display: "flex", alignItems: "center", gap: 10, background: "#FFF1F4", border: `2px solid ${C.error}`, borderRadius: 14, padding: "10px 14px", marginBottom: 18, cursor: "pointer", textAlign: "left" }}>
            <Dumbbell size={22} color={C.errorDark} />
            <span style={{ flex: 1 }}>
              <span style={{ display: "block", fontFamily: "'Fredoka', sans-serif", fontWeight: 700, fontSize: 14.5, color: C.errorDark }}>Practice your mistakes</span>
              <span style={{ fontSize: 12, color: C.inkSoft, fontWeight: 600 }}>{missedCount} word{missedCount > 1 ? "s" : ""} to review · earn gems</span>
            </span>
            <span style={{ fontFamily: PX, fontSize: 9, color: C.errorDark }}>GO</span>
          </button>
        )}
        <div style={{ height: 14 }} />
        {units.map((unit, ui) => (
          <div key={ui} style={{ marginBottom: 20 }}>
            <div style={{
              background: unit.accent, color: "#fff", borderRadius: 16, padding: "12px 16px", marginBottom: 30,
              fontFamily: "'Fredoka', sans-serif", fontWeight: 600, fontSize: 14.5, display: "flex", alignItems: "center", gap: 8,
            }}>
              <BookOpen size={16} /> Unit {ui + 1}: {unit.title}
            </div>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 26 }}>
              {unit.lessons.map((lsn, li) => {
                const flatIdx = allLessons.findIndex((l) => l.id === lsn.id);
                const isDone = completed.has(flatIdx);
                const isCurrent = flatIdx === pointer;
                const isLocked = flatIdx > pointer;
                const isLast = li === unit.lessons.length - 1;
                const offset = OFFSETS[flatIdx % OFFSETS.length];
                const base = isDone ? C.success : isLocked ? "#E7E3F5" : unit.accent;
                const baseDark = isDone ? C.successDark : isLocked ? "#D6D1EE" : unit.accentDark;
                const node = (
                  <div ref={isCurrent ? currentRef : undefined} style={{ position: "relative", transform: `translateX(${offset}px)` }}>
                    {isCurrent && (
                      <div style={{ position: "absolute", top: -4, ...(offset > 0 ? { left: -80 } : { right: -80 }) }}><PixelFrog px={4} /></div>
                    )}
                    <button
                      className="node-btn"
                      disabled={isLocked}
                      onClick={() => onOpen(flatIdx)}
                      style={{
                        width: 68, height: 68, borderRadius: 16, background: base, boxShadow: "inset 0 4px 0 rgba(255,255,255,.35), 0 8px 0 rgba(28,27,41,.12)",
                        border: "none", borderBottom: `6px solid ${baseDark}`,
                        display: "flex", alignItems: "center", justifyContent: "center",
                        cursor: isLocked ? "not-allowed" : "pointer",
                        animation: isCurrent ? "pulseRing 2.2s infinite" : "none", flexShrink: 0,
                      }}
                    >
                      {isLocked ? <Lock size={22} color="#B7B3C9" /> : isDone ? <Check size={26} color="#fff" strokeWidth={3} /> : isLast ? <Trophy size={26} color="#fff" /> : <Star size={24} color="#fff" fill="#fff" />}
                    </button>
                    <div style={{ textAlign: "center", fontSize: 11.5, color: isLocked ? "#B7B3C9" : C.inkSoft, marginTop: 6, fontWeight: 600, width: 90, marginLeft: -11 }}>
                      {lsn.title}
                    </div>
                  </div>
                );
                // This unit's test sits after its second lesson. It is optional: the next lesson never waits for it.
                const testHere = li === TEST_AFTER - 1 && !!TESTS[ui]; // only the first units have a test
                const testOpen = testHere && unit.lessons.slice(0, TEST_AFTER).every((l) => completed.has(allLessons.findIndex((a) => a.id === l.id)));
                return (
                  <React.Fragment key={lsn.id}>
                    {node}
                    {testHere && <TestNode ui={ui} open={testOpen} passed={passedTests.includes(ui)} onTest={onTest} />}
                  </React.Fragment>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

/* ---------------------------------------------------------
   BOSS FIGHTS: every mid-unit test is a fight. BOSSES[n] guards unit n.
   A right answer is one hit and the boss has as much health as the pass mark, so beating it = passing.
   The fight only SHOWS the score: it never ends a test early and changes no rule.
--------------------------------------------------------- */
const BOSSES = [
  { name: "Captain Pinch", loot: "hat_pirate",
    sky: "linear-gradient(#7FD0FF, #DCF5FF 75%)", water: "#2F9FD6", sun: "#FFE27A",
    pal: { H: "#1C1B29", W: "#FFFFFF", K: "#1C1B29", Y: "#FFC93C", O: "#5A0F1E", R: "#FF5D4D", L: "#FFA08A", D: "#C93A33" },
    rows: [
      "......HHHHHHHH......",
      ".....HHHWWWWHHH.....",
      ".....HHHKWWKHHH.....",
      "...HHHHHHWWHHHHHH...",
      "..YYYYYYYYYYYYYYYY..",
      ".OO...OWWO.OWWO..OO.",
      "ORRO..OKWO.OKWO.ORRO",
      "OR.OO..OO..OO..OO.RO",
      "ORRRO.OOOOOOOO.ORRRO",
      ".ORROOLLRRRRRROORRO.",
      "..ORROLRRRRRRRORRO..",
      "...ORRRRRRRRRRRRO...",
      "...ORRKRRRRRRKRRO...",
      "...ORRRKKKKKKRRRO...",
      "..OORDDDDDDDDDDROO..",
      ".ORO.OOOOOOOOOO.ORO.",
      ".OO..ORO....ORO..OO.",
    ] },
  { name: "Sir Hiss", loot: "hat_viking",
    sky: "linear-gradient(#4A2377, #D9507C 55%, #FFB065)", water: "#6E3486", sun: "#FFE0A3",
    pal: { O: "#241047", G: "#8B5CF6", B: "#FFD76A", W: "#FFFFFF", K: "#1C1B29", R: "#FF4B6E", I: "#F2E3BC", S: "#9AA6C2", Y: "#FFC93C" },
    rows: [
      ".I...........I......",
      ".II...SSSS..II......",
      "..IISSSSSSSSI.......",
      "....SSSSSSSS........",
      "...YYYYYYYYYY.......",
      "..OKKGGGGGGKKO......",
      "..OGWKGGGGWKGO......",
      ".OGGGGGGGGGGGGO.....",
      ".OGKGKGGGGGGGGO.....",
      "RROOOOOOGGGGGO......",
      "R.R....OBGGGO.......",
      "......OBBGGO........",
      ".....OBBGGO.........",
      ".....OBBGGOOOOOO....",
      "....OGBBGGGGGGGGOO..",
      "...OGGGGGGGYGGGGGGO.",
      "..OGGYGGGGGGGGGYGGGO",
      "..OGGGGGGGYGGGGGGGGO",
      "...OOBBBBBBBBBBBBOO.",
      ".....OOOOOOOOOOOO...",
    ] },
  { name: "King Heron", loot: "hat_storm", storm: true,
    sky: "linear-gradient(#0B0F2E, #2B3374 75%)", water: "#161E4C", sun: "#E8EEFF",
    pal: { O: "#10182F", W: "#EEF3FF", B: "#8397CF", D: "#4D609B", Y: "#FFB020", K: "#1C1B29", R: "#FF3B3B", C: "#4CC9F0", J: "#FFC93C" },
    rows: [
      "........C..C..C.......",
      "........CC.C.CC.......",
      "........CCCCCCC.......",
      "........JJRJRJJ.......",
      ".......OOOOOOOOO......",
      "......OKKKWWWWWWKK....",
      ".....OWRKKKKKKKKKKK...",
      "YYYYYYWRRWWWWWWOKKKK..",
      "..YYYYWWWWWWWWO..KK...",
      "....OOOOOOWWWO........",
      "..........OWWO........",
      ".........OWWO.........",
      "........OWWO..........",
      "........OWWOOOOOO.....",
      ".......OWBBBBBBBBOO...",
      ".......OWBBBBBBBBBBO..",
      "......OBBBDDDDDBBBBBO.",
      "......OBBDDDDDDDDBBBBO",
      ".......OBBDDDDDDDDDOOO",
      "........OOBBBBBBOOO...",
      "..........OOOOOO......",
      "..........Y...Y.......",
      ".........Y...Y........",
      "........YYY.YYY.......",
    ] },
];
/* What the bosses say, in the language you're learning with your own language underneath.
   Lines 0-2 are each boss's challenge, then: the boss lost, the boss won. */
const BOSS_LOST = 3, BOSS_WON = 4;
const TAUNTS = {
  en: ["Snip snap! Can you beat me?", "Show me what you know.", "No help now. I am hungry!", "Oh no! You win.", "I win! Try again."],
  es: ["¡Clac, clac! ¿Puedes ganarme?", "Muéstrame lo que sabes.", "Ahora no hay ayuda. ¡Tengo hambre!", "¡Oh, no! Tú ganas.", "¡Gano yo! Inténtalo otra vez."],
  fr: ["Clic, clac ! Tu peux me battre ?", "Montre-moi ce que tu sais.", "Plus d'aide. J'ai faim !", "Oh non ! Tu as gagné.", "J'ai gagné ! Essaie encore."],
  de: ["Schnipp, schnapp! Kannst du mich besiegen?", "Zeig mir, was du kannst.", "Jetzt gibt es keine Hilfe. Ich habe Hunger!", "Oh nein! Du gewinnst.", "Ich gewinne! Versuch es noch einmal."],
  it: ["Zic zac! Riesci a battermi?", "Fammi vedere cosa sai.", "Niente aiuti ora. Ho fame!", "Oh no! Hai vinto tu.", "Ho vinto io! Riprova."],
  pt: ["Clique, claque! Você consegue me vencer?", "Mostre o que você sabe.", "Agora não tem ajuda. Estou com fome!", "Ah, não! Você venceu.", "Eu venci! Tente de novo."],
  ja: ["Choki choki! Watashi ni kateru?", "Shitteiru koto wo misete.", "Mou hinto wa nai yo. Onaka ga suita!", "Ee! Anata no kachi da.", "Watashi no kachi! Mou ichido."],
};
const RAIN = Array.from({ length: 18 }, (_, i) => ({ left: (i * 37) % 115, delay: ((i * 53) % 90) / 100 }));
/* Sky, sun or moon, and water. The weather gets worse as the bosses get harder. */
function BossSky({ boss, water = 34 }) {
  return (
    <div aria-hidden="true" style={{ position: "absolute", inset: 0, background: boss.sky, overflow: "hidden" }}>
      <div style={{ position: "absolute", left: "44%", top: "24%", width: 34, height: 34, borderRadius: "50%", background: boss.sun, boxShadow: `0 0 26px 9px ${boss.sun}66` }} />
      {boss.storm && (
        <>
          {RAIN.map((d, i) => <span key={i} style={{ position: "absolute", left: `${d.left}%`, top: -16, width: 2, height: 13, background: "rgba(200,220,255,.55)", animation: `rain 1.5s linear ${d.delay}s infinite` }} />)}
          <div style={{ position: "absolute", inset: 0, background: "#DCE6FF", opacity: 0, animation: "lightning 6s linear infinite" }} />
        </>
      )}
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: water, background: `repeating-linear-gradient(transparent 0 7px, rgba(255,255,255,.16) 7px 9px), ${boss.water}`, borderTop: `3px solid ${C.ink}` }} />
    </div>
  );
}
function BossSays({ line, code, native }) {
  return (
    <div style={{ ...bubbleStyle, flex: "none", width: "100%", display: "flex", alignItems: "center", gap: 10, textAlign: "left" }}>
      <div style={{ flex: 1 }}>
        <div lang={TTS_LANG[code]} style={{ fontFamily: "'Fredoka', sans-serif", fontWeight: 700, fontSize: 17, lineHeight: 1.3 }}>{TAUNTS[code][line]}</div>
        {native !== code && <div style={{ fontSize: 12.5, color: C.inkSoft, marginTop: 3 }}>{TAUNTS[native][line]}</div>}
      </div>
      <SpeakButton text={TAUNTS[code][line]} code={code} />
    </div>
  );
}
const pixelText = (size, color = "#fff") => ({ fontFamily: PX, fontSize: size, lineHeight: 1.4, color, textShadow: `2px 2px 0 ${C.ink}` });
// Small words over the scenery sit on a dark plate, so they stay readable on any sky.
const plate = (size) => ({ display: "inline-block", fontFamily: PX, fontSize: size, lineHeight: 1.4, color: "#fff", background: "rgba(28,27,41,.8)", padding: "3px 6px", borderRadius: 5, whiteSpace: "nowrap" });
/* The bare frog sprite (no bobbing or shadow), so it stands exactly on the water. */
function FrogSprite({ mood = "idle", px = 4 }) {
  const { rows, pal } = composeFrog(mood, React.useContext(SkinCtx));
  return <PixelSprite rows={rows} pal={pal} px={px} />;
}
/* The fight, shown where a lesson shows its lily pads. "answered" counts the question on screen once it is checked. */
function BossArena({ ui, need, total, correct, answered, checked, isCorrect, oops }) {
  const boss = BOSSES[ui];
  const hp = Math.max(0, need - correct);
  const down = hp === 0;
  const allowed = total - need, spare = allowed - (answered - correct); // misses you can still afford
  const hit = checked && isCorrect;
  const missed = oops || (checked && !isCorrect);
  const ko = hit && correct === need; // this very answer finished the boss

  const ref = useRef(null);
  const [width, setWidth] = useState(340);
  useEffect(() => { if (ref.current) setWidth(ref.current.clientWidth); }, []);
  // The tongue runs from the frog's mouth to the middle of the boss.
  const bossW = boss.rows[0].length * 4, bossH = boss.rows.length * 4;
  const dx = width - 14 - bossW * 0.6 - 46, dy = bossH * 0.45 - 22;
  const status = down ? "BOSS BEATEN!" : spare < 0 ? "IT GOT AWAY. KEEP GOING!" : "MISSES LEFT";

  return (
    <div ref={ref} className="boss-arena" role="img" aria-label={`${boss.name}: ${hp} of ${need} health left. ${down ? "Beaten." : spare < 0 ? "You can't beat it this time." : `${spare} misses left.`}`}
      style={{ flex: 1, height: 156, position: "relative", overflow: "hidden", borderRadius: 16, border: `3px solid ${C.ink}` }}>
      <BossSky boss={boss} />
      <div style={{ position: "absolute", left: 10, right: 10, top: 9, display: "flex", alignItems: "center", gap: 8, zIndex: 5 }}>
        <span style={plate(8)}>{boss.name.toUpperCase()}</span>
        <div style={{ flex: 1, display: "flex", gap: 3 }}>
          {Array.from({ length: need }, (_, i) => (
            <span key={i} data-hp={i < hp ? "full" : "gone"} style={{ flex: 1, height: 12, borderRadius: 3, border: `2px solid ${C.ink}`, background: i < hp ? "#FF4B6E" : "rgba(255,255,255,.3)", transition: "background 200ms 200ms" }} />
          ))}
        </div>
      </div>

      <div style={{ position: "absolute", left: 8, bottom: 14, width: 76, height: 16, borderRadius: "50%", background: "#29CC7A", border: "2px solid #14613A" }} />
      <div style={{ position: "absolute", left: 14, bottom: 18, zIndex: 2 }}>
        <div key={`${answered}-${missed}`} style={{ animation: missed ? "frogKnock 700ms ease-out" : "none" }}>
          <FrogSprite mood={missed ? "sad" : hit ? "happy" : "idle"} />
        </div>
      </div>

      <div style={{ position: "absolute", right: 14, bottom: 18, zIndex: 2 }}>
        <div key={`${answered}-${missed}`} style={{
          "--lunge": `-${Math.round(dx * 0.55)}px`,
          animation: ko ? "koFall 900ms ease-in forwards" : down ? "none" : hit ? "bossHurt 700ms" : missed ? "bossLunge 700ms ease-in-out" : "bossIdle 1.4s steps(2) infinite",
          transform: down ? "translateY(10px) rotate(86deg)" : "none", filter: down ? "grayscale(.7)" : "none",
        }}>
          <PixelSprite rows={boss.rows} pal={boss.pal} px={4} />
        </div>
        {down && (
          <div style={{ position: "absolute", left: "50%", top: 2, width: 0, height: 0, transform: "scaleY(.4)" }}>
            <div style={{ animation: "spin 1.3s linear infinite" }}>
              {[0, 120, 240].map((a) => <span key={a} style={{ position: "absolute", left: -8, top: -9, transform: `rotate(${a}deg) translateX(30px)`, color: C.gold, fontSize: 18, textShadow: `1px 1px 0 ${C.ink}` }}>★</span>)}
            </div>
          </div>
        )}
      </div>

      {hit && (
        <div key={`tongue-${answered}`} style={{ position: "absolute", left: 46, bottom: 36, height: 7, width: 0, "--len": `${Math.round(Math.hypot(dx, dy))}px`, transformOrigin: "0 50%", transform: `rotate(${-Math.atan2(dy, dx)}rad)`, background: "#FF6F91", boxShadow: "0 0 0 2px #8A1F45", borderRadius: 6, zIndex: 3, animation: "tongueOut 520ms ease-out forwards" }}>
          <span style={{ position: "absolute", right: -6, top: -3, width: 13, height: 13, borderRadius: "50%", background: "#FF6F91", boxShadow: "0 0 0 2px #8A1F45" }} />
        </div>
      )}
      {hit && !ko && (
        <div key={`damage-${answered}`} style={{ position: "absolute", right: 14 + bossW * 0.35, bottom: 18 + bossH * 0.6, ...pixelText(down ? 10 : 18, "#FFF1A8"), opacity: 0, animation: "damage 900ms ease-out 180ms forwards", zIndex: 4 }}>
          {down ? "BONUS!" : "-1"}
        </div>
      )}
      {ko && <div style={{ position: "absolute", left: 0, right: 0, top: 50, textAlign: "center", ...pixelText(30, C.gold), animation: "slam 450ms ease-out 300ms both", zIndex: 4 }}>K.O.!</div>}
      {missed && <div key={`flash-${answered}-${oops}`} style={{ position: "absolute", inset: 0, background: C.error, opacity: 0, animation: "redFlash 700ms ease-out forwards", zIndex: 4 }} />}

      <div style={{ position: "absolute", left: 0, right: 0, bottom: 3, textAlign: "center", zIndex: 1 }}>
        <span style={{ ...plate(7), display: "inline-flex", alignItems: "center", gap: 5 }}>
          {status}
          {status === "MISSES LEFT" && Array.from({ length: allowed }, (_, i) => (
            <span key={i} data-spare={i < spare ? "yes" : "no"} style={{ width: 8, height: 8, borderRadius: "50%", background: i < spare ? "#7DF5B0" : "rgba(255,255,255,.25)" }} />
          ))}
        </span>
      </div>
    </div>
  );
}
/* The win screen's picture: the boss flat on its back and the frog celebrating. */
function BossDown({ ui, flawless }) {
  const boss = BOSSES[ui];
  return (
    <div style={{ position: "relative", width: "100%", height: 150, flexShrink: 0, borderRadius: 18, border: `3px solid ${C.ink}`, overflow: "hidden", marginBottom: 14 }}>
      <BossSky boss={boss} />
      <div style={{ position: "absolute", left: 24, bottom: 18, animation: "frogHop 600ms ease-out 400ms 3" }}><FrogSprite mood="happy" px={5} /></div>
      <div style={{ position: "absolute", right: 22, bottom: 8, transform: "rotate(86deg)", filter: "grayscale(.7)" }}><PixelSprite rows={boss.rows} pal={boss.pal} px={4} /></div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 16, textAlign: "center", ...pixelText(28, C.gold), animation: "slam 450ms ease-out both" }}>K.O.!</div>
      {flawless && <div style={{ position: "absolute", left: 0, right: 0, top: 62, textAlign: "center", animation: "popIn 300ms ease 450ms both" }}><span style={plate(10)}>FLAWLESS!</span></div>}
    </div>
  );
}

/* ---------------------------------------------------------
   MID-UNIT TESTS: path card, "versus" page and "not passed" page
--------------------------------------------------------- */
function TestNode({ ui, open, passed, onTest }) {
  const t = TESTS[ui], boss = BOSSES[ui];
  const status = passed ? "Beaten · fight again" : open ? `${testLength(t)} questions · +${t.xp} XP` : `Finish ${TEST_AFTER} lessons first`;
  return (
    <button className="flag-btn" data-test={ui} disabled={!open} onClick={() => onTest(ui)} aria-label={`Unit ${ui + 1} mid test, ${t.level}${open ? `, against ${boss.name}` : ""}. ${status}`}
      style={{ display: "flex", alignItems: "center", gap: 12, width: 250, padding: "8px 10px", borderRadius: 16, textAlign: "left", cursor: open ? "pointer" : "not-allowed",
        background: open ? "#fff" : "#F4F2FA", border: `2px solid ${open ? t.color : "#D6D1EE"}`, borderBottom: `6px solid ${open ? t.dark : "#D6D1EE"}` }}>
      <span style={{ position: "relative", width: 58, height: 58, borderRadius: 12, background: open ? boss.sky : "#E7E3F5", border: `2px solid ${open ? C.ink : "#D6D1EE"}`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
        <span style={{ filter: !open ? "brightness(0) opacity(.3)" : passed ? "grayscale(1)" : "none", animation: open && !passed ? "bossIdle 1.4s steps(2) infinite" : "none" }}>
          <PixelSprite rows={boss.rows} pal={boss.pal} px={2} />
        </span>
        {(!open || passed) && (
          <span style={{ position: "absolute", right: -6, bottom: -6, width: 22, height: 22, borderRadius: "50%", background: passed ? C.success : "#8E89A8", border: "2px solid #fff", display: "flex", alignItems: "center", justifyContent: "center" }}>
            {passed ? <Check size={12} color="#fff" strokeWidth={4} /> : <Lock size={11} color="#fff" strokeWidth={3} />}
          </span>
        )}
      </span>
      <span>
        <span style={{ display: "block", fontFamily: PX, fontSize: 8, lineHeight: 1.4, color: open ? t.text : "#8E89A8", marginBottom: 3 }}>{t.level.toUpperCase()} TEST</span>
        <span style={{ display: "block", fontFamily: "'Fredoka', sans-serif", fontWeight: 700, fontSize: 14.5, color: open ? C.ink : "#8E89A8" }}>{open ? boss.name : "A boss waits…"}</span>
        <span style={{ fontSize: 11.5, fontWeight: 700, color: C.inkSoft }}>{status}</span>
      </span>
    </button>
  );
}
function TestIntroScreen({ ui, total, passed, owned, code, native, muted, onStart, onBack }) {
  const t = TESTS[ui], boss = BOSSES[ui];
  const need = testPassMark(t, total);
  useEffect(() => { beep("vs", muted); }, []); // eslint-disable-line react-hooks/exhaustive-deps
  const rules = [
    `${total} questions, one try each.`,
    `Get ${need} right to pass: each one is a hit on ${boss.name}.`,
    "No hearts are lost.",
    !t.type ? "No typing needed." : t.hint ? "Typing questions give you a hint." : "Typing from memory, with no hints.",
    passed ? "Already passed, so this run is practice: no XP or gems." : `Pass it to win ${t.xp} XP and ${t.gems} gems.`,
    ...(owned[boss.loot] ? [] : [`Beat ${boss.name} to take the ${COSMETICS[boss.loot].name}.`]),
  ];
  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", minHeight: 0 }}>
      <div className="boss-arena" style={{ position: "relative", flex: "1 0 250px", maxHeight: 430, overflow: "hidden", borderBottom: `4px solid ${C.ink}` }}>
        <BossSky boss={boss} water={58} />
        <button onClick={onBack} aria-label="Back" style={{ position: "absolute", left: 12, top: 12, width: 34, height: 34, borderRadius: 10, background: "#fff", border: `2px solid ${C.ink}`, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 2 }}><X size={18} color={C.ink} /></button>
        <div style={{ position: "absolute", left: 52, right: 12, top: 18, textAlign: "center" }}><span style={plate(9)}>UNIT {ui + 1} MID TEST · {t.level.toUpperCase()}</span></div>
        <div style={{ position: "absolute", left: 18, bottom: 38, animation: "fromLeft 380ms cubic-bezier(.2,.8,.3,1.2) both" }}><FrogSprite px={6} /></div>
        <div style={{ position: "absolute", right: 14, bottom: 38, animation: "fromRight 380ms cubic-bezier(.2,.8,.3,1.2) both" }}>
          <div style={{ animation: "bossIdle 1.4s steps(2) 400ms infinite" }}><PixelSprite rows={boss.rows} pal={boss.pal} px={6} /></div>
        </div>
        <div style={{ position: "absolute", left: "50%", top: "40%", marginLeft: -45, width: 90, textAlign: "center", ...pixelText(40, C.gold), animation: "slam 380ms ease-out 300ms both" }}>VS</div>
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 10, textAlign: "center" }}><span style={plate(11)}>{boss.name.toUpperCase()}</span></div>
      </div>
      <div style={{ flex: "0 1 auto", minHeight: 0, overflowY: "auto", padding: "16px 20px 8px" }}>
        <BossSays line={ui} code={code} native={native} />
        <ul style={{ margin: "16px 0 0", paddingLeft: 18, fontSize: 14, lineHeight: 1.65 }}>
          {rules.map((r) => <li key={r}>{r}</li>)}
        </ul>
      </div>
      <div style={{ marginTop: "auto", padding: "10px 20px 20px" }}>
        <ChunkyButton onClick={onStart} bg={C.brand} bgDark={C.brandDark}>START TEST</ChunkyButton>
      </div>
    </div>
  );
}
function TestFailedScreen({ reward, code, native, onRetry, onExit }) {
  const boss = BOSSES[reward.test];
  const short = reward.need - reward.correct;
  return (
    <div style={{ flex: 1, minHeight: 0, overflowY: "auto", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "safe center", padding: 24, textAlign: "center" }}>
      <div style={{ position: "relative", width: "100%", height: 170, flexShrink: 0, borderRadius: 18, border: `3px solid ${C.ink}`, overflow: "hidden", marginBottom: 14 }}>
        <BossSky boss={boss} />
        <div style={{ position: "absolute", left: 22, bottom: 18 }}><FrogSprite mood="sad" /></div>
        <div style={{ position: "absolute", right: 24, bottom: 18, animation: "bossIdle .5s steps(2) infinite" }}><PixelSprite rows={boss.rows} pal={boss.pal} px={5} /></div>
      </div>
      <BossSays line={BOSS_WON} code={code} native={native} />
      <div style={{ fontFamily: PX, fontSize: 16, color: C.errorDark, margin: "20px 0 10px" }}>NOT YET!</div>
      <div role="status" style={{ fontFamily: "'Fredoka', sans-serif", fontWeight: 700, fontSize: 22 }}>{reward.correct} of {reward.total} correct</div>
      <div style={{ color: C.inkSoft, fontSize: 14.5, margin: "8px 0 20px", maxWidth: 290 }}>
        You need {reward.need} to pass. {short === 1 ? "One more hit would have done it! " : ""}The questions are shuffled again on every try.
      </div>
      <div style={{ width: "100%", maxWidth: 270, display: "flex", flexDirection: "column", gap: 12 }}>
        <ChunkyButton onClick={onRetry} bg={C.brand} bgDark={C.brandDark}>TRY AGAIN</ChunkyButton>
        <button onClick={onExit} style={{ background: "none", border: "none", color: C.inkSoft, fontWeight: 700, fontFamily: "'Fredoka', sans-serif", fontSize: 13.5, cursor: "pointer", padding: 8 }}>
          BACK TO PATH
        </button>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------
   LESSON SCREEN
--------------------------------------------------------- */
/* "+10 XP" floating up from the footer, with a sparkle burst. Bigger and gold when a combo is on. */
function RewardPop({ pop }) {
  const hot = pop.combo >= 3;
  const n = hot ? 16 : 8;
  const sparks = useRef(Array.from({ length: n }, (_, i) => {
    const a = (i / n) * Math.PI * 2 + Math.random() * 0.4, r = (hot ? 70 : 46) + Math.random() * 26;
    return { dx: Math.cos(a) * r, dy: Math.sin(a) * r - 14, color: [C.gold, C.brand, C.success, C.error, "#fff"][i % 5], d: Math.random() * 0.1 };
  })).current;
  return (
    <div aria-hidden="true" style={{ position: "absolute", left: "50%", top: -6, width: 0, height: 0, pointerEvents: "none", zIndex: 5 }}>
      {sparks.map((s, i) => (
        <span key={i} style={{ position: "absolute", width: 7, height: 7, borderRadius: 2, background: s.color, "--dx": `${s.dx}px`, "--dy": `${s.dy}px`, animation: `burst 650ms ease-out ${s.d}s forwards` }} />
      ))}
      <div style={{ position: "absolute", left: 0, transform: "translateX(-50%)", whiteSpace: "nowrap", fontFamily: PX, fontSize: hot ? 13 : 11, color: hot ? "#B85C00" : C.successDark, textShadow: "0 2px 0 #fff", animation: "floatUp 1000ms ease-out forwards" }}>
        {pop.xp > 0 ? `+${pop.xp} XP` : "GOOD!"}{hot ? ` x${pop.combo}` : ""}
      </div>
    </div>
  );
}
const CHEERS = ["Ribbit! Nailed it!", "Hop hop hooray!", "Splash! Perfect!", "Lily-pad legend!", "Croak-tastic!", "You're a natural!", "Ribbit-ribbit! Yes!"];
const OOPS = ["Oops! Let's see why.", "Plop! Into the pond. Let's look.", "Not quite. Learn it, then leap!", "Almost! Check the answer below."];
function LessonScreen({ test, testUi, correct, oops, story, pool, langName, code, total, solved, combo, pop, exercise, exIdx, hearts, selected, setSelected, typed, setTyped, typeGrade, buildAns, bankRemaining, toggleBuildWord, checked, isCorrect, onCheck, onContinue, onMatchWrong, onMatchDone, onExit }) {
  const type = exercise.type;
  const isPick = type === "select" || type === "listen";
  const canCheck = isPick ? selected !== null : type === "build" ? buildAns.length === exercise.target.length : type === "type" ? typed.trim().length > 0 : false;
  const fromOf = (t) => pool.find((p) => p.to === t)?.from;
  const toOf = (f) => pool.find((p) => p.from === f)?.to;

  const ansText = type === "select" || type === "listen" || type === "type" ? exercise.answer : type === "build" ? exercise.target.join(" ") : "All pairs matched";
  const spoken = type === "select" || type === "type" ? exercise.answer : type === "listen" ? exercise.say : type === "build" ? exercise.target.join(" ") : null;
  const picture = !!pool[0]?.picture; // practising a known language: prompts are pictures
  // A sentence can't be translated into itself, so you read it, hide it, then rebuild it.
  const [readFor, setReadFor] = useState(null); // question number whose sentence has been hidden
  const reading = picture && type === "build" && !checked && readFor !== exIdx;
  const big = (text) => <span style={{ fontSize: 32, lineHeight: 1.2, verticalAlign: "middle" }}>{text}</span>;
  const why =
    type === "select" || type === "type" ? (picture ? `${exercise.prompt} is “${exercise.answer}” in ${langName}.` : `“${exercise.answer}” is how you say “${exercise.prompt}” in ${langName}.`)
    : type === "listen" ? (picture ? `You heard “${exercise.say}”. That is ${exercise.answer}.` : `You heard “${exercise.say}”, which means “${exercise.answer}”.`)
    : type === "build" ? (picture ? "This is the sentence with its words in order." : `“${exercise.target.join(" ")}” means “${exercise.promptEn}”.`)
    : "Here is what each pair means.";
  // What was wrong with THIS answer (only worked out once it has been checked and missed).
  const watch = !checked || isCorrect ? ""
    : type === "select" ? (picture ? `You picked “${selected}”, but that is ${fromOf(selected)}, not ${exercise.prompt}.` : `You picked “${selected}”, but that means “${fromOf(selected)}”, not “${exercise.prompt}”.`)
    : type === "listen" ? `You picked ${picture ? selected : `“${selected}”`}, which would sound like “${toOf(selected)}”. The word you heard was “${exercise.say}”. Tap the speaker and listen once more.`
    : type === "type" ? explainTyped(typed, exercise, pool)
    : type === "build" ? explainBuild(buildAns, exercise.target)
    : "You tried a wrong pair along the way, so this one scores no point."; // only a test marks a match as missed
  // One line under every choice, so the learner sees why each one is right or wrong.
  const optionNote = (opt) => {
    const right = opt === exercise.answer;
    if (type === "select" && picture) return right ? `Correct: this is ${exercise.prompt}.` : `Wrong: this is ${fromOf(opt)}.`;
    if (type === "select") return right ? `Correct: it means “${exercise.prompt}”.` : `Wrong: it means “${fromOf(opt)}”.`;
    if (picture) return right ? `Correct: this is “${exercise.say}”.` : `Wrong: that would be “${toOf(opt)}”.`;
    return right ? `Correct: this is what “${exercise.say}” means.` : `Wrong: that would be “${toOf(opt)}”.`;
  };

  const bubble = checked
    ? (isCorrect
      ? (typeGrade === "close" ? "Almost! Watch the accents." : combo >= 3 ? `${combo} in a row! Combo bonus +${comboBonus(combo)} XP!` : CHEERS[exIdx % CHEERS.length])
      : OOPS[exIdx % OOPS.length])
    : exercise.retry ? "Second chance, you've got this!" : story;
  const prompt =
    type === "select" ? (picture ? <>Pick the word for {big(exercise.prompt)}</> : <>Pick the translation of “{exercise.prompt}”</>)
    : type === "listen" ? <>Tap the speaker, then pick what you hear</>
    : type === "match" ? <>Match each {picture ? "picture with its word" : "word with its translation"}</>
    : type === "type" ? (picture ? <>Type the word for {big(exercise.prompt)}</> : <>Type “{exercise.prompt}” in {langName}</>)
    : picture ? <>{reading ? "Read this sentence and remember it" : "Now build it from memory"}</>
    : <>Build “{exercise.promptEn}”</>;
  const happened =
    type === "select" ? (picture ? <>Leap points at something and asks what it is called in {langName}.</> : <>Leap points and asks: what is <b>“{exercise.prompt}”</b> in {langName}?</>)
    : type === "listen" ? <>Leap hears a word in {langName} and wants to know what it means.</>
    : type === "match" ? <>The market stalls got shuffled! Help Leap pair the words back up.</>
    : type === "type" ? (picture ? <>Leap has to name a thing from memory. No choices this time!</> : <>Leap has to say <b>“{exercise.prompt}”</b> from memory. No choices this time!</>)
    : <>Leap wants to say a whole sentence in {langName}.</>;
  const stepLabel = isPick ? "PICK ONE" : type === "match" ? "TAP A PAIR" : type === "type" ? "TYPE IT" : "TAP THE WORDS";

  // Auto-play the audio when a listening question appears.
  useEffect(() => { if (type === "listen") speak(exercise.say, code); }, [exIdx, type]); // eslint-disable-line react-hooks/exhaustive-deps

  // Keyboard: Enter = check / continue, 1-4 = pick an option. Buttons handle their own Enter.
  useEffect(() => {
    function onKey(e) {
      const tag = e.target?.tagName;
      if (tag === "BUTTON" || tag === "INPUT" || tag === "TEXTAREA") return;
      if (e.key === "Enter") {
        if (checked) onContinue();
        else if (canCheck) onCheck();
      } else if (isPick && !checked && /^[1-9]$/.test(e.key)) {
        const opt = exercise.options[Number(e.key) - 1];
        if (opt !== undefined) setSelected(opt);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const hideAction = type === "match" && !checked;
  // In a test, `solved` counts questions answered and `correct` the hits landed on the boss.
  const need = test ? testPassMark(test, total) : 0;
  const praise = !test ? "Nice! That's correct."
    : correct === need ? `K.O.! ${BOSSES[testUi].name} is beaten.`
    : correct > need ? "Bonus hit! That's correct." : "Direct hit! That's correct.";

  return (
    <div style={{ display: "flex", flexDirection: "column", flex: 1, minHeight: 0 }}>
      <div style={{ padding: "16px 20px 8px", display: "flex", alignItems: "center", gap: 12 }}>
        <button onClick={onExit} aria-label={test ? "Quit test" : "Quit lesson"} style={{ background: "none", border: "none", cursor: "pointer", padding: 4 }}>
          <X size={22} color={C.inkSoft} />
        </button>
        <div style={{ flex: 1 }} />
        {combo >= 2 && <span title="Answers right in a row" style={{ fontFamily: PX, fontSize: 8, color: C.ink, background: C.gold, borderRadius: 6, padding: "5px 6px", whiteSpace: "nowrap", animation: "popIn 250ms ease" }}>COMBO x{combo}</span>}
        {test
          ? <span style={{ fontFamily: PX, fontSize: 9, color: test.text, whiteSpace: "nowrap" }}>{test.level.toUpperCase()} TEST · {exIdx + 1}/{total}</span>
          : <HeartRow hearts={hearts} />}
      </div>
      <div style={{ padding: "0 20px 12px", display: "flex" }}>
        {test
          ? <BossArena ui={testUi} need={need} total={total} correct={correct} answered={solved} checked={checked} isCorrect={isCorrect} oops={oops} />
          : <PondProgress sad={oops || (checked && !isCorrect)} solved={solved} total={total} combo={combo} />}
      </div>

      <div style={{ flex: 1, minHeight: 0, padding: test ? "6px 22px 20px" : "20px 22px", overflowY: "auto" }}>
        {!test && ( // a fight keeps the screen for the question; the arena above does the reacting
          <>
            <div style={{ display: "flex", alignItems: "flex-end", gap: 10, marginBottom: 14 }}>
              <PixelFrog px={4} mood={oops ? "sad" : checked ? (isCorrect ? "happy" : "sad") : "idle"} />
              <div style={bubbleStyle} aria-live="polite">{bubble}</div>
            </div>
            <Block n="1" label={exercise.retry ? "WHAT JUST HAPPENED · RETRY" : "WHAT JUST HAPPENED"}><p style={{ margin: 0, fontSize: 15, lineHeight: 1.5 }}>{happened}</p></Block>
          </>
        )}
        <Block n={test ? undefined : "2"} label="YOUR TURN" accent>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            {type === "listen" && (
              <button type="button" onClick={() => speak(exercise.say, code)} aria-label="Play the word" style={{ width: 52, height: 52, borderRadius: 14, border: "none", borderBottom: `4px solid ${C.brandDark}`, background: C.brand, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <Volume2 size={24} color="#fff" />
              </button>
            )}
            <p style={{ margin: 0, fontFamily: "'Fredoka', sans-serif", fontWeight: 600, fontSize: 18, lineHeight: 1.35 }}>{prompt}</p>
          </div>
        </Block>
        <p style={{ margin: "14px 0 10px", fontFamily: PX, fontSize: 9, color: C.inkSoft }}>{test ? "" : "3 · "}{stepLabel}</p>

        {isPick && (
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }} role="radiogroup" aria-label="Answer options">
            {exercise.options.map((opt, oi) => {
              const isSelOpt = selected === opt;
              const showCorrect = checked && opt === exercise.answer;
              const showWrong = checked && isSelOpt && opt !== exercise.answer;
              return (
                <button
                  key={opt}
                  role="radio" aria-checked={isSelOpt}
                  onClick={(e) => { if (!checked) { setSelected(opt); e.currentTarget.blur(); } }}
                  style={{
                    textAlign: "left", padding: "14px 16px", borderRadius: 14, fontSize: 15.5, fontWeight: 600,
                    display: "flex", alignItems: "center", gap: 12,
                    cursor: checked ? "default" : "pointer",
                    background: showCorrect ? "#E3FBEF" : showWrong ? "#FFE7EC" : isSelOpt ? C.muted : "#fff",
                    border: `2px solid ${showCorrect ? C.success : showWrong ? C.error : isSelOpt ? C.brand : C.cardBorder}`,
                    color: showCorrect ? C.successDark : showWrong ? C.errorDark : C.ink,
                  }}
                >
                  <span aria-hidden="true" style={{ fontFamily: PX, fontSize: 9, color: C.inkSoft, border: `1.5px solid ${C.cardBorder}`, borderRadius: 6, padding: "4px 6px" }}>{oi + 1}</span>
                  <span>
                    {isPicture(opt) ? big(opt) : opt}
                    {checked && <span style={{ display: "block", fontSize: 12.5, fontWeight: 700, marginTop: 2, color: showCorrect ? C.successDark : showWrong ? C.errorDark : C.inkSoft }}>{showCorrect ? "✓ " : "✗ "}{optionNote(opt)}</span>}
                  </span>
                </button>
              );
            })}
          </div>
        )}

        {type === "match" && (
          <MatchExercise key={exIdx} pairs={exercise.pairs} rightOrder={exercise.rightOrder} code={code} locked={hearts <= 0} onWrong={onMatchWrong} onDone={onMatchDone} />
        )}

        {type === "type" && (
          <div>
            <input
              key={exIdx}
              value={typed}
              onChange={(e) => setTyped(e.target.value)}
              onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); if (checked) onContinue(); else if (canCheck) onCheck(); } }}
              readOnly={checked}
              autoFocus autoComplete="off" autoCorrect="off" autoCapitalize="none" spellCheck={false}
              aria-label={`Type the ${langName} translation`}
              placeholder={`Type in ${langName}…`}
              style={{ width: "100%", fontFamily: "'Fredoka', sans-serif", fontWeight: 600, fontSize: 20, padding: "14px 16px", borderRadius: 14, outline: "none", background: "#fff", color: C.ink,
                border: `2px solid ${checked ? (isCorrect ? C.success : C.error) : C.brand}` }}
            />
            <div style={{ display: "flex", alignItems: "center", gap: 6, marginTop: 8, color: C.inkSoft, fontSize: 12.5, fontWeight: 600 }}>
              <Lightbulb size={14} /> {exercise.noHint ? "No hint this time." : `Hint: starts with “${exercise.answer[0]}” · ${exercise.answer.length} letters.`} Accents and capitals are forgiven.
            </div>
          </div>
        )}

        {reading && (
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 10, background: "#fff", border: `2px solid ${C.brand}`, borderRadius: 14, padding: "16px", marginBottom: 16 }}>
              <p style={{ margin: 0, flex: 1, fontFamily: "'Fredoka', sans-serif", fontWeight: 700, fontSize: 21 }}>{exercise.target.join(" ")}</p>
              <SpeakButton text={exercise.target.join(" ")} code={code} />
            </div>
            <ChunkyButton onClick={() => setReadFor(exIdx)} bg={C.gold} bgDark={C.goldDark}>HIDE IT AND BUILD</ChunkyButton>
          </div>
        )}

        {type === "build" && !reading && (
          <>
            <div style={{ minHeight: 56, borderBottom: `2px solid ${C.cardBorder}`, display: "flex", flexWrap: "wrap", gap: 8, paddingBottom: 12, marginBottom: 26 }}>
              {buildAns.map((w, i) => (
                <button key={i} onClick={() => toggleBuildWord(w, false, i)} style={{ padding: "8px 14px", borderRadius: 10, background: "#fff", border: `2px solid ${C.brand}`, color: C.brand, fontWeight: 700, fontSize: 14.5, cursor: "pointer" }}>{w}</button>
              ))}
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
              {bankRemaining.map((w, i) => (
                <button key={w + i} onClick={() => toggleBuildWord(w, true)} disabled={checked} style={{ padding: "10px 16px", borderRadius: 12, background: "#fff", border: `2px solid ${C.cardBorder}`, fontWeight: 700, fontSize: 14.5, cursor: checked ? "default" : "pointer" }}>{w}</button>
              ))}
            </div>
          </>
        )}
        {checked && (
          <div style={{ marginTop: 18 }}>
            <Block n="A" label="THE ANSWER" tone={isCorrect ? "#E3FBEF" : "#fff"}>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <p style={{ margin: 0, flex: 1, fontFamily: "'Fredoka', sans-serif", fontWeight: 700, fontSize: 22 }}>{ansText}</p>
                {spoken && <SpeakButton text={spoken} code={code} />}
              </div>
            </Block>
            <Block n="B" label={isCorrect ? "WHY IT’S CORRECT" : "WHY THIS IS THE ANSWER"}>
              <p style={{ margin: 0, fontSize: 14.5, lineHeight: 1.5 }}>{why}</p>
              {exercise.note && <p style={{ margin: "8px 0 0", fontSize: 14.5, lineHeight: 1.5 }}>{exercise.note}</p>}
              {typeGrade === "close" && <p style={{ margin: "8px 0 0", fontSize: 14.5, lineHeight: 1.5 }}>You had the right letters. Just mind the accents and capitals next time!</p>}
              {type === "match" && exercise.pairs.map((p) => (
                <p key={p.from} style={{ margin: "8px 0 0", fontSize: 14, lineHeight: 1.45 }}><b>{p.to}</b> = {p.from}. {p.note}</p>
              ))}
            </Block>
            {!isCorrect && <Block n="C" label="WHY YOURS WAS WRONG" tone="#FFF1F4"><p style={{ margin: 0, fontSize: 14.5, lineHeight: 1.5 }}>{watch}</p></Block>}
          </div>
        )}
      </div>

      <div style={{ position: "relative", padding: "16px 20px 20px", background: checked ? (isCorrect ? "#E3FBEF" : "#FFE7EC") : "transparent", borderTop: checked ? "none" : `1px solid ${C.cardBorder}`, animation: checked && !isCorrect ? "shakeX 300ms ease" : "none" }}>
        {checked && isCorrect && pop && !test && <RewardPop key={pop.id} pop={pop} />}
        <div role={test ? "status" : undefined}>{/* a test has no speech bubble, so screen readers hear the result here */}
          {checked && (
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12, color: isCorrect ? C.successDark : C.errorDark, fontFamily: "'Fredoka', sans-serif", fontWeight: 600, fontSize: 15 }}>
              {isCorrect ? <Check size={20} /> : <X size={20} />}
              {isCorrect ? praise : type === "match" ? "Matched, but with a slip." : `Correct answer: ${ansText}`}
            </div>
          )}
        </div>
        <ChunkyButton onClick={checked ? onContinue : onCheck} disabled={!checked && !canCheck} bg={checked ? (isCorrect ? C.success : C.error) : C.brand} bgDark={checked ? (isCorrect ? C.successDark : C.errorDark) : C.brandDark}>
          {checked ? "CONTINUE" : hideAction ? "MATCH ALL PAIRS" : "CHECK"}
        </ChunkyButton>
        {!checked && isPick && <div style={{ textAlign: "center", color: C.inkSoft, fontSize: 11.5, marginTop: 8 }}>Tip: press 1–{exercise.options.length} to pick, Enter to check</div>}
      </div>
    </div>
  );
}

/* Tap a word on one side, then its translation on the other. */
function MatchExercise({ pairs, rightOrder, code, locked, onWrong, onDone }) {
  const [left, setLeft] = useState(null);
  const [right, setRight] = useState(null);
  const [matched, setMatched] = useState([]);   // list of `from` words already paired
  const [bad, setBad] = useState(null);         // { l, r } flashing wrong pair
  const [mistakes, setMistakes] = useState(0);
  const [feedback, setFeedback] = useState(null); // { ok, text } explaining the last attempt
  const timer = useRef(null);
  useEffect(() => () => clearTimeout(timer.current), []);

  function evaluate(l, r) {
    const ok = pairs.find((p) => p.from === l)?.to === r;
    setFeedback({
      ok,
      text: isPicture(l)
        ? (ok ? `Correct: “${r}” is ${l}.` : `Wrong: “${r}” is ${pairs.find((p) => p.to === r)?.from}, not ${l}.`)
        : ok ? `Correct: “${r}” means “${l}”.` : `Wrong: “${r}” means “${pairs.find((p) => p.to === r)?.from}”, not “${l}”.`,
    });
    if (ok) {
      const next = [...matched, l];
      setMatched(next);
      setLeft(null); setRight(null);
      speak(r, code);
      if (next.length === pairs.length) onDone(mistakes);
    } else {
      setMistakes((m) => m + 1);
      setBad({ l, r });
      onWrong();
      clearTimeout(timer.current);
      timer.current = setTimeout(() => { setBad(null); setLeft(null); setRight(null); }, 450);
    }
  }
  function pickLeft(w) {
    if (locked || bad || matched.includes(w)) return;
    setLeft(w);
    if (right !== null) evaluate(w, right);
  }
  function pickRight(w) {
    const done = matched.some((m) => pairs.find((p) => p.from === m)?.to === w);
    if (locked || bad || done) return;
    setRight(w);
    if (left !== null) evaluate(left, w);
  }
  const tile = (state) => ({
    padding: "12px 10px", borderRadius: 12, fontWeight: 700, fontSize: 14.5, cursor: state === "done" ? "default" : "pointer",
    background: state === "done" ? "#E3FBEF" : state === "bad" ? "#FFE7EC" : state === "sel" ? C.muted : "#fff",
    border: `2px solid ${state === "done" ? C.success : state === "bad" ? C.error : state === "sel" ? C.brand : C.cardBorder}`,
    color: state === "done" ? C.successDark : state === "bad" ? C.errorDark : C.ink,
    opacity: state === "done" ? 0.7 : 1, width: "100%",
  });
  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {pairs.map((p) => {
          const state = matched.includes(p.from) ? "done" : bad?.l === p.from ? "bad" : left === p.from ? "sel" : "idle";
          return <button key={p.from} className={state === "bad" ? "match-bad" : undefined} onClick={() => pickLeft(p.from)} style={{ ...tile(state), ...(isPicture(p.from) ? { fontSize: 28, padding: "5px 10px" } : {}) }} aria-pressed={state === "sel"}>{p.from}</button>;
        })}
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {rightOrder.map((w) => {
          const isDone = matched.some((m) => pairs.find((p) => p.from === m)?.to === w);
          const state = isDone ? "done" : bad?.r === w ? "bad" : right === w ? "sel" : "idle";
          return <button key={w} className={state === "bad" ? "match-bad" : undefined} onClick={() => pickRight(w)} style={tile(state)} aria-pressed={state === "sel"}>{w}</button>;
        })}
      </div>
      <div role="status" style={{ gridColumn: "1 / -1", minHeight: 38, fontSize: 13.5, fontWeight: 700, lineHeight: 1.4, color: feedback?.ok ? C.successDark : C.errorDark }}>
        {feedback && `${feedback.ok ? "✓" : "✗"} ${feedback.text}`}
      </div>
    </div>
  );
}

/* ---------------------------------------------------------
   COMPLETE SCREEN
--------------------------------------------------------- */
function CompleteScreen({ reward, dailyXp, code, native, onWear, onContinue }) {
  const { xp, gems, perfect, correct, total, streak, streakGrew, goalBonus, bestCombo, isPractice, tip, test, loot } = reward;
  const isTest = test !== undefined; // unit number, so 0 is a real value
  const look = React.useContext(SkinCtx);
  const dots = useRef(Array.from({ length: 18 }, (_, i) => ({
    left: Math.random() * 100, delay: Math.random() * 0.6,
    color: [C.gold, C.brand, C.success, C.error][i % 4],
  }))).current;

  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "safe center", padding: "28px 26px", position: "relative", overflow: "hidden", overflowY: "auto", minHeight: 0 }}>
      {dots.map((d, i) => (
        <div key={i} style={{ position: "absolute", top: 0, left: `${d.left}%`, width: 8, height: 8, borderRadius: 2, background: d.color, animation: `confettiFall 1.6s ease-in ${d.delay}s forwards` }} />
      ))}
      {isTest ? <BossDown ui={test} flawless={correct === total} /> : <div style={{ marginBottom: 14 }}><PixelFrog px={7} mood="happy" /></div>}
      <div style={{ fontFamily: PX, fontSize: 16, color: C.brand, marginBottom: 12 }}>{isTest ? "TEST PASSED!" : isPractice ? "REVIEW DONE!" : "LEVEL CLEAR!"}</div>
      {perfect && <div style={{ background: C.gold, color: C.ink, fontFamily: PX, fontSize: 9, padding: "7px 10px", borderRadius: 8, marginBottom: 10 }}>PERFECT! +10 XP, +2 GEMS</div>}
      {streakGrew && <div style={{ background: "#FFF1E0", color: "#B85C00", fontFamily: PX, fontSize: 9, padding: "7px 10px", borderRadius: 8, marginBottom: 10 }}>{streak}-DAY STREAK!</div>}
      <div style={{ color: C.inkSoft, fontSize: 14.5, marginBottom: 6, textAlign: "center" }}>{correct} of {total} correct {isTest ? `· ${TESTS[test].level} test` : "on the first try"}</div>
      {bestCombo >= 3 && <div style={{ color: C.inkSoft, fontSize: 13, fontWeight: 700, marginBottom: 6 }}>Best combo: x{bestCombo}</div>}
      <div style={{ height: 14 }} />
      {isTest && <div style={{ width: "100%", marginBottom: 14 }}><BossSays line={BOSS_LOST} code={code} native={native} /></div>}
      {loot && (
        <div data-loot={loot} style={{ display: "flex", alignItems: "center", gap: 12, width: "100%", background: "#FFF6E0", border: `3px solid ${C.gold}`, borderRadius: 14, padding: "8px 12px", marginBottom: 14, animation: "popIn 350ms ease 350ms both" }}>
          <PixelFrog px={3} still look={{ ...look, hat: loot }} />
          <div style={{ flex: 1 }}>
            <div style={{ fontFamily: PX, fontSize: 8, color: "#8A6100", marginBottom: 5 }}>BOSS LOOT</div>
            <div style={{ fontFamily: "'Fredoka', sans-serif", fontWeight: 700, fontSize: 16 }}>{COSMETICS[loot].name}</div>
          </div>
          <div style={{ width: 108 }}>
            <ChunkyButton onClick={() => onWear(loot)} disabled={look.hat === loot} bg={C.gold} bgDark={C.goldDark} style={{ padding: "9px 4px", fontSize: 9, borderRadius: 10, color: C.ink }}>
              {look.hat === loot ? "WORN ✓" : "WEAR IT"}
            </ChunkyButton>
          </div>
        </div>
      )}
      <div style={{ display: "flex", gap: 10, marginBottom: 16, width: "100%" }}>
        <ResultCard icon={<Zap size={22} color={C.goldDark} fill={C.gold} />} label="XP earned" value={`+${xp}`} />
        <ResultCard icon={<PixelSprite rows={GEM} pal={GEM_PAL} px={4} />} label="Gems earned" value={`+${gems}`} />
        <ResultCard icon={<PixelSprite rows={FLAME} pal={FLAME_PAL} px={4} />} label="Streak" value={streak} />
      </div>
      <div style={{ color: dailyXp >= DAILY_GOAL ? C.successDark : C.inkSoft, fontSize: 13, fontWeight: 700, marginBottom: 14 }}>
        {dailyXp >= DAILY_GOAL ? `Daily goal reached!${goalBonus ? ` +${goalBonus} bonus gems` : ""}` : `Daily goal: ${dailyXp}/${DAILY_GOAL} XP`}
      </div>
      {tip && (
        <div style={{ width: "100%", background: "#fff", border: `2px solid ${C.cardBorder}`, borderRadius: 14, padding: "10px 12px", marginBottom: 18, boxShadow: `0 3px 0 ${C.cardBorder}` }}>
          <div style={{ display: "flex", alignItems: "center", gap: 6, fontFamily: PX, fontSize: 8, color: C.brand, marginBottom: 6 }}><Lightbulb size={13} /> DID YOU KNOW?</div>
          <div style={{ fontSize: 13.5, lineHeight: 1.45 }}>{tip}</div>
        </div>
      )}
      <div style={{ width: "100%", maxWidth: 260 }}>
        <ChunkyButton onClick={onContinue} bg={C.success} bgDark={C.successDark}>CONTINUE</ChunkyButton>
      </div>
    </div>
  );
}

/* Gem shop: boosts and the wardrobe. */
function ShopSheet({ gems, freezes, owned, look, onBuy, onBuyItem, onWear, onClassic, onClose }) {
  const [tab, setTab] = useState("wardrobe");
  const full = freezes >= MAX_FREEZES;
  const afford = gems >= FREEZE_COST;
  const tabBtn = (id, label) => (
    <button key={id} role="tab" aria-selected={tab === id} onClick={() => setTab(id)}
      style={{ flex: 1, padding: "9px 0", borderRadius: 10, border: "none", cursor: "pointer", fontFamily: "'Fredoka', sans-serif", fontWeight: 600, fontSize: 13.5, background: tab === id ? "#fff" : "transparent", color: tab === id ? C.brand : C.inkSoft, boxShadow: tab === id ? "0 2px 6px rgba(79,63,240,0.15)" : "none" }}>
      {label}
    </button>
  );
  const smallBtn = { padding: "8px 4px", fontSize: 9, borderRadius: 10 };
  const itemCard = ({ key, preview, name, worn, own, cost, boss, onTap }) => ( // boss = loot you have to win
    <div key={key} style={{ background: worn ? "#E3FBEF" : "#fff", border: `2px solid ${worn ? C.success : C.cardBorder}`, borderRadius: 14, padding: "10px 8px 8px", display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
      <div style={{ height: 66, display: "flex", alignItems: "flex-end", justifyContent: "center" }}>{preview}</div>
      <div style={{ fontFamily: "'Fredoka', sans-serif", fontWeight: 600, fontSize: 13, textAlign: "center" }}>{name}</div>
      {!own && boss !== undefined && <div style={{ fontSize: 11, fontWeight: 700, color: C.inkSoft, textAlign: "center" }}>Beat {BOSSES[boss].name}</div>}
      <ChunkyButton onClick={onTap} disabled={!own && (boss !== undefined || gems < cost)} bg={worn ? C.success : C.brand} bgDark={worn ? C.successDark : C.brandDark} style={smallBtn}
        aria-label={worn ? `Take off ${name}` : own ? `Wear ${name}` : boss !== undefined ? `${name}: beat ${BOSSES[boss].name} to get it` : `Buy ${name} for ${cost} gems`}>
        {worn ? "WORN ✓" : own ? "WEAR" : boss !== undefined ? "BOSS LOOT" : `${cost} GEMS`}
      </ChunkyButton>
    </div>
  );
  return (
    <div role="dialog" aria-modal="true" aria-label="Shop" onClick={onClose} style={{ position: "absolute", inset: 0, background: "rgba(28,27,41,.55)", display: "flex", alignItems: "flex-end", zIndex: 10 }}>
      <div onClick={(e) => e.stopPropagation()} style={{ width: "100%", maxHeight: "92%", overflowY: "auto", background: C.paper, borderRadius: "22px 22px 0 0", padding: "18px 20px 24px", borderTop: `4px solid ${C.ink}`, animation: "sheetUp 220ms ease-out" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
          <div style={{ fontFamily: "'Fredoka', sans-serif", fontWeight: 700, fontSize: 20 }}>Gem shop</div>
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}><PixelSprite rows={GEM} pal={GEM_PAL} px={3} /><b style={{ fontFamily: "'Fredoka', sans-serif" }}>{gems}</b>
            <button onClick={onClose} aria-label="Close shop" style={{ background: "none", border: "none", cursor: "pointer", padding: 4, marginLeft: 6 }}><X size={20} color={C.inkSoft} /></button>
          </div>
        </div>
        <div role="tablist" style={{ display: "flex", background: C.muted, borderRadius: 14, padding: 4, marginBottom: 14 }}>
          {tabBtn("wardrobe", "Wardrobe")}{tabBtn("boosts", "Boosts")}
        </div>

        {tab === "boosts" && (
          <>
            <div style={{ display: "flex", alignItems: "center", gap: 12, background: "#E8F5FF", border: "2px solid #B9E0FA", borderRadius: 16, padding: "14px" }}>
              <Snowflake size={34} color="#3AA7E8" />
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: "'Fredoka', sans-serif", fontWeight: 700, fontSize: 16 }}>Streak freeze</div>
                <div style={{ fontSize: 12.5, color: C.inkSoft, lineHeight: 1.4 }}>Miss a day and your streak survives. You own {freezes}/{MAX_FREEZES}.</div>
              </div>
            </div>
            <div style={{ marginTop: 16 }}>
              <ChunkyButton onClick={onBuy} disabled={full || !afford} bg={C.brand} bgDark={C.brandDark}>
                {full ? "FREEZES FULL" : afford ? `BUY FOR ${FREEZE_COST} GEMS` : `NEED ${FREEZE_COST - gems} MORE GEMS`}
              </ChunkyButton>
            </div>
          </>
        )}

        {tab === "wardrobe" && (
          <>
            <div style={{ display: "flex", justifyContent: "center", padding: "14px 0 10px", background: "linear-gradient(#EAF4FF, #F6F0FF)", borderRadius: 16, marginBottom: 14, border: `2px solid ${C.cardBorder}` }}>
              <PixelFrog px={6} mood="happy" />
            </div>
            {COSMETIC_SLOTS.map(([slot, label]) => {
              const items = Object.entries(COSMETICS).filter(([, it]) => it.slot === slot);
              return (
                <div key={slot} style={{ marginBottom: 14 }}>
                  <div style={{ fontFamily: PX, fontSize: 9, color: C.inkSoft, marginBottom: 8 }}>{label.toUpperCase()}</div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                    {slot === "skin" && itemCard({ key: "classic", preview: <PixelFrog px={3} still look={{ ...look, skin: null }} />, name: "Classic Green", worn: !look.skin, own: true, cost: 0, onTap: onClassic })}
                    {items.map(([id, it]) => itemCard({ key: id, preview: <PixelFrog px={3} still look={{ ...DEFAULT_LOOK, ...(slot === "skin" ? {} : { skin: look.skin }), [slot]: id }} />, name: it.name, worn: look[slot] === id, own: !!owned[id], cost: it.cost, boss: it.boss, onTap: () => (owned[id] ? onWear(id) : onBuyItem(id)) }))}
                  </div>
                </div>
              );
            })}
          </>
        )}
      </div>
    </div>
  );
}

/* Pop-up that slides in from the top when a badge is earned. */
function BadgeToast({ badge }) {
  return (
    <div role="status" style={{ position: "absolute", top: 12, left: "50%", zIndex: 30, display: "flex", alignItems: "center", gap: 12, background: C.ink, color: "#fff", borderRadius: 16, padding: "10px 16px", boxShadow: "0 6px 0 rgba(0,0,0,.25)", border: `2px solid ${C.gold}`, width: "max-content", maxWidth: "92%", animation: "toastIn 3600ms ease forwards" }}>
      <span style={{ fontSize: 28, animation: "wiggle 700ms ease 2" }}>{badge.icon}</span>
      <span>
        <span style={{ display: "block", fontFamily: PX, fontSize: 8, color: C.gold, marginBottom: 4 }}>BADGE UNLOCKED</span>
        <span style={{ fontFamily: "'Fredoka', sans-serif", fontWeight: 600, fontSize: 15 }}>{badge.name}</span>
      </span>
    </div>
  );
}

/* Trophy shelf: every badge, earned or not, with what it takes. */
function TrophySheet({ badges, onClose }) {
  const got = BADGES.filter((b) => badges[b.id]).length;
  return (
    <div role="dialog" aria-modal="true" aria-label="Trophies" onClick={onClose} style={{ position: "absolute", inset: 0, background: "rgba(28,27,41,.55)", display: "flex", alignItems: "flex-end", zIndex: 10 }}>
      <div onClick={(e) => e.stopPropagation()} style={{ width: "100%", maxHeight: "88%", overflowY: "auto", background: C.paper, borderRadius: "22px 22px 0 0", padding: "18px 20px 24px", borderTop: `4px solid ${C.ink}`, animation: "sheetUp 220ms ease-out" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14 }}>
          <div style={{ fontFamily: "'Fredoka', sans-serif", fontWeight: 700, fontSize: 20 }}>Trophies <span style={{ color: C.inkSoft, fontSize: 14 }}>{got}/{BADGES.length}</span></div>
          <button onClick={onClose} aria-label="Close trophies" style={{ background: "none", border: "none", cursor: "pointer", padding: 4 }}><X size={20} color={C.inkSoft} /></button>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
          {BADGES.map((b) => {
            const has = !!badges[b.id];
            return (
              <div key={b.id} data-badge={b.id} data-earned={has} style={{ background: has ? "#fff" : C.muted, border: `2px solid ${has ? C.gold : C.cardBorder}`, borderRadius: 14, padding: "12px 8px", textAlign: "center", opacity: has ? 1 : 0.75 }}>
                <div style={{ fontSize: 30, filter: has ? "none" : "grayscale(1)" }}>{has ? b.icon : "🔒"}</div>
                <div style={{ fontFamily: "'Fredoka', sans-serif", fontWeight: 600, fontSize: 13.5, marginTop: 4 }}>{b.name}</div>
                <div style={{ fontSize: 11.5, color: C.inkSoft, lineHeight: 1.35, marginTop: 2 }}>{b.desc}</div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* Memory Pond: flip cards to find each word and its translation. Uses only words from lessons you have finished. */
function MemoryGame({ cards, pairs, code, muted, gemsFor, onFinish, onAgain, onExit }) {
  const [open, setOpen] = useState([]);   // ids face-up right now (not yet matched)
  const [done, setDone] = useState([]);   // pair ids already matched
  const [moves, setMoves] = useState(0);
  const [result, setResult] = useState(null);
  const lock = useRef(false);
  const timer = useRef(null);
  const finished = useRef(false);
  useEffect(() => () => clearTimeout(timer.current), []);

  function flip(card) {
    if (lock.current || result || open.includes(card.id) || done.includes(card.pair)) return;
    const next = [...open, card.id];
    setOpen(next);
    if (next.length < 2) return;
    setMoves((m) => m + 1);
    lock.current = true;
    const [a, b] = next.map((id) => cards.find((c) => c.id === id));
    if (a.pair === b.pair) {
      beep("good", muted);
      timer.current = setTimeout(() => {
        setDone((d) => [...d, a.pair]); setOpen([]); lock.current = false;
        speak((a.side === "to" ? a : b).text, code); // hear the new word when you find it
      }, 380);
    } else {
      timer.current = setTimeout(() => { setOpen([]); lock.current = false; }, 850);
    }
  }
  useEffect(() => {
    if (finished.current || done.length !== pairs) return;
    finished.current = true;
    const stars = moves <= pairs + 2 ? 3 : moves <= pairs * 2 ? 2 : 1;
    const gems = gemsFor(stars);
    setResult({ stars, gems });
    onFinish(stars, gems);
    beep("done", muted);
  }, [done]); // eslint-disable-line react-hooks/exhaustive-deps

  const cols = cards.length <= 8 ? 4 : 3;
  return (
    <div style={{ flex: 1, minHeight: 0, display: "flex", flexDirection: "column" }}>
      <div style={{ padding: "18px 20px 8px", display: "flex", alignItems: "center", gap: 12 }}>
        <button onClick={onExit} aria-label="Leave Memory Pond" style={{ background: "none", border: "none", cursor: "pointer", padding: 4 }}><X size={22} color={C.inkSoft} /></button>
        <div style={{ flex: 1, fontFamily: "'Fredoka', sans-serif", fontWeight: 700, fontSize: 19 }}>Memory Pond</div>
        <div aria-live="polite" style={{ fontFamily: PX, fontSize: 9, color: C.inkSoft }}>MOVES {moves}</div>
      </div>
      <div style={{ padding: "0 22px 12px", color: C.inkSoft, fontSize: 13.5, fontWeight: 600 }}>Flip two cards. Match each word with its translation. Fewer moves = more stars!</div>
      <div style={{ flex: 1, minHeight: 0, overflowY: "auto", padding: "4px 20px 20px" }}>
        {!result ? (
          <div style={{ display: "grid", gridTemplateColumns: `repeat(${cols}, 1fr)`, gap: 10 }}>
            {cards.map((c, i) => {
              const matched = done.includes(c.pair), up = matched || open.includes(c.id);
              return (
                <button key={c.id} data-card={c.pair} data-up={up} onClick={() => flip(c)} aria-label={up ? c.text : `Card ${i + 1}, face down`} disabled={matched}
                  style={{ height: 84, borderRadius: 14, cursor: matched ? "default" : "pointer", fontFamily: "'Fredoka', sans-serif", fontWeight: 600, fontSize: isPicture(c.text) ? 32 : cols === 4 ? 13 : 15, lineHeight: 1.2, padding: 4,
                    background: matched ? "#E3FBEF" : up ? "#fff" : C.brand,
                    border: `2px solid ${matched ? C.success : up ? (c.side === "to" ? C.brand : C.goldDark) : C.brandDark}`,
                    borderBottom: `5px solid ${matched ? C.successDark : up ? (c.side === "to" ? C.brandDark : C.goldDark) : C.brandDark}`,
                    color: matched ? C.successDark : up ? C.ink : "#fff", animation: up && !matched ? "cardPop 260ms ease" : "none" }}>
                  {up ? c.text : <span style={{ fontFamily: PX, fontSize: 16, opacity: 0.8 }}>?</span>}
                </button>
              );
            })}
          </div>
        ) : (
          <div style={{ textAlign: "center", paddingTop: 20 }}>
            <div style={{ display: "flex", justifyContent: "center", marginBottom: 14 }}><PixelFrog px={7} mood="happy" /></div>
            <div style={{ fontFamily: PX, fontSize: 14, color: C.brand, margin: "18px 0 12px" }}>POND CLEARED!</div>
            <div role="img" aria-label={`${result.stars} of 3 stars`} style={{ display: "flex", justifyContent: "center", gap: 8, marginBottom: 12 }}>
              {[1, 2, 3].map((s) => <Star key={s} size={34} color={C.goldDark} fill={s <= result.stars ? C.gold : "none"} style={{ animation: s <= result.stars ? `popIn 400ms ease ${s * 0.15}s both` : "none" }} />)}
            </div>
            <div style={{ color: C.inkSoft, fontSize: 14.5, marginBottom: 6 }}>Cleared in {moves} moves</div>
            <div style={{ fontWeight: 800, color: result.gems ? C.successDark : C.inkSoft, fontSize: 14.5, marginBottom: 22 }}>
              {result.gems ? `+${result.gems} gems!` : "Daily gem limit reached. Play for fun!"}
            </div>
          </div>
        )}
      </div>
      {result && (
        <div style={{ padding: "12px 20px 20px", display: "flex", flexDirection: "column", gap: 10 }}>
          <ChunkyButton onClick={() => onAgain()} bg={C.brand} bgDark={C.brandDark}>PLAY AGAIN</ChunkyButton>
          <ChunkyButton onClick={onExit} bg={C.success} bgDark={C.successDark}>BACK TO PATH</ChunkyButton>
        </div>
      )}
    </div>
  );
}

function ResultCard({ icon, label, value }) {
  return (
    <div style={{ background: C.muted, border: `1.5px solid ${C.mutedBorder}`, borderRadius: 16, padding: "14px 8px", display: "flex", flexDirection: "column", alignItems: "center", gap: 6, flex: 1, minWidth: 0 }}>
      {icon}
      <div style={{ fontFamily: "'Fredoka', sans-serif", fontWeight: 700, fontSize: 18 }}>{value}</div>
      <div style={{ fontSize: 11.5, color: C.inkSoft, fontWeight: 600 }}>{label}</div>
    </div>
  );
}

/* ---------------------------------------------------------
   OUT OF HEARTS
--------------------------------------------------------- */
function HeartsScreen({ hearts, nextIn, gems, canWinGems, onRefill, onRetry, onExit }) {
  const out = hearts === 0;
  const canPay = gems >= HEART_REFILL_COST;
  return (
    <div style={{ flex: 1, minHeight: 0, overflowY: "auto", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "safe center", padding: 28 }}>
      <PondScene fallen={out} />
      <div style={{ margin: "18px 0 10px" }}><HeartRow hearts={hearts} /></div>
      <div style={{ fontFamily: "'Fredoka', sans-serif", fontWeight: 700, fontSize: 22, textAlign: "center" }}>{out ? "Splash! Leap fell in the pond" : "Leap climbed out!"}</div>
      <div role="status" style={{ color: C.inkSoft, fontSize: 14.5, margin: "8px 0 4px", textAlign: "center", maxWidth: 280 }}>
        {out ? "Out of hearts. One comes back every 5 minutes." : `You have ${hearts} ${hearts === 1 ? "heart" : "hearts"}. Ready to try again?`}
      </div>
      {hearts < MAX_HEARTS && <div style={{ fontFamily: PX, fontSize: 11, color: C.brand, margin: "10px 0" }}>NEXT HEART {mmss(nextIn)}</div>}
      <div style={{ width: "100%", maxWidth: 270, display: "flex", flexDirection: "column", gap: 12, marginTop: 14 }}>
        {out ? (
          <ChunkyButton onClick={onRefill} disabled={!canPay} bg={C.brand} bgDark={C.brandDark}>REFILL · {HEART_REFILL_COST} GEMS</ChunkyButton>
        ) : (
          <ChunkyButton onClick={onRetry} bg={C.brand} bgDark={C.brandDark}>
            <span style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}><RotateCcw size={16} /> TRY AGAIN</span>
          </ChunkyButton>
        )}
        {out && !canPay && <div style={{ fontSize: 12, color: C.inkSoft, textAlign: "center", fontWeight: 600 }}>You have {gems} gems. Wait for a heart{canWinGems ? ", or win gems in Memory Pond" : " to come back"}.</div>}
        <button onClick={onExit} style={{ background: "none", border: "none", color: C.inkSoft, fontWeight: 700, fontFamily: "'Fredoka', sans-serif", fontSize: 13.5, cursor: "pointer", padding: 8 }}>
          BACK TO PATH
        </button>
      </div>
    </div>
  );
}

/* Leap drops into the water (or sits on a lily pad once a heart is back). */
function PondScene({ fallen }) {
  const water = { position: "absolute", left: 0, right: 0, bottom: 0, height: 70 };
  return (
    <div aria-label={fallen ? "Leap is in the pond" : "Leap is on a lily pad"} role="img"
      style={{ position: "relative", width: "100%", maxWidth: 290, height: 200, borderRadius: 20, overflow: "hidden", background: "linear-gradient(#EAF6FF, #CDEBFF)", border: "2px solid #6DB9E8", flexShrink: 0 }}>
      <div style={{ ...water, background: "#6FC0F0" }} />
      {!fallen && <div style={{ position: "absolute", left: "50%", bottom: 40, width: 110, height: 30, marginLeft: -55, borderRadius: "50%", background: "#29CC7A", border: "3px solid #1A8F57" }} />}
      <div style={{ position: "absolute", left: "50%", marginLeft: -48, bottom: fallen ? 60 : 56 }}>
        <div style={{ animation: fallen ? "pondFall 900ms cubic-bezier(.5,0,.7,1) both, floatIdle 2.2s ease-in-out 900ms infinite" : "none" }}>
          <PixelFrog px={6} mood={fallen ? "sad" : "happy"} still={fallen} />
        </div>
      </div>
      {fallen && (
        <>
          {/* water in front of Leap, so the lower half is under the surface */}
          <div style={{ ...water, height: 56, background: "rgba(63,160,224,.82)", borderTop: "4px solid #BFE6FF" }} />
          {[0, 1, 2].map((i) => (
            <div key={i} style={{ position: "absolute", left: "50%", top: 152, width: 150, height: 30, borderRadius: "50%", border: "3px solid #fff", opacity: 0, animation: `ripple 1.8s ease-out ${0.5 + i * 0.55}s infinite both` }} />
          ))}
          {Array.from({ length: 12 }, (_, i) => {
            const a = Math.PI * (1 + (i + 0.5) / 12); // upwards fan
            return <div key={i} style={{ position: "absolute", left: "50%", top: 138, width: 9, height: 9, borderRadius: 3, background: i % 2 ? "#fff" : "#9BE3FF", opacity: 0, "--dx": `${Math.cos(a) * (70 + (i % 3) * 18)}px`, "--dy": `${Math.sin(a) * (60 + (i % 3) * 20)}px`, animation: "burst 750ms ease-out 450ms forwards" }} />;
          })}
          <div style={{ position: "absolute", left: 16, bottom: 14, width: 42, height: 14, borderRadius: "50%", background: "#29CC7A", border: "2px solid #1A8F57" }} />
          <div style={{ position: "absolute", right: 20, bottom: 24, width: 32, height: 11, borderRadius: "50%", background: "#29CC7A", border: "2px solid #1A8F57" }} />
        </>
      )}
    </div>
  );
}
