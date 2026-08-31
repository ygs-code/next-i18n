import { dirname } from 'path'
import { fileURLToPath } from 'url'
import { FlatCompat } from '@eslint/eslintrc'
import nextPlugin from '@next/eslint-plugin-next'
// import eslintPluginPrettierRecommended from 'eslint-plugin-prettier/recommended';
// import eslintConfigPrettier from 'eslint-config-prettier/flat';
import typescriptEslintEslintPlugin from '@typescript-eslint/eslint-plugin'
import unusedImports from 'eslint-plugin-unused-imports'
import prettier from 'eslint-plugin-prettier'

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)

const compat = new FlatCompat({
    baseDirectory: __dirname,
})

const eslintConfig = [
    ...compat.extends('next/core-web-vitals', 'next/typescript'),
    ...compat.extends(
        'plugin:react/recommended',
        'plugin:prettier/recommended',
        'plugin:@typescript-eslint/recommended',
        'plugin:@typescript-eslint/eslint-recommended',

        //      "plugin:react/jsx-runtime",
        //   //  "plugin:tailwindcss/recommended",
        //  "eslint:recommended",
    ),

    {
        //  ignores: ['src/components/Swiper/*',  ],
        // 排除不需要检查的文件/目录
        // ignorePatterns: [
        //   'src/components/Swiper/*',         // 忽略 Swiper 目录下的所有文件
        //   // 'src/vendor/**/*.js', // 忽略 src/vendor 下的所有 JS 文件
        //   // '*.config.js',       // 忽略所有 .config.js 结尾的文件
        //   // '!src/utils/*.js'    // 否定模式：不忽略 src/utils 下的 JS 文件（覆盖前面的规则）
        // ],
        plugins: {
            '@typescript-eslint': typescriptEslintEslintPlugin,
            prettier,
            '@next/next': nextPlugin,
            'unused-imports': unusedImports,
        },
        settings: {
            react: {
                pragma: 'React',
                version: 'detect',
            },
        },
        // eslintPluginPrettierRecommended,
        rules: {
            ...nextPlugin.configs.recommended.rules,
            ...nextPlugin.configs['core-web-vitals'].rules,
            // "@typescript-eslint/no-explicit-any":"off",
            'import/no-anonymous-default-export': 'off',
            // 强制 if、else、for、while 等语句必须使用花括号   if、else、for、while 等语句的代码块必须使用花括号 {}
            curly: ['error', 'all'],
            'no-undef': 'error', // 或 'warn'，表示开启检查未声明变量
            'react/jsx-uses-vars': 'error',

            // // 'no-unused-vars': 'off',
            // // 核心规则：检测未使用的变量/引入
            // 'no-unused-vars': [
            //     'error',
            //     {
            //         // 忽略函数参数中未使用的变量（可选）
            //         argsIgnorePattern: '^_',
            //         // 对引入的处理：all = 检测所有未使用的引入（包括类型导入）
            //         vars: 'all',
            //         // 仅检测声明但未使用的变量（引入属于此类）
            //         varsIgnorePattern: '^_',
            //         // 允许未使用的 catch 绑定变量（如 try/catch 中的 error）
            //         ignoreRestSiblings: true,
            //     },
            // ],
            // // （推荐）配合 eslint-plugin-unused-imports 增强功能
            // 'unused-imports/no-unused-imports': 'error',
            // 'unused-imports/no-unused-vars': [
            //     'error',
            //     {
            //         vars: 'all',
            //         varsIgnorePattern: '^_',
            //         args: 'after-used',
            //         argsIgnorePattern: '^_',
            //     },
            // ],

            'no-unused-vars': 'off', // or "@typescript-eslint/no-unused-vars": "off",
            'unused-imports/no-unused-imports': 'error',
            'unused-imports/no-unused-vars': [
                'warn',
                {
                    vars: 'all',
                    varsIgnorePattern: '^_',
                    args: 'after-used',
                    argsIgnorePattern: '^_',
                },
            ],

            '@typescript-eslint/no-empty-object-type': 'off',
            'react/prop-types': 'off',
            'react/react-in-jsx-scope': 'off',
            '@typescript-eslint/no-unused-vars': 'off',
            '@typescript-eslint/no-explicit-any': 'warn',
            '@typescript-eslint/no-unused-expressions': 'warn',
            'react/display-name': 'off',
            '@next/next/inline-script-id': 'off',
            'prefer-const': 'off',
            '@next/next/inline-script-id': 'off',
            '@typescript-eslint/no-unsafe-function-type': 'off',
            '@typescript-eslint/ban-ts-comment': 'off',
            'sort-keys-fix/sort-keys-fix': 'off',
            '@typescript-eslint/no-wrapper-object-types': 'off',

            // "@typescript-eslint/no-unused-vars": "off",
            //  "@typescript-eslint/ban-ts-comment": "off",
            //  "@typescript-eslint/no-explicit-any": "off"
        },
    },
]

export default eslintConfig
