# Network failures during training

## Synchronization and step time

A synchronous step waits for the last participating worker. Record step time and completed steps alongside available bandwidth. A link can lose capacity without slowing the job if the affected traffic still fits on the remaining paths.

## Take a leaf out of service

The [switch replacement recording](https://haanjack.github.io/AIDC-Studio-Media/videos/rail-topology-en.mp4?v=mi3xx-su32) uses a generic 400G rail design. Four 32-node SUs with 1,024 GPUs share the spines. Open the [project](network.md), select rail 0, start the workload and fail one leaf. Restore it at a recorded simulation time. This test depends on the leaf topology. The [single-chassis example](mi355x.md) has a different failure boundary.

| Scope | Normal | One leaf offline | Reduction |
|---|---:|---:|---:|
| Servers connected on rail 0 | 128 | 96 | 25% |
| Rail 0 uplinks | 152 | 114 | 25% |
| Rail 0 line rate | 60.8 Tb/s | 45.6 Tb/s | 25% |
| All eight rails | 486.4 Tb/s | 471.2 Tb/s | 3.125% |

One leaf contributes 38 uplinks at 400 Gb/s. The same 15.2 Tb/s loss gives different percentages depending on the denominator. Read the change in training throughput from the workload.

## Cable and NIC failures

![Training replay after a cable repair and a NIC outage](/assets/img/aidc/en/nic.png)

Fail a cable and identify both endpoints of the lost link. For a NIC outage, identify the server and card and check which links disappear together. If a card has one link, a cable fault and a card fault can have identical effects. Count that link once if both fail. Trace the surviving routes before assuming they can carry the traffic.

## Work lost after recovery

Compare completed steps at the same simulation time. Playback at 30× changes only how quickly you see events. Over 100 seconds, a one-second step completes 100 times. A 1.25-second step completes 80 times. Restoring normal speed leaves a deficit of 20 steps. If step time never changes, check whether the workload used the failed link.
