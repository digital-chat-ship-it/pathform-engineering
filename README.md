# Pathform

[Open the site](https://digital-chat-ship-it.github.io/pathform-engineering/) · [Advanced labs](https://digital-chat-ship-it.github.io/pathform-engineering/#advanced) · [Computer engineering](https://digital-chat-ship-it.github.io/pathform-engineering/#computer-engineering) · [Problem sets](https://digital-chat-ship-it.github.io/pathform-engineering/#practice)

Explore nine engineering fields through a ten-lesson [roadmap](https://digital-chat-ship-it.github.io/pathform-engineering/#roadmap), nine project briefs and 30 numerical problems. Each problem includes a second set of values, a hint and a worked solution.

## Advanced labs

Each lab has three checkpoints. Predict a result, validate a design and apply what you learn to a new calculation. Use **Lab guide** for assumptions, derivations and examples. **Pin run** keeps a reference for comparison. **My report** lets you restore a passing design or download the five-lab report with your notes.

| Lab | What to try |
| --- | --- |
| [CPU pipeline](https://digital-chat-ship-it.github.io/pathform-engineering/#advanced) | Reorder a five-instruction kernel, preserve its results and remove both stalls. |
| [Cache memory](https://digital-chat-ship-it.github.io/pathform-engineering/#cache-lab) | Edit an address trace and compare direct mapping with two-way and four-way LRU caches. |
| [Sampling](https://digital-chat-ship-it.github.io/pathform-engineering/#signals-lab) | Identify an alias, then fit a two-channel signal into a fixed link budget. |
| [Control systems](https://digital-chat-ship-it.github.io/pathform-engineering/#control-lab) | Balance speed and overshoot using an ideal second-order step response. |
| [Vibration recorder](https://digital-chat-ship-it.github.io/pathform-engineering/#capstone) | Combine the CPU, cache and sampling models. Meet the timing, utilization, memory and cost constraints together. |

These models are educational simulations. The processor uses a small teaching instruction set. Hardware costs are fictional points.

## Computer engineering

Start with a timing diagram and learn why a single press can trigger a switch three times. The six interactive lessons also cover binary numbers, logic gates, processor instructions, memory and control with hysteresis. Build a half adder and test all four input combinations.

The camera design lab asks you to deliver 40 frames per second at 1280 × 720 or better. Adjust clock rate, processing cost, link capacity and memory while keeping the design within budget. The lab uses a simplified throughput model and fictional cost points. Expand the model section to see all assumptions.

For more depth, try signed arithmetic, timing constraints, cache addressing, CPU performance, memory latency and image data rates.

## Run the site locally

Download the repository ZIP and extract it. Open `index.html` in a modern browser with JavaScript enabled. Keep the scripts, stylesheet and `assets` directory together. No installation or build step is required. External learning resources require an internet connection.

### Check the simulation models

Run `node tests/labs.cjs` from the repository root with a current version of Node.js. The tests check all 15 checkpoints, the 120 permutations of the sample program, cache replacement, sampled waveforms and possible capstone designs. Node.js is only needed for these tests.

## Progress and notes

Lesson completion, problem answers, field bookmarks, project steps, lab designs and notes are stored locally in the browser for this site. They do not sync between browsers, devices or the offline copy. Keep a separate copy of important notes before clearing site data.

## Education and licensing

The career section uses Canada as an example. Check [Engineers Canada](https://engineerscanada.ca/become-an-engineer/overview-of-licensing-process) and your local regulator for current requirements.

## Credits

The site uses DM Sans under the [SIL Open Font License 1.1](assets/OFL.txt). The illustrations are conceptual. The waveform, logic and performance displays are calculated in the browser.
