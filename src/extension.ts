import * as vscode from 'vscode'
import { getTag, insertTag, setSelectionsForTag } from './utilities'

export function activate(context: vscode.ExtensionContext) {
	const disposable = vscode.commands.registerCommand(
		'html-tag-wrap.wrap',
		async () => {
			const editor = vscode.window.activeTextEditor
			if (!editor) return

			const tag = getTag()

			insertTag(editor, tag)
			setSelectionsForTag(editor, tag)
		}
	)

	context.subscriptions.push(disposable)
}

export function deactivate() {}
