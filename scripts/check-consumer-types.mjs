// Typechecks a consumer of the built package the strict way: skipLibCheck
// off and no ambient types (no Node, no Cloudflare Workers), with both
// nodenext and bundler resolution. The published .d.ts files must stand on
// their own: 2.0.0 referenced Cloudflare's D1Database, so such a consumer
// failed with "Cannot find name 'D1Database'". Run after `pnpm build`.
import { execFileSync } from 'node:child_process';
import { mkdtempSync, mkdirSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const tsc = join(root, 'node_modules', '.bin', 'tsc');
const dir = mkdtempSync(join(tmpdir(), 'brain-core-consumer-'));

const consumer = `
import * as server from '@marlinjai/brain-core';
import * as sdk from '@marlinjai/brain-core/sdk';
import type {
  ApiErrorResponse, AuthMiddlewareOptions, BaseAppEnv, BaseEnv, BaseTenant, BaseTenantContext,
  BaseUser, BaseUserContext, BaseVariables, BaseWorkspace, UserAuthMiddlewareOptions,
} from '@marlinjai/brain-core';

type Env = BaseAppEnv<BaseEnv & { BUCKET_NAME: string }>;
const env: Env['Bindings'] = { ENVIRONMENT: 'production', BUCKET_NAME: 'files' };
const used: unknown[] = [server, sdk, env];
export type All = [ApiErrorResponse, AuthMiddlewareOptions<BaseTenant>, BaseTenantContext, BaseUser,
  BaseUserContext, BaseVariables, BaseWorkspace, UserAuthMiddlewareOptions<BaseUser>];
export default used;
`;

let failed = false;
try {
  mkdirSync(join(dir, 'node_modules', '@marlinjai'), { recursive: true });
  symlinkSync(root, join(dir, 'node_modules', '@marlinjai', 'brain-core'), 'dir');
  for (const dep of ['hono', 'zod']) symlinkSync(join(root, 'node_modules', dep), join(dir, 'node_modules', dep), 'dir');
  writeFileSync(join(dir, 'package.json'), JSON.stringify({ type: 'module' }));
  writeFileSync(join(dir, 'consumer.ts'), consumer);
  for (const resolution of ['nodenext', 'bundler']) {
    const tsconfig = {
      compilerOptions: {
        strict: true,
        noEmit: true,
        skipLibCheck: false,
        types: [],
        target: 'ES2022',
        lib: ['ES2022', 'DOM'],
        module: resolution === 'nodenext' ? 'NodeNext' : 'ESNext',
        moduleResolution: resolution,
      },
      files: ['consumer.ts'],
    };
    writeFileSync(join(dir, 'tsconfig.json'), JSON.stringify(tsconfig));
    try {
      execFileSync(tsc, ['-p', dir], { stdio: 'pipe' });
      console.log(`consumer types (${resolution}): pass`);
    } catch (error) {
      failed = true;
      console.error(`consumer types (${resolution}): fail\n${error.stdout}`);
    }
  }
} finally {
  rmSync(dir, { recursive: true, force: true });
}
process.exit(failed ? 1 : 0);
