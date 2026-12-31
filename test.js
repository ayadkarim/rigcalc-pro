#!/usr/bin/env node
"use strict";
/*
 * RigCalc Pro tests — run:  node test.js
 * Extracts the pure calculation core from index.html (between the
 * CALC-START / CALC-END markers) so tests exercise the exact code
 * shipped in the page, then checks it against known worked examples.
 */
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const html = fs.readFileSync(path.join(__dirname, "index.html"), "utf8");
const m = html.match(/\/\*CALC-START\*\/([\s\S]*?)\/\*CALC-END\*\//);
if (!m) { console.error("FAIL: calculation core markers not found in index.html"); process.exit(1); }
const ctx = {};
vm.createContext(ctx);
vm.runInContext(m[1] + "\nthis.api={buoyancyFactor,roundTripTonMiles,tonMile,hydraulics,killSheet};", ctx);
const { buoyancyFactor, tonMile, hydraulics, killSheet } = ctx.api;

let pass = 0, fail = 0;
function approx(name, got, want, tol) {
  const ok = Math.abs(got - want) <= tol;
  console.log(`${ok ? "PASS" : "FAIL"}  ${name}: got ${got.toFixed(4)}, expected ${want} ±${tol}`);
  ok ? pass++ : fail++;
}
function throws(name, fn) {
  let ok = false;
  try { fn(); } catch (e) { ok = e instanceof RangeError || /must/.test(e.message); }
  console.log(`${ok ? "PASS" : "FAIL"}  ${name}: ${ok ? "threw RangeError as expected" : "did not throw"}`);
  ok ? pass++ : fail++;
}

/* ---- Ton-Mile: classic documented example ----
   9.6 ppg, 13.3 lb/ft DP, 60 ft stands, 15,000 lb block,
   300 ft x 83 lb/ft collars. Published: BF 0.8534, Wp 11.35 lb/ft,
   Wc 17,845 lb, RTTM@4,000 ft = 53.7, RTTM@4,600 ft = 64.6,
   drilling ton-miles = 3 x delta. The source rounds RTTM to 53.7/64.6
   before subtracting (3 x 10.9 = 32.7); unrounded arithmetic gives
   delta = 11.022, so drilling = 33.07 and coring = 22.04 — tested below. */
const tm = tonMile({ mudWeight: 9.6, dpAirWeight: 13.3, standLength: 60,
  depthStart: 4000, depthEnd: 4600, blockWeight: 15000, dcLength: 300, dcAirWeight: 83 });
approx("Ton-Mile BF", tm.bf, 0.8534, 0.0005);
approx("Ton-Mile Wp (lb/ft)", tm.wp, 11.35, 0.01);
approx("Ton-Mile Wc (lb)", tm.wc, 17845, 5);
approx("Ton-Mile RTTM @4000ft", tm.rttmStart, 53.7, 0.15);
approx("Ton-Mile RTTM @4600ft", tm.rttmEnd, 64.6, 0.15);
approx("Ton-Mile drilling (3x delta, unrounded)", tm.drilling, 33.07, 0.05);
approx("Ton-Mile coring (2x delta, unrounded)", tm.coring, 22.04, 0.05);
approx("Ton-Mile short trip (1x delta, unrounded)", tm.shortTrip, 11.02, 0.05);
approx("Buoyancy factor @10ppg", buoyancyFactor(10), 0.8473, 0.0005);

/* ---- Hydraulics: page default example ----
   Q=500 gpm, 8.5in hole, 5in DP (ID 4.276), 12 ppg, TVD 9,000 ft,
   annular loss 220 psi, 3 x 16/32in nozzles, 8.5in bit.
   Hand checks: AV=24.51*500/47.25=259.4; ECD=12+220/468=12.47;
   TFA=3*pi/4*0.5^2=0.5890; dPbit=12*500^2/(10858*0.5890^2)=796. */
const hy = hydraulics({ flowRate: 500, mudWeight: 12, holeDiameter: 8.5, dpOd: 5,
  dpId: 4.276, tvd: 9000, annularLoss: 220, nozzleCount: 3, nozzleSize32: 16, bitDiameter: 8.5 });
approx("Hydraulics annular velocity (ft/min)", hy.annularVelocity, 259.4, 0.5);
approx("Hydraulics pipe velocity (ft/min)", hy.pipeVelocity, 670.3, 1);
approx("Hydraulics annular capacity (bbl/ft)", hy.annularCapacity, 0.0459, 0.0002);
approx("Hydraulics hydrostatic (psi)", hy.hydrostatic, 5616, 0.5);
approx("Hydraulics ECD (ppg)", hy.ecd, 12.47, 0.01);
approx("Hydraulics TFA (in2)", hy.tfa, 0.5890, 0.0005);
approx("Hydraulics jet velocity (ft/s)", hy.jetVelocity, 272.3, 0.5);
approx("Hydraulics bit pressure drop (psi)", hy.bitDrop, 796.2, 2);
approx("Hydraulics bit HHP (hp)", hy.hhp, 232.3, 1);
approx("Hydraulics HSI (hp/in2)", hy.hsi, 4.09, 0.02);
approx("Hydraulics impact force (lbf)", hy.impactForce, 846, 5);

/* ---- Kill Sheet: clean example ----
   TVD 10,000 ft, OMW 10 ppg, SIDPP 520 psi -> KMW exactly 11.0,
   SCR 600 -> ICP 1120, FCP 660. Pf = 520 + 5200 = 5720.
   MAASP: (14-10)*0.052*5000 = 1040; with kill mud (14-11)*260 = 780.
   Strokes: 180/0.12 = 1500 to bit, 450/0.12 = 3750 bottoms-up. */
const ks = killSheet({ tvd: 10000, omw: 10, sidpp: 520, sicp: 800, scr: 600,
  tripMargin: 0, shoeTvd: 5000, emwLot: 14, stringVolume: 180, annularVolume: 450, pumpOutput: 0.12 });
approx("Kill formation pressure (psi)", ks.formationPressure, 5720, 0.5);
approx("Kill KMW exact (ppg)", ks.kmwExact, 11.0, 0.001);
approx("Kill KMW used (ppg)", ks.kmwUsed, 11.0, 0.001);
approx("Kill ICP (psi)", ks.icp, 1120, 0.5);
approx("Kill FCP (psi)", ks.fcp, 660, 0.5);
approx("Kill MAASP initial (psi)", ks.maaspInitial, 1040, 0.5);
approx("Kill MAASP final (psi)", ks.maaspFinal, 780, 0.5);
approx("Kill strokes to bit", ks.strokesToBit, 1500, 0.5);
approx("Kill bottoms-up strokes", ks.strokesBottomsUp, 3750, 0.5);
approx("Kill total strokes", ks.strokesTotal, 5250, 0.5);
approx("Kill step-down /100 stk (psi)", ks.stepDownPer100, 30.67, 0.05);
approx("Kill schedule start = ICP", ks.schedule[0].pressure, 1120, 0.5);
approx("Kill schedule end = FCP", ks.schedule[10].pressure, 660, 0.5);
approx("Kill schedule mid pressure", ks.schedule[5].pressure, 890, 0.5);

/* KMW rounds UP: OMW 11.5, SIDPP 350 @10,000 ft -> exact 12.173 -> 12.2;
   ICP = 800+350 = 1150; FCP = 800*12.2/11.5 = 848.7 (rounded KMW basis). */
const ks2 = killSheet({ tvd: 10000, omw: 11.5, sidpp: 350, sicp: 450, scr: 800,
  tripMargin: 0, shoeTvd: 5000, emwLot: 15, stringVolume: 180, annularVolume: 450, pumpOutput: 0.12 });
approx("Kill KMW exact (rounding case)", ks2.kmwExact, 12.173, 0.002);
approx("Kill KMW rounded up", ks2.kmwUsed, 12.2, 0.001);
approx("Kill ICP (rounding case)", ks2.icp, 1150, 0.5);
approx("Kill FCP (rounded-KMW basis)", ks2.fcp, 848.7, 0.5);

/* ---- Input validation must reject nonsense ---- */
throws("Validation: end depth < start depth", () => tonMile({ mudWeight: 9.6, dpAirWeight: 13.3,
  standLength: 60, depthStart: 4600, depthEnd: 4000, blockWeight: 15000, dcLength: 300, dcAirWeight: 83 }));
throws("Validation: mud weight out of range", () => buoyancyFactor(30));
throws("Validation: hole <= pipe OD", () => hydraulics({ flowRate: 500, mudWeight: 12, holeDiameter: 5,
  dpOd: 5, dpId: 4.276, tvd: 9000, annularLoss: 220, nozzleCount: 3, nozzleSize32: 16, bitDiameter: 8.5 }));
throws("Validation: fractional nozzle count", () => hydraulics({ flowRate: 500, mudWeight: 12, holeDiameter: 8.5,
  dpOd: 5, dpId: 4.276, tvd: 9000, annularLoss: 220, nozzleCount: 2.5, nozzleSize32: 16, bitDiameter: 8.5 }));
throws("Validation: LOT EMW <= mud weight", () => killSheet({ tvd: 10000, omw: 10, sidpp: 520, sicp: 800,
  scr: 600, tripMargin: 0, shoeTvd: 5000, emwLot: 10, stringVolume: 180, annularVolume: 450, pumpOutput: 0.12 }));
throws("Validation: NaN input", () => killSheet({ tvd: NaN, omw: 10, sidpp: 520, sicp: 800,
  scr: 600, tripMargin: 0, shoeTvd: 5000, emwLot: 14, stringVolume: 180, annularVolume: 450, pumpOutput: 0.12 }));

console.log(`\n${pass} passed, ${fail} failed, ${pass + fail} total`);
process.exit(fail ? 1 : 0);
