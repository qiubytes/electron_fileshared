// data-worker.js
// 这是一个独立的 Node.js 进程，可以执行 CPU 密集型任务，不会阻塞 UI

process.parentPort.on('message', async (task) => {
  console.log('receive main msg', task);

  // 模拟数据处理（例如大数据计算、文件解析等）
  const result = await processData(task.data);

  // 将处理结果发送回主进程
  process.parentPort.postMessage({
    id: task.id,
    result: result
  });
});

async function processData(rawData) {
  // 这里写你的数据处理逻辑
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(`process end:${rawData.id} → result = ${rawData.data * 2}`);
    }, 2000);
  });
}