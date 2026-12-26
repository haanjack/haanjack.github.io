# Servers, racks and scalable units

## Configure compute equipment

In **Compute and SUs**, select the accelerator and server. Check mounting positions and free rack units in the preview. Set the node count per scalable unit (SU) and the number of SUs. Enter supporting equipment under **Per SU** or **Hall shared**. A value of zero per SU and one shared means that the hall keeps one rack as it grows.

![MI355X server selection and rack elevation](/assets/img/aidc/en/compute.png)

## From accelerator to rack

Eight MI355X GPUs per server and eight servers per rack give 64 GPUs per rack. Eight compute racks hold 64 servers and 512 GPUs. Allow additional floor space for the equipment that supports them.

| Equipment | Size for | Signs of a shortfall |
|---|---|---|
| GPU servers | GPUs and memory per job or replica | HBM limit or failed placement |
| CPU servers | Preprocessing and services | GPUs wait for input |
| Storage | Capacity and checkpoint time | Writes run into the next step |
| Management | Service hosts and BMC connections | Missing management paths |
| Leaves and spines | Server ports and uplinks | An unconnected server or SU |
| CDUs and air handlers | Heat split between water and air | Low branch flow or hot rack inlets |

## Repeated and shared equipment

The MI355X rail reference allows 32 to 36 nodes per SU. This example uses 32 nodes in four racks, with one storage rack per SU and one shared by the hall.

| Equipment | 1 SU | 2 SUs | 4 SUs |
|---|---:|---:|---:|
| GPUs | 256 | 512 | 1,024 |
| Servers | 32 | 64 | 128 |
| Compute racks | 4 | 8 | 16 |
| Storage racks | 2 | 3 | 5 |

## Check three boundaries on the plan

A layout pod groups racks that share aisles. A design SU groups the compute and support equipment you repeat. A network pod groups equipment on the same set of leaves. Mark each boundary even when all three coincide.

**Save SU definition** stores the configuration. **Save SU and place** passes it to Layout. Installed quantities and drawings change when you apply the layout. Reconcile the server, switch and transceiver totals with the bill of materials for each SU.
