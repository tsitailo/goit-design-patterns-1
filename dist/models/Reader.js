"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Reader = void 0;
/**
 * Читач бібліотеки з унікальним id, ім'ям та списком позичених копій.
 */
class Reader {
    constructor(name) {
        this._borrowedCopies = [];
        this._id = Reader._nextId++;
        this._name = name;
    }
    get id() {
        return this._id;
    }
    get name() {
        return this._name;
    }
    get borrowedCopies() {
        return [...this._borrowedCopies];
    }
    addBorrowedCopy(copy) {
        if (!this._borrowedCopies.includes(copy)) {
            this._borrowedCopies.push(copy);
        }
    }
    removeBorrowedCopy(copy) {
        const idx = this._borrowedCopies.indexOf(copy);
        if (idx !== -1) {
            this._borrowedCopies.splice(idx, 1);
        }
    }
}
exports.Reader = Reader;
Reader._nextId = 1;
//# sourceMappingURL=Reader.js.map