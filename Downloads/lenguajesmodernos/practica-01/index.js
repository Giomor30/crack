
console.log("Hola, Mundo!");

setTimeout(() => {
    console.log("Timeout");
}, 0);

Promise.resolve().then(() => {
    console.log("Promise");
});

console.log("Fin del script");

let i = 9; //cuando sabemos q cambia el valor
const m = "Gio" //cuando no cambia el valor 

const equipos = ['Mexico', 'usa', 'canada'];
console.log ('equipos =>', equipos);

equipos.for|Each(equipo => {
    console.log('equipo =>', equipo)
});