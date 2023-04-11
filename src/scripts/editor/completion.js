import * as monaco from 'monaco-editor'

async function completionScript(suggestions, line) {
    if(line.endsWith(".")){
        let command = line.substring(0, line.indexOf("."))
        console.log(eval("dbSuggestions." + command + ".table"))
        suggestions.push(eval("dbSuggestions." + command + ".table"))
    }
}

const quickSuggestions = [
    ['bre', 'break;', '跳出循环'],
    ['con', 'continue;', '继续循环'],
    ['imp', 'import $1', '导入'],
    ['if', 'if (${1:condition}){\r\n\t$2\r\n}', '判断'],
    ['ife', 'if (${1:condition}) {\r\n\t$2\r\n} else { \r\n\t$3\r\n}', '判断'],
    ['for', 'for (item in ${1:collection}) {\r\n\t$2\r\n}', '循环集合'],
    ['exit', 'exit ${1:code}, ${2:message};', '退出'],
    ['logi', 'log.info($1);', 'info日志'],
    ['logd', 'log.debug($1);', 'debug日志'],
    ['loge', 'log.error($1);', 'error日志'],
    ['logw', 'log.warn($1);', 'warn日志'],
    ['ass', 'assert ${1:condition} : ${2:code}, ${3:message}', '校验参数']
]

const dbSuggestions = {
    db: {
        methods: [
            {
                table: {
                    sortText: "1",
                    label: "table(TableName)",
                    detail: "指定表访问",
                    insertText: "table(${1:TableName})",
                    kind: monaco.languages.CompletionItemKind.Method,
                    insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet,
                    methods: [
                        {
                            where: {
                                sortText: "1",
                                label: "where()",
                                detail: "拼接where条件",
                                insertText: "where()",
                                kind: monaco.languages.CompletionItemKind.Method,
                                insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet,
                                
                            },
                            select: {
                                sortText: "2",
                                label: "select()",
                                detail: "执行select查询",
                                insertText: "select()",
                                kind: monaco.languages.CompletionItemKind.Method,
                                insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet,

                            }
                        }
                    ]
                },
            },
            {
                ds: {
                    sortText: "2",
                    label: "ds(DataSourceName)",
                    detail: "指定数据源访问",
                    insertText: "ds(${1:DataSourceName})",
                    kind: monaco.languages.CompletionItemKind.Method,
                    insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet,
                    ref: "db"
                }
            },
            {
                select: {
                    sortText: "2",
                    label: "select(sql)",
                    detail: "查询SQL,返回List类型结果",
                    insertText: "select(${1:sql})",
                    kind: monaco.languages.CompletionItemKind.Method,
                    insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet
                }
            },
            {
                selectOne: {
                    sortText: "3",
                    label: "selectOne(sql)",
                    detail: "查询单条结果,查不到返回null",
                    insertText: "selectOne(${1:sql})",
                    kind: monaco.languages.CompletionItemKind.Method,
                    insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet
                }
            }
        ]
    }
}

const CompletionItemProvider = {
    provideCompletionItems: async function (model, position) {
        let value = model.getValueInRange({
            startLineNumber: 1,
            startColumn: 1,
            endLineNumber: position.lineNumber,
            endColumn: position.column
        });
        let line = model.getValueInRange({
            startLineNumber: position.lineNumber,
            startColumn: 1,
            endLineNumber: position.lineNumber,
            endColumn: position.column
        });
        let word = model.getWordUntilPosition(position);
        let range = {
            startLineNumber: position.lineNumber,
            endLineNumber: position.lineNumber,
            startColumn: word.startColumn,
            endColumn: word.endColumn
        }
        let incomplete = false;
        let suggestions = quickSuggestions.map(item => {
            return {
                label: item[0],
                kind: monaco.languages.CompletionItemKind.Struct,
                detail: item[2] || item[1],
                insertText: item[1],
                filterText: item[0],
                insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet,
                range
            }
        });
        if (line.endsWith("::")) {
            suggestions = ['int', 'long', 'date', 'string', 'short', 'byte', 'float', 'double', 'json','stringify', 'sql'].map(it => {
                return {
                    label: it,
                    detail: `转换为${it === 'stringify' ? 'json字符串': it === 'sql' ? 'sql参数类型': it}`,
                    insertText: it,
                    kind: monaco.languages.CompletionItemKind.TypeParameter,
                    insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet
                }
            })
        }
        return { suggestions, incomplete }
    },
    triggerCharacters: ['.', ':']
};
export default CompletionItemProvider
