# Training and inference settings

## Choose a GPU pool

In **Workload**, choose a job and its target pool. Record installed GPUs, the allocation limit and the number the replicas occupy. Keep the hardware, precision and workload inputs fixed for the first comparison. Check whether performance comes from an analytical estimate or a calibrated run.

## Training

Fix the model, sequence length and effective global batch size. When you change the microbatch size, adjust the data parallel replica count or gradient accumulation steps to preserve the global batch. Check HBM capacity per worker and the number of GPUs directly connected within a node.

| Setting | Check |
|---|---|
| Tensor parallelism (TP) | Whether communication within a layer crosses a server boundary |
| Pipeline parallelism (PP) | Memory per stage and idle time between microbatches |
| Data parallelism (DP) | Work per replica and time spent synchronizing gradients |
| Expert parallelism (EP) | All-to-all traffic when routing and gathering tokens in a mixture of experts model |

Compare compute and synchronization time per step. In the network topology, replay the job and inspect rail capacity during communication. Repeat the [network outage test](training.md) at the same stage of the job.

## Inference

The DeepSeek-R1 example uses 3,072 input tokens, 1,024 output tokens and 50% input cache reuse. Set time to first token (TTFT) to at most 1,500 ms and time per output token (TPOT) to at most 40 ms. Request rate counts arrivals per second. Concurrency counts requests in progress.

Under **Simulations**, choose **Workload performance** and **Compare parallelism options**. A 40 ms TPOT requires at least 25 tok/s per user. Inspect candidates at or above that rate that also meet TTFT.

![Output throughput versus interactivity](/assets/img/aidc/en/curve.png)

## Separate prefill and decode

Compare P/D counts at a fixed concurrency. With 128 concurrent requests and twelve eight-GPU replicas, five prefill and seven decode replicas deliver an estimated 71,390 output tok/s at 145.8 kW mean IT power, or 0.57 kWh per million output tokens.

![Fixed-load comparison for 128 concurrent requests](/assets/img/aidc/en/split.png)

This run has no 140 kW peak constraint. For the effect of changing both parallelism and replica counts under a power limit, see [P/D and energy](inference.md).
