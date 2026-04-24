import { CarFactory } from "./carFactory";
import { EngineType, GasEngine } from "./engine";

function check(ok: boolean, msg: string) {
  if (!ok) throw new Error(msg);
}

export class Main {
  static run() {
    console.log("Testing factory...");

    // test gas car
    const gas = CarFactory.createCar(EngineType.GAS);
    gas.start();
    gas.accelerate();
    check(gas.getSpeed() === 20, "gas speed error");
    gas.stop();

    // test electric
    const elec = CarFactory.createCar(EngineType.ELECTRIC);
    elec.start();
    elec.accelerate();
    check(elec.getSpeed() === 20, "elec speed error");
    elec.brake();
    check(elec.getSpeed() === 0, "elec brake error");
    elec.stop();

    // test hybrid crossing the 50 limit
    const hyb = CarFactory.createCar(EngineType.HYBRID);
    hyb.start();
    hyb.accelerate();
    hyb.accelerate();
    check(hyb.getSpeed() === 40, "hyb expected 40");

    hyb.accelerate();
    check(hyb.getSpeed() === 60, "hyb expected 60");

    hyb.brake();
    check(hyb.getSpeed() === 40, "hyb drop to 40");
    hyb.brake();
    hyb.brake();
    hyb.stop();

    // test engine replacement
    CarFactory.installEngine(hyb, EngineType.GAS);
    check(hyb.getEngine() !== null, "engine missing");
    check(hyb.getEngine() instanceof GasEngine, "swap failed");

    console.log("Tests passed");
  }
}

Main.run();
