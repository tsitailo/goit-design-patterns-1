"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Author = void 0;
/**
 * Автор книг. Зберігає ім'я та список написаних книг.
 */
class Author {
    constructor(name) {
        this._books = [];
        this._name = name;
    }
    get name() {
        return this._name;
    }
    /**
     * Повертає копію масиву книг, щоб уникнути зовнішнього мутування списку.
     */
    get books() {
        return [...this._books];
    }
    addBook(book) {
        if (!this._books.includes(book)) {
            this._books.push(book);
        }
    }
}
exports.Author = Author;
//# sourceMappingURL=Author.js.map