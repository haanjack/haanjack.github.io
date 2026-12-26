# Design comparison and handover

An expansion can fit under normal load and still leave too little capacity for maintenance. Check the installation sequence as well as the final state.

## Two comparisons in the same hall

First, [copy the 512 GPU baseline](desktop.md) and expand it from two SUs to four (1,024 GPUs). Hold the hall boundary, power budget, aisle widths and load assumptions constant. If the generator enlarged the room or raised the budget, repeat the fit check against the existing hall.

Then compare three intervals in the expanded design. Record active equipment and flow at the rack with the smallest margin before a CDU outage, during the outage and after recovery. Test switch replacement separately before combining events.

![Project overview for the baseline](/assets/img/aidc/en/overview.png)

## Reconcile the drawings and quantities

| Deliverable | Match across files | If values differ, inspect |
|---|---|---|
| Plan and rack elevations | Tags, orientation and U positions | Shared racks at row ends and reserved space |
| Bill of materials | Server, switch and CDU counts | Duplicate standby or shared equipment |
| Cable CSV | Racks and ports at both ends, medium and length | Breakouts, tray detours and port limits |
| Cooling study | Required and calculated flow per rack | Pump settings, offline CDUs and the limiting branch |
| Workload report | Request rate, target latency and energy boundary | Installed, assigned and active GPUs |

Export the design PDF, cable CSV and editable JSON together. Include the design name and revision in each filename. Record the app version, equipment catalog, utilization and event times so another engineer can repeat the run.

## Document the conditions that change the decision

If one rack falls below its required flow when a CDU stops, identify the rack and record its branch length and pump settings. A useful handover might read, "Normal load passes. Recheck minimum rack flow with one CDU offline."
