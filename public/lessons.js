export const less = [
  {
    "id": "basic-01",
    "chapter": 1,
    "title": "What is JavaScript?",
    "definition": "JavaScript is a programming language that adds behavior to websites.",
    "analogy": "HTML is a school building, CSS decorates it, and JavaScript rings its bell.",
    "code": "const msg = \"Hello, JavaScript!\";\nreturn msg;"
  },
  {
    "id": "basic-02",
    "chapter": 1,
    "title": "Variables",
    "definition": "Variables store values. let can be reassigned, const cannot be reassigned, and var is an older declaration form.",
    "analogy": "A variable is a labeled school locker containing a value.",
    "code": "let stu = \"Mia\";\nstu = \"Liam\";\nconst school = \"Bright Future\";\nvar room = 204;\nreturn `${stu} — ${school}, Room ${room}`;"
  },
  {
    "id": "basic-03",
    "chapter": 1,
    "title": "Datatypes",
    "definition": "JavaScript has String, Number, BigInt, Boolean, Undefined, Null, Symbol, Object and Array values (arrays are objects).",
    "analogy": "A school record stores a name, score, attendance flag, and list of subjects.",
    "code": "const vals = [\"Ana\", 95, 9007199254740993n, true, undefined, null, Symbol(\"id\"), [\"Math\"], {grade:8}];\nreturn vals.map(v => Array.isArray(v) ? \"array\" : v === null ? \"null\" : typeof v).join(\", \");"
  },
  {
    "id": "basic-04",
    "chapter": 1,
    "title": "Objects",
    "definition": "Objects group related properties and methods.",
    "analogy": "A student profile holds name, grade, and an introduction action.",
    "code": "const stu = {name:\"Jordan\", grade:8, introduce(){return `Hi, I am ${this.name}`;}};\nreturn stu.introduce();"
  },
  {
    "id": "basic-05",
    "chapter": 1,
    "title": "Types of Objects",
    "definition": "Common built-ins include Object literals, Array, Date, Math, String, Number, Function and RegExp.",
    "analogy": "A school has record cards, class lists, calendars, calculators, and text-search tools.",
    "code": "const book = {title:\"Math\"};\nconst lst = [\"red\",\"blue\"];\nconst year = new Date(\"2026-01-01\").getUTCFullYear();\nconst upper = new String(\"hello\").toUpperCase();\nconst num = new Number(42).valueOf();\nconst fn = () => \"Hi\";\nreturn [book.title,lst[1],year,Math.max(3,9),upper,num,fn(),/java/i.test(\"JavaScript\")].join(\" | \");"
  },
  {
    "id": "basic-06",
    "chapter": 1,
    "title": "Arrays",
    "definition": "Arrays store ordered values starting at index 0. push adds to the end; pop removes the last item.",
    "analogy": "An array is a row of numbered lockers.",
    "code": "const fruits = [\"Apple\",\"Banana\"];\nfruits.push(\"Mango\");\nconst last = fruits.pop();\nreturn `${fruits[0]}, ${fruits[1]} (removed ${last})`;"
  },
  {
    "id": "basic-07",
    "chapter": 1,
    "title": "Types of Arrays",
    "definition": "Common teaching examples include number, string, mixed, nested arrays, and arrays of objects. These are structures, not separate JavaScript datatypes.",
    "analogy": "Scores, names, mixed records, seating rows, and student profiles are different list structures.",
    "code": "const scores=[85,90]; const names=[\"Ana\",\"Ben\"]; const mixed=[\"Mia\",14,true]; const seats=[[\"A1\",\"A2\"],[\"B1\",\"B2\"]]; const students=[{name:\"Lia\"}];\nreturn `${scores[1]} | ${names[0]} | ${mixed[2]} | ${seats[1][0]} | ${students[0].name}`;"
  },
  {
    "id": "basic-08",
    "chapter": 1,
    "title": "Functions, Parameters & Arguments",
    "definition": "Functions are reusable blocks of code. Parameters are placeholders; arguments are values passed when calling. return sends back a result.",
    "analogy": "A recipe has spaces for ingredients (parameters); the actual ingredients are arguments.",
    "code": "function greet(name){return `Hello, ${name}`;}\nfunction add(a,b){return a+b;}\nfunction tot(...scores){return scores.reduce((a,b)=>a+b,0);}\nreturn `${greet(\"Mia\")} | ${add(2,3)} | ${tot(10,20,30)}`;"
  },
  {
    "id": "basic-09",
    "chapter": 1,
    "title": "Types of Functions",
    "definition": "Function declarations, expressions, arrow functions, anonymous callbacks, default/rest parameters, generators, async functions, methods, constructors and recursion are useful forms. Higher-order functions and IIFEs are intentionally excluded from this course.",
    "analogy": "Different school tasks need different instructions: a reusable rule, a short calculation, or a step-by-step generator.",
    "code": "function square(n){return n*n;}\nconst double = function(n){return n*2;};\nconst triple = n=>n*3;\nconst vals=[1,2].map(function(n){return n+1;});\nfunction greet(name=\"Student\"){return name;}\nfunction sum(...n){return n.reduce((a,b)=>a+b,0);}\nfunction* cnt(){yield 1;yield 2;}\nasync function msg(){return \"ready\";}\nconst calculator={add(a,b){return a+b;}};\nfunction Stu(name){this.name=name;}\nfunction factorial(n){return n<=1?1:n*factorial(n-1);}\nreturn [square(4),double(3),triple(2),vals.join(\"/\"),greet(),sum(1,2,3),[...cnt()].join(\"/\"),calculator.add(2,3),new Stu(\"Kai\").name,factorial(4),msg() instanceof Promise].join(\" | \");"
  },
  {
    "id": "factory-01",
    "chapter": 2,
    "title": "Simple Factory",
    "definition": "A single function chooses and creates an object.",
    "analogy": "A school office gives a pencil or pen based on what you request.",
    "code": "function createTool(type){return type===\"pen\"?{type,write:()=>\"Ink\"}:{type:\"pencil\",write:()=>\"Graphite\"};}\nreturn createTool(\"pen\").write();"
  },
  {
    "id": "factory-02",
    "chapter": 2,
    "title": "Factory Method",
    "definition": "A base creator defines a creation method that specialized creators override.",
    "analogy": "Different school departments choose the type of certificate they issue.",
    "code": "class Creator{create(){throw Error(\"Override create\");} issue(){return this.create().label;}}\nclass AwardCreator extends Creator{create(){return {label:\"Merit certificate\"};}}\nreturn new AwardCreator().issue();"
  },
  {
    "id": "factory-03",
    "chapter": 2,
    "title": "Abstract Factory",
    "definition": "A factory creates a related family of objects without specifying concrete classes.",
    "analogy": "A school uniform supplier provides matching shirts and trousers for one grade.",
    "code": "const uniformFactories={junior:{shirt:()=>\"Blue shirt\",pants:()=>\"Blue pants\"},senior:{shirt:()=>\"White shirt\",pants:()=>\"Black pants\"}};\nconst fact=uniformFactories.junior;\nreturn `${fact.shirt()} + ${fact.pants()}`;"
  },
  {
    "id": "factory-04",
    "chapter": 2,
    "title": "Static Factory",
    "definition": "A static class method creates instances without needing an existing instance.",
    "analogy": "The school office uses a single official method to issue new ID cards.",
    "code": "class IDCard{constructor(name){this.name=name;} static issue(name){return new IDCard(name);}}\nreturn IDCard.issue(\"Ana\").name;"
  },
  {
    "id": "factory-05",
    "chapter": 2,
    "title": "Function Factory",
    "definition": "A function returns a new object, often with methods and private state.",
    "analogy": "A lunch counter assembles a fresh lunch box for each student.",
    "code": "function makeLunch(food){return {food,describe(){return `Lunch: ${food}`;}};}\nreturn makeLunch(\"Rice\").describe();"
  },
  {
    "id": "factory-06",
    "chapter": 2,
    "title": "Class-Based Factory",
    "definition": "A factory implemented as a class creates objects through its methods.",
    "analogy": "A dedicated equipment room staff member issues supplies.",
    "code": "class SupplyFact{create(type){return {type,ready:true};}}\nreturn new SupplyFact().create(\"notebook\").type;"
  },
  {
    "id": "factory-07",
    "chapter": 2,
    "title": "Constructor Factory",
    "definition": "A factory uses constructor functions with new to produce instances.",
    "analogy": "A registration template produces a new student card each time.",
    "code": "function Stu(name){this.name=name;}\nfunction makeStu(name){return new Stu(name);}\nreturn makeStu(\"Kai\").name;"
  },
  {
    "id": "factory-08",
    "chapter": 2,
    "title": "Factory Function with switch",
    "definition": "A switch statement selects which object to create.",
    "analogy": "A vending machine selects a snack using a numbered option.",
    "code": "function snack(type){switch(type){case \"fruit\":return {name:\"Apple\"};case \"drink\":return {name:\"Water\"};default:return {name:\"Unknown\"};}}\nreturn snack(\"fruit\").name;"
  },
  {
    "id": "factory-09",
    "chapter": 2,
    "title": "Factory Function with if/else",
    "definition": "Conditional branches select the created object.",
    "analogy": "A teacher gives a different worksheet depending on grade level.",
    "code": "function worksheet(grade){if(grade<=6)return {level:\"Elementary\"};else if(grade<=10)return {level:\"Junior\"};else return {level:\"Senior\"};}\nreturn worksheet(8).level;"
  },
  {
    "id": "factory-10",
    "chapter": 2,
    "title": "Factory with Object Mapping",
    "definition": "A key-to-function object maps names to constructors.",
    "analogy": "A labeled supply shelf directs each request to the correct box.",
    "code": "const makers={pen:()=>({name:\"Pen\"}),eraser:()=>({name:\"Eraser\"})};\nreturn makers.eraser().name;"
  },
  {
    "id": "factory-11",
    "chapter": 2,
    "title": "Factory with Dictionary/Lookup Table",
    "definition": "A lookup table stores creation rules indexed by a key.",
    "analogy": "A school directory links room numbers to the appropriate service.",
    "code": "const lookup=new Map([[\"library\",()=>({room:\"Room 1\"})],[\"lab\",()=>({room:\"Room 2\"})]]);\nreturn lookup.get(\"lab\")().room;"
  },
  {
    "id": "factory-12",
    "chapter": 2,
    "title": "Factory with Registration",
    "definition": "New creators can be registered at runtime without editing the factory.",
    "analogy": "Clubs sign up with the school office and become available in a directory.",
    "code": "const registry=new Map();\nfunction register(name,creator){registry.set(name,creator);}\nregister(\"chess\",()=>({club:\"Chess Club\"}));\nreturn registry.get(\"chess\")().club;"
  },
  {
    "id": "factory-13",
    "chapter": 2,
    "title": "Factory with Dependency Injection",
    "definition": "Dependencies are passed into a factory rather than created internally.",
    "analogy": "A teacher receives an existing projector instead of purchasing one for each class.",
    "code": "function makeTeacher(projector){return {present:()=>projector.show(\"Lesson\")};}\nconst projector={show:str=>`Showing ${str}`};\nreturn makeTeacher(projector).present();"
  },
  {
    "id": "factory-14",
    "chapter": 2,
    "title": "Factory with Configuration",
    "definition": "Settings control what kind of object a factory creates.",
    "analogy": "A school form chooses the color and size of an ID card.",
    "code": "function createBadge(config){return {label:config.label,color:config.color??\"blue\"};}\nconst badge=createBadge({label:\"Visitor\",color:\"green\"});\nreturn `${badge.label}: ${badge.color}`;"
  },
  {
    "id": "factory-15",
    "chapter": 2,
    "title": "Factory with Prototype",
    "definition": "Objects are created from or share a prototype containing common behavior.",
    "analogy": "Students share the same school handbook rules without copying the rules onto each ID.",
    "code": "const prototype={greet(){return `Hi, ${this.name}`;}};\nfunction makeStu(name){return Object.assign(Object.create(prototype),{name});}\nreturn makeStu(\"Lia\").greet();"
  },
  {
    "id": "factory-16",
    "chapter": 2,
    "title": "Factory with Builder Pattern",
    "definition": "A builder assembles a complex object step by step.",
    "analogy": "A student customizes a meal by choosing the main dish and drink.",
    "code": "class MealBuilder{constructor(){this.meal={};} main(food){this.meal.main=food;return this;} drink(val){this.meal.drink=val;return this;} build(){return {...this.meal};}}\nconst meal=new MealBuilder().main(\"Rice\").drink(\"Water\").build();\nreturn `${meal.main} + ${meal.drink}`;"
  },
  {
    "id": "factory-17",
    "chapter": 2,
    "title": "Factory with Singleton",
    "definition": "A factory returns the same shared instance each time.",
    "analogy": "All classrooms consult one shared school announcement board.",
    "code": "const getBoard=(()=>{let board;return ()=>board??(board={message:\"Assembly at 8\"});})();\nreturn getBoard()===getBoard();"
  },
  {
    "id": "factory-18",
    "chapter": 2,
    "title": "Factory with Strategy Pattern",
    "definition": "The factory selects interchangeable behavior strategies.",
    "analogy": "A student can calculate a grade using different scoring rules.",
    "code": "const strategies={sum:(a,b)=>a+b,max:(a,b)=>Math.max(a,b)};\nfunction makeCalculator(mode){return {calculate:(a,b)=>strategies[mode](a,b)};}\nreturn makeCalculator(\"max\").calculate(8,12);"
  },
  {
    "id": "factory-19",
    "chapter": 2,
    "title": "Factory with Dependency Injection Container",
    "definition": "A container registers and resolves dependencies for created objects.",
    "analogy": "The school supply office keeps a directory of services teachers can request.",
    "code": "class Container{constructor(){this.services=new Map();} register(k,f){this.services.set(k,f);} resolve(k){return this.services.get(k)(this);}}\nconst c=new Container();c.register(\"printer\",()=>({print:s=>`Printed ${s}`}));c.register(\"report\",c=>({run:()=>c.resolve(\"printer\").print(\"grades\")}));\nreturn c.resolve(\"report\").run();"
  },
  {
    "id": "factory-20",
    "chapter": 2,
    "title": "Factory with Plugin Architecture",
    "definition": "Plugins register new creators to extend an application without modifying its core.",
    "analogy": "New school clubs join the activities portal through registration.",
    "code": "const plugins=new Map();\nfunction install(plugin){plugins.set(plugin.id,plugin.create);}\ninstall({id:\"robotics\",create:()=>({name:\"Robotics Club\"})});\nreturn plugins.get(\"robotics\")().name;"
  }
];
