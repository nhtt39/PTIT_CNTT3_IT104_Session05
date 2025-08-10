class Book {
  constructor(private title: string, private author: string) {}

  getTitle(): string {
    return this.title;
  }

  getAuthor(): string {
    return this.author;
  }
}

class Library {
  private books: Book[] = [];

  addBook(book: Book): void {
    this.books.push(book);
  }

  viewBooks(): void {
    console.log("Danh sách sách trong thư viện:");
    this.books.forEach((book, index) => {
      console.log(`${index + 1}. ${book.getTitle()} - Tác giả: ${book.getAuthor()}`);
    });
  }
}

const book1 = new Book("Dế Mèn Phiêu Lưu Ký", "Tô Hoài");
const book2 = new Book("Số Đỏ", "Vũ Trọng Phụng");
const book3 = new Book("Chí Phèo", "Nam Cao");
const book4 = new Book("Lão Hạc", "Nam Cao");

const library = new Library();

library.addBook(book1);
library.addBook(book2);
library.addBook(book3);
library.addBook(book4);

library.viewBooks();