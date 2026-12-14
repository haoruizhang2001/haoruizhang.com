---
title: "End-to-End Time-Series Forecasting Pipeline: WTI Crude Oil"
status: Completed
order: 4
topic: Time-series forecasting
venue: Group project, UC Berkeley INDENG 242A, Fall 2025
summary: A synchronized multi-frequency data pipeline for WTI crude oil forecasting. LSTM, XGBoost and Random Forest models are benchmarked against ARIMA with rolling-window validation, and the forecasts are tested in a trading strategy.
figure: +36%
figureCaption: improvement in directional accuracy
tags: [Time Series, LSTM, XGBoost, Random Forest, ARIMA, PCA, Elastic Net, Python]
links:
  code: https://github.com/haoruizhang2001/Oilman-Sachs-Crude-Oil-Price-Prediction
---

## Approach

- A data pipeline synchronizes inputs that arrive at different frequencies.
- PCA and Elastic Net select the features.
- LSTM, XGBoost and Random Forest models are benchmarked against ARIMA with rolling-window validation.

## Results

- A trading strategy built on the forecasts improves directional accuracy by 36%.
