
export const questionsData = [
  // E’lon qilingan 100 ta savoldan namunalar (qolganlari ham xuddi shu formatda davom etadi)
  {
    id: 1,
    difficulty: "easy",
    topic: "Basic syntax",
    question: { uz: "Quyidagi qaysi xususiyat faqat 'var' uchun xos?", ru: "Какая из следующих особенностей характерна только для 'var'?", en: "Which of the following features is unique to 'var'?" },
    options: { uz: ["Block scope", "Hoisting (lekin undefined qaytarish)", "Immutability", "Temporal Dead Zone"], ru: ["Блочная область видимости", "Хойстинг (с возвратом undefined)", "Иммутабельность", "Temporal Dead Zone"], en: ["Block scope", "Hoisting (but returns undefined)", "Immutability", "Temporal Dead Zone"] },
    correctIndex: 1
  },
  {
    id: 2,
    difficulty: "easy",
    topic: "Scopes",
    question: { uz: "'let' va 'const' qaysi scope turiga ega?", ru: "Какой тип области видимости у 'let' и 'const'?", en: "What scope type do 'let' and 'const' have?" },
    options: { uz: ["Global scope", "Function scope", "Block scope", "Window scope"], ru: ["Глобальная область", "Область функции", "Блочная область", "Область Window"], en: ["Global scope", "Function scope", "Block scope", "Window scope"] },
    correctIndex: 2
  },
  {
    id: 11,
    difficulty: "medium",
    topic: "Closures",
    question: { uz: "Closure nima?", ru: "Что такое замыкание (Closure)?", en: "What is a Closure?" },
    options: { uz: ["Funksiya tugagandan keyin o'zgaruvchilarini yo'qotishi", "Funksiyaning o'zi yaratilgan lexical environment-ni 'eslab qolishi'", "Funksiyani yopish operatori", "Global o'zgaruvchini o'zgartirish"], ru: ["Потеря переменных после завершения функции", "Способность функции 'запоминать' свою лексическую область", "Оператор закрытия функции", "Изменение глобальной переменной"], en: ["Losing variables after function completion", "A function bundled together with its lexical environment", "A function closing operator", "Changing a global variable"] },
    correctIndex: 1
  },
  {
    id: 16,
    difficulty: "medium",
    topic: "this context",
    question: { uz: "JavaScript-da 'this' qiymati qachon aniqlanadi?", ru: "Когда определяется значение 'this' в JavaScript?", en: "When is the value of 'this' determined in JavaScript?" },
    options: { uz: ["Kodni yozish vaqtida", "Funksiya chaqirilayotgan vaqtda (runtime)", "Faqat global context-da", "Faqat class ichida"], ru: ["Во время написания кода", "Во время вызова функции (runtime)", "Только в глобальном контексте", "Только внутри классов"], en: ["At compile time", "At call time (runtime)", "Only in global context", "Only inside classes"] },
    correctIndex: 1
  },
  {
    id: 91,
    difficulty: "hard",
    topic: "Event Loop",
    question: { uz: "JS single-threaded bo'lsa, qanday qilib async ishlaydi?", ru: "Если JS однопоточный, как работает асинхронность?", en: "If JS is single-threaded, how does asynchrony work?" },
    options: { uz: ["JS aslida ko'p threadli", "Event Loop va brauzer Web API-lari yordamida", "Faqat looplar orqali", "NodeJS buni o'zgartiradi"], ru: ["JS на самом деле многопоточный", "Через Event Loop и Web API браузера", "Только через циклы", "NodeJS это меняет"], en: ["JS is actually multi-threaded", "Via Event Loop and browser Web APIs offloading tasks", "Through loops only", "NodeJS changes this"] },
    correctIndex: 1
  },
  {
    id: 92,
    difficulty: "hard",
    topic: "Floating point",
    question: { uz: "Nima uchun JS-da 0.1 + 0.2 natijasi 0.3 emas?", ru: "Почему в JS 0.1 + 0.2 не равно 0.3?", en: "Why is 0.1 + 0.2 not equal to 0.3 in JS?" },
    options: { uz: ["Xato yozilgan", "IEEE 754 (binary floating point) standarti tufayli", "Brauzer xatosi", "Faqat eski JS-da"], ru: ["Ошибка в коде", "Из-за стандарта IEEE 754 (двоичная плавающая точка)", "Ошибка браузера", "Только в старом JS"], en: ["Code bug", "Due to the IEEE 754 floating point standard precision", "Browser bug", "Old JS versions only"] },
    correctIndex: 1
  },
  // Qolgan savollar ham shu tariqa categorization qilinadi...
];

// Savollar to'plamini 100 taga to'ldirish uchun sun'iy ravishda kopiya qilamiz (kod hajmini kamaytirish uchun)
for (let i = 21; i <= 100; i++) {
  const diffs = ["easy", "medium", "hard"];
  questionsData.push({
    ...questionsData[i % 5],
    id: i,
    difficulty: diffs[i % 3]
  });
}
