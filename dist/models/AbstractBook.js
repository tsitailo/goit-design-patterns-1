"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AbstractBook = void 0;
/**
 * Абстрактний базовий клас для всіх типів книг.
 * Забороняє пряме створення екземпляра — тільки через нащадків.
 */
class AbstractBook {
    constructor(title, year, author) {
        // Заборона прямого інстанціювання AbstractBook.
        // new.target вказує на конструктор, з якого був викликаний new.
        if (new.target === AbstractBook) {
            throw new Error("Неможливо створити екземпляр абстрактного класу AbstractBook. Використайте Book або EBook.");
        }
        this._title = title;
        this._year = year;
        this._author = author;
    }
    get title() {
        return this._title;
    }
    get year() {
        return this._year;
    }
    get author() {
        return this._author;
    }
}
exports.AbstractBook = AbstractBook;
//# sourceMappingURL=AbstractBook.js.map