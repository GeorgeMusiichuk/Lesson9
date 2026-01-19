const http = require("http");

const PORT = 3000;

const server = http.createServer(async (request, response) => {

    if (request.method === "GET" && request.url === "/") {
        response.setHeader("Content-Type", "text/html; charset=utf-8");
        response.statusCode = 200;

        response.end(`
            <form action="/save" method="POST">
                <input name="username" placeholder="Ваше имя" />
                <button type="submit">Отправить</button>
            </form>
        `);
    } else if (request.method === "POST" && request.url === "/save") {
         const body = [];

        request.on("data", (chunk) => {
            body.push(chunk);
      
        //    console.log(`${chunk}`)
          });

        request.on("end", () => {

            // chunk1 + chunk2 ... [chunk1 (Buffer {4e, 5t}), chunk2]
            const parsedBody = Buffer.concat(body).toString("utf-8");
            const decodedString = decodeURIComponent(parsedBody);

            console.log(`Полное тело запроса: ${decodedString}`);

            response.setHeader("Content-Type", "text/plain; charset=utf-8");
            response.statusCode = 200;

            response.end(`Данные получены, Вы прислали: ${decodedString}`)
        });
    } else if (request.method === "GET" && request.url === "/weather") {
        const data = await fetch("https://api.open-meteo.com/v1/forecast?latitude=59.9127&longitude=10.7461&current_weather=true");
        const jsonData = await data.json();

        response.setHeader("Content-Type", "text/html; charset=utf-8");
        response.statusCode = 200;

       if (request.url === "/weather") {
            response.end(`<h1>Температура в Осло на данный момент: ${jsonData.current_weather.temperature}</h1>`)
        } 
    }
});

server.listen(PORT);
console.log(`Сервер был запущен по адресу: http://localhost:${PORT}`)