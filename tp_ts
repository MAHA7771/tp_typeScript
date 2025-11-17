console.log("Hello TypeScript!");
//ex2
let Name:string;
let age:number;
let isAdmin:boolean;
let score: number[]=[1,3,5,6];//tab
let etudiant:[string,number];//tuple
enum Role {
    User="Alia",
    Admin="Sama",
    SuperAdmin="zasa"
}

//ex3
  var id:Number|String;

  type  A={
    nom:String;
    age:Number;
  }
  type B={
    b:Number;
  };
  let inters:A & B;//Intersections des types

  type Status="pending" | "done" | "canceled";//Type alias

  var a:unknown ="jog";//unknown type 
  let longeur=(a as string).length;//assertion type
  console.log(longeur);



//ex4)

interface user {
  id:number;
  name:string;
  email?:string;
  readonly isAdmin:boolean;
}
const user1:user={
  id:1,
  name:"sayal",
  isAdmin:false
};

interface Admin extends user{  //heritage
  permissions:string[]
}

//ex5
 //1
  function add(a:number,b:number):number{
    return a+b;

  }
 //2
  function greet(name:string,age?:number){
    if(age!==undefined){
      console.log("l'age est ",age);
    }
    else{
      console.log("l'age n'est pas saisit");
    }
  }
 //3
  function power(base:number,exp:number=2):number{
    let p=1
    for(let i=0;i<exp;i++){
      p=p*base;
    }
    return p;

  }
 //4
  // signatures de surcharge 
   function combine(a: number, b: number): number;
   function combine(a: string, b: string): string;
   function combine(a:number|string,b:number| string){
    if (typeof a === "number" && typeof b === "number") {
    return a + b; // addition numérique
  }
  if (typeof a === "string" && typeof b === "string") {
    return a + b; // concaténation
  }
} 
  //test
    console.log(combine(5,3));
    console.log(combine("is","lon"));

  

//ex6
 class Person{
  name:string;
  age:number;
  constructor(name:string,age:number){
    this.name=name;
    this.age=age;
  }
  greet():void{
    console.log(`Hello, I'm ${this.name},I'm ${this.age}`);
  }

 }
 class Student extends Person{
  school:string;
  constructor(name: string, age: number,school:string){
    super(name,age);
    this.school=school;
  }
  greet(): void {
    //override the parent method
    console.log(`Hello, I'm ${this.name},I'm ${this.age}, I study at ${this.school}`);
  }
 } 
 const s1 = new Student("Maha", 20, "FST");
s1.greet(); 

 //3
  abstract class Shape
  {
    abstract area():number;
  }

   
  // Implémentation d’un cercle
  class Circle extends Shape{
    radius:number; 
    constructor(radius: number) {
      super();
      this.radius = radius;
    }
    area():number{
        return Math.PI * this.radius * this.radius;
     }

   }
   // Implémentation d’un rectangle
  class Rectangle extends Shape {
    width: number;
    height: number;

  constructor(width: number, height: number) {
    super();
    this.width = width;
    this.height = height;
  }

  area(): number {
    return this.width * this.height;
  }
 }
 //4
    interface Drivable{
      drive():string;
    }
    class car implements Drivable{
      drive():string{
        return "the car is driving ";
      }

    }
    const car1=new car();
    console.log(car1.drive());
 

//ex7
   //1
   function identity <T>(value:T):T{
       return value;
   }
   const num = identity(42);        // type: number
   const str = identity("hello");   // type: string
      // type: boolean
   //2
   function getFirst<T>(arr:T[]):T | undefined{
    return arr[0];

   }
   const arr=[1,6,7];
   getFirst(arr);
  //3
     class Repository<T>{
      tab:T[];
      constructor (tab: T[]=[]){
        this.tab=tab;

      }
       add(a:T):void{
          this.tab.push(a);
       }
      remove(i:number):void{
          this.tab.splice(i,1);
      }
      getAll():T[]{
        return([...this.tab]);
      }
    }
  //4
    interface ApiResponce <T>{
      data:T;
      error?:string;
    }




