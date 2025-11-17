"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Library = void 0;
var Library = /** @class */ (function () {
    function Library(tab) {
        this.tab = tab;
    }
    ;
    // Ajouter un livre
    Library.prototype.ajouter = function (b1) {
        this.tab.push(b1);
    };
    // Retirer un livre
    Library.prototype.retirer = function (id) {
        var index = this.tab.findIndex(function (b) { return b.id === id; });
        if (index !== -1) {
            this.tab.splice(index, 1);
        }
    };
    // Rechercher un livre par id
    Library.prototype.rechercher = function (id) {
        var book = this.tab.find(function (b) { return id === b.id; });
        return book || null;
    };
    Library.prototype.emprunter = function (id) {
        var b = this.rechercher(id);
        if (b == null) {
            console.log("Aucun livre trouvé avec cet id.");
        }
        else if (b.available == true) {
            b.available = false;
        }
        else {
            console.log("Ce livre est déjà emprunté");
        }
    };
    Library.prototype.rendre = function (id) {
        var b = this.rechercher(id);
        if (b)
            b.available = true;
    };
    return Library;
}());
exports.Library = Library;
