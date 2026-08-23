// object =  collection of related properties
// and/or methods
// can represent real world objects (people, product, places)
// object = {key:value, 
//            function()}

const person = {
    firstName: "Spongebob",
    lastName: "Squarepants",
    age: 30,
    isEmployed: true,
    // this is an expression
    sayHello: function(){console.log("Hi im Spongebob")},
    eat: function(){console.log("Im eating a krabby Patty")}
}

console.log(person.firstName); // will print Spongebob


