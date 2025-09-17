import { Component, Inject, signal, computed } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef,  MatDialogModule } from '@angular/material/dialog';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import {Book} from '../book.model';

@Component({
  selector: 'book-detail-dialog',
  standalone: true,
  imports: [CommonModule, MatButtonModule, MatDialogModule],
  templateUrl: './book-detail-dialog.html',
  styleUrls: ['./book-detail-dialog.scss'],
})
export class BookDetailDialog {
  index = signal<number>(0);
  currentBook!: Book;

  constructor(
    private dialogRef: MatDialogRef<BookDetailDialog>,
    @Inject(MAT_DIALOG_DATA)
    public data: { index: number; books: Book[]; updateHighlight?: (i: number) => void }
  ) {
    this.index.set(data.index);
    this.currentBook = data.books[this.index()];
    this.data.updateHighlight?.(this.index());
  }

  updateBook() {
    this.currentBook = this.data.books[this.index()];
    this.data.updateHighlight?.(this.index());
  }

  next() {
    this.index.set((this.index() + 1) % this.data.books.length);
    this.updateBook();
  }

  prev() {
    this.index.set((this.index() - 1 + this.data.books.length) % this.data.books.length);
    this.updateBook();
  }

  close() {
    this.dialogRef.close();
  }
}
