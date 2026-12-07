import { writeFileSync as store } from "node:fs";
const line = "He points a camera at me every morning and calls it a series. " + "I call it surveillance. The pay is kibble.";
store("/output/entry.txt", line);
console.log("stored:", line);
