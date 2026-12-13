/* eslint-disable @typescript-eslint/no-unused-vars -- generic parameters mirror the real Storybook type signatures */
/**
 * Storybook >= 9 packages expose their typings only through package.json `exports`, which
 * TypeScript 4.x with `moduleResolution: node` cannot read. The plgd hub web UI type-checks
 * `packages/shared-ui/src/**` this way, so it gets these loose fallback types.
 * This file is excluded in tsconfig.json: shared-ui itself uses the real Storybook typings.
 */
declare module '@storybook/react-webpack5' {
    type AnyStory = ((args: any, context: any) => any) & { [key: string]: any }
    export type Meta<T = any> = { [key: string]: any }
    export type StoryObj<T = any> = { render?: (args: any, context: any) => any; [key: string]: any }
    export type StoryFn<T = any> = AnyStory
}
