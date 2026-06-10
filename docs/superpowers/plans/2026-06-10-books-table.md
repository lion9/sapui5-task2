# Books Table Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Initialize a named JSON model in `Main.controller.js` with 5+ book records and display them in an `sap.m.Table` in `Main.view.xml`.

**Architecture:** The `onInit()` lifecycle hook in `Main.controller.js` creates a `JSONModel` named `booksModel` containing a `books` array and sets it on the view. `Main.view.xml` declares an `sap.m.Table` with 6 columns, each column's cell bound via the `booksModel>` prefix.

**Tech Stack:** SAP UI5 1.148+, `sap.ui.model.json.JSONModel`, `sap.m.Table`, XML Views

---

## File Map

| File | Action | Responsibility |
|---|---|---|
| `webapp/controller/Main.controller.js` | Modify | Initialize `booksModel` with dummy data in `onInit()` |
| `webapp/view/Main.view.xml` | Modify | Declare `sap.m.Table` bound to `booksModel>/books` |

---

### Task 1: Initialize booksModel in Main.controller.js

**Files:**
- Modify: `webapp/controller/Main.controller.js`

SAP UI5 does not have a conventional unit test runner in this scaffold — the OPA/QUnit tests in `webapp/test/` are integration tests run in browser. For this task, manual verification in the browser is the test.

- [ ] **Step 1: Replace the contents of `webapp/controller/Main.controller.js`**

```javascript
sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel"
], (Controller, JSONModel) => {
    "use strict";

    return Controller.extend("project1.controller.Main", {
        onInit() {
            const oBooksModel = new JSONModel({
                books: [
                    {
                        ID: "1",
                        Name: "The Pragmatic Programmer",
                        Author: "David Thomas",
                        Genre: "Technology",
                        ReleaseDate: "1999-10-20",
                        AvailableQuantity: 5
                    },
                    {
                        ID: "2",
                        Name: "Clean Code",
                        Author: "Robert C. Martin",
                        Genre: "Technology",
                        ReleaseDate: "2008-08-01",
                        AvailableQuantity: 3
                    },
                    {
                        ID: "3",
                        Name: "Dune",
                        Author: "Frank Herbert",
                        Genre: "Science Fiction",
                        ReleaseDate: "1965-08-01",
                        AvailableQuantity: 7
                    },
                    {
                        ID: "4",
                        Name: "1984",
                        Author: "George Orwell",
                        Genre: "Dystopian Fiction",
                        ReleaseDate: "1949-06-08",
                        AvailableQuantity: 4
                    },
                    {
                        ID: "5",
                        Name: "The Hitchhiker's Guide to the Galaxy",
                        Author: "Douglas Adams",
                        Genre: "Comedy Science Fiction",
                        ReleaseDate: "1979-10-12",
                        AvailableQuantity: 6
                    }
                ]
            });

            this.getView().setModel(oBooksModel, "booksModel");
        }
    });
});
```

- [ ] **Step 2: Commit**

```bash
git add webapp/controller/Main.controller.js
git commit -m "feat: initialize booksModel with dummy book data in onInit"
```

---

### Task 2: Add sap.m.Table to Main.view.xml

**Files:**
- Modify: `webapp/view/Main.view.xml`

- [ ] **Step 1: Replace the contents of `webapp/view/Main.view.xml`**

```xml
<mvc:View controllerName="project1.controller.Main"
    xmlns:mvc="sap.ui.core.mvc"
    xmlns="sap.m">
    <Page id="page" title="{i18n>title}">
        <content>
            <Table id="booksTable"
                items="{booksModel>/books}">
                <columns>
                    <Column>
                        <Text text="ID"/>
                    </Column>
                    <Column>
                        <Text text="Name"/>
                    </Column>
                    <Column>
                        <Text text="Author"/>
                    </Column>
                    <Column>
                        <Text text="Genre"/>
                    </Column>
                    <Column>
                        <Text text="Release Date"/>
                    </Column>
                    <Column>
                        <Text text="Available Qty"/>
                    </Column>
                </columns>
                <items>
                    <ColumnListItem>
                        <cells>
                            <Text text="{booksModel>ID}"/>
                            <Text text="{booksModel>Name}"/>
                            <Text text="{booksModel>Author}"/>
                            <Text text="{booksModel>Genre}"/>
                            <Text text="{booksModel>ReleaseDate}"/>
                            <Text text="{booksModel>AvailableQuantity}"/>
                        </cells>
                    </ColumnListItem>
                </items>
            </Table>
        </content>
    </Page>
</mvc:View>
```

- [ ] **Step 2: Verify in browser**

Run the app:
```bash
npx ui5 serve
```

Open `http://localhost:8080/index.html`. Expected: a table with 6 columns and 5 rows of book data visible.

- [ ] **Step 3: Commit**

```bash
git add webapp/view/Main.view.xml
git commit -m "feat: add sap.m.Table bound to booksModel in Main view"
```
