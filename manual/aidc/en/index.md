# AIDC Studio manual

AIDC Studio estimates how much power, cooling and network capacity a GPU cluster needs and how much work it can do. This manual covers desktop release **v0.1.22**. Sections that use a development build say so.

## Installation and first run

Download the [desktop release](https://github.com/haanjack/AIDC-Studio/releases/tag/v0.1.25) for your operating system. See [Project management](desktop.md) for installation steps and macOS restrictions.

Open the 512 GPU MI355X example under **Example project**. To resume a design, select a recent project, check the floor plan on the right and click **Open**.

![Start screen with example projects and tutorials](/assets/img/aidc/en/home.png)

## Scope of a design review

Overview counts every installed GPU. A workload can reserve a subset of those GPUs, and its replicas may use fewer still. Keep the same distinction between the utility service limit, the design IT load and the power drawn during a run.

Most examples use 512 MI355X GPUs. The chassis and 400G rail designs have different switch counts. Check the [project file](reference.md) before comparing results.

## Review sequence

Start with the [design workflow](workflow.md), [compare alternatives](review.md) and [export drawings](drawings.md) from the revision you intend to issue.

| Area | Design inputs | Results to check |
|---|---|---|
| [Layout](hall.md) | Racks, scalable units (SUs), aisles, overhead services | Installed quantities, floor area and access |
| [Power](power.md) | Utility service, UPS and distribution paths | Spare capacity, circuit loading and hourly demand |
| [Cooling](cooling.md) | CDUs, pipes and airflow | Rack flow, inlet temperature and heat balance |
| [Network](network.md) | Rails, leaves and shared spines | Port use, link counts and alternate routes |
| [Workloads](workload.md) | Training parallelism and inference replicas | Step time, throughput, latency and energy |
| [Resilience](resilience.md) | Equipment and supply outages | Affected loads, remaining capacity and recovery |

These estimates depend on the equipment specifications and operating conditions you enter. Detailed design still requires site measurements, confirmed vendor data and a review by each engineering discipline.

## AI tools

The [design assistant](assistant.md) reads project values and proposes changes. Connect a [local model or API](ai-connection.md) for explanations. To give an external AI client access to a snapshot, choose a hall and sharing period in [MCP sharing](mcp.md).
