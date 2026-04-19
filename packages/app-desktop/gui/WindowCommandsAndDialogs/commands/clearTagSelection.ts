import { CommandRuntime, CommandDeclaration, CommandContext } from '@joplin/lib/services/CommandService';
import { _ } from '@joplin/lib/locale';

export const declaration: CommandDeclaration = {
	name: 'clearTagSelection',
	label: () => _('Clear tag selection'),
};

export const runtime = (): CommandRuntime => {
	return {
		execute: async (context: CommandContext) => {
			context.dispatch({
				type: 'TAG_SELECT_CLEAR',
			});
		},
		enabledCondition: 'selectedTagId',
	};
};
