import { Car } from "./car";
import { ElectricEngine, EngineType, GasEngine, HybridEngine } from "./engine";

export class CarFactory {
  static createCar(type: EngineType) {
    const car = new Car();
    this.installEngine(car, type);
    return car;
  }

  static createEngine(type: EngineType) {
    switch (type) {
      case EngineType.GAS:
        return new GasEngine();
      case EngineType.ELECTRIC:
        return new ElectricEngine();
      case EngineType.HYBRID:
        return new HybridEngine();
    }
  }

  static installEngine(car: Car, type: EngineType) {
    car.setEngine(this.createEngine(type));
  }
}
