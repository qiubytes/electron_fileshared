
# fileshared
```
npm create @quick-start/electron@latest
```
An Electron application with Vue and TypeScript

## Recommended IDE Setup

- [VSCode](https://code.visualstudio.com/) + [ESLint](https://marketplace.visualstudio.com/items?itemName=dbaeumer.vscode-eslint) + [Prettier](https://marketplace.visualstudio.com/items?itemName=esbenp.prettier-vscode) + [Volar](https://marketplace.visualstudio.com/items?itemName=Vue.volar)

## Project Setup

### Install

```bash
$ npm install
```

### Development

```bash
$ npm run dev
```

### Build

```bash
# For windows
$ npm run build:win

# For macOS
$ npm run build:mac

# For Linux
$ npm run build:linux
```

```
C:\Users\HP\Downloads\fileshared\node_modules\fsbrowse

  router.post('/api/upload', async (req, res) => {
    try {
      const bb = Busboy({ headers: req.headers ,defParamCharset: 'utf8'});
```

## 运行子进程
```
  ipcMain.handle('invokechild', (): Promise<string> => {
    //通过promise 直接返回给渲染进程 （返回给handle->渲染进程）
    return new Promise((resolve, reject) => {
      let workerPath;
      if (!app.isPackaged) {
        // 开发环境：直接指向源码目录
        workerPath = path.join(process.cwd(), 'src','main','childprocess', 'data-worker.js');
      } else {
        // 生产环境：应用打包后的资源目录 (例如 resources/app.asar)
        // 假设你的打包工具将 childprocess 复制到了 app.getAppPath() 下
        workerPath = path.join(process.resourcesPath, 'childprocess', 'data-worker.js');
        // 或者如果你的资源未打包进 asar，可以直接用 app.getAppPath()
        // workerPath = path.join(app.getAppPath(), 'childprocess', 'data-worker.js');
      }

      let dataProcess = utilityProcess.fork(workerPath);
      // 监听子进程返回的消息
      dataProcess.on('message', (msg) => {
        console.log('收到子进程处理结果：', msg);
        // 将结果转发给渲染进程
        // if (mainWindow) mainWindow.webContents.send('data-result', msg);
        resolve(msg.result);
        dataProcess.kill();
      });
      // 监听子进程错误
      dataProcess.on('error', (err) => {
        reject(err);
      });
      //向子进程传递数据
      dataProcess.postMessage({ id: 'processData', data: 123 });
    });

  });
```
```
electro-builder.yml
extraResources:            # ← 添加在这里，与 files 平级
  - from: ./src/main/childprocess
    to: childprocess
    filter:
      - "**/*"
```