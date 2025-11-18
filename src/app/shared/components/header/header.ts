import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './header.html',
  styleUrls: ['./header.scss']
})
export class HeaderComponent {
  @Output() search = new EventEmitter<string>();
  @Output() filterType = new EventEmitter<void>();
  @Output() tabChange = new EventEmitter<'todos' | 'favoritos'>();

  searchTerm = '';
  activeTab: 'todos' | 'favoritos' = 'todos';

  onSearchInput() {
    this.search.emit(this.searchTerm);
  }

  onFilterByType() {
    this.filterType.emit();
  }

  changeTab(tab: 'todos' | 'favoritos') {
    this.activeTab = tab;
    this.tabChange.emit(tab);
  }
}
