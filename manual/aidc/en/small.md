# Small clusters

## Traffic outside one server

A job that fits on one eight-GPU server can finish without exchanging training data with another compute node. It still needs paths for external storage, client traffic and BMC access. Check the minimum size of the power and cooling equipment even when most rack positions are empty.

## When 128 GPUs exhaust the ports

[AMD's single-switch example](https://instinct.docs.amd.com/projects/MI3XX-reference/latest/_images/8-128-gpu-single-sw-design.png) covers 8 to 128 GPUs. Assume eight 400 Gb/s ports per server, a 51.2 Tb/s switch with 128 logical ports and no reserved uplinks.

| GPUs | Servers | Server ports | Free ports | One-way line rate |
|---:|---:|---:|---:|---:|
| 8 | 1 | 8 | 120 | 3.2 Tb/s |
| 64 | 8 | 64 | 64 | 25.6 Tb/s |
| 128 | 16 | 128 | 0 | 51.2 Tb/s |

Reserve 16 uplink ports and only 112 ports remain for servers. The same switch now accommodates 14 servers or 112 GPUs. Verify that the physical cages accept the proposed optics and breakouts.

## Allow for the next server

Taking a single switch offline can interrupt all communication between 16 servers. A second NIC on the same switch shares that risk. If a seventeenth server is imminent, compare [AMD's tree and rail options](https://instinct.docs.amd.com/projects/MI3XX-reference/latest/index.html#gpu-topology-design-examples-scheduled-fabrics) before ordering the initial cables. Include uplink ports, free rack units and the downtime needed to recable.

Writing a 1 TB checkpoint in 100 seconds requires 10 GB/s of sustained throughput. One 100 Gb/s link has a theoretical ceiling of 12.5 GB/s. Measure the write time with other traffic present before adding GPUs.

The 8, 64 and 128 GPU MI355X projects use one switch. The 32-node SU examples start at 256 GPUs.

## A single Helios rack

One 72 GPU rack forms a scale-up domain. Removing two racks from the [three-rack pod](helios.md) does not divide switch, power or cooling requirements by three. Separate jobs that fit within the rack from those that will need external ports.

### Project files

- [mi355x-amd-8.aidc.json](/aidc-studio/manual/assets/projects/mi355x-amd-8.aidc.json)
- [mi355x-amd-64.aidc.json](/aidc-studio/manual/assets/projects/mi355x-amd-64.aidc.json)
- [mi355x-amd-128.aidc.json](/aidc-studio/manual/assets/projects/mi355x-amd-128.aidc.json)
