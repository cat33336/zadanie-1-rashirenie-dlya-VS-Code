import * as vscode from 'vscode';
import markdownItContainer = require('markdown-it-container');
import markdownItEmoji = require('markdown-it-emoji');

export function activate(context: vscode.ExtensionContext) {
    return {
        extendMarkdownIt(md: any) {
            
            md.use(markdownItEmoji);

            md.use(markdownItContainer, 'alert', {
                validate: (params: string) => params.trim().match(/^alert/),
                render: (tokens: any, idx: number) => {
                    return tokens[idx].nesting === 1 ? '<div class="alert">\n' : '</div>\n';
                }
            });

            md.use(markdownItContainer, 'spoiler', {
                marker: '?',
                validate: (params: string) => params.trim().match(/^spoiler/),
                render: (tokens: any, idx: number) => {
                    const m = tokens[idx].info.trim().match(/^spoiler\s+(.*)$/);
                    if (tokens[idx].nesting === 1) {
                        const title = m && m[1] ? m[1].replace(/['"]/g, '') : 'Спойлер';
                        return `<div class="spoiler"><details><summary>${title}</summary>\n`;
                    } else {
                        return '</details></div>\n';
                    }
                }
            });

            return md;
        }
    };
}