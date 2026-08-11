"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.EBook = void 0;
const AbstractBook_1 = require("./AbstractBook");
/**
 * Електронна книга. Наслідує AbstractBook і додає поле url.
 */
class EBook extends AbstractBook_1.AbstractBook {
    constructor(title, year, author, url) {
        super(title, year, author);
        this._url = url;
    }
    get url() {
        return this._url;
    }
    getDescription() {
        return `Електронна книга «${this.title}» (${this.year}), автор: ${this.author.name}. Доступна за URL: ${this._url}`;
    }
}
exports.EBook = EBook;
//# sourceMappingURL=EBook.js.map