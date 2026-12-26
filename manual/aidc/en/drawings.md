# Drawing review and export

Check the output language and units in project settings. The app keeps the document language separate from the interface language. Generate the sheets from the same project revision you used for calculations.

## Select sheets

In **Drawings**, select a series or search by sheet number and title. Trace the same rack tags and equipment counts across the set.

| Series | Check |
|---|---|
| 000 General | Sheet index, legend and project identifiers |
| 100 Plans | Hall perimeter, rack orientation, aisles and overhead routes |
| 200 Rack elevations | Tags, U positions and spare space |
| 300 Sections and elevations | Tray and pipe elevations between rack tops and ceiling |
| 400 Isometrics | Supply and return branches and equipment connections |
| 500 Details and 600 Schematics | Connections, row diagrams and electrical single-line diagram |

![Drawing index and selected sheet preview](/assets/img/aidc/en/drawing.png)

## Export a sheet or the full set

Use **SVG** for one vector drawing. For print or PDF, match sheet size and orientation. Check a dimension on the print against its annotation in case automatic scaling changed the output.

The ZIP includes SVG files for the current list. Clear filters and the search field, then compare the export count with the sheet index before issuing a complete set.

## Keep the editable source

![Design report preview in Documents](/assets/img/aidc/en/exports.png)

Archive the report, cable CSV and project JSON with the app version, design name, sheet numbers and revision date. Edits to an exported SVG cannot update the calculations. Change equipment positions and specifications in the project and regenerate the affected sheets.
