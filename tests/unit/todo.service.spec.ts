import { TodoService } from '../../src/services/todo.service';

describe('TodoService', () => {
  let svc: TodoService;

  beforeEach(() => {
    svc = new TodoService();
  });

  it('crea un todo válido', () => {
    const todo = svc.create('Aprender Jest');
    expect(todo.id).toBeDefined();
    expect(todo.title).toBe('Aprender Jest');
    expect(todo.completed).toBe(false);
    expect(svc.list()).toHaveLength(1);
  });

  it('lanza error si el título es corto', () => {
    expect(() => svc.create('a')).toThrow('Title must have at least 2 chars');
  });

  it('toggle cambia el flag completed', () => {
    const t = svc.create('Item');
    const toggled = svc.toggle(t.id);
    expect(toggled.completed).toBe(true);
  });

  it('remove elimina por id', () => {
    const t = svc.create('Borrar');
    svc.remove(t.id);
    expect(svc.list()).toHaveLength(0);
  });

  it('remove lanza error si no existe', () => {
    expect(() => svc.remove('nope')).toThrow('Todo not found');
  });

  describe('stats()', () => {
    it('devuelve totales correctos (total, completed, pending)', () => {
      svc.create('AA');
      const b = svc.create('BB');
      svc.create('CC');
      svc.toggle(b.id);

      const stats = svc.stats();

      expect(stats).toEqual({ total: 3, completed: 1, pending: 2 });
    });
  });
});
