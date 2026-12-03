import { createRequire } from 'node:module';
import { oxlintConfig } from '@firefliesai/shared-libs.oxlint-config';

const config = oxlintConfig({}, { env: { node: true } });
const resolvePlugin = createRequire(import.meta.resolve('@firefliesai/shared-libs.oxlint-config'));

export default {
  ...config,
  jsPlugins: config.jsPlugins?.map((plugin) =>
    typeof plugin === 'string'
      ? resolvePlugin.resolve(plugin)
      : { ...plugin, specifier: resolvePlugin.resolve(plugin.specifier) },
  ),
};
