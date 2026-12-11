// Fails (exit 1) if any Lab 6 banned API or hardcoded secret appears in source files.
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative, extname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const SKIP_DIRS = new Set(['node_modules', 'dist', 'coverage', '.git', 'legacy', 'scripts', 'verification', 'playwright-report', 'test-results']);
const EXTS = new Set(['.js', '.jsx', '.mjs', '.cjs', '.ts', '.tsx', '.json', '.css', '.html']);

const RULES = [
  [/ReactDOM\.render\s*\(/, 'Deprecated ReactDOM.render() -> use createRoot(container).render()'],
  [/['"]gridfs-stream['"]|['"]multer-gridfs-storage['"]/, 'Sunset GridFS library -> use presigned S3/R2 or Cloudinary direct upload'],
  [/herokuapp\.com/, 'Dead *.herokuapp.com endpoint -> use configurable API URL'],
  [/from\s+['"]form-data['"]|require\s*\(\s*['"]form-data['"]\s*\)/, 'Node-only form-data package -> use native browser FormData'],
  [/firebase\/compat|firebase\.auth\s*\(/, 'Legacy Firebase v8 namespaced SDK -> use Firebase v10+ modular SDK'],
  [/useNewUrlParser|useUnifiedTopology/, 'Deprecated Mongoose connect flags -> plain mongoose.connect(uri)'],
  [/\.exec\s*\(\s*(function|\()/, 'Mongoose 5 callback -> use await ...exec() / .lean()'],
  [/server\.tool\s*\(/, 'Deprecated MCP v1 server.tool() -> use server.registerTool()'],
  [/SSEServerTransport/, 'Deprecated MCP v1 SSEServerTransport -> use StdioServerTransport or Streamable HTTP'],
  [/\bmaxSteps\s*:/, 'Deprecated AI SDK maxSteps -> use stopWhen: stepCountIs(N)'],
  [/<center\b/i, 'Obsolete HTML4 <center> tag -> use CSS Flexbox/Grid'],
  [/mongodb(\+srv)?:\/\/[^\s'"`]*@/, 'Hard-coded MongoDB credentials -> process.env.MONGODB_URI'],
  [/AIza[0-9A-Za-z_-]{20,}/, 'Hard-coded Google/Firebase API key -> use environment variables'],
  [/-----BEGIN [A-Z ]*PRIVATE KEY-----/, 'Hard-coded private key -> use environment variables'],
];

function* walk(dir) {
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) {
      if (!SKIP_DIRS.has(name)) yield* walk(full);
    } else if (EXTS.has(extname(name)) && name !== 'package-lock.json') {
      yield full;
    }
  }
}

const violations = [];
for (const file of walk(ROOT)) {
  const lines = readFileSync(file, 'utf8').split('\n');
  lines.forEach((line, i) => {
    for (const [re, msg] of RULES) {
      if (re.test(line)) {
        violations.push(`${relative(ROOT, file)}:${i + 1}  ${msg}`);
      }
    }
  });
}

if (violations.length > 0) {
  console.error(`Lab 6 deprecation audit FAILED — ${violations.length} violation(s):`);
  violations.forEach((v) => console.error('  ' + v));
  process.exit(1);
}
console.log('Lab 6 deprecation audit passed — 0 violations.');
