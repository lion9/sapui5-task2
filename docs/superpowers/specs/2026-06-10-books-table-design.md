# Books Table — Design Spec

Date: 2026-06-10

## Goal

Display a list of books in a SAP Fiori table, backed by a named JSON model initialized via a lifecycle event.

## Model

- **Name:** `booksModel`
- **Type:** `sap.ui.model.json.JSONModel`
- **Initialized in:** `Main.controller.js` → `onInit()` lifecycle hook
- **Set on:** the view via `this.getView().setModel(oBooksModel, "booksModel")`

### Data Shape

```json
{
  "books": [
    {
      "ID": "1",
      "Name": "string",
      "Author": "string",
      "Genre": "string",
      "ReleaseDate": "YYYY-MM-DD",
      "AvailableQuantity": 0
    }
  ]
}
```

At least 5 dummy records must be provided.

## View

- **File:** `Main.view.xml`
- **Control:** `sap.m.Table`
- **Items binding:** `{booksModel>/books}`
- **Row template:** `sap.m.ColumnListItem` with `sap.m.Text` cells

### Columns

| Header | Cell Binding |
|---|---|
| ID | `{booksModel>ID}` |
| Name | `{booksModel>Name}` |
| Author | `{booksModel>Author}` |
| Genre | `{booksModel>Genre}` |
| Release Date | `{booksModel>ReleaseDate}` |
| Available Qty | `{booksModel>AvailableQuantity}` |

## Dependencies

No additional libraries needed — `sap.m` is already declared in `manifest.json`.

## Out of Scope

- Sorting, filtering, search
- Edit/delete actions
- Pagination
