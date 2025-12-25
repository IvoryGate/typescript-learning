const name: string = '风驻云不归';
export const age = 18;
console.log(name);
console.log(age);

const flag:boolean = true;
const nil: null = null;
const undef: undefined = undefined;
const sym1: Symbol = Symbol("a");

const date: Date = new Date();
const arr1: Array<number> = [1,2];
const arr2: number[] = [1,2];
const reg: RegExp = /1/gi;

// 类型的别名

type Id = string;

const id: Id = "1";

const id2: Id = "xxxx-6666";

// 类型的联合

type Key = string | number;

type GlobalKey = string | number | symbol | boolean;

//面向协议的定义

type NameProtocal = {
    name: string;
};

type AgeProtocal = {
    age: number;
};

type User = NameProtocal & AgeProtocal;

const user: User = {
    name: "风驻云不归",
    age: 18
}

// 性别： man , woman

type Gender = 'man' | 'woman';

/*
class Student {
    name: string,
    age: number;
    gender: Gender;

    constructor(name: string, age: number, gender: Gender){
        this.name = name;
        this.age = age;
        this.gender = gender;
    }
}
*/

interface IStudent {
    name: string,
    age: number;
    gender?: Gender;

    sayHi(): string;
}

class Student implements IStudent {
    name: string;
    age: number;
    gender: Gender;

    constructor(
        name: string, 
        age: number, 
        gender: Gender){
        this.name = name;
        this.age = age;
        this.gender = gender;
    }

    sayHi(): string {
        return `Hi, I am ${this.name}`;
    }
}