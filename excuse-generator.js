let who = ["El perro", "Mi abuela", "El cartero", "Un alien"];
let action = ["se comió", "rompió", "escondió", "tiró"];
let what = ["mi tarea", "mi móvil", "las llaves", "el ordenador"];
let when = ["hoy", "ayer", "esta mañana", "anoche"];

let randomWho = who[Math.floor(Math.random() * who.length)];
let randomAction = action[Math.floor(Math.random() * action.length)];
let randomWhat = what[Math.floor(Math.random() * what.length)];
let randomWhen = when[Math.floor(Math.random() * when.length)];

let excuse = randomWho + " " + randomAction + " " + randomWhat + " " + randomWhen + ".";

console.log(excuse);
