"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FakeApi = void 0;
var FakeApi = /** @class */ (function () {
    function FakeApi() {
    }
    FakeApi.fetchBooks = function () {
        return new Promise(function (resolve) {
            setTimeout(function () {
                resolve([
                    { id: 1, title: "1984", author: "George Orwell", year: 1949, available: true },
                    { id: 2, title: "The Hobbit", author: "J.R.R. Tolkien", year: 1937, available: true },
                    { id: 3, title: "Clean Code", author: "Robert C. Martin", year: 2008, available: false }
                ]);
            }, 1000);
        });
    };
    return FakeApi;
}());
exports.FakeApi = FakeApi;
