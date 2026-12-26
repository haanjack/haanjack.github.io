# Design review workflow

Record the equipment you expect to have in service on the target date, the work it must support and the service level you need during maintenance. Keep these conditions fixed when comparing options.

## 1. Establish the baseline

In **Overview**, check the project name, hall, GPU count, IT load and automatic checks. The project total at the top can include several halls. Record the selected hall and project revision with each result.

![MI355X project totals and design checks](/assets/img/aidc/en/overview.png)

A clean report covers only the checks the app implements. Record missing inputs and site constraints separately. Save the project JSON and work on a copy.

## 2. Set the equipment quantities and site limits

In [Compute and SUs](compute.md), define the server, rack density and SU count. Separate equipment shared by the hall from equipment repeated in each SU. Enter the site and [hall limits](hall.md), generate the layout and compare the installed quantities with the plan. Measure the aisles. Moving a rack can change both cable and pipe routes.

## 3. Connect the workload to the facility

Select the GPU pool and allocation in **Workload**. Record global batch size and parallelism for training, or token lengths and latency limits for inference. A change in workload can change traffic and peak demand without moving a rack.

| Settings | Inputs | Review |
|---|---|---|
| Power | Service, UPS, generators and redundancy | Load, headroom and single-line diagram |
| Cooling | Supply air and water, CDUs and pumps | Hydraulic results, then air temperature |
| Network | Switches, port rates and links for each fabric | Physical paths, traffic per rail and cable schedule |

## 4. Compare normal operation and outages

Run **Simulations** under normal conditions first. Check the operating peak against the design load. Use a baseline that meets both throughput and latency targets. Take one component out of service at a time and record remaining capacity and performance at the same point in the workload.

After editing inputs, check which results are stale and rerun those studies. The Reviewed flag records your progress.

## 5. Issue the revision

Review the changes in **Design comparison**. Check equipment and link counts in the cost and cable reports, then issue the [handover files](review.md) and [drawings](drawings.md) from the same revision.
