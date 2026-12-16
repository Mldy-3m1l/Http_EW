const http = require('http');
const fs = require('fs');

const server = http.createServer((req, res) => {

    const id = req.url.split('/')[2];

    const strony = JSON.parse(fs.readFileSync('strony.json'));

    if (strony[id]) {

        res.setHeader('Content-Type', 'text/html; charset=utf-8');
        res.end(`
            <h1>${strony[id].tytul}</h1>
            <p>${strony[id].tresc}</p>
            <a href="/">Powrot</a>
        `);

    }
    else {

        res.setHeader('Content-Type', 'text/html; charset=utf-8');
        res.end(`
            <h1>Informacje o klubie</h1>
            <a href="/strona/1">Stadion</a>
            <br>
            <a href="/strona/2">Historia klubu</a>
            <br>
            <a href="/strona/3">Osiągnięcia</a>
        `);

    }

});

server.listen(3000, () => {
    console.log("Serwer działa na http://localhost:3000");
});