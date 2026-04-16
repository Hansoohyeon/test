const http = require('http');
// 환경변수 'MY_NAME'을 읽어오고, 없으면 'Guest'를 출력
const name = process.env.MY_NAME || 'Guest';

http.createServer((req, res) => {
  res.writeHead(200, {'Content-Type': 'text/plain; charset=utf-8'});
  res.end(`Hello, ${name}! Railway 배포 성공!`);
}).listen(process.env.PORT || 3000);