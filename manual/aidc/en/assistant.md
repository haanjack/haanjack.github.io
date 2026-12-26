# The design assistant and proposed changes

| Interface | Use | Effect on the project |
|---|---|---|
| Built-in tools | Retrieve design values, look up terms and draft changes | You review and apply each proposal |
| [Local model or API](ai-connection.md) | Interpret requests and explain results | An answer alone changes no settings |
| [MCP client](mcp.md) | Read a snapshot and preview changes | Read-only access. Apply changes in AIDC Studio |

## Read the current design

Select a hall, wait for automatic checks and open the design assistant from the top bar. The app handles supported requests locally even without a model. A local processing label means the app handled that request without sending it to the model.

| Request | Check |
|---|---|
| Show current IT power | Hall or project scope, IT or facility load |
| Show output throughput | Workload, output tokens and latency targets |
| Set the SU count to 4 | Selected SU definition and proposed equipment counts |

If a model's answer differs from the results panel, match the project, hall, job, units and calculation time.

## Review an SU expansion

Select the SU in **Compute and SUs**. In the 512 GPU MI355X MI3XX Reference example, enter `Set the SU count to 4`. Each SU has 32 servers with eight GPUs each.

![Assistant preview for a change from two to four SUs](/assets/img/aidc/en/change.png)

| Item | Current | Proposed | Basis |
|---|---:|---:|---|
| SUs | 2 | 4 | Requested total |
| GPUs | 512 | 1,024 | 256 per SU |
| Compute racks | 8 | 16 | Four per SU |
| Storage, CPU and management racks | One each | One each | Shared across the hall |

1. Choose **Apply to SU draft**. The installed quantities and existing simulation results stay unchanged at this stage.
2. Choose **Save SU definition** to store the plan. To place the equipment, use **Save SU and place** or open Layout, check the target hall and quantities, then apply the placement.
3. Compare the installed quantities in Overview and Layout. Recheck aisle widths, power headroom, CDU capacity and switch ports. Rerun the affected studies.

Record the project name and nodes per SU. Two designs with the same GPU model can use different SU definitions.

## Request one setting at a time

Specify the target, final value and unit. Each row is a separate request.

| Example | Before applying |
|---|---|
| Set one storage rack per SU | Add the hall's shared racks to the repeated quantity |
| Change the GPU to H100 | Check the SU, rack model, node density and layout template |
| Switch the network to 800G RoCE | Review the new default switch and reset spine and load balancing settings |
| Set the IT power budget to 1.5 MW | This applies to the hall. Utility capacity is separate |
| Set supply air to 21 °C | Check the air setting separately from TCS and FWS water temperatures |
| Set workload #1 TTFT to 900 ms | Verify the inference job in this hall and its first-token limit |

Check the scope and previous value before applying a proposal. Battery runtime and power factor can affect other halls in the project. Request a fresh preview if you changed settings or selected another hall.
