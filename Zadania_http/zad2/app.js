const http = require('http');

const server = http.createServer((req, res) => {

    if (req.url == '/') {
        res.end(`
            <h1>Poradnik pilkarski</h1>
            <a href="/ronaldo">Cristiano Ronaldo</a>
            <br><br>
            <a href="/donnarumma">Gianluigi Donnarumma</a>
        `);
    }
    else if (req.url == '/ronaldo') {
        res.end(`
            <h1>Cristiano Ronaldo</h1>
            <p>Ma mocne strzaly i dobrze gra glowa. Wykorzystuj go w ataku.</p>
            <a href="/">Wroc do poradnika</a>
        `);
    }
    else if (req.url == '/donnarumma') {
        res.end(`
            <h1>Gianluigi Donnarumma</h1>
            <p>Zapewnia stalowa obrone bramki. Ma dobry refleks i swietnie broni strzaly.</p>
            <a href="/">Wroc do poradnika</a>
        `);
    }
    else {
        res.end('Podana strona nie istnieje.');
    }

});

server.listen(3000, () => {
    console.log("Serwer działa na http://localhost:3000");
});