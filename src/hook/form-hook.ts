import { useCallback, useState } from 'react';
import { useDispatch } from 'react-redux';
import { processForm, buildQueueDataFromForm } from '../common/form-process';
import { sendFormData, clearStateModelData } from '../action';
import { setErrors, setPostErrors } from '../reducer/form-slices';
import { enqueuePostAction } from '../reducer/sync-post-slice';
import { openMessageDialog } from '../reducer/message-dialog-slice';

export const useForm = () => {
	const dispatch = useDispatch();
	const [isSubmitting, setIsSubmitting] = useState(false);

	const submitForm = useCallback(
		async (formName: string, post: boolean = false) => {
			if (isSubmitting) return;

			const formErrors = processForm(formName, post);
			const inputForm = document.forms.namedItem(formName);
			const hasFormErrors = Object.keys(formErrors).length > 0;

			if (!hasFormErrors) {
				if (!navigator.onLine && inputForm?.action.endsWith('post-ad')) {
					setIsSubmitting(true);
					try {
						const queuePayload = await buildQueueDataFromForm(inputForm);
						dispatch(enqueuePostAction(queuePayload));
						dispatch(openMessageDialog({ message: 'You are offline. No worries, your ad will be posted once you are back online.' }));
						dispatch(clearStateModelData());
					} finally {
						setIsSubmitting(false);
					}
					return;
				}
				// send form data
				dispatch(sendFormData(formName, post));
			}

			dispatch(post ? setPostErrors(formErrors) : setErrors(formErrors));
		},
		[dispatch, isSubmitting]
	);

	return { submitForm, isSubmitting };
};
