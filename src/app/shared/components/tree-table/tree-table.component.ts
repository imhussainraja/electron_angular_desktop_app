import { CommonModule } from '@angular/common';
import {
  Component,
  EventEmitter,
  Input,
  OnChanges,
  Output,
  SimpleChanges,
} from '@angular/core';

import {
  GenericColumnType,
  GenericTableColumn,
  GenericTreeTableNode,
  TreeRowType,
  TreeTableAction,
  TreeTableActionEvent,
} from './tree-table.model';

@Component({
  selector: 'app-tree-table',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './tree-table.component.html',
})
export class TreeTableComponent implements OnChanges {
  @Input() rows: GenericTreeTableNode[] = [];

  /**
   * Optional manual columns.
   * If autoGenerateColumns is true, columns will be generated from row keys.
   */
  @Input() columns: GenericTableColumn[] = [];

  @Input() actions: TreeTableAction[] = [];

  @Input() autoGenerateColumns = true;

  @Input() hiddenColumns: string[] = [];

  @Input() columnLabels: Record<string, string> = {};

  @Input() columnTypes: Record<string, GenericColumnType> = {};

  @Input() columnOrder: string[] = [];

  @Input() emptyText = 'No records found.';

  @Input() minWidth = '1320px';

  /**
   * click = context menu opens on normal click
   * contextmenu = context menu opens on right click
   * both = opens on both
   */
  @Input() menuTrigger: 'click' | 'contextmenu' | 'both' = 'click';

  @Output() actionSelected = new EventEmitter<TreeTableActionEvent>();

  @Output() parentClicked = new EventEmitter<Record<string, any>>();

  @Output() childClicked = new EventEmitter<Record<string, any>>();

  parentDisplayColumns: GenericTableColumn[] = [];
  childDisplayColumns: GenericTableColumn[] = [];

  expandedIds = new Set<string | number>();

  menuOpen = false;
  menuX = 0;
  menuY = 0;

  selectedRowType: TreeRowType | null = null;
  selectedNode: GenericTreeTableNode | null = null;
  selectedChild: Record<string, any> | undefined;

  ngOnChanges(changes: SimpleChanges): void {
    if (
      changes['rows'] ||
      changes['columns'] ||
      changes['hiddenColumns'] ||
      changes['columnLabels'] ||
      changes['columnTypes'] ||
      changes['columnOrder']
    ) {
      this.prepareColumns();
    }
  }

  private prepareColumns(): void {
    if (this.autoGenerateColumns) {
      this.parentDisplayColumns = this.generateColumns('parent');
      this.childDisplayColumns = this.generateColumns('child');
    } else {
      this.parentDisplayColumns = this.columns || [];
      this.childDisplayColumns = this.columns || [];
    }
  }

  private generateColumns(target: 'parent' | 'child'): GenericTableColumn[] {
    const keys = new Set<string>();

    for (const row of this.rows || []) {
      if (target === 'parent' && row.parent) {
        Object.keys(row.parent).forEach((key) => keys.add(key));
      }

      if (target === 'child') {
        for (const child of row.children || []) {
          Object.keys(child).forEach((key) => keys.add(key));
        }
      }
    }

    let finalKeys = Array.from(keys).filter(
      (key) => !this.hiddenColumns.includes(key),
    );

    if (this.columnOrder.length) {
      finalKeys = [
        ...this.columnOrder.filter((key) => finalKeys.includes(key)),
        ...finalKeys.filter((key) => !this.columnOrder.includes(key)),
      ];
    }

    return finalKeys.map((key) => {
      const type = this.columnTypes[key] || this.detectColumnType(key);

      return {
        key,
        header: this.columnLabels[key] || this.makeHeader(key),
        type,
        align: this.detectAlignByType(type, key),
        widthClass: this.getStandardWidthByType(type, key),
        cellClass: this.getStandardCellClassByType(type),
      };
    });
  }

  private makeHeader(key: string): string {
    return key
      .replace(/_/g, ' ')
      .replace(/([A-Z])/g, ' $1')
      .replace(/\s+/g, ' ')
      .trim()
      .replace(/^./, (char) => char.toUpperCase());
  }

  private detectColumnType(key: string): GenericColumnType {
    const lowerKey = key.toLowerCase();

    if (
      lowerKey.includes('date') ||
      lowerKey.includes('datetime') ||
      lowerKey.includes('time')
    ) {
      return 'date';
    }

    if (
      lowerKey.startsWith('is') ||
      lowerKey.startsWith('has') ||
      lowerKey.includes('printed') ||
      lowerKey.includes('active') ||
      lowerKey.includes('checked')
    ) {
      return 'checkbox';
    }

    if (
      lowerKey.includes('amount') ||
      lowerKey.includes('total') ||
      lowerKey.includes('price') ||
      lowerKey.includes('rate') ||
      lowerKey.includes('qty') ||
      lowerKey.includes('quantity') ||
      lowerKey.includes('balance')
    ) {
      return 'number';
    }

    return 'text';
  }

  private detectAlignByType(
    type: GenericColumnType,
    key: string,
  ): 'left' | 'center' | 'right' {
    if (type === 'checkbox') return 'center';
    if (type === 'number') return 'right';

    const lowerKey = key.toLowerCase();

    if (
      lowerKey.includes('amount') ||
      lowerKey.includes('total') ||
      lowerKey.includes('price') ||
      lowerKey.includes('rate') ||
      lowerKey.includes('qty') ||
      lowerKey.includes('quantity') ||
      lowerKey.includes('balance')
    ) {
      return 'right';
    }

    return 'left';
  }

  /**
   * Standard width logic is handled here.
   * Parent component does not need to pass column widths.
   */
  private getStandardWidthByType(type: GenericColumnType, key: string): string {
    const lowerKey = key.toLowerCase();

    if (type === 'checkbox') {
      return 'w-[100px] min-w-[100px] max-w-[100px]';
    }

    if (type === 'date') {
      return 'w-[120px] min-w-[120px] max-w-[120px]';
    }

    if (type === 'number') {
      return 'w-[90px] min-w-[90px] max-w-[90px]';
    }

    if (
      lowerKey.includes('name') ||
      lowerKey.includes('address') ||
      lowerKey.includes('comments') ||
      lowerKey.includes('description') ||
      lowerKey.includes('test')
    ) {
      return 'w-[220px] min-w-[220px] max-w-[220px]';
    }

    return 'w-[150px] min-w-[150px] max-w-[150px]';
  }

  private getStandardCellClassByType(type: GenericColumnType): string {
    if (type === 'checkbox') {
      return '';
    }

    return 'overflow-hidden truncate';
  }

  toggleNode(event: MouseEvent, node: GenericTreeTableNode): void {
    event.stopPropagation();

    if (this.expandedIds.has(node.id)) {
      this.expandedIds.delete(node.id);
    } else {
      this.expandedIds.add(node.id);
    }
  }

  isExpanded(node: GenericTreeTableNode): boolean {
    return this.expandedIds.has(node.id);
  }

  hasChildren(node: GenericTreeTableNode): boolean {
    return !!node.children && node.children.length > 0;
  }

  onParentClick(event: MouseEvent, node: GenericTreeTableNode): void {
    if (
      (this.menuTrigger === 'click' || this.menuTrigger === 'both') &&
      this.hasMenuActionsFor('parent')
    ) {
      this.openContextMenu(event, 'parent', node);
    } else {
      this.parentClicked.emit(node.parent);
    }
  }

  onChildClick(
    event: MouseEvent,
    node: GenericTreeTableNode,
    child: Record<string, any>,
  ): void {
    if (
      (this.menuTrigger === 'click' || this.menuTrigger === 'both') &&
      this.hasMenuActionsFor('child')
    ) {
      this.openContextMenu(event, 'child', node, child);
    } else {
      this.childClicked.emit(child);
    }
  }

  onParentRightClick(event: MouseEvent, node: GenericTreeTableNode): void {
    if (
      (this.menuTrigger === 'contextmenu' || this.menuTrigger === 'both') &&
      this.hasMenuActionsFor('parent')
    ) {
      this.openContextMenu(event, 'parent', node);
    }
  }

  onChildRightClick(
    event: MouseEvent,
    node: GenericTreeTableNode,
    child: Record<string, any>,
  ): void {
    if (
      (this.menuTrigger === 'contextmenu' || this.menuTrigger === 'both') &&
      this.hasMenuActionsFor('child')
    ) {
      this.openContextMenu(event, 'child', node, child);
    }
  }

  private hasMenuActionsFor(rowType: TreeRowType): boolean {
    return this.actions.some((action) => {
      if (!action.showOn || action.showOn === 'both') {
        return true;
      }

      return action.showOn === rowType;
    });
  }

  openContextMenu(
    event: MouseEvent,
    rowType: TreeRowType,
    node: GenericTreeTableNode,
    child?: Record<string, any>,
  ): void {
    event.preventDefault();
    event.stopPropagation();

    this.selectedRowType = rowType;
    this.selectedNode = node;
    this.selectedChild = child;

    this.menuX = event.clientX;
    this.menuY = event.clientY;
    this.menuOpen = true;

    if (rowType === 'parent') {
      this.parentClicked.emit(node.parent);
    } else if (child) {
      this.childClicked.emit(child);
    }
  }

  closeContextMenu(): void {
    this.menuOpen = false;
    this.selectedRowType = null;
    this.selectedNode = null;
    this.selectedChild = undefined;
  }

  getVisibleActions(): TreeTableAction[] {
    if (!this.selectedRowType) return [];

    return this.actions.filter((action) => {
      if (!action.showOn || action.showOn === 'both') return true;
      return action.showOn === this.selectedRowType;
    });
  }

  onActionClick(action: TreeTableAction): void {
    if (!this.selectedNode || !this.selectedRowType) return;

    this.actionSelected.emit({
      actionId: action.id,
      rowType: this.selectedRowType,
      parent: this.selectedNode.parent,
      child: this.selectedChild,
      node: this.selectedNode,
    });

    this.closeContextMenu();
  }

  getValue(row: Record<string, any>, key: string): any {
    return row?.[key];
  }

  formatValue(value: any, column: GenericTableColumn): any {
    if (value === null || value === undefined || value === '') {
      return '';
    }

    if (column.type === 'date') {
      if (value === '0001-01-01T00:00:00') return '';
      return String(value).slice(0, 10);
    }

    if (column.type === 'number') {
      return value;
    }

    return value;
  }

  getTooltipValue(value: any, column: GenericTableColumn): string {
    const formattedValue = this.formatValue(value, column);

    if (
      formattedValue === null ||
      formattedValue === undefined ||
      formattedValue === ''
    ) {
      return '';
    }

    return String(formattedValue);
  }

  isChecked(value: any): boolean {
    return value === true;
  }

  getAlignClass(column: GenericTableColumn): string {
    switch (column.align) {
      case 'center':
        return 'text-center';
      case 'right':
        return 'text-right';
      default:
        return 'text-left';
    }
  }

  getCellClass(column: GenericTableColumn): string {
    return [
      getBaseCellClass(),
      this.getAlignClass(column),
      column.widthClass || '',
      column.cellClass || '',
    ].join(' ');

    function getBaseCellClass(): string {
      return 'whitespace-nowrap px-2 py-1 text-sm';
    }
  }

  getHeaderClass(column: GenericTableColumn): string {
    return [
      'whitespace-nowrap border-r border-slate-500 px-2 py-1 font-semibold dark:border-brand-800',
      this.getAlignClass(column),
      column.widthClass || '',
    ].join(' ');
  }

  trackNode(index: number, node: GenericTreeTableNode): string | number {
    return node.id ?? index;
  }

  trackChild(index: number, child: Record<string, any>): string | number {
    return child['id'] ?? child['caseDetailID'] ?? index;
  }

  trackColumn(index: number, column: GenericTableColumn): string {
    return column.key ?? String(index);
  }

  getParentColspan(): number {
    return this.parentDisplayColumns.length || 1;
  }

  trackAction(index: number, action: TreeTableAction): string {
    return action.id ?? String(index);
  }
}
