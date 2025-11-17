export class Repository<T> {
  private items: T[];

  constructor(Items: T[] = []) {
    this.items = Items;
  }

  ajouter(item: T):void {
    this.items.push(item);
  }

  retirer(index: number): void {
    this.items.splice(index, 1);
  }

  getAll(): T[] {
    return this.items;
  }
}
