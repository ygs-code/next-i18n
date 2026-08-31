const spawn = require('cross-spawn');

const execute = (command, options = { stdio: 'inherit' }) => {
  options = {
    stdio: 'inherit',
    ...options,
  };

  const { getStdout = () => {}, callback = () => {} } = options;
  command = command.split(' ').filter((item) => item);

  // if (os.type() === 'Windows_NT' && !command[0].match(/\.cmd$/)) {
  //   command[0] += '.cmd'
  // }

  const proc = spawn(command[0], command.slice(1), options);

  // 进程错误
  proc.on('error', (error) => {
    if (error) {
      console.error('process error:', error);
    }
  });

  // 进程关闭
  proc.on('close', (code) => {
    // console.log(`process closed with exit code: ${code}`)
    // process.exit(code);
  });

  // 退出
  proc.on('exit', (code, signal) => {
    // console.log(`process exits`)
    callback(code, signal);
    // process.exit(code);
  });

  if (proc.stdout) {
    proc.stdout.on('data', (data) => {
      getStdout(data.toString());
    });
  }

  return proc;
};

module.exports = execute;
