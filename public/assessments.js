// Each question stores its correct answer first, followed by distractors.
export const ass = {
    1: {
        drill: [
            ['Which keyword declares a variable that can be reassigned?', 'let', 'const', 'return'],
            ['What is the type of true?', 'Boolean', 'String', 'Number'],
            ['Which expression reads the first item of an array named items?', 'items[0]', 'items[1]', 'items.first'],
            ['How do you read the name property of student?', 'student.name', 'name.student', 'student()'],
            ['Which keyword sends a value back to a function caller?', 'return', 'const', 'throw']
        ],
        quiz: [
            ['What does JavaScript add to a web page?', 'Behavior', 'HTML structure', 'CSS selectors'],
            ['Which declaration prevents reassignment of its binding?', 'const', 'let', 'var'],
            ['What is the type of "42"?', 'String', 'Number', 'Boolean'],
            ['What value represents an intentional absence?', 'null', 'false', '0'],
            ['What does an object store as named entries?', 'Properties', 'Parameters', 'Indexes only'],
            ['Which built-in object represents dates and times?', 'Date', 'Math', 'Symbol'],
            ['What is the length of ["a", "b", "c"]?', '3', '2', '4'],
            ['Which array method adds an item to the end?', 'push()', 'pop()', 'shift()'],
            ['What is a named input in a function definition called?', 'Parameter', 'Property', 'Return value'],
            ['Which expression defines an arrow function?', 'x => x * 2', 'x = x * 2', 'x >= x * 2']
        ]
    },
    2: {
        drill: [
            ['What does a factory usually return?', 'A created object', 'A loop index', 'A CSS rule'],
            ['Where does a simple factory centralize creation choices?', 'In one creation function or method', 'In every caller', 'In the browser layout'],
            ['Which factory pattern creates related products as a family?', 'Abstract Factory', 'Simple Factory', 'Factory Method'],
            ['How can a factory hide per-object state?', 'Capture it in a closure', 'Attach it to window', 'Print it to the console'],
            ['What does a factory with caching reuse for a known key?', 'An existing object', 'The caller’s local variables', 'An HTML element in every case']
        ],
        quiz: [
            ['What concern does a factory separate from calling code?', 'Object creation', 'All error handling', 'User interface styling'],
            ['Which pattern lets subclasses choose the product to create?', 'Factory Method', 'Abstract Factory', 'Object Pool'],
            ['Why use Abstract Factory for a light or dark theme?', 'To create matching products for each theme', 'To store every product in one global variable', 'To eliminate every product interface'],
            ['What does a parameterized factory use to customize the result?', 'Arguments', 'CSS stylesheets', 'The caller’s name'],
            ['How does a closure keep factory-created state private?', 'Returned methods retain access to local variables', 'All properties become immutable', 'The state becomes static automatically'],
            ['What does a factory backed by an object pool do?', 'Acquire available objects for reuse', 'Create a separate database per request', 'Require every object to be public'],
            ['Why use dependency injection with factories?', 'To supply dependencies from outside', 'To require all callers to use globals', 'To eliminate constructor arguments'],
            ['How can a plugin factory support a new product type?', 'Register a new creator', 'Duplicate every existing product', 'Remove the product interface'],
            ['What does a factory with Strategy select?', 'An interchangeable behavior', 'A mandatory superclass for all callers', 'An HTML heading level'],
            ['When should callers share a common product interface?', 'When they use different products in the same way', 'When products need incompatible operations', 'When the factory never returns a product']
        ]
    },
    3: {
        drill: [
            ['When does a lazy Singleton create its instance?', 'On first use', 'At startup', 'On every call'],
            ['Which Singleton hides the shared instance in a function scope?', 'Closure Singleton', 'Object Literal Singleton', 'Static Property Singleton'],
            ['What does a module Singleton export?', 'One shared object', 'A fresh object per import', 'A separate class for each caller'],
            ['Which Strategy component executes the selected algorithm?', 'Context object', 'Database pool', 'Constructor guard'],
            ['What lets different strategies be called the same way?', 'A common interface', 'A shared global variable', 'An IIFE']
        ],
        quiz: [
            ['What is the primary purpose of a Singleton?', 'Provide one shared instance within its scope', 'Create a fresh object every time', 'Switch freely among algorithms'],
            ['What should repeated getInstance() calls return?', 'The same object reference', 'A fresh clone', 'A different class'],
            ['How can a private constructor-style Singleton guard construction in JavaScript?', 'Require a private token', 'Declare the class with let', 'Export the constructor twice'],
            ['When is an eager Singleton created?', 'During initialization', 'After the first lookup', 'On every request'],
            ['Which resource does this platform share through a database Singleton?', 'A PostgreSQL connection pool', 'One student’s session across all students', 'A separate pool per query'],
            ['What is the primary purpose of Strategy?', 'Encapsulate interchangeable algorithms', 'Enforce one algorithm instance', 'Centralize database connections'],
            ['Which example fits runtime selection of a strategy?', 'Choose a shipping calculation at checkout', 'Freeze a shipping address at startup', 'Rename each shipping function to a different interface'],
            ['How does Strategy support independent testing?', 'Each algorithm can be tested separately', 'Every test must use the full app', 'All strategies share mutable test data'],
            ['Which principle is supported by adding a strategy with minimal changes to the context?', 'Open/Closed Principle', 'Constructor privacy', 'Eager initialization'],
            ['How does Strategy favor composition?', 'The context delegates to a strategy it receives', 'Every behavior must be inherited', 'The context duplicates every algorithm']
        ]
    }
};

export function gradAss(quest, ans) {
    return quest.map(([, correct], idx) => ans[idx] === correct);
}

export const drillPassPercent = 50;

export function drillPassed(result) {
    return Boolean(result && result.total > 0 && result.score * 100 >= result.total * drillPassPercent);
}
