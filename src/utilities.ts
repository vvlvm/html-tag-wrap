import { Selection, type TextEditor, workspace } from 'vscode'

export function getTag() {
	const tagSetting = workspace
		.getConfiguration()
		.get<string>('html-tag-wrap.tagName')
	if (!tagSetting) {
		return 'div'
	}
	return tagSetting
}

export function insertTag(editor: TextEditor, tag: string) {
	const selection = editor.selection
	const text = editor.document.getText(selection)
	const newText = `<${tag} >${text}</${tag}>`
	return editor.edit((editBuilder) => {
		editBuilder.replace(selection, newText)
	})
}

export function setSelectionsForTag(editor: TextEditor, tag: string) {
	const selection = editor.selection

	const openStart = selection.start.translate(0, '<'.length)
	const openEnd = selection.start.translate(0, `<${tag}`.length)

	const closeSelection = (() => {
		if (selection.start.line === selection.end.line) {
			const closeStart = selection.end.translate(0, `<${tag} ></`.length)
			const closeEnd = selection.end.translate(0, `<${tag} ></${tag}`.length)
			return new Selection(closeStart, closeEnd)
		} else {
			const closeStart = selection.end.translate(0, '</'.length)
			const closeEnd = selection.end.translate(0, `</${tag}`.length)
			return new Selection(closeStart, closeEnd)
		}
	})()

	editor.selections = [new Selection(openStart, openEnd), closeSelection]
}
