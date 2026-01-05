import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-pagination',
  imports: [],
  templateUrl: './pagination.component.html',
  styleUrl: './pagination.component.css',
})
export class PaginationComponent {
  @Input() currentPage: number = 1;
  @Input() totalResults: number = 0;
  @Input() pageSize: number = 20;

  @Output() pageChange = new EventEmitter<number>();

  get totalPages(): number {
    return Math.ceil(this.totalResults / this.pageSize);
  }

  next() {
    if (this.currentPage < this.totalPages)
      this.pageChange.emit(this.currentPage + 1);
  }

  previous() {
    if (this.currentPage > 1)
      this.pageChange.emit(this.currentPage - 1);
  }
}
