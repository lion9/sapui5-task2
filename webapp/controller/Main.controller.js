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
