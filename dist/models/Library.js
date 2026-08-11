"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Library = void 0;
/**
 * Бібліотека — агрегатор книг, авторів, копій та читачів.
 * Реалізує агрегацію: сутності існують незалежно, але групуються всередині Library.
 */
class Library {
    constructor() {
        this._books = [];
        this._authors = [];
        this._copies = [];
        this._readers = [];
    }
    addBook(book) {
        if (!this._books.includes(book)) {
            this._books.push(book);
        }
    }
    addAuthor(author) {
        if (!this._authors.includes(author)) {
            this._authors.push(author);
        }
    }
    addCopy(copy) {
        if (!this._copies.includes(copy)) {
            this._copies.push(copy);
        }
    }
    addReader(reader) {
        if (!this._readers.includes(reader)) {
            this._readers.push(reader);
        }
    }
    get books() {
        return [...this._books];
    }
    get authors() {
        return [...this._authors];
    }
    get copies() {
        return [...this._copies];
    }
    get readers() {
        return [...this._readers];
    }
    /**
     * Повертає лише вільні копії.
     */
    getAvailableCopies() {
        return this._copies.filter((c) => c.isAvailable);
    }
    /**
     * Пошук книг конкретного автора.
     */
    findBooksByAuthor(author) {
        return this._books.filter((b) => b.author === author);
    }
}
exports.Library = Library;
//# sourceMappingURL=Library.js.map