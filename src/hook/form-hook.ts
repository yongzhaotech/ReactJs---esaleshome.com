import { useCallback } from 'react';
import { useDispatch } from 'react-redux';
import { processForm } from '../common/form-process';
import { addErrors, sendFormData } from '../action';
import { setPostErrors } from '../reducer/form-slices';

export const useForm = () => {
	const dispatch = useDispatch();

	const submitForm = useCallback(
		(formName: string, post: boolean = false) => {
			const formErrors = processForm(formName, post);
			const hasFormErrors = Object.keys(formErrors).length > 0;

			if (!hasFormErrors) {
				// send form data
				dispatch(sendFormData(formName, post));
			}

			dispatch(post ? setPostErrors(formErrors) : addErrors(formErrors));
		},
		[dispatch]
	);

	return { submitForm };
};
