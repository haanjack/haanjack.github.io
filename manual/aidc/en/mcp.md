# MCP sharing and result queries

AIDC Studio provides a read-only snapshot to local Model Context Protocol (MCP) clients. You can share results without running a chat model inside AIDC Studio.

## Select the scope and duration

1. Choose a project and hall. Wait for design checks. Run any required power, hydraulic and CFD studies first.
2. In **Preferences**, open **MCP sharing**. Check the project, hall, unsaved changes and completed studies. An SU draft still being edited is excluded.
3. Select a duration and choose **Share read-only**. Before opening another design, check the shared name and timestamp.

![Sharing scope, duration and client selection](/assets/img/aidc/en/mcp-scope.png)

| Duration | Snapshot lifetime |
|---|---|
| 30 minutes (default) | Expires after 30 minutes or when you change project or hall. Closing the window can end sharing sooner |
| Persistent | The computer retains the copy and restores sharing on restart. Deleting the project leaves this copy intact. Use Stop sharing to delete it |

An external client can forward retrieved data to its own service. Stopping sharing removes the local snapshot. The client may retain responses it already received.

## Configure a client

Select the client and choose **Copy settings**. The paths refer to this computer. Generate a new configuration if you move the app or project storage.

| Client | Configuration |
|---|---|
| ChatGPT Desktop with a local Codex host | Add the generated `[mcp_servers.aidc_studio]` entry to the host's `~/.codex/config.toml` |
| Claude Desktop | In Settings, open Developer and edit the configuration. Paste the JSON into an empty file or merge just `aidc_studio` under `mcpServers` |

To disconnect one app, remove `aidc_studio` from its MCP configuration and restart that app. **Stop sharing** in AIDC Studio blocks further reads for all clients.

Keep other server entries intact. Update an existing entry with the same name. Restart the client with AIDC Studio running and check the project, hall and sharing time.

## Tools and query scope

Call `aidc_design` first. Pass its `snapshotId` to subsequent queries to avoid mixing revisions.

| Tool | Scope |
|---|---|
| `aidc_design` | Project summary, selected hall, settings, timestamp and snapshot ID |
| `aidc_equipment` | Installed equipment, tags, models, positions, SUs and pods in the hall |
| `aidc_network` | Project capacity or rail connections with both endpoints in the selected hall |
| `aidc_workloads` | Output, TTFT, TPOT, P/D split, step time and mean IT power. A multi-hall job reports whole-job results |
| `aidc_energy` | Project IT and facility power by interval, PUE and cooling shortfall |
| `aidc_hydraulics` | Required and calculated rack flows, CDU pumps and pipes in the hall |
| `aidc_thermal` | Hall CFD results, inlet temperatures and raised-floor tile flows |
| `aidc_preview_su_change` | Proposed SU quantity, equipment counts, groups and CDU conditions |
| `aidc_preview_setting` | Proposed GPU, network, power, cooling or inference settings |

## Review the returned values

Ask the client to separate installed GPUs from allocations by job. Check the scope of jobs that span halls. For the three hottest rack inlets, request rack tags and CFD convergence status. At peak facility demand, compare IT power and cooling shortfall for the same interval. A preview of four SUs can show changes to shared rack counts, but you still need a layout check in the app.

## Refresh the snapshot

MCP cannot save the design, apply placement or run a simulation. Enter the returned `reviewCommand` in the [design assistant](assistant.md) for the same hall and SU. Compare it with current settings before applying.

Rerun affected studies and choose **Update copy** in MCP sharing. Call `aidc_design` again for the new identifier. If PUE or another metric is missing, check study status and scope. Treat missing values as unknown.
