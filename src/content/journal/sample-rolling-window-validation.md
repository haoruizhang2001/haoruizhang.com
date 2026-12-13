---
# SAMPLE ENTRY: placeholder text that shows what the reading layout supports.
# It is a draft, so it only appears under `npm run dev`. Delete or replace it.
title: Rolling-window validation, briefly
date: 2026-12-12
summary: Why a random hold-out overstates how well a forecasting model will do, and what to use instead.
tags: [time-series, validation]
draft: true
---

A model that scores well on a random hold-out can still fail in its first week of live use. With time-ordered data, a random split lets the model train on the future and be tested on the past, so the score measures interpolation rather than forecasting.

## The idea

Rolling-window validation keeps the arrow of time intact. Train on a fixed-length window, score the block that follows, slide both forward, and repeat. Every prediction uses only what was known at that point.

<figure>
<svg viewBox="0 0 416 154" role="img" aria-label="Four rolling folds, each a training window followed by a test block">
<rect class="fig-train" x="10" y="4" width="216" height="20" /><rect class="fig-test" x="230" y="4" width="40" height="20" />
<rect class="fig-train" x="54" y="34" width="216" height="20" /><rect class="fig-test" x="274" y="34" width="40" height="20" />
<rect class="fig-train" x="98" y="64" width="216" height="20" /><rect class="fig-test" x="318" y="64" width="40" height="20" />
<rect class="fig-train" x="142" y="94" width="216" height="20" /><rect class="fig-test" x="362" y="94" width="40" height="20" />
<line class="fig-axis" x1="10" x2="406" y1="126" y2="126" />
<text class="fig-text" x="10" y="146">time →</text>
</svg>
<figcaption>Fig. 1. Blue is the training window, the marked block is the test period. Both slide forward one step per fold.</figcaption>
</figure>

The reported error is the average loss over the K folds:

<div class="eq">
<math display="block"><mrow><mover><mi>e</mi><mo>¯</mo></mover><mo>=</mo><mfrac><mn>1</mn><mi>K</mi></mfrac><munderover><mo>∑</mo><mrow><mi>k</mi><mo>=</mo><mn>1</mn></mrow><mi>K</mi></munderover><mi>L</mi><mo>(</mo><msub><mi>y</mi><mi>k</mi></msub><mo>,</mo><msub><mover><mi>y</mi><mo>^</mo></mover><mi>k</mi></msub><mo>)</mo></mrow></math>
</div>

## In code

```python
for start in range(0, len(y) - train - test + 1, test):
    fit   = y[start : start + train]
    score = y[start + train : start + train + test]
    model.fit(fit)
    errors.append(loss(score, model.predict(len(score))))  # one fold
```

> If the validation scheme could not have been run on the day the forecast was made, it is not validating a forecast.

The price is compute: K refits instead of one. For models that train in seconds this is free. For larger ones, widen the step between folds before reaching for a random split.
