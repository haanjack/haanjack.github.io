# Project files and units

## Choose a project for the comparison

| Purpose | Project downloads |
|---|---|
| Single-switch port budget | [MI355X with 8, 64 or 128 GPUs](small.md) |
| SU and fabric expansion | [MI3XX Reference, 256 to 8,192 GPUs](mi355x.md) |
| NIC breakout and planes | [Helios with 72, 216 or 1,008 GPUs](helios.md) |
| Shared spines across four SUs | [400G rail, 1,024 GPUs](network.md) |
| Power at matched output | [DeepSeek-R1 baseline and candidate](inference.md) |

Download the JSON at the end of each chapter. It stores project inputs and layout. Recreate display filters and replay the fault sequence separately.

## Terms and units

| Term | Meaning |
|---|---|
| SU | Equipment added together. MI355X rail groups allow 32 to 36 nodes. The examples use 32 nodes in four compute racks |
| Network group | Servers connected to the same switch set. One 32-node SU in the MI3XX rail example |
| Rail and plane | A rail groups corresponding NIC positions. A plane has separate wiring |
| Gb/s and GB/s | Bits and bytes per second. A 400 Gb/s link can carry at most 50 GB/s in one direction |
| kW and kWh | Power at a given time and energy over an interval |
| CDU and TCS | Coolant distribution unit and the cooling circuit on the IT side |
| L/min | Liters per minute. Compare required and calculated flow at each rack |
| TTFT and TPOT | Time to first token and time per subsequent output token |
| TP and EP | Tensor parallel and expert parallel group sizes |

## Drawings and equipment specifications

[AMD's MI3XX reference](https://instinct.docs.amd.com/projects/MI3XX-reference/latest/index.html#network-design-examples) distinguishes tree and rail topologies, Ethernet and scheduled fabrics. Figures 10 to 12 of the [AMD and Arista paper](https://docs.amd.com/api/khub/documents/5svVJKgHvyQcE2iFkT0AfA/content#page=8) give Helios pod sizes and port breakouts. Check chassis height and port counts against [Arista's 7800R4 specifications](https://www.arista.com/en/products/7800r4-series/specifications). Obtain a quote for the selected line cards before using estimated cost and power for procurement.

See [Open Rack](https://www.opencompute.org/documents/open-rack-base-specification-version-3-rev1-1-030524-pdf/) for rack geometry and the [US Department of Energy guide](https://www.energy.gov/cmei/femp/articles/best-practices-guide-energy-efficient-data-center-design) for facility energy design.

## Compare with measurements

[NVIDIA DSX MaxLPS](https://docs.nvidia.com/dsx/maxlps/overview) informed the power-constrained performance study. AIDC Studio calculates its own P/D estimates. Match precision, model, token lengths, concurrency and latency targets when comparing with [InferenceX](https://github.com/SemiAnalysisAI/InferenceX). [NVIDIA DSX](https://blogs.nvidia.com/blog/omniverse-dsx-blueprint/) illustrates how design and operating data can be used together. Neither source validates the app's estimates.

Record the app version and project file with the review. The [project guide](https://github.com/haanjack/AIDC-Studio/blob/main/docs/guides/USER-MANUAL.md) and [repository](https://github.com/haanjack/AIDC-Studio) change over time.

## References and components

See [standards and editions](standards.md), [technical references](sources.md) and [software and asset licenses](software.md).
