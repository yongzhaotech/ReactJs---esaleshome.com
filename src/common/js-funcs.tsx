import React from 'react';
import { getLabel, Label } from './label';
import { Engine } from './engine';
// import { formValidator } from './form-process';
import { title } from './config';
import { setErrors, setPostErrors } from '../reducer/form-slices';
import { toggleDropDownMenus } from '../reducer/status-slices';
import { closeMessageDialog, openMessageDialog } from '../reducer/message-dialog-slice';
import { route } from '../utils';

type ButtonStyle = 'success' | 'danger';

const buttonClass = (): ButtonStyle => {
		let btnClass: ButtonStyle = 'success';
		if (Object.keys(Engine.store().ERRORS).length) {
			btnClass = 'danger';
		}
		return btnClass;
	},
	setDropDownMenus = (): void => {
		Engine.dispatch(toggleDropDownMenus());
	},
	clearMessage = (): void => {
		Engine.dispatch(closeMessageDialog());
	},
	// submitForm = (formName: string, post: boolean = false): void => {
	// 	formValidator(formName, post);
	// },
	addMessage = (message: unknown, error: boolean = false): void => {
		Engine.dispatch(openMessageDialog({ message: message as string, error: error }));
	},
	// submitButton = (label: string, name: string, post: boolean = false) => (
	// 	<button type='button' className={`btn btn-${buttonClass()} btn-sm`} onClick={() => console.log(`Submit form: ${name}, post: ${post}`)}>
	// 		{getLabel(label as Label)}
	// 	</button>
	// ),
	Helper = {
		/**
		 * @param {string} lable default key of the display label
		 * @param {string} name name of the html input element
		 * @return {jsx}
		 */
		inputLable: (lable: string, name: string) => {
			return Engine.store().ERRORS[name] ? (
				<div className='account_box_label' aria-label='error'>
					<span className='glyphicon glyphicon-exclamation-sign' aria-hidden='true' />
					{getLabel(Engine.store().ERRORS[name] as Label)}
				</div>
			) : (
				<div className='account_box_label' aria-label={getLabel(lable as Label)}>
					{getLabel(lable as Label)}
				</div>
			);
		},

		errorLabel: (errorItem?: string | null) =>
			errorItem ? (
				<div aria-label='error'>
					<span className='glyphicon glyphicon-exclamation-sign' aria-hidden='true' />
					{getLabel(errorItem as Label)}
				</div>
			) : null,

		buttonClass: buttonClass,

		setDropDownMenus: setDropDownMenus,

		clearMessage: clearMessage,

		// submitForm: submitForm,

		addMessage: addMessage,

		// submitButton: submitButton,

		location: (path?: string) => {
			route.location(path);
		},

		goBack: () => {
			route.goBack();
		},

		clearDropDownMenus: () => {
			if (Engine.store().MENUS) {
				setDropDownMenus();
			}
		},

		addErrors: (errors: Record<string, string>, post: boolean) => {
			if (post) {
				Engine.dispatch(setPostErrors(errors));
			} else {
				Engine.dispatch(setErrors(errors));
			}
		},

		title: (name: string | null = null) => {
			document.title = name ? `${name} - ${title}` : title;
		},
	};

export { Helper };
