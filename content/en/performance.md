---
title: Performance
description: Cold start, resource use and everyday latency of Lithe compared with GoLand, VS Code and Zed.
---

These numbers were measured on Lithe 0.7.0, against GoLand 2026.2.4, VS Code 1.146.0 and Zed 1.28.1. Later versions haven’t been re-measured yet, so current numbers may differ.

## Cold start and idle use

@@LITHE_BLOCK_benchmarks-startup@@

What the columns mean:

- **Project window shown**: from launch until the project window is drawn.
- **Startup to idle**: from launch until the editor goes idle.
- **Steady memory** and **Peak memory**: memory once idle, and the highest point during the measurement.
- **Idle CPU** and **Cumulative CPU time**: CPU use while idle, and the total CPU time used during the measurement.
- **Processes / Threads**: how many processes and threads the editor runs.

Lithe doesn’t win every column: Zed’s window appears before Lithe’s.

## Everyday latency

Measured on `app.go` in the Lithe-IDEA repository, median of 5 runs for each item.

@@LITHE_BLOCK_benchmarks-latency@@

A few notes:

- Zed is faster from opening the project to being ready.
- Hover time includes each editor’s own debounce wait: Lithe waits 500 ms and Zed 300 ms, so Zed’s total is shorter. Without the wait, Lithe responds faster.
- Peak memory during the test is about the same for Lithe and Zed.

## Why it’s light

- The interface is drawn by Viva, a native UI framework written in Go, not Electron.
- Shared logic lives in a Core written in Rust.
- Language servers, build tools, run and debug come from plugins that start only when you need them, and use nothing when you don’t.
