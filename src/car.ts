import { Engine } from "./engine";

export class Car {
  private engine: Engine | null = null;
  private speed: number = 0;
  constructor() {}
  public setEngine(engine: Engine) {
    this.engine = engine;
    this.engine.notifySpeed(this.speed);
  }
  public getEngine(): Engine | null {
    return this.engine;
  }
  public getSpeed(): number {
    return this.speed;
  }
  public start() {
    if (this.engine && this.speed === 0) {
      this.engine.notifySpeed(0);
    }
  }
  public stop() {
    if (this.engine && this.speed === 0) {
      this.engine.notifySpeed(0);
    }
  }
  public accelerate() {
    if (this.engine) {
      this.speed = Math.min(200, this.speed + 20);
      this.engine.notifySpeed(this.speed);
    }
  }
  public brake() {
    if (this.engine) {
      this.speed = Math.max(0, this.speed - 20);
      this.engine.notifySpeed(this.speed);
    }
  }
}
