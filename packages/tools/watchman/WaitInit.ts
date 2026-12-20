import { EventEmitter } from 'events';

// 确保每个 watch 的 tsdown 任务都执行过一遍后再允许通行
export class WaitInit {
  private mapNames = new Map<string, boolean>();
  private event = new EventEmitter();
  private ready = false;

  add(name: string) {
    this.mapNames.set(name, false);
    this.ready = false;
  }

  exec(name: string) {
    if (this.ready) return;
    this.mapNames.set(name, true);

    // 必须每个订阅都执行过
    const ready = [...this.mapNames.values()].every(Boolean);

    if (ready) {
      this.event.emit('ready', true);
      this.ready = true;
    }
  }

  async wait() {
    // 一个订阅都没有时无需等待
    if (this.ready || this.mapNames.size === 0) return;
    return new Promise<void>(resolve => {
      this.event.once('ready', resolve);
    });
  }
}
