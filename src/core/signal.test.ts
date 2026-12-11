import { describe, expect, it } from "vitest";
import { engToMA, mAToEng, absoluteError } from "./signal";
import { crc16Modbus, buildReadHolding, verifyCrc } from "./modbus";
import { currentFromPower } from "./electrical";
import { pt100Resistance } from "./thermocouple";
import { pulseEquivalent } from "./servo";

describe("signal", () => {
  it("maps mid-scale 12mA to mid engineering", () => {
    expect(mAToEng(12, 0, 100)).toBeCloseTo(50, 5);
  });
  it("round-trips eng ↔ mA", () => {
    const mA = engToMA(25, 0, 100);
    expect(mAToEng(mA, 0, 100)).toBeCloseTo(25, 5);
  });
  it("absolute error", () => {
    expect(absoluteError(100, 0.2)).toBeCloseTo(0.2, 5);
  });
});

describe("modbus", () => {
  it("builds FC03 with valid CRC", () => {
    const frame = buildReadHolding(1, 0, 10);
    expect(verifyCrc(frame)).toBe(true);
    expect(crc16Modbus(frame.slice(0, -2))).toBe(
      frame[frame.length - 2] | (frame[frame.length - 1] << 8),
    );
  });
});

describe("electrical", () => {
  it("three-phase current roughly matches 15kW @ 380V", () => {
    const i = currentFromPower(15, 380, 0.85, "3", 0.92);
    expect(i).toBeGreaterThan(25);
    expect(i).toBeLessThan(35);
  });
});

describe("thermocouple", () => {
  it("Pt100 at 0°C is 100Ω", () => {
    expect(pt100Resistance(0)).toBeCloseTo(100, 3);
  });
});

describe("servo", () => {
  it("pulse equivalent for 10mm lead / 10000 ppr", () => {
    expect(pulseEquivalent(10, 10000)).toBeCloseTo(0.001, 6);
  });
});
