export const pattTops = [
    {
        id: 'patterns-singleton',
        title: 'Singleton Pattern',
        definition: 'A Singleton gives callers access to one shared instance within a defined scope. This platform uses a module Singleton to share one PostgreSQL connection pool per server process.',
        analogy: 'Think of a classroom with one attendance book. Every teacher writes in the same book, so they all see the same attendance record.',
        code: `class AttendanceBook {
    static #book;
    students = new Set();

    static {
        this.#book = new AttendanceBook();
    }

    constructor() {
        if (AttendanceBook.#book) throw new Error('Use getInstance()');
    }

    static getInstance() {
        return AttendanceBook.#book;
    }
}

const first = AttendanceBook.getInstance();
const second = AttendanceBook.getInstance();
first.students.add('Mia');

return {
    sameBook: first === second,
    miaIsPresent: second.students.has('Mia')
};`
    },
    {
        id: 'patterns-strategy',
        title: 'Strategy Pattern',
        definition: 'The Strategy Pattern is a behavioral design pattern that allows you to define multiple algorithms, encapsulate them separately, and switch between them without changing the code that uses them.',
        analogy: 'At checkout, you can choose standard or express shipping. The order stays the same, and checkout uses the selected shipping method to calculate the cost.',
        code: `const standard = weight => 40 + weight * 5;
const express = weight => 80 + weight * 10;

function shippingCost(weight, strategy) {
    return strategy(weight);
}

return {
    standard: shippingCost(2, standard),
    express: shippingCost(2, express)
};`
    }
];

export const sings = [
    [
        "Class Singleton",
        "A class manages one shared instance through a static member. Callers use the class to retrieve that instance.",
        "A school issues one master attendance book. Every teacher uses it.",
        "class Register {\n  static #shared;\n  static open() {\n    return this.#shared ??= new Register();\n  }\n}\nreturn Register.open() === Register.open();"
    ],
    [
        "Static Property Singleton",
        "A static property stores the shared object on the class itself. Any caller that reads the property gets the same reference.",
        "A noticeboard has one designated slot for the current room schedule.",
        "class School {}\nSchool.schedule = { room: 'Lab A' };\nconst morning = School.schedule;\nconst afternoon = School.schedule;\nreturn morning === afternoon;"
    ],
    [
        "Private Constructor-style Singleton",
        "JavaScript can simulate a private constructor by requiring a token that only the creation code can access.",
        "Only the key holder can open the equipment cabinet and issue the shared kit.",
        "const key = Symbol();\nclass Kit {\n  constructor(token) {\n    if (token !== key) throw new Error('Use Kit.shared');\n  }\n  static shared = new Kit(key);\n}\ntry { new Kit(); } catch (error) {\n  return [error.message, Kit.shared === Kit.shared];\n}"
    ],
    [
        "Static Method Singleton",
        "A static getInstance() method retrieves the shared instance without requiring the caller to create an object first.",
        "A receptionist directs every visitor to the same information desk.",
        "class HelpDesk {\n  static #desk = new HelpDesk();\n  static getInstance() {\n    return this.#desk;\n  }\n}\nreturn HelpDesk.getInstance() === HelpDesk.getInstance();"
    ],
    [
        "Closure Singleton",
        "A closure keeps the shared instance in a function's private scope and exposes an accessor for it.",
        "A librarian keeps the master catalog in a locked drawer and hands out access through the counter.",
        "function makeCatalogAccess() {\n  const catalog = new Map();\n  return () => catalog;\n}\nconst getCatalog = makeCatalogAccess();\ngetCatalog().set('JS', 'Shelf A');\nreturn getCatalog().get('JS');"
    ],
    [
        "Module Singleton",
        "A module creates and exports a shared object. Imports of the same module in the same environment receive that object.",
        "Two school offices read the same published calendar instead of making separate calendars.",
        "const calendarUrl = 'data:text/javascript,' +\n  encodeURIComponent('export const calendar = { term: 1 };');\nconst first = await import(calendarUrl);\nconst second = await import(calendarUrl);\nreturn first.calendar === second.calendar;"
    ],
    [
        "IIFE Singleton",
        "An Immediately Invoked Function Expression runs once during setup and returns the object that the rest of the code shares.",
        "A ticket machine is set up once at opening, then everyone uses that machine.",
        "const tickets = (() => {\n  let number = 0;\n  return { next: () => ++number };\n})();\nreturn [tickets.next(), tickets.next()];"
    ],
    [
        "Object Literal Singleton",
        "An object literal creates one object directly. Code that uses the same variable or imports its reference shares that object.",
        "A team places one checklist on the wall for everyone to update.",
        "const checklist = { done: [] };\nconst teamList = checklist;\nteamList.done.push('Set up the room');\nreturn checklist.done;"
    ],
    [
        "Factory Singleton",
        "A factory function returns an existing object each time it is called. It can still hide how the instance was created.",
        "A help counter always hands staff the same inventory clipboard.",
        "const inventory = { pencils: 12 };\nfunction getInventory() {\n  return inventory;\n}\ngetInventory().pencils--;\nreturn getInventory().pencils;"
    ],
    [
        "Lazy Singleton",
        "A lazy Singleton initializes its instance on the first request and reuses it on later requests.",
        "A projector stays packed until the first class asks to use it.",
        "let projector;\nfunction getProjector() {\n  return projector ??= { ready: true };\n}\nconst before = projector;\nreturn { startedEmpty: before === undefined, same: getProjector() === getProjector() };"
    ],
    [
        "Eager Singleton",
        "An eager Singleton creates its shared instance during startup or module initialization, before any caller requests it.",
        "A school opens its reception desk before students arrive.",
        "const reception = { open: true };\nfunction getReception() {\n  return reception;\n}\nreturn { openAtStartup: reception.open, same: reception === getReception() };"
    ],
    [
        "Database Singleton",
        "One shared database connection manager coordinates database access. It can manage a pool containing several connections.",
        "A dispatch desk assigns available vehicles from one shared fleet.",
        "// A small stand-in for a database connection pool.\nconst dbPool = {\n  jobs: [],\n  query(sql) { this.jobs.push(sql); }\n};\nconst getPool = () => dbPool;\ngetPool().query('SELECT 1');\ngetPool().query('SELECT 2');\nreturn getPool().jobs;"
    ],
    [
        "Logger Singleton",
        "One shared logging service collects messages from multiple parts of an application.",
        "Every instructor writes announcements in the same class logbook.",
        "const logger = {\n  entries: [],\n  log(message) { this.entries.push(message); }\n};\nlogger.log('Class started');\nlogger.log('Attendance saved');\nreturn logger.entries;"
    ],
    [
        "Configuration Singleton",
        "One shared configuration object gives different parts of the application a common source for settings.",
        "Every classroom follows the bell schedule issued by the school office.",
        "const config = Object.freeze({ start: '08:00', room: 'Lab A' });\nfunction printSchedule() {\n  return config.start + ' in ' + config.room;\n}\nreturn printSchedule();"
    ],
    [
        "Cache Singleton",
        "One shared cache stores reusable results so different callers can retrieve previously computed or fetched values.",
        "A cafeteria keeps frequently used ingredients on one shared prep shelf.",
        "const cache = new Map();\nfunction getMenu() {\n  if (!cache.has('today')) cache.set('today', ['Rice', 'Soup']);\n  return cache.get('today');\n}\nreturn getMenu() === getMenu();"
    ],
    [
        "Authentication Singleton",
        "One shared service coordinates authentication state within a browser or application scope.",
        "A reception desk has one register showing who has checked into the building.",
        "// Demo state for one browser, without checking any credentials.\nconst auth = { user: null };\nfunction updateHeader() {\n  return auth.user ? 'Hi, ' + auth.user : 'Sign in';\n}\nauth.user = 'Mia';\nreturn updateHeader();"
    ],
    [
        "Session Singleton",
        "One shared manager creates or reads sessions while keeping each user's session separate.",
        "A hotel front desk manages many guests' room keys from one counter.",
        "const sessions = new Map();\nconst manager = { save(id, name) { sessions.set(id, name); },\n  read(id) { return sessions.get(id); }\n};\nmanager.save('session-1', 'Mia');\nmanager.save('session-2', 'Leo');\nreturn [manager.read('session-1'), manager.read('session-2')];"
    ],
    [
        "API Client Singleton",
        "One shared client handles communication with an API so callers can reuse the same endpoint and request settings.",
        "A campus mailroom handles requests to the same outside courier for multiple departments.",
        "// Builds request URLs without sending a network request.\nconst client = { base: 'https://example.com',\n  url(path) { return this.base + path; }\n};\nreturn [client.url('/courses'), client.url('/grades')];"
    ],
    [
        "Event Manager Singleton",
        "One shared event manager lets publishers send events and subscribers receive them through a common interface.",
        "One school loudspeaker delivers the same announcement to every subscribed classroom.",
        "const bus = new EventTarget();\nconst heard = [];\nbus.addEventListener('bell', () => heard.push('Room A'));\nbus.addEventListener('bell', () => heard.push('Room B'));\nbus.dispatchEvent(new Event('bell'));\nreturn heard;"
    ],
    [
        "State Manager Singleton",
        "One shared state manager coordinates reads and updates to application state so different parts of the app see the same values.",
        "Players and spectators look at the same scoreboard to see the current score.",
        "const state = { points: 0 };\nfunction addPoint() { state.points++; }\nfunction readScore() { return state.points; }\naddPoint();\naddPoint();\nreturn readScore();"
    ]
];

export const stratChara = [
    [
        "Interchangeable Algorithms",
        "Each algorithm accepts the same kind of input and produces the same kind of result, so the caller can swap one for another.",
        "A commuter compares the cost of taking a bus or a taxi for the same trip."
    ],
    [
        "Encapsulation",
        "Each strategy keeps its calculation or decision rules inside its own function or object.",
        "A bakery gives customers one ordering process while each baker follows a separate recipe."
    ],
    [
        "Flexibility",
        "A program can choose different behavior for different situations through the strategy it supplies.",
        "A thermostat selects a different heating schedule for weekdays and weekends."
    ],
    [
        "Reusability",
        "More than one part of the application can call the same strategy.",
        "The same student discount rule works at the bookstore and at its online checkout."
    ],
    [
        "Maintainability",
        "A strategy's rules can be updated in one place, with fewer changes elsewhere.",
        "A restaurant updates its delivery fee on the rate card without redesigning the order form."
    ],
    [
        "Separation of Concerns",
        "The caller manages the task, and the strategy handles the algorithm used for that task.",
        "A front desk records a parcel while the courier decides how to route it."
    ],
    [
        "Polymorphism",
        "The same call can run different behavior depending on the strategy passed in.",
        "Pressing Start on a washing machine runs the selected wash cycle."
    ],
    [
        "Open/Closed Principle",
        "The context can accept new strategies while its existing execution code stays the same.",
        "A shop adds a new payment option at checkout while keeping the order form the same."
    ],
    [
        "Reduced Conditional Statements",
        "Separate algorithms can replace a long chain of conditionals inside the context. Some selection logic may still remain.",
        "A library uses a different set of borrowing rules for students and staff instead of mixing every rule into one checklist."
    ],
    [
        "Runtime Selection",
        "The application chooses the strategy while it is running, often from user input or current conditions.",
        "A shopper chooses pickup or delivery after reviewing the order."
    ],
    [
        "Code Modularity",
        "Strategies can live in separate functions, objects, or modules with clear inputs and outputs.",
        "A school keeps separate instructions for fire drills and earthquake drills."
    ],
    [
        "Testability",
        "An individual strategy can be exercised with test inputs independently of the larger workflow.",
        "A cashier checks a coupon calculation before running a full checkout."
    ],
    [
        "Loose Coupling",
        "The context relies on the strategy's contract, so it needs little knowledge of the strategy's internals.",
        "A printer can accept print jobs from different apps as long as they use a format it understands."
    ],
    [
        "Common Interface",
        "Strategies agree on the shape of the call, such as a function that takes a weight and returns a shipping price.",
        "Different courier quote forms all ask for package weight and return a price."
    ],
    [
        "Dynamic Behavior",
        "The result or behavior can change when the context receives a different strategy for the next operation.",
        "A navigation app gives different directions when a traveler switches from driving to walking."
    ],
    [
        "Composition Over Inheritance",
        "The context receives or holds a strategy and delegates work to it through composition.",
        "A cook uses a different attachment on the same mixer to handle a different job."
    ],
    [
        "Algorithm Isolation",
        "The rules of one strategy can be changed without editing the other strategies.",
        "A hotel updates its weekday price formula while its weekend price formula stays the same."
    ],
    [
        "Extensibility",
        "Additional strategies can be supplied when new use cases arise.",
        "A delivery service adds a bicycle option when it expands into a city center."
    ],
    [
        "Context Object",
        "The context stores or receives the selected strategy and calls it at the right point in the workflow.",
        "A checkout desk asks for a payment method, then passes the total to the chosen method."
    ],
    [
        "Improved Readability",
        "Short, clearly named strategies make it easier to identify which rules apply to each case.",
        "Separate recipe cards are easier to read than one card with instructions for five dishes interleaved."
    ]
];

export const stratApp = [
    'Payment systems', 'Sorting algorithms', 'Discount calculations',
    'Shipping methods', 'Authentication systems', 'Notification systems'
];
