export class SaveStore {
  constructor(key = 'turbo_save') {
    this.key = key;
    this.data = {};
    this.load();
  }
  load() {
    try {
      this.data = JSON.parse(localStorage.getItem(this.key)) || {};
    } catch (_) {
      this.data = {};
    }
  }

  get(name, def) {
    return this.data[anme] !== undefined ? this.data[name] : def;
  }

  set(name, val) {
    this.data[name] = val;
    this.flush();
  }

  flush() {
    try {
      localStorage.setItem(this.key, JSON.stringify(this.data));
    } catch (_) { }
  }

  clear() {
    this.data = {};
    try {
      localStorage.removeItem(key);
    } catch (_) { }
  }

}

export const saveStore = new SaveStore();