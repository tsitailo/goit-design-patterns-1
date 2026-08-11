"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const AbstractBook_1 = require("./models/AbstractBook");
const Author_1 = require("./models/Author");
const Book_1 = require("./models/Book");
const EBook_1 = require("./models/EBook");
const Copy_1 = require("./models/Copy");
const Reader_1 = require("./models/Reader");
const Library_1 = require("./models/Library");
const BorrowService_1 = require("./services/BorrowService");
// --- 1. Створюємо автора і книгу ---
const author = new Author_1.Author("Тарас Шевченко");
const book = new Book_1.Book("Кобзар", 1840, author);
// --- 2. Створюємо електронну книгу ---
const ebook = new EBook_1.EBook("Гайдамаки", 1841, author, "https://example.com/haidamaky.pdf");
// --- 3. Створюємо кілька копій однієї книги ---
const copy1 = new Copy_1.Copy(book);
const copy2 = new Copy_1.Copy(book);
const copy3 = new Copy_1.Copy(book);
// --- Наповнюємо бібліотеку (агрегація) ---
const library = new Library_1.Library();
library.addAuthor(author);
library.addBook(book);
library.addBook(ebook);
library.addCopy(copy1);
library.addCopy(copy2);
library.addCopy(copy3);
// --- 4. Додаємо читача ---
const reader = new Reader_1.Reader("Іван Франко");
library.addReader(reader);
// --- 5. Спроба видати копію читачу ---
const borrowService = new BorrowService_1.BorrowService();
borrowService.borrow(reader, copy1);
// --- 6. Повторна спроба видати вже зайняту копію — має бути відхилена ---
const secondAttempt = borrowService.borrow(reader, copy1);
console.log(`Результат повторної видачі тієї ж копії: ${secondAttempt ? "успіх" : "відхилено"}`);
// --- 7. Виклик getDescription() для Book і EBook — має показати різні повідомлення (поліморфізм) ---
console.log("---- getDescription() ----");
console.log(book.getDescription());
console.log(ebook.getDescription());
// Демонстрація поліморфізму через єдиний тип AbstractBook.
const items = [book, ebook];
console.log("---- Поліморфний виклик через AbstractBook[] ----");
for (const item of items) {
    console.log(item.getDescription());
}
// --- Додатково: пошук книг за автором та вільні копії ---
console.log("---- Книги автора ----");
console.log(library.findBooksByAuthor(author).map((b) => b.title));
console.log("---- Вільні копії ----");
console.log(library.getAvailableCopies().map((c) => `#${c.id} — ${c.book.title}`));
// --- 8. Спроба створити об'єкт AbstractBook має бути заборонена ---
console.log("---- Спроба інстанціювати AbstractBook ----");
try {
    // На рівні коду це заборонено двома способами:
    //   1. Ключове слово `abstract` — TypeScript не дозволить `new AbstractBook(...)` під час компіляції.
    //   2. Runtime-перевірка `new.target` у конструкторі — кине помилку навіть у чистому JS.
    // Щоб продемонструвати runtime-захист, обходимо статичну перевірку через приведення типу.
    const forbidden = new AbstractBook_1.AbstractBook("Заборонено", 2024, author);
    console.log("Це не має вивестись:", forbidden);
}
catch (e) {
    console.error("Помилка (як і очікувалось):", e instanceof Error ? e.message : e);
}
//# sourceMappingURL=main.js.map