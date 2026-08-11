"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BorrowService = void 0;
/**
 * Сервіс для позичання копій книг читачам.
 * Відокремлений від моделей, щоб не змішувати доменну поведінку з даними.
 */
class BorrowService {
    /**
     * Спроба позичити копію читачу.
     * @returns true — успішно позичено; false — копія вже недоступна.
     */
    borrow(reader, copy) {
        if (!copy.isAvailable) {
            console.warn(`[BorrowService] Копія #${copy.id} книги «${copy.book.title}» вже позичена. Читач ${reader.name} не може її взяти.`);
            return false;
        }
        const ok = copy.markBorrowed();
        if (!ok) {
            return false;
        }
        reader.addBorrowedCopy(copy);
        console.log(`[BorrowService] Копію #${copy.id} книги «${copy.book.title}» видано читачу ${reader.name} (id=${reader.id}).`);
        return true;
    }
    /**
     * Повернення копії читачем.
     */
    returnCopy(reader, copy) {
        copy.markReturned();
        reader.removeBorrowedCopy(copy);
        console.log(`[BorrowService] Читач ${reader.name} повернув копію #${copy.id} книги «${copy.book.title}».`);
    }
}
exports.BorrowService = BorrowService;
//# sourceMappingURL=BorrowService.js.map