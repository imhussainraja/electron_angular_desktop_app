export type TreeRowType = 'parent' | 'child';

export type GenericColumnType = 'text' | 'date' | 'checkbox' | 'number';

export interface GenericTreeTableNode {
  id: string | number;

  /**
   * Parent display row
   */
  parent: Record<string, any>;

  /**
   * Child display rows
   */
  children?: Record<string, any>[];
}

export interface GenericTableColumn {
  key: string;
  header: string;
  type?: GenericColumnType;
  align?: 'left' | 'center' | 'right';
  widthClass?: string;
  cellClass?: string;
}

export interface TreeTableAction {
  id: string;
  label: string;
  danger?: boolean;

  /**
   * parent = show only on parent rows
   * child = show only on child rows
   * both = show on parent and child rows
   */
  showOn?: 'parent' | 'child' | 'both';
}

export interface TreeTableActionEvent {
  actionId: string;
  rowType: TreeRowType;
  parent: Record<string, any>;
  child?: Record<string, any>;
  node: GenericTreeTableNode;
}