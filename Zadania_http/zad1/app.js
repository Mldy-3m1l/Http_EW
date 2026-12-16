const http = require('http');
const fs = require('fs');
const url = require('url');

const server = http.createServer((req, res) => {

    const link = url.parse(req.url, true);
    const kategoria = link.query.kategoria;

    const pilkarze = JSON.parse(fs.readFileSync('produkty.json'));

    if (kategoria == 'napastnicy') {
        res.end(`
            <h1>Napastnicy</h1>
                        <a href="/">Powrot</a>
            <p>${pilkarze.napastnicy.toString()}</p>
        `);
    }
    else if (kategoria == 'bramkarze') {
        res.end(`
            <h1>Bramkarze</h1>
                        <a href="/">Powrot</a>
            <p>${pilkarze.bramkarze.toString()}</p>
        `);
    }
    else {
        res.end(`
            <h1>Wybierz pilkarzy</h1>
            <a href="/?kategoria=napastnicy">Napastnicy</a>
            <br>
            <a href="/?kategoria=bramkarze">Bramkarze</a>
        `);
    }

});

server.listen(3000, () => {
    console.log("Serwer działa na http://localhost:3000");
});