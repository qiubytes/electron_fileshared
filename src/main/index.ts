import { app, shell, BrowserWindow, ipcMain, utilityProcess } from 'electron'
import path, { join } from 'path'
import { electronApp, optimizer, is } from '@electron-toolkit/utils'
import icon from '../../resources/icon.png?asset'
import { fileserver } from './services/fileserver'

function createWindow(): void {
  // Create the browser window.
  const mainWindow = new BrowserWindow({
    width: 900,
    height: 670,
    show: false,
    autoHideMenuBar: true,
    ...(process.platform === 'linux' ? { icon } : {}),
    webPreferences: {
      preload: join(__dirname, '../preload/index.js'),
      sandbox: false
    }
  })

  mainWindow.on('ready-to-show', () => {
    mainWindow.show()
  })

  mainWindow.webContents.setWindowOpenHandler((details) => {
    shell.openExternal(details.url)
    return { action: 'deny' }
  })

  // HMR for renderer base on electron-vite cli.
  // Load the remote URL for development or the local html file for production.
  if (is.dev && process.env['ELECTRON_RENDERER_URL']) {
    mainWindow.loadURL(process.env['ELECTRON_RENDERER_URL'])
  } else {
    mainWindow.loadFile(join(__dirname, '../renderer/index.html'))
  }
}
//文件服务
let filesrv: fileserver = new fileserver();
// This method will be called when Electron has finished
// initialization and is ready to create browser windows.
// Some APIs can only be used after this event occurs.
app.whenReady().then(() => {
  // Set app user model id for windows
  electronApp.setAppUserModelId('com.electron')

  // Default open or close DevTools by F12 in development
  // and ignore CommandOrControl + R in production.
  // see https://github.com/alex8088/electron-toolkit/tree/master/packages/utils
  app.on('browser-window-created', (_, window) => {
    optimizer.watchWindowShortcuts(window)
  })

  // IPC test
  ipcMain.on('ping', () => console.log('pong'))
  //调用子进程获取数据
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
  //启动文件服务

  filesrv.start();
  //启动窗口
  createWindow()

  app.on('activate', function () {
    // On macOS it's common to re-create a window in the app when the
    // dock icon is clicked and there are no other windows open.
    if (BrowserWindow.getAllWindows().length === 0) createWindow()
  })
})

// Quit when all windows are closed, except on macOS. There, it's common
// for applications and their menu bar to stay active until the user quits
// explicitly with Cmd + Q.
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit()
  }
})

// In this file you can include the rest of your app's specific main process
// code. You can also put them in separate files and require them here.
