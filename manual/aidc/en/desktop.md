# Installation and project management

Choose a [desktop package](https://github.com/haanjack/AIDC-Studio/releases/tag/v0.1.25). Version 0.1.25 runs without a separate server or Docker installation.

| Platform | Package | Launch |
|---|---|---|
| Windows x64 | win64-setup.exe or win64-portable.zip | Run the installer and use the Start menu. For the portable edition, extract the entire folder and open AIDC Studio.exe. |
| macOS | macos-arm64.zip or macos-x64.zip | Choose arm64 for Apple silicon or x64 for Intel. Unzip and move the app to Applications. |
| Linux x64 | linux64.tar.gz | Extract the archive and run `aidc-studio-desktop/aidc-studio`. |

Apple has not notarized the v0.1.25 macOS build. If macOS blocks the first launch, consult the [release notes](https://github.com/haanjack/AIDC-Studio/blob/v0.1.25/tools/release/README-RELEASE.md#macos--desktop).

## First launch

Choose **New project** if you have site dimensions and equipment specifications. To inspect a worked design, select a GPU family and scale under **Example project**. The tutorials on the right open independently.

![Project choices and six tutorials](/assets/img/aidc/en/home.png)

## Preview a recent project

Select a name to preview its floor plan. You can compare several layouts before clicking **Open** below the list. Select **Tutorial** to return to the guides.

![Recent project with its floor plan and the Open button](/assets/img/aidc/en/recent.png)

## Preserve the baseline and share a revision

1. In Documents, choose **Save project JSON**. Include the scale and revision in the filename, for example `mi355x-512-r01.json`.
2. Create a copy from that file on the start screen. Rename the copy before changing its SU count or layout.
3. After [comparing the designs](review.md), send the revised JSON and report together. The recipient can import a separate copy.

Changes to separate copies do not merge automatically. Identify the baseline file and list the assumptions that changed. For read access from an AI app on the same computer, use [MCP sharing](mcp.md).
