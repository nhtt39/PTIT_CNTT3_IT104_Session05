"use strict";
class LibraryBookEx8 {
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
class LibraryEx8 {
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
    searchBooksByTitle(keyword) {
        const foundBooks = this.books.filter(book => book.getTitle().toLowerCase().includes(keyword.toLowerCase()));
        if (foundBooks.length > 0) {
            console.log(`Kết quả tìm kiếm cho "${keyword}":`);
            foundBooks.forEach((book, index) => {
                console.log(`${index + 1}. ${book.getTitle()} - Tác giả: ${book.getAuthor()} (ID: ${book.getId()})`);
            });
        }
        else {
            console.log(`Không tìm thấy sách nào có chứa từ khóa "${keyword}".`);
        }
    }
}
const ex8Book1 = new LibraryBookEx8("Dế Mèn Phiêu Lưu Ký", "Tô Hoài", "B001");
const ex8Book2 = new LibraryBookEx8("Số Đỏ", "Vũ Trọng Phụng", "B002");
const ex8Book3 = new LibraryBookEx8("Chí Phèo (Phiên bản mới)", "Nam Cao - Biên tập", "B003");
const ex8Book4 = new LibraryBookEx8("Đồi Thơm Lại Xa", "Nguyễn Thành Long", "B004");
const ex8Book5 = new LibraryBookEx8("Lão Hạc", "Nam Cao", "B005");
const ex8Library = new LibraryEx8();
ex8Library.addBook(ex8Book1);
ex8Library.addBook(ex8Book2);
ex8Library.addBook(ex8Book3);
ex8Library.addBook(ex8Book4);
ex8Library.addBook(ex8Book5);
ex8Library.searchBooksByTitle("Chí");
