import { Library } from "./services/Library";
import { FakeApi } from "./services/FakeApi";

async function main (){
    const books = await FakeApi.fetchBooks(); // wait for API
    const library = new Library(books);

    // Borrow, add, return, remove example
     library.emprunter(1);
     library.ajouter({ id: 3, title: "L'Étranger", author: "Camus", year: 1942, available: true });
     library.rendre(1);
     library.retirer(3);

// Show books
library.tab.forEach(b =>
  console.log(`${b.id} - ${b.title} [${b.available ? "Disponible" : "Emprunté"}]`)
);

}

main();