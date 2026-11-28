document.addEventListener("DOMContentLoaded", function () {

    const tabs =
        document.querySelectorAll(".tab-button");

    const less =
        document.querySelectorAll(".lesson");

    function showLess(topId) {

        less.forEach(function (unit) {
            unit.classList.remove("active");
        });

        tabs.forEach(function (tab) {
            tab.classList.remove("active");
        });

        const selLess =
            document.getElementById(topId);

        if (selLess) {
            selLess.classList.add("active");
        }

        tabs.forEach(function (tab) {

            if (
                tab.getAttribute("data-topic") === topId
            ) {
                tab.classList.add("active");
            }

        });

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    }

    tabs.forEach(function (tab) {

        tab.addEventListener(
            "click",

            function () {

                const topId =
                    tab.getAttribute("data-topic");

                showLess(topId);

            }
        );

    });

    const jsMsg =
        "Hello, JavaScript!";

    console.log(jsMsg);

    document.getElementById(
        "out-js"
    ).textContent =
        "Output:\n" +
        jsMsg;

    let stuName = "Mia";

    stuName = "Liam";

    document.getElementById(
        "out-let"
    ).textContent =
        "Output:\n" +
        stuName;

    const schoolName =
        "Bright Future School";

    document.getElementById(
        "out-const"
    ).textContent =
        "Output:\n" +
        schoolName;

    var classroom =
        "Room 204";

    classroom =
        "Room 205";

    document.getElementById(
        "out-var"
    ).textContent =
        "Output:\n" +
        classroom;

    const name =
        "Ana";

    document.getElementById(
        "out-string"
    ).textContent =
        "Output:\n" +
        "Value = " +
        name +
        "\ntypeof = " +
        typeof name;

    const pts =
        95;

    document.getElementById(
        "out-number"
    ).textContent =
        "Output:\n" +
        "Value = " +
        pts +
        "\ntypeof = " +
        typeof pts;

    const hugeNum =
        9007199254740993n;

    document.getElementById(
        "out-bigint"
    ).textContent =
        "Output:\n" +
        "Value = " +
        hugeNum +
        "\ntypeof = " +
        typeof hugeNum;

    const present =
        true;

    document.getElementById(
        "out-boolean"
    ).textContent =
        "Output:\n" +
        "Value = " +
        present +
        "\ntypeof = " +
        typeof present;

    let lockerNum;

    document.getElementById(
        "out-undefined"
    ).textContent =
        "Output:\n" +
        "Value = " +
        lockerNum +
        "\ntypeof = " +
        typeof lockerNum;

    const parkingSpace =
        null;

    document.getElementById(
        "out-null"
    ).textContent =
        "Output:\n" +
        "Value = " +
        parkingSpace +
        "\ntypeof = " +
        typeof parkingSpace +
        "\n\nNote: typeof null returns \"object\".";

    const stuId =
        Symbol("studentId");

    document.getElementById(
        "out-symbol"
    ).textContent =
        "Output:\n" +
        "typeof = " +
        typeof stuId;

    const subjects = [
        "Math",
        "Science"
    ];

    document.getElementById(
        "out-array"
    ).textContent =
        "Output:\n" +
        "Array.isArray(subjects) = " +
        Array.isArray(subjects) +
        "\nFirst subject = " +
        subjects[0];

    const stu = {
        name: "Kai"
    };

    document.getElementById(
        "out-object"
    ).textContent =
        "Output:\n" +
        "student.name = " +
        stu.name +
        "\ntypeof = " +
        typeof stu;

    const stuProf = {

        name: "Jordan",

        grade: 8,

        section: "Maple",

        introduce: function () {

            return (
                "Hi, I am " +
                this.name
            );

        }

    };

    document.getElementById(
        "out-object-example"
    ).textContent =
        "Output:\n" +
        "Name = " +
        stuProf.name +
        "\nGrade = " +
        stuProf.grade +
        "\nSection = " +
        stuProf.section +
        "\nMethod = " +
        stuProf.introduce();

    const book = {

        title:
            "Math Basics",

        pages:
            120

    };

    document.getElementById(
        "out-obj-literal"
    ).textContent =
        "Output:\n" +
        book.title;

    const colors = [
        "red",
        "blue",
        "green"
    ];

    document.getElementById(
        "out-obj-array"
    ).textContent =
        "Output:\n" +
        colors[1];

    const date =
        new Date(
            "2026-01-01"
        );

    document.getElementById(
        "out-obj-date"
    ).textContent =
        "Output:\n" +
        date.getFullYear();

    const biggestNum =
        Math.max(
            10,
            25,
            7
        );

    document.getElementById(
        "out-obj-math"
    ).textContent =
        "Output:\n" +
        biggestNum;

    const word =
        new String(
            "hello"
        );

    document.getElementById(
        "out-obj-string"
    ).textContent =
        "Output:\n" +
        word.toUpperCase();

    const numObj =
        new Number(
            42
        );

    document.getElementById(
        "out-obj-number"
    ).textContent =
        "Output:\n" +
        numObj.valueOf();

    function greetObj() {
        return "Hello";
    }

    document.getElementById(
        "out-obj-function"
    ).textContent =
        "Output:\n" +
        greetObj();

    const javascriptPatt =
        /javascript/i;

    const pattRes =
        javascriptPatt.test(
            "I like JavaScript"
        );

    document.getElementById(
        "out-obj-regexp"
    ).textContent =
        "Output:\n" +
        pattRes;

    const fruits = [
        "Apple",
        "Banana",
        "Mango"
    ];

    document.getElementById(
        "out-array-example"
    ).textContent =
        "Output:\n" +
        "fruits[0] = " +
        fruits[0] +
        "\nfruits[2] = " +
        fruits[2];

    const subjectsForMethods = [
        "Math",
        "Science",
        "English"
    ];

    subjectsForMethods.push(
        "Computer"
    );

    const afterPush =
        subjectsForMethods.join(
            ", "
        );

    subjectsForMethods.pop();

    const afterPop =
        subjectsForMethods.join(
            ", "
        );

    document.getElementById(
        "out-array-methods"
    ).textContent =
        "Output:\n" +
        "After push(): [" +
        afterPush +
        "]\n" +
        "After pop(): [" +
        afterPop +
        "]";

    const scores = [
        85,
        90,
        78
    ];

    document.getElementById(
        "out-arr-number"
    ).textContent =
        "Output:\n" +
        scores[1];

    const names = [
        "Ana",
        "Ben",
        "Cara"
    ];

    document.getElementById(
        "out-arr-string"
    ).textContent =
        "Output:\n" +
        names[2];

    const mixedData = [
        "Mia",
        14,
        true
    ];

    document.getElementById(
        "out-arr-mixed"
    ).textContent =
        "Output:\n[" +
        mixedData.join(
            ", "
        ) +
        "]";

    const seats = [

        [
            "A1",
            "A2"
        ],

        [
            "B1",
            "B2"
        ]

    ];

    document.getElementById(
        "out-arr-nested"
    ).textContent =
        "Output:\n" +
        seats[1][0];

    const students = [

        {
            name:
                "Lia",

            grade:
                8
        },

        {
            name:
                "Noah",

            grade:
                9
        }

    ];

    document.getElementById(
        "out-arr-objects"
    ).textContent =
        "Output:\n" +
        students[1].name;

    function greet(name) {

        return (
            "Hello, " +
            name
        );

    }

    const greetingRes =
        greet(
            "Mia"
        );

    document.getElementById(
        "out-parameter"
    ).textContent =
        "Output:\n" +
        greetingRes +
        "\n\nParameter: name" +
        "\nArgument: \"Mia\"";

    function square(nbr) {

        return (
            nbr *
            nbr
        );

    }

    document.getElementById(
        "out-single-param"
    ).textContent =
        "Output:\n" +
        square(5);

    function addThree(
        a,
        b,
        c
    ) {

        return (
            a +
            b +
            c
        );

    }

    document.getElementById(
        "out-multi-param"
    ).textContent =
        "Output:\n" +
        addThree(
            2,
            3,
            4
        );

    function tot(
        ...numbers
    ) {

        return numbers.reduce(

            function (
                sum,
                nbr
            ) {

                return (
                    sum +
                    nbr
                );

            },

            0

        );

    }

    document.getElementById(
        "out-rest"
    ).textContent =
        "Output:\n" +
        tot(
            10,
            20,
            30,
            40
        );

    function multiply(
        a,
        b
    ) {

        return (
            a *
            b
        );

    }

    document.getElementById(
        "out-return"
    ).textContent =
        "Output:\n" +
        multiply(
            6,
            7
        );

    function squareDeclaration(n) {

        return (
            n * n
        );

    }

    document.getElementById(
        "out-f-declaration"
    ).textContent =
        "Output:\n" +
        squareDeclaration(
            4
        );

    const doubleExpression =
        function (n) {

            return (
                n * 2
            );

        };

    document.getElementById(
        "out-f-expression"
    ).textContent =
        "Output:\n" +
        doubleExpression(
            6
        );

    const tripleArrow =
        (n) =>
            n * 3;

    document.getElementById(
        "out-f-arrow"
    ).textContent =
        "Output:\n" +
        tripleArrow(
            5
        );

    const anonymousRes =
        [1, 2, 3].map(

            function (nbr) {

                return (
                    nbr +
                    10
                );

            }

        );

    document.getElementById(
        "out-f-anonymous"
    ).textContent =
        "Output:\n[" +
        anonymousRes.join(
            ", "
        ) +
        "]";

    const callbackRes =
        [];

    [2, 4, 6].forEach(

        function (nbr) {

            callbackRes.push(
                nbr
            );

        }

    );

    document.getElementById(
        "out-f-callback"
    ).textContent =
        "Output:\n[" +
        callbackRes.join(
            ", "
        ) +
        "]";

    function welcome(
        name = "Student"
    ) {

        return (
            "Hello, " +
            name
        );

    }

    document.getElementById(
        "out-f-default"
    ).textContent =
        "Output:\n" +
        welcome();

    function sum(
        ...numbers
    ) {

        return numbers.reduce(

            function (
                tot,
                nbr
            ) {

                return (
                    tot +
                    nbr
                );

            },

            0

        );

    }

    document.getElementById(
        "out-f-rest"
    ).textContent =
        "Output:\n" +
        sum(
            1,
            2,
            3,
            4
        );

    function* cnt() {

        yield 1;
        yield 2;

    }

    const generatorVals =
        [...cnt()];

    document.getElementById(
        "out-f-generator"
    ).textContent =
        "Output:\n[" +
        generatorVals.join(
            ", "
        ) +
        "]";

    async function getMsg() {

        return (
            "Async result"
        );

    }

    const asyncRes =
        getMsg();

    document.getElementById(
        "out-f-async"
    ).textContent =
        "Output:\n" +
        "Returns a Promise = " +
        (
            asyncRes
            instanceof Promise
        );

    const calculator = {

        add(
            a,
            b
        ) {

            return (
                a +
                b
            );

        }

    };

    document.getElementById(
        "out-f-method"
    ).textContent =
        "Output:\n" +
        calculator.add(
            3,
            4
        );

    function Stu(name) {

        this.name =
            name;

    }

    const learner =
        new Stu(
            "Kai"
        );

    document.getElementById(
        "out-f-constructor"
    ).textContent =
        "Output:\n" +
        learner.name;

    function factorial(n) {

        if (
            n <= 1
        ) {
            return 1;
        }

        return (
            n *
            factorial(
                n - 1
            )
        );

    }

    document.getElementById(
        "out-f-recursive"
    ).textContent =
        "Output:\n" +
        factorial(
            5
        );

    const courseTops = [

        {
            title:
                "What is JavaScript?",

            category:
                "Introduction"
        },

        {
            title:
                "Variables",

            category:
                "Fundamentals",

            examples: [
                "let",
                "const",
                "var"
            ]
        },

        {
            title:
                "Datatypes",

            category:
                "Fundamentals",

            examples: [
                "String",
                "Number",
                "BigInt",
                "Boolean",
                "Undefined",
                "Null",
                "Symbol",
                "Array",
                "Object"
            ]
        },

        {
            title:
                "Types of Objects",

            examples: [
                "Object Literal",
                "Array",
                "Date",
                "Math",
                "String",
                "Number",
                "Function",
                "RegExp"
            ]
        },

        {
            title:
                "Types of Arrays",

            examples: [
                "Number Array",
                "String Array",
                "Mixed Array",
                "Nested Array",
                "Array of Objects"
            ]
        },

        {
            title:
                "Functions",

            examples: [
                "Parameters",
                "Arguments",
                "Return Values"
            ]
        },

        {
            title:
                "Types of Functions",

            examples: [
                "Function Declaration",
                "Function Expression",
                "Arrow Function",
                "Anonymous Function",
                "Callback Function",
                "Default Parameter",
                "Rest Parameter",
                "Generator Function",
                "Async Function",
                "Object Method",
                "Constructor Function",
                "Recursive Function"
            ]
        }

    ];

    console.log(
        "JavaScript Basic Course loaded successfully."
    );

    console.log(
        "Number of major course groups:",
        courseTops.length
    );

});