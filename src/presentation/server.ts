import express from 'express';
import path from 'node:path';

interface Options{
    port : number;
    public_path? : string;   
}


export class Server{

    private app = express();
    private readonly port : number;
    private readonly publicPath : string;
    
    constructor(options : Options) {
        const { port, public_path = 'public'} = options;
        this.port = port;
        this.publicPath = public_path;
    }

    async start() {
        //* Middleware : son funciones que se ejecutan antes de llegar a las rutas

        //* Public folder
        this.app.use( express.static(this.publicPath) );

        
        this.app.use((req, res) => {
            const indexPath = path.join(__dirname, `../../${this.publicPath}/index.html`);
            res.sendFile(indexPath);
            return;
        });

        this.app.listen(this.port, () => {
            console.log(`Server is running on port ${this.port}`);
        });

    }



}