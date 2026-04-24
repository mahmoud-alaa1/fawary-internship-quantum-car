export enum EngineType {
  GAS,
  ELECTRIC,
  HYBRID,
}

export interface Engine {
  increase(): void;
  decrease(): void;
  notifySpeed(speed: number): void;
}

export class GasEngine implements Engine {
  constructor(speed: number | null = null) {}
  increase(): void {}
  decrease(): void {}
  notifySpeed(speed: number): void {}
}
export class ElectricEngine implements Engine {
  constructor(speed: number | null = null) {}
  increase(): void {}
  decrease(): void {}
  notifySpeed(speed: number): void {}
}
export class HybridEngine implements Engine {
  private gasEngine: GasEngine;
  private electricEngine: ElectricEngine;
  private currentEngine: Engine | null = null;
  private speed: number = 0;

  constructor() {
    this.electricEngine = new ElectricEngine();
    this.gasEngine = new GasEngine();
  }

  notifySpeed(speed: number): void {
    while (this.speed !== speed) {
      if (this.speed < 50) {
        this.currentEngine = this.electricEngine;
      } else {
        this.currentEngine = this.gasEngine;
      }

      if (this.speed < speed) {
        this.increase();
      } else {
        this.decrease();
      }
    }
  }

  increase(): void {
    this.setSpeed(this.speed + 1);
    if (this.currentEngine) {
      this.currentEngine.increase();
    }
  }

  decrease(): void {
    this.setSpeed(this.speed - 1);
    if (this.currentEngine) {
      this.currentEngine.decrease();
    }
  }

  private setSpeed(speed: number): void {
    this.speed = speed;
  }
}
