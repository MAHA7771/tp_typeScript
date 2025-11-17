import { Book } from "../models/Book";
export class Library{
  constructor(public tab:Book[]){};
  // Ajouter un livre
  ajouter(b1:Book){
    this.tab.push(b1);
   }
  // Retirer un livre
  retirer(id: number) {
  const index = this.tab.findIndex(b => b.id === id);
  if (index !== -1) {
    this.tab.splice(index, 1);
  }
}

   // Rechercher un livre par id
   rechercher(id:number):Book | null{
    let book=this.tab.find(b =>id===b.id);
    return book || null;
  }
  emprunter(id:number){
    let b=this.rechercher(id);
    if (b==null){
      console.log("Aucun livre trouvé avec cet id.");
    }
    else if(b.available==true){
      b.available=false;
    }else {
  console.log("Ce livre est déjà emprunté");
   }
  }
   rendre(id:number){
    let b = this.rechercher(id);
    if(b) b.available = true; 
  }
}