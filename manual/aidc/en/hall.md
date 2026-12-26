# Data halls and aisles

Adding 512 GPUs to an existing room takes both spare floor area and spare power. Calculate the two limits independently. The lower one sets the initial expansion limit.

## Set the room boundary and rows

Enter the site conditions in **Site and spaces**. In **Layout**, check the selected hall, its clear height, floor loading, obstructions and keep-out zones. Set row orientation and aisle widths before generating the layout. Measure the clear distance between installed equipment after generation.

![Plan and 3D view of the same hall](/assets/img/aidc/en/dual-view.png)

## New construction and existing rooms

The 512 GPU MI355X example starts with a 9 m by 16.8 m room, 6 m of clear height and a 1,100 kW IT limit. Its 151.2 m² footprint is a project assumption. The [AMD network reference](mi355x.md) does not prescribe these dimensions.

| Scope | Check | Constraint to record |
|---|---|---|
| Site | Climate and utility capacity | Power available on the commissioning date |
| Hall | Dimensions, floor loading and exclusions | Columns and delivery routes |
| Row | Rack depth, orientation and access | Shared aisles and space at row ends |
| Overhead | Trays and pipework | Clearance above the tallest equipment |

For an existing hall, keep surveyed boundaries fixed. Compare the plan with the 3D view at the same rack to check row ends and overhead services.

## Effect of a 30 cm change

Widening four separate parallel aisles from 1.2 m to 1.5 m adds 1.2 m to the room width. Count a shared aisle once. Check turning space, maintenance access and egress against the site drawings before adopting either width.

## Reconcile installed quantities

Compare the generated rack count with the requested count. Check the space reserved for shared equipment, row ends and excluded areas before reducing aisle width. Recheck power and cooling after moving equipment.
