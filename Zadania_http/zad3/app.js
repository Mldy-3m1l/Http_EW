const http = require('http');
const fs = require('fs');
const querystring = require('querystring');

const server = http.createServer((req, res) => {

    res.setHeader('Content-Type', 'text/html; charset=utf-8');

    if (req.url == '/' && req.method == 'GET') {

        res.end(`
            <h1>Rejestracja</h1>

            <form action="/rejestracja" method="POST">

                Imie:
                <input type="text" name="imie">
                <br><br>

                Wiek:
                <input type="number" name="wiek">
                <br><br>

                Haslo:
                <input type="password" name="haslo">
                <br><br>

                <button type="submit">Zarejestruj</button>

            </form>
        `);

    }

    else if (req.url == '/rejestracja' && req.method == 'POST') {

        let formularz = '';

        req.on('data', fragment => {
            formularz += fragment;
        });

        req.on('end', () => {

            const osoba = querystring.parse(formularz);

            if (osoba.wiek < 18) {
                res.end(`Wymagane jest ukończenie 18. roku życia. <a href="/">Powrot</a>`);
            }
            else if (osoba.haslo.length < 6) {
                res.end(`Hasło musi mieć minimum 6 znaków. <a href="/">Powrot</a>`);
            }
            else {

                const lista = JSON.parse(
                    fs.readFileSync('uzytkownicy.json')
                );

                lista.push(osoba);

                fs.writeFileSync(
                    'uzytkownicy.json',
                    JSON.stringify(lista)
                );

                res.end(`Zarejestrowano użytkownika. <a href="/">Powrot</a>`);

            }

        });

    }

});

server.listen(3000, () => {
    console.log("Serwer działa na http://localhost:3000");
});