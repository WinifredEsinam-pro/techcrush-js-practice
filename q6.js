let myProfile = {
    name: "Winifred Esinam Kokosu",
    age: 19,
    country: "Ghana",
    hobby: "watching movies",
    occupation: "student"
}

function displayProfile(person){
    return "My name is " + person.name + ", I am " + person.age + " years old, I am from " + person.country + ", I enjoy " + person.hobby + " and I am a " + person.occupation + "."
}

console.log(displayProfile(myProfile))