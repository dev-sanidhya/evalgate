# evalgate

EvalGate - can this agent claim 99.9% reliability?

Paste agent test runs (case, run, pass or fail). EvalGate shows the pass rate with a 95% confidence bound, finds flaky and always-failing cases, and tells you how many clean runs you need before a reliability target is believable.

Agentic AI for enterprises is judged on reliability, and a lucky run proves nothing. Paste the results of running your eval cases several times (one row per run) and EvalGate reports the overall pass rate with a Wilson 95% lower bound, which cases are stable, flaky or always failing, whether the evidence supports your reliability target, and how many failure-free runs the target would need. Runs in your browser.

## Run it

Open `index.html` in a browser. No build step, no server, no dependencies.

## Test it

```
node test.js
```
