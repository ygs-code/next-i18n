var del = require('delete');
const path = require('path');
del(
  [
    path.join(process.cwd(), '.next/cache'),
    path.join(process.cwd(), '/node_modules/@next/swc-*'),
  ],
  function (err, deleted) {
    if (err) throw err;
    // deleted files
    console.log(deleted);
  },
);
