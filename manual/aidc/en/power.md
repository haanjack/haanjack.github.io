# Power budget and distribution

## Define the electrical boundary

Subtract cooling, auxiliary loads and distribution losses from the available utility power to estimate the IT budget. Use the same power factor when comparing a service rating in MVA with demand in MW.

| Quantity | Meaning | Use |
|---|---|---|
| Firm capacity | Supply left after losing the specified feed | Site limit |
| Design IT load | Planned demand from servers, switches and other IT equipment | Rack and distribution sizing |
| Facility load | IT and mechanical demand plus electrical losses | Expansion budget |
| Operating peak | Highest estimated demand for the given workload and sampling interval | Operating plan |

## Run the power budget solver

In **Power configuration**, select the hall in the power budget solver, enter available MW and run the calculation. The solver treats this value as firm capacity with one feed out of service (N-1). It repeats the pod layout in whole increments.

![Pod capacity with a 2 MW budget](/assets/img/aidc/en/budget.png)

In the MI355X 400G rail design, 2 MW allows one pod of eight compute racks and 512 GPUs. The facility design load is 1.18 MW. The remaining capacity cannot support another complete pod. A hall with mixed GPU pools needs a separate calculation.

## Trace distribution paths

Set the feed, redundancy, UPS and generator assumptions. Follow paths A and B through the single-line diagram to the racks. Identify common components and check the load that transfers to the surviving path during [maintenance](resilience.md).

![Single-line diagram from the service entrance to the racks](/assets/img/aidc/en/line.png)

## Operating power and energy

Open **Power and heat balance** in Simulations. Enter the hourly utilization and ambient conditions. Run the study and select an interval to separate IT demand, cooling and electrical losses.

![Facility load and power breakdown at a selected time](/assets/img/aidc/en/energy.png)

The example workload peaks at 1,144 kW IT against a design load of 948 kW. Check rack and branch ratings even if the site has spare capacity. Hourly values cannot resolve short transients or protection trips.

Sum kW multiplied by hours over each interval to get kWh. Divide facility energy by IT energy over the same period for PUE. [IT energy per million output tokens](inference.md) excludes facility cooling.
