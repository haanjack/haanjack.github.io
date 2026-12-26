# Helios pods with three or fourteen racks

## From rack to fabric

A Helios rack holds 18 trays of four MI455X GPUs. The 72 GPUs form one scale-up domain. For scale-out, the [AMD and Arista paper](https://docs.amd.com/api/khub/documents/5svVJKgHvyQcE2iFkT0AfA/content#page=8) specifies two Vulcano 800 NICs per GPU.

| Design | Figure 10 | Figure 11 | Figure 12 |
|---|---|---|---|
| Pod | 3 racks, 216 GPUs | 3 racks, 216 GPUs | 14 racks, 1,008 GPUs |
| Logical links per GPU | 2 × 800G | 2 × 800G | 8 × 200G |
| Planes | 2 | 2 | 8 |
| Spine | 7060XE7 | 7800R4 | 7060XE7 |
| Maximum shown | 96 racks, 6,912 GPUs | 432 racks, 31,104 GPUs | 1,792 racks, 129,024 GPUs |

See [page 8](https://docs.amd.com/api/khub/documents/5svVJKgHvyQcE2iFkT0AfA/content#page=8) and [page 9](https://docs.amd.com/api/khub/documents/5svVJKgHvyQcE2iFkT0AfA/content#page=9). The authors describe architectures under validation. The figures give connectivity limits, with no guarantee of training performance or deployment at that scale.

## Add spine ports

Figure 10 assigns one NIC to each 800G plane. A three-rack pod has 216 server connections per plane. The 96-rack design connects 32 pods. Figure 11 keeps the pod and NIC arrangement and uses the modular 7800R4 to reach 144 pods. Check the [chassis specifications](https://www.arista.com/en/products/7800r4-series/specifications) against spare slots, the line-card installation schedule, rack height and power.

## Break out each NIC into four channels

In Figure 12, each 800G NIC supplies four 200G channels. Both arrangements provide 1,600 Gb/s per GPU. Breakout increases the number of independently routed channels to eight.

A 14-rack pod has 2,016 physical NICs and 8,064 logical channels. Check NIC and breakout identifiers in the cable schedule before counting physical cables. The largest drawing repeats the pod 128 times for 129,024 GPUs.

## Logical planes and physical failure domains

Trace channels that share a physical NIC or cable. The 3D view draws representative routes, so count channels in the schedule. Repeating the 1,008 GPU layout four times gives 56 compute racks and 4,032 GPUs for a floor space and cooling study. That calculation does not validate the full fabric or measure MRC transport performance. For one rack, see [Small clusters](small.md).

### Project files

- [helios-mi455x-72.aidc.json](/aidc-studio/manual/assets/projects/helios-mi455x-72.aidc.json)
- [helios-mi455x-216.aidc.json](/aidc-studio/manual/assets/projects/helios-mi455x-216.aidc.json)
- [helios-mi455x-1008.aidc.json](/aidc-studio/manual/assets/projects/helios-mi455x-1008.aidc.json)
