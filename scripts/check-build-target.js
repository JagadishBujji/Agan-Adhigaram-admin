// Runs before every hosting deploy (firebase.json predeploy). Stops a build made for one
// Firebase project from being published to the other, e.g. a staging build (which talks
// to the staging database) going out on the live admin.
const fs = require('fs');
const path = require('path');

const project = process.env.GCLOUD_PROJECT;
const expected = {
  'agan-adhigaram': 'production',
  'agan-adhigaram-staging': 'staging',
}[project];
const markerPath = path.join(__dirname, '..', 'build', '.build-env');
const built = fs.existsSync(markerPath)
  ? fs.readFileSync(markerPath, 'utf8').trim()
  : 'unknown (no build/.build-env, build with npm run build or npm run build:staging)';

if (!expected) {
  console.error(`Deploy stopped: unknown Firebase project '${project}'.`);
  process.exit(1);
}
if (built !== expected) {
  console.error(
    `Deploy stopped: the build folder was made for ${built}, but you are deploying to ${project} (${expected}).\n` +
      `Run ${expected === 'staging' ? 'npm run deploy:staging' : 'npm run deploy'} instead, it builds for the right project first.`
  );
  process.exit(1);
}
console.log(`Build target ok: ${built} -> ${project}`);
