---
title: Distributed GPU Computing for Machine Learning Systems
status: Completed
order: 1
topic: ML systems
summary: A PyTorch-style tensor and autograd engine written in C++/CUDA, with a full GPU training stack on custom kernels and distributed LSTM forecasting pipelines on NCCL data parallelism.
figure: 2.3×
figureCaption: faster convolution than LibTorch on megapixel-scale inputs
tags: [C++, CUDA, PyTorch, cuBLAS, cuDNN, NCCL, AWS]
---

## What was built

- A tensor and automatic differentiation engine in C++/CUDA with a PyTorch-style interface.
- A full GPU training stack on custom-optimized kernels for convolution, RNN/LSTM, normalization, pooling and self-attention.
- Distributed LSTM and ML forecasting pipelines using NCCL-based data parallelism.

## Results

- Convolution runs 2.3× faster and pooling 3.7× faster than LibTorch on megapixel-scale inputs.
- Forward and backward passes take 1 to 7 ms.
- The distributed forecasting pipelines reduce error by 25% over baseline models in financial backtests.
