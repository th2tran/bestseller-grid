import { Component, computed, signal } from '@angular/core';
import { BookService } from './book.service';
import { Book } from './book.model';

// Angular Material imports
import { MatTableModule } from '@angular/material/table';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatDialog } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';

import { BookDetailDialog } from './book-detail-dialog/book-detail-dialog';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    MatTableModule,
    MatCheckboxModule,
    MatButtonModule,
    MatPaginatorModule,
  ],
  templateUrl: './app.html',
  styleUrls: ['./app.scss'],
})
export class App {
  books = signal<Book[]>([]);
  currentPage = signal<number>(0);
  rowsPerPage = signal<number>(10);
  totalPages = computed(() => Math.ceil(this.books().length / this.rowsPerPage()));
  highlightedIndex = signal<number | null>(null);

  displayedColumns = ['index', 'select', 'title', 'author', 'date'];

  selected = signal(new Set<number>());

  constructor(private bookService: BookService, private dialog: MatDialog) {
    this.books.set(this.bookService.getAll());
  }

  getPageSlice() {
    const start = this.currentPage() * this.rowsPerPage();
    return this.books().slice(start, start + this.rowsPerPage());
  }

  toggleSelect(idx: number, checked: boolean) {
    const set = new Set(this.selected());
    checked ? set.add(idx) : set.delete(idx);
    this.selected.set(set);
  }

  isSelected(idx: number) {
    return this.selected().has(idx);
  }

  pageSelectAll(checked: boolean) {
    const start = this.currentPage() * this.rowsPerPage();
    const end = Math.min(start + this.rowsPerPage(), this.books().length);
    const set = new Set(this.selected());
    for (let i = start; i < end; i++) checked ? set.add(i) : set.delete(i);
    this.selected.set(set);
  }

  selectAllCheckedOnPage() {
    const start = this.currentPage() * this.rowsPerPage();
    const end = Math.min(start + this.rowsPerPage(), this.books().length);
    for (let i = start; i < end; i++) if (!this.selected().has(i)) return false;
    return true;
  }

  clearSelection() {
    this.selected.set(new Set());
  }

  onPageChange(event: PageEvent) {
    this.currentPage.set(event.pageIndex);
    this.rowsPerPage.set(event.pageSize);
  }
  getAbsoluteIndex(pageIndex: number) {
    return this.currentPage() * this.rowsPerPage() + pageIndex;
  }

  getPageForIndex(index: number) {
    return Math.floor(index / this.rowsPerPage());
  }

  openDetailDialog(index: number) {
    this.highlightedIndex.set(index); // ✅ highlight this row
    const dialogRef = this.dialog.open(BookDetailDialog, {
      data: {
        index,
        books: this.books(),
        updateHighlight: (newIndex: number) => {
          this.highlightedIndex.set(newIndex);
          this.currentPage.set(this.getPageForIndex(newIndex)); // ✅ switch page
        }
      },
      width: '500px',
    });

    dialogRef.afterClosed().subscribe(() => {
      this.highlightedIndex.set(null); // optional: remove highlight when dialog closes
    });
  }
}
