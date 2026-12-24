import { useCallback, useState } from 'react';
import { useDispatch } from 'react-redux';
import { processForm, buildQueueDataFromForm } from '../common/form-process';
import { sendFormData, clearStateModelData } from '../action';
import { setErrors, setPostErrors } from '../reducer/form-slices';
import { enqueuePostAction } from '../reducer/sync-post-slice';
import { openMessageDialog } from '../reducer/message-dialog-slice';
import { checkHealth } from '../utils/auth';
import { serverIsHealthy, serverIsNotHealthy } from '../reducer/server-health-slice';
import { trackHit } from '../common/http-client';

export const useForm = () => {
	const dispatch = useDispatch();
	const [isSubmitting, setIsSubmitting] = useState(false);

	const submitForm = useCallback(
		async (formName: string, post: boolean = false) => {
			if (isSubmitting) return;

			const formErrors = processForm(formName, post);
			const inputForm = document.forms.namedItem(formName);
			const hasFormErrors = Object.keys(formErrors).length > 0;
			if (hasFormErrors) {
				trackHit(`${formName} - ${Object.values(formErrors).join(',')}`);
			}

			if (!hasFormErrors) {
				let unhealthyMessages: string|undefined = undefined;
				// persist form data if server is not healthy or offline for posting ads
				if (inputForm?.action.endsWith('post-ad')) {
					if (!navigator.onLine) {
						unhealthyMessages = 'You are offline';
					} else {
						const isServerHealthy = await checkHealth();
						if (!isServerHealthy) {
							dispatch(serverIsNotHealthy());
							unhealthyMessages = 'Server is currently unavailable';
						} else {
							dispatch(serverIsHealthy());
						}
					}
				}
				if (unhealthyMessages) {
					setIsSubmitting(true);
					try {
						const queuePayload = await buildQueueDataFromForm(inputForm as HTMLFormElement);
						dispatch(enqueuePostAction(queuePayload));
						dispatch(openMessageDialog({ message: `${unhealthyMessages}. No worries, your ad will be posted automatically once the issue is resolved.` }));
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
