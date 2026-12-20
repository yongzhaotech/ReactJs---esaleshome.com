import React from 'react';
import { useSelector } from 'react-redux';
import RootReducer from '../reducer';
import { useLocalizationContext, Label } from '../context/localization-context';
import { useForm } from '../hook/form-hook';

type RootState = ReturnType<typeof RootReducer>;

type InputLabelProps = {
	fieldLabel: Label;
	fieldName: Label | string;
};

type ErrorLabelProps = {
	errorLabel: unknown;
};

type ButtonsProps = {
	label: string;
	name: string;
	close: () => void;
	post?: boolean;
};

export const InputLabel = ({ fieldLabel, fieldName }: InputLabelProps) => {
	const errors = useSelector((state: RootState) => state.ERRORS);
	const { getLocalizedLabel } = useLocalizationContext();
	const errorLabel = errors[fieldName] as Label;

	if (errorLabel) {
		return (
			<div className='account_box_label' aria-label='error'>
				<span className='glyphicon glyphicon-exclamation-sign' aria-hidden='true' />
				{getLocalizedLabel(errorLabel)}
			</div>
		);
	}

	return (
		<div className='account_box_label' aria-label={getLocalizedLabel(fieldLabel)}>
			{getLocalizedLabel(fieldLabel)}
		</div>
	);
};

export const ErrorLabel = ({ errorLabel }: ErrorLabelProps) => {
	const { getLocalizedLabel } = useLocalizationContext();
	if (errorLabel) {
		return (
			<div aria-label='error'>
				<span className='glyphicon glyphicon-exclamation-sign' aria-hidden='true' />
				{getLocalizedLabel(errorLabel as Label)}
			</div>
		);
	}

	return null;
};

export const SubmitButton = ({ label, name, post = false }: Pick<ButtonsProps, 'label' | 'name' | 'post'>) => {
	const { submitForm, isSubmitting } = useForm();
	const errors = useSelector((state: RootState) => (post ? state.POSTERRORS : state.ERRORS));
	const buttonClass = Object.keys(errors).length > 0 ? 'danger' : 'success';
	const { getLocalizedLabel: getLabel } = useLocalizationContext();
	const submit = React.useCallback(() => {
		submitForm(name, post);
	}, [name, post, submitForm]);

	return (
		<button type='button' className={`btn btn-${buttonClass} btn-sm`} onClick={submit} disabled={isSubmitting}>
			{getLabel(label as Label)}
		</button>
	);
};

export const CancelButton = ({ close }: { close: () => void }) => {
	const { getLocalizedLabel: getLabel } = useLocalizationContext();

	return (
		<button type='button' className='btn btn-success btn-sm' onClick={close}>
			{getLabel('c_cancel')}
		</button>
	);
};

export const SubmitButtons = ({ label, name, post = false, close }: ButtonsProps) => (
	<div className='btn-toolbar' role='toolbar'>
		<SubmitButton label={label} name={name} post={post} />
		<CancelButton close={close} />
	</div>
);
