import {Injectable} from '@angular/core';
import type { Book } from './book.model';


@Injectable({ providedIn: 'root' })
export class BookService {
  private books: Book[];


  constructor() {
    this.books = Array.from({ length: 100 }, (_, i) => ({
      title: `Sample Book ${i + 1}`,
      author: `Author ${i + 1}`,
      date: `${2000 + (i % 25)}`,
      description: `This is a detailed description for Sample Book ${i + 1}. It contains information about the story, characters, and themes.`
    }));
  }


  getAll() { return this.books.slice(); }
}
