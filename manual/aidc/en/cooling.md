# Liquid cooling and airflow

## Allocate the heat load

In **Cooling configuration**, check the cooling distribution units (CDUs), air handlers and supply temperatures. In **Simulations**, open **Liquid hydraulics**, set pump conditions, select the operating CDUs and run the study. Compare calculated flow with demand at each rack. Use **Air and temperature** for the heat that stays in the room.

## Trace the last branch

Rows often mix liquid-cooled compute racks and air-cooled support equipment. Identify the last rack that needs water. The headers can end there if both branches reach that rack and all remaining equipment uses air.

![Supply and return routes in the hydraulic study](/assets/img/aidc/en/hyd3.png)

Follow the blue supply and red return ports on the CDU to the rack manifold. The manifold distributes water inside the rack. Connecting the ends of the two headers directly can bypass the racks. Rotate the view at crossings and compare elevations with the branch list.

## Check the rack with the least margin

A smaller allowable water temperature rise requires more flow for the same heat load. Pipe length, diameter and fittings determine the share each rack receives at a given pump speed.

![Calculated branch flows and hydraulic results](/assets/img/aidc/en/pipes.png)

The [1,008 GPU Helios study](https://github.com/haanjack/AIDC-Studio/blob/main/docs/guides/TCS-ROUTING.md) uses 14 liquid-cooled racks and four CDUs. Three run while one stands by.

| Check | Result |
|---|---:|
| Total flow in normal service | About 5,461 L/min |
| Required per rack | 355 L/min |
| Lowest rack flow across single-CDU outage cases | 386.5 L/min |
| Smallest margin | 31.5 L/min |

The last two values apply after flow stabilizes. Estimating the first seconds of the transition requires valve response and pump startup times.

## Heat released to the room

Power supplies and fans still heat the air. Compare inlet temperatures across racks. Check for recirculation at row ends and gaps in unused rack units. Hold the piping constant when testing changes to containment.

![Airflow around the rack rows](/assets/img/aidc/en/air3.png)

## Compare temperature and air speed at the same location

Run CFD with the same load, grid spacing, cut positions and color ranges for both layouts. In the horizontal section, distinguish a hot exhaust aisle from a hot inlet. The white dashed line locates the vertical cuts. Compare temperature above the racks with air speed below it in the second chart. Use the 3D paths to check direction.

![Horizontal temperature and vertical temperature and velocity sections](/assets/img/aidc/en/cfd.png)

For a separate 1,024 GPU case, use 22 °C supply air and a 0.30 m grid. Set the horizontal cut to 1.35 m above the floor and the vertical cut to X = 4.65 m.

## Account for facility energy

An 800 kW IT load sustained for 30 minutes uses 400 kWh. If the facility uses 500 kWh in that interval, PUE is 1.25. Compare [IT energy per output token](inference.md) separately to distinguish workload efficiency from changes in cooling demand.
