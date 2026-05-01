import express, { Express } from 'express';
import path from 'path';
//import serveIndex from 'serve-index';
import fsbrowse from 'fsbrowse';

export class fileserver {
    private app: Express = express();
    private port: number = 3000;
    // 共享目录路径（项目根目录下的 public 文件夹）
    //private sharedDirectory: string = path.join(__dirname, 'public');

    public constructor() {
        // 启用静态文件下载服务
        //this.app.use('/files', express.static(this.sharedDirectory));

        // 启用目录列表视图（支持图标、详细视图）
        // this.app.use(
        //     '/files',
        //     serveIndex(this.sharedDirectory, {
        //         icons: true,     // 显示文件图标
        //         view: 'details', // 显示详细信息（大小、修改时间）
        //     })
        // );
        process.env.BASE_DIR = 'C:\\Users\\HP\\Downloads\\shareddir';
        this.app.use('/', fsbrowse());

    }
    public start() {
        this.app.listen(this.port, () => {
            console.log(`shared dir:${ process.env.BASE_DIR}`)
            console.log(`fileserver is started  http://localhost:${this.port}/files`);
        });

    }

}