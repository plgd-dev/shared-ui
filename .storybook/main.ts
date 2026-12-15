// This file has been automatically migrated to valid ESM format by Storybook.
import { createRequire } from "node:module";
import type { StorybookConfig } from '@storybook/react-webpack5'

import { join, dirname } from 'path'

const require = createRequire(import.meta.url);

/**
 * This function is used to resolve the absolute path of a package.
 * It is needed in projects that use Yarn PnP or are set up within a monorepo.
 */
function getAbsolutePath(value: string): any {
    return dirname(require.resolve(join(value, 'package.json')))
}
const config: StorybookConfig = {
    stories: ['../src/**/*.mdx', '../src/**/*.stories.@(js|jsx|mjs|ts|tsx)'],

    addons: [
        getAbsolutePath('@storybook/addon-webpack5-compiler-swc'),
        getAbsolutePath('@storybook/addon-links'),
        getAbsolutePath('@chromatic-com/storybook'),
        getAbsolutePath('@storybook/addon-themes'),
        getAbsolutePath("@storybook/addon-docs")
    ],

    framework: {
        name: getAbsolutePath('@storybook/react-webpack5'),
        options: {},
    },

    babel: async (options:any) => {
        options.plugins.push('babel-plugin-inline-react-svg')
        return options;
    },

    // keep the default SWC config of the framework (parser settings for .jsx/.tsx) and only
    // switch React to the automatic runtime
    swc: (config: any) => ({
        ...config,
        jsc: {
            ...config?.jsc,
            transform: {
                ...config?.jsc?.transform,
                react: {
                    ...config?.jsc?.transform?.react,
                    runtime: 'automatic',
                },
            },
        },
    }),

    staticDirs: ['../public']
}
export default config
