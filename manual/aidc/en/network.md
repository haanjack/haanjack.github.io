# Rail design and cabling

## Configure the fabric and verify paths

In **Network configuration**, select the scale-out switch and interface speed. Match the logical ports to the NICs. Expand the topology, open the pod and double-click a server or leaf group within the SU to inspect its wiring. If the network has several planes, select one first. Select one rail to compare connected servers and active uplinks by leaf.

![Physical wiring for the MI355X design](/assets/img/aidc/en/wiring.png)

Use the path test between SUs. Record both reachability and available bandwidth. A path can remain available after it loses capacity.

## Match NIC positions across servers

[AMD's rail design](https://instinct.docs.amd.com/projects/MI3XX-reference/latest/index.html#common-cluster-design-principles) groups the same NIC position across servers. Traffic within that group can take a short route. Check which switches carry traffic that leaves the group.

## Count servers and links separately

The 512 GPU example has two 32-node SUs. Each server contributes one port to rail 0, so each of two leaves serves 32 servers. Four SUs and 1,024 GPUs give 128 servers and four leaves per rail. Opening one SU narrows the count to 32.

![Rail 0 and its two leaves](/assets/img/aidc/en/rail.png)

Two cables from one server still count as one server. If the leaves show 59 and 5 servers, check available downlinks, pinned routes, active filters and missing endpoints. Recalculate the expected split when port counts change.

## Locate shared spines

The rack tag and U position locate a spine installed once in a network rack. Leaves in multiple SUs can use it. Select different SUs as source and destination to trace a physical path between representative servers and read both port numbers.

![Selected spine and links between leaves](/assets/img/aidc/en/path.png)

## Reconcile the 3D route with the schedule

In the [port and cable example](https://haanjack.github.io/AIDC-Studio-Media/videos/network.mp4?v=mi3xx-su32), interface be3 on server N8 reaches port P4 of the leaf at U19 over rail 3. Include rack tags when identifying this 400 Gb/s optical link. U positions repeat across racks.

A dashed port can have a peer outside the current scope. A breakout can have several peers per cage. Trace the BMC management and storage paths separately. Use the cable schedule for quantities and lengths. The overhead view draws a subset of the cables and does not model sag.

The downloadable design uses four 32-node SUs and ten shared spines. Compare its uplinks with the [leaf outage study](training.md).

### Project files

- [rail-1024.aidc.json](/aidc-studio/manual/assets/projects/rail-1024.aidc.json)
