# P/D configuration and energy per output token

At a fixed output rate, compare mean IT power. Under a fixed peak power limit, compare the highest output rate that meets both latency targets.

## Set the latency limits

Prefill processes the prompt and prepares the first token. Decode generates the following tokens. Separate pools must transfer the KV cache between stages.

The example allocates up to 96 of 512 MI355X GPUs to DeepSeek-R1 FP8. Each request reuses 1,536 of 3,072 input tokens and produces 1,024 output tokens. Set TTFT to at most 1,500 ms and TPOT to at most 40 ms.

## Hold latency targets constant

In **Simulations**, open **Workload performance** and choose **Compare P/D power**. The study varies parallelism and replica counts independently for prefill and decode. It checks 19,374 configurations against the same latency targets.

![Mean power at matched output and maximum output under a peak limit](/assets/img/aidc/en/output.png)

| Constraint | Best with eight GPUs per replica | Variable parallelism and replica counts | Change |
|---|---:|---:|---:|
| 65,536 output tok/s | 90.5 kW mean | 76.4 kW mean | 15.5% less IT power |
| 140 kW peak IT limit | 187,392 tok/s | 251,904 tok/s | 34.4% more output |

At 64 requests/s, the service needs 64 × 1,024 = 65,536 output tok/s. Saving 14.1 kW at that rate saves 14.1 kWh over one hour.

Under the peak limit both configurations use 64 GPUs and reach 138.3 kW at one-second resolution. The faster configuration produces another 64,512 tok/s. The first row uses mean power, so its figures cannot stand in for the second row's peaks.

## Read the interactivity curve

![Per-user rate and total output](/assets/img/aidc/en/curve.png)

Interactivity measures output tokens per second per user. A 40 ms TPOT gives a minimum of 1,000 ÷ 40 = 25 tok/s. Compare aggregate output to the right of that threshold and check TTFT separately. A user can wait too long for the first token even at a high decode rate.

## Split 96 GPUs between stages

At 512 concurrent requests, twelve eight-GPU replicas allow eleven splits on the 400G rail design.

| Prefill / decode | Output tok/s | Mean IT kW | kWh per million output tokens |
|---:|---:|---:|---:|
| 1 / 11 | 14,278 | 97.83 | 1.903 |
| 2 / 10 | 28,556 | 109.83 | 1.068 |
| 3 / 9 | 42,834 | 121.83 | 0.790 |
| 4 / 8 | 57,112 | 133.83 | 0.651 |
| 5 / 7 | 71,390 | 145.83 | 0.567 |
| 6 / 6 | 85,668 | 157.83 | 0.512 |
| 7 / 5 | 88,045 | 159.83 | 0.504 |
| 8 / 4 | 83,373 | 155.90 | 0.519 |
| 9 / 3 | 70,693 | 145.24 | 0.571 |
| 10 / 2 | 49,709 | 127.61 | 0.713 |
| 11 / 1 | 26,348 | 107.98 | 1.138 |

With one prefill replica, decode waits for input. With one decode replica, completed prompts queue for decoding. The peak here is 88,045 tok/s at 7P / 5D. Changing prompt length, cache reuse or concurrency moves the peak. The [128-request example](workload.md) peaks at 5P / 7D.

## A separate comparison using 64 and 20 GPUs

Now fix arrivals at 64 requests/s. Prefill must process 98,304 new tokens/s (64 × 1,536). Output demand is 65,536 tok/s.

| 400G rail design | Baseline | Candidate |
|---|---:|---:|
| TP / EP per replica | 8 / 8 | 4 / 1 |
| Prefill / decode replicas | 5 / 3 | 3 / 2 |
| GPUs in use | 64 | 20 |
| TTFT | 140.7 ms | 56.7 ms |
| TPOT | 32.28 ms | 30.58 ms |
| Steady output | 65,536 tok/s | 65,536 tok/s |
| Mean IT power | 133.22 kW | 76.41 kW |
| Energy per million output tokens | 0.565 kWh | 0.324 kWh |

Reducing expert parallelism from eight to one reduces all-to-all communication within the expert group. Tensor parallelism and replica counts also changed. Isolating the effect of EP requires a separate run. The candidate can prefill about 82.2 requests/s, transfer 768.5 and decode 81.9. Each stage exceeds the arrival rate.

Both meet the targets. The hall still contains 512 GPUs. Assigning spare GPUs to other work changes the facility total.

Multiply mean IT kW by 1,000,000 and divide by output tok/s and 3,600 to get kWh per million output tokens. This comparison saves about 43% against the original 133.22 kW design. The earlier 15.5% uses an optimized 90.5 kW baseline. The savings do not add.

## KV transfer queues

Below 64 transfers/s, completed prompts accumulate in the transfer queue. Decode can sustain output until it exhausts the requests already transferred. Use cumulative output tokens for a run that includes startup or shutdown. Multiplying the steady rate by elapsed time misses the initial wait.

## The same compute settings in a single chassis

The [512 GPU MI3XX Reference](mi355x.md) estimates 127.36 and 70.55 kW at 65,536 tok/s, or 0.540 and 0.299 kWh per million output tokens. Different equipment and power assumptions prevent attributing the difference between projects to the chassis alone.

### Project files

- [rail-tp8-ep8.aidc.json](/aidc-studio/manual/assets/projects/rail-tp8-ep8.aidc.json)
- [rail-tp4-ep1.aidc.json](/aidc-studio/manual/assets/projects/rail-tp4-ep1.aidc.json)
- [chassis-tp8-ep8.aidc.json](/aidc-studio/manual/assets/projects/chassis-tp8-ep8.aidc.json)
- [chassis-tp4-ep1.aidc.json](/aidc-studio/manual/assets/projects/chassis-tp4-ep1.aidc.json)
