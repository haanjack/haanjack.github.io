---
layout: aidc-project
title: AIDC Studio
description: Plan an AI data hall and estimate training and inference performance under power and cooling constraints.
permalink: /en/aidc-studio/
lang: en
studio_alternate: /aidc-studio/
og_image: /assets/img/aidc/showcase/hall.webp
lead: From rack layout to token throughput
intro: AIDC Studio is an open source desktop app for planning AI data halls. Lay out the racks and supporting equipment, estimate how many GPUs the site can power, and compare the output token rates of configurations that fit the same power budget.
download: Download
manual: Manual
examples: Examples
result: DeepSeek-R1 · 34.4% more output at the same peak IT power
hall_alt: Helios racks, coolant pipes and aisle containment
hall_caption: A Helios data hall in the 3D view. Select an image to enlarge it.
heading: Data hall design and simulation
summary: This example uses 512 MI355X GPUs. Check the load on the facility, trace connections between racks and compare output before and after a server failure.
tabs: Design studies
footnote: The app estimates performance from the example designs and workload assumptions. Use site measurements and vendor specifications for detailed design.
views:
  - id: layout
    label: Layout
    sections:
      - title: Server density and SU size
        image: compute
        caption: MI355X server specifications and rack elevation
        text: Eight GPUs per server and eight servers per rack give 64 GPUs per rack. Four racks form one scalable unit (SU) with 32 nodes and 256 GPUs.
        guide: compute
        link: Configure servers and SUs
      - title: Aisle clearance for two SUs
        image: plan
        caption: Eight compute racks in a 9 m by 16.8 m hall
        text: Place the GPU racks in two rows. Add network racks and cooling equipment before measuring clear aisle widths and distances to walls. Check the route for bringing equipment into the room.
        guide: hall
        link: Review floor space and access
      - title: Rack orientation in 3D
        image: dual-view
        caption: Plan and 3D views of the same hall
        text: Measure row spacing on the plan. Use the 3D view to check the height and orientation of racks and air handlers and see which aisle each faces.
  - id: power
    label: Power
    sections:
      - title: GPU capacity with a 2 MW service
        image: budget
        caption: The power budget solver fits one pod within 2 MW
        text: Eight compute racks hold 512 GPUs. The facility design load reaches 1.18 MW after cooling and electrical losses. The remaining capacity cannot support a second pod of the same size.
        note: The workload study also flags an IT peak above the design load. Check individual circuits even when there is spare utility capacity.
      - title: Power paths to the rack
        image: line
        caption: Single-line diagram from the utility feed through the UPS and distribution equipment
        text: Trace feeds A and B to find where they split and which components they share. Identify the racks on each path before taking equipment out of service.
      - title: Hourly demand
        image: energy
        caption: Facility power and heat balance under changing load and outdoor temperature
        text: Set GPU utilization and outdoor temperature by hour. Select a time on the chart to separate IT demand from cooling power and electrical losses.
        guide: power
        link: Review power and distribution
  - id: cooling
    label: Cooling
    sections:
      - title: Coolant flow at each rack
        image: hyd3
        caption: Supply and return pipes from the coolant distribution units (CDUs)
        text: Trace each branch from the CDU to the rack. Compare calculated flow with demand to find the rack with the smallest margin.
        guide: cooling
        link: Check flow and cooling capacity
      - title: Heat released to the room
        image: air3
        caption: A horizontal CFD temperature slice in the MI355X hall
        text: Fans and power supplies still heat the room in a liquid-cooled installation. Inspect the rack inlets and check where hot exhaust can recirculate around a row.
      - title: Temperature and air speed
        image: cfd
        id: aidc-cfd-analysis
        caption: Horizontal temperature at 1.35 m and vertical sections at X = 4.65 m
        text: The white dashed line on the plan locates both vertical sections. Compare temperature with air speed to check whether exhaust can travel over the racks and back toward the inlets.
        note: Grid spacing 0.30 m · Temperature 20 to 45 °C · Air speed 0 to 4 m/s
  - id: network
    label: Network
    sections:
      - title: Rail-optimized topology
        image: wiring
        caption: Spines, leaves and server connections across two MI355X SUs
        text: Expand the pod to trace how 64 servers connect to each rail. Check which spines carry traffic between SUs.
        guide: network
        link: Design rails and shared spines
      - title: Server distribution by leaf
        image: rail
        caption: Rail 0 has two leaves with 32 servers each
        text: Select rail 0 to hide the other rails. Compare server counts across leaves and check each device's rack tag and mounting position.
      - title: Port assignments along a path
        image: path
        caption: Ports on the selected spine and the links to both leaves
        text: Choose a source and destination in the path test. Follow the route through the shared spine and check the speed and port numbers at both ends of each link.
  - id: workloads
    label: Workloads
    sections:
      - title: Per-user speed and total output
        id: aidc-interactivity
        image: curve
        caption: DeepSeek-R1 output throughput versus interactivity
        text: The horizontal axis measures tokens per second per user. The vertical axis gives total output tokens per second. At 40 ms per token, each user needs at least 25 tok/s. Compare colocated and separate prefill and decode pools at that threshold.
        guide: inference
        link: Set latency targets
      - title: Split 96 GPUs between prefill and decode
        image: split
        caption: Output and mean IT power at 128 concurrent requests
        text: Twelve eight-GPU replicas allow eleven splits. Under this load, five prefill and seven decode replicas give the highest output at 71,390 tok/s. Mean IT power is 145.8 kW.
        guide: workload
        link: Configure training and inference
      - title: Power and output at fixed latency targets
        image: output
        id: aidc-pd-analysis
        caption: Mean power at fixed output and maximum output under a peak power limit
        text: For DeepSeek-R1 on MI355X, the study limits time to first token to 1,500 ms and time per subsequent token to 40 ms. Varying parallelism and replica counts independently for both stages gives 19,374 configurations to compare.
        metrics:
          - label: Fixed output · 65,536 tok/s
            value: 15.5% less mean IT power
            comparison: 90.5 to 76.4 kW
          - label: Peak IT limit · 140 kW
            value: 34.4% more output
            comparison: 187,392 to 251,904 tok/s
        note: Each baseline is the best configuration for that constraint with eight GPUs per replica. In the peak-limited comparison, both designs use 64 GPUs and peak at 138.3 kW over one second.
  - id: resilience
    label: Resilience
    sections:
      - title: Alternate paths after a spine outage
        image: alternate
        caption: A surviving path on rail 0
        text: Taking one spine out of service reduces active uplinks from 76 to 61. Traffic can still reach the destination, but one-way leaf-to-spine capacity drops from 30.4 to 24.4 Tb/s.
        guide: training
        link: Network outages during training
      - title: Loss of one prefill server
        image: pd-fault
        caption: DeepSeek-R1 inference during a single-server outage in the development build
        text: Two of three prefill replicas remain online. Both decode replicas keep running. Output drops 14.4% from 65,536 to 56,099 tok/s and returns to 65,536 tok/s when the server comes back.
        note: Replicas stay on their assigned servers. This test uses the development build.
      - title: Power and cooling interruptions
        image: bus
        caption: Circuit loading and racks on a single feed after a busway fault
        extra: cdu
        extra_caption: Available GPUs and peak return temperature during a CDU outage and recovery
        text: All racks stay powered when one busway circuit fails. Ten racks depend on one remaining path and the busiest circuit reaches 95.9% of its continuous limit.
        note: A separate CDU test tracks available GPUs and coolant return temperature through recovery.
        guide: resilience
        link: Test outages and recovery
---
