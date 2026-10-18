/**
 * @license
 * Copyright Google Inc. All Rights Reserved.
 *
 * Use of this source code is governed by an MIT-style license that can be
 * found in the LICENSE file at https://angular.io/license
 */

module.exports = {
  // build everything and generate bundles
  'all': (gulp) => (done) => execBuild(done),
  // same as all without the bundling part - faster / lower memory usage
  'no-bundle': (gulp) => (done) => execBuild(done, '--bundle=false'),
};

function execBuild(done, args = '') {
  const path = require('path');
  const childProcess = require('child_process');
  // increase maxbuffer to address out of memory exception when running certain tasks
  const basePath = path.resolve(__dirname, '..', '..');
  const scriptPath = path.resolve(basePath, 'build.sh');
  if (!scriptPath.startsWith(basePath + path.sep)) {
    throw new Error('Invalid path');
  }
  childProcess.execFile(scriptPath, args.trim() ? args.trim().split(/\s+/) : [], {maxBuffer: 300 * 1024}, done);
}