import http2 from 'http2';
import fs from 'fs';

const server = http2.createSecureServer( {
    key : fs.readFileSync('./keys/server.key'),
    cert: fs.readFileSync('./keys/server.crt')
}, (request ,response) : void =>  {
    // console.log(request.url);
    // response.writeHead(200,{'Content-Type':'text/html'});
    // response.write(`<h1>Hello World</h1>`);
    // response.end();
    // const data = {
    //     name : 'John Doe',
    //     age  : 30,
    //     city : 'New York'
    // }
    // response.writeHead(200,{'Content-Type':'application/json'});
    // response.write(JSON.stringify(data));
    // response.end();

    if(request.url === '/'){
        const html = fs.readFileSync('./public/index.html','utf-8');
        response.writeHead(200,{'Content-Type': 'text/html'});
    
        response.end(html);
        return;
    }
    if(request.url?.endsWith('.js')){
        response.writeHead(200,{'Content-Type':'application/javascript'});
    }else if(request.url?.endsWith('.css')){
        response.writeHead(200,{'Content-Type':'text/css'});
    }
    try{
        const responseContent = fs.readFileSync(`./public${request.url}`,'utf-8');
        response.end(responseContent);
    }catch(err){
        response.writeHead(404,{'Content-Type':'text/html'});
        response.end();
    }

});

server.listen(8080,()=>{
    console.log("Server running on port 8080");
});