// 3.1
const greet = (name) => {
    name = name || "Guest";
    let msg =  `Hi ${name} welcome back`;
    return msg;
}

console.log(greet());
console.log(greet("Thanasoonton"));

// 3.2
const buildSettings = (opts = {}) => {
    const {fontSize = 16} = opts;
    let theme = opts?.theme ?? "light";
    let plugins = new Array(...(opts?.plugins ?? []), "core");

    return {theme, fontSize, plugins};
}

console.log(buildSettings());
console.log(buildSettings({theme: "dark", plugins: ["md"]}));
