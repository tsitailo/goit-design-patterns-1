"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Book = void 0;
const AbstractBook_1 = require("./AbstractBook");
/**
 * Звичайна (паперова) книга.
 */
class Book extends AbstractBook_1.AbstractBook {
    constructor(title, year, author) {
        super(title, year, author);
        // Автоматично реєструємо книгу у автора для двостороннього зв'язку.
        author.addBook(this);
    }
    getDescription() {
        return `Книга «${this.title}» (${this.year}), автор: ${this.author.name}.`;
    }
}
exports.Book = Book;
//# sourceMappingURL=Book.js.map