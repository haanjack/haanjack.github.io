# Power, cooling and server outages

## Establish the baseline

Record the active workload, IT load and operating equipment. Keep the event time, duration and recovery sequence consistent. Run a single fault first. Compare the number of racks still in service with the capacity each has left.

## Lose a distribution path

In **Simulations**, open **Power failures and operations**. In the supply path study, select a busway circuit, row distribution panel, UPS module or utility feed. Pick a component or let the study select the worst case. Use the N-1 sweep to compare single failures.

![Busway circuit outage and surviving circuit load](/assets/img/aidc/en/bus.png)

The MI355X example loses no racks when a busway circuit fails. Ten racks now depend on a single path and the busiest remaining circuit reaches 95.9% of its continuous limit. Check which racks share that circuit before scheduling another outage.

## Stop and restart a CDU

In **Outage and maintenance rehearsal**, select the CDU and set the outage and recovery times, coolant volume per rack, return temperature limit and load during the outage. Follow available GPU count, return temperature and pump response through the transition. Compare the lowest rack flow with [steady hydraulic results](cooling.md) after recovery.

![Available GPUs and return temperature during maintenance](/assets/img/aidc/en/cdu.png)

Available GPU count can fall immediately. Coolant temperature responds more slowly because water retains heat. Extend the study before drawing conclusions about a longer outage. In the hydraulic study, take the same CDU offline and check the remaining flow in each branch.

## Stop and restart one server

The individual server control requires the development build. Desktop v0.1.21 does not include it.

1. Open the topology in **Network configuration**, select the workload and start playback.
2. Identify an active server by rack and node. Failing the server removes its GPUs and NICs across all rails.
3. For training, check whether the job can continue and record throughput. For inference, record surviving replicas and output tok/s. Restore the server and check the same values.

![DeepSeek-R1 after one prefill server fails](/assets/img/aidc/en/pd-fault.png)

With replicas left in place, the 3P / 2D design falls to 2P / 2D. Available GPUs drop from 20 to 16. Output falls from 65,536 to 56,099 tok/s and returns to 65,536 tok/s after recovery.

![Output after server recovery](/assets/img/aidc/en/pd-restore.png)
