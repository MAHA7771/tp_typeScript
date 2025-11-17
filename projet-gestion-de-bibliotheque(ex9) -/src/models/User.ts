import { Person } from "./Person";

export class User extends Person {
  role: "user";
  constructor(id:number,name:string,role:"user"){
    super(id,name);
    this.role=role;
  }
}
