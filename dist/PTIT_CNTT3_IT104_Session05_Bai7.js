"use strict";
class LibraryBook {
    constructor(title, author, id) {
        this.title = title;
        this.author = author;
        this.id = id;
    }
    getTitle() {
        return this.title;
    }
    getAuthor() {
        return this.author;
    }
    getId() {
        return this.id;
    }
    setTitle(title) {
        this.title = title;
    }
    setAuthor(author) {
        this.author = author;
    }
}
class LibraryEx7 {
    constructor() {
        this.books = [];
    }
    addBook(book) {
        this.books.push(book);
    }
    viewBooks() {
        console.log("Danh sách sách trong thư viện:");
        this.books.forEach((book, index) => {
            console.log(`${index + 1}. ${book.getTitle()} - Tác giả: ${book.getAuthor()} (ID: ${book.getId()})`);
        });
    }
    editBook(id, newTitle, newAuthor) {
        const book = this.books.find(b => b.getId() === id);
        if (book) {
            book.setTitle(newTitle);
            book.setAuthor(newAuthor);
            return true;
        }
        return false;
    }
}
const ex7Book1 = new LibraryBook("Dế Mèn Phiêu Lưu Ký", "Tô Hoài", "B001");
const ex7Book2 = new LibraryBook("Số Đỏ", "Vũ Trọng Phụng", "B002");
const ex7Book3 = new LibraryBook("Chí Phèo", "Nam Cao", "B003");
const ex7Book4 = new LibraryBook("Lão Hạc", "Nam Cao", "B005");
const ex7Library = new LibraryEx7();
ex7Library.addBook(ex7Book1);
ex7Library.addBook(ex7Book2);
ex7Library.addBook(ex7Book3);
ex7Library.addBook(ex7Book4);
ex7Library.editBook("B003", "Chí Phèo (Phiên bản mới)", "Nam Cao - Biên tập");
ex7Library.viewBooks();
