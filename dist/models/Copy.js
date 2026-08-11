"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Copy = void 0;
/**
 * Фізична або логічна копія книги, яку можна видати читачу.
 */
class Copy {
    constructor(book) {
        this._isAvailable = true;
        this._id = Copy._nextId++;
        this._book = book;
    }
    get id() {
        return this._id;
    }
    get book() {
        return this._book;
    }
    get isAvailable() {
        return this._isAvailable;
    }
    /**
     * Позначає копію як видану. Повертає false, якщо копія вже недоступна.
     */
    markBorrowed() {
        if (!this._isAvailable) {
            return false;
        }
        this._isAvailable = false;
        return true;
    }
    /**
     * Позначає копію як повернуту.
     */
    markReturned() {
        this._isAvailable = true;
    }
}
exports.Copy = Copy;
Copy._nextId = 1;
//# sourceMappingURL=Copy.js.map