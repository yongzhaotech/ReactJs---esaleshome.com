import { Helper } from './js-funcs';
import { getLabel } from './label';
import { Cache, route } from '../utils';
import { Engine } from './engine';
import { host } from './config';
import { fetchUserData } from '../action';
import { closeBoxDialog } from '../reducer/box-dialog-slice';
// import { finishLoading } from '../reducer/loading-dialog-slice';


type RequestData = Record<string, string | number | boolean | undefined | null>;
type ApiData = Record<string, any>;

export interface ApiResponse {
	data: ApiData;
}

interface ApiError {
	error: string;
}

interface CacheOptions {
	requireCache?: boolean;
	requestData?: RequestData;
}

interface Route {
	script: string;
	page?: string;
	action?: string;
}

const formControlTypes = new Set(['hidden', 'text', 'textarea', 'file', 'password', 'select-one']);
export const routes: Record<string, Route> = {
	ask_poster_form: {
		script: 'request',
		action: 'ask_poster',
	},
	contact_us_form: {
		script: 'request',
		action: 'contact_us',
	},
	email_friend_form: {
		script: 'request',
		action: 'email_friend',
	},
	forget_password_form: {
		script: 'forget-password',
	},
	login_form: {
		script: 'sign-in',
		page: 'user-account',
	},
	register_form: {
		script: 'register',
	},
	change_user_profile: {
		script: 'change-user-profile',
		action: 'change_user_profile',
	},
	reset_password: {
		script: 'reset-password',
		page: 'user-account',
	},
};

const endPoint = (script: string): string => script.split('/').pop() || '';
const cacheableScripts = new Set(['search-advertise', 'advertise', 'advertise-detail']);

const sendRequest = (data: string[], script: string, cache: CacheOptions = {}): Promise<ApiResponse> => {
	let cacheKey: string | undefined,
		cacheData: ApiResponse | null = null;

	if (cache.requireCache) {
		cacheKey = Cache.key(script, cache.requestData);
		cacheData = Cache.get<ApiResponse>(cacheKey);
		if (cacheData) {
			return Promise.resolve(cacheData);
		}
	}

	return new Promise((res, rej) => {
		const xhr = new XMLHttpRequest();
		xhr.onload = () => {
			if (xhr.status === 200) {
				const response: ApiResponse = { data: xhr.response as ApiData };
				if (cache.requireCache) {
					if (cacheKey && response.data && response.data.error === undefined && !response.data.sessionExpire) {
						Cache.add(cacheKey, response);
					}
				}
				res(response);
				if (response.data.sessionExpire) {
					Helper.location('user-account');
				}
			} else {
				rej({ error: `${xhr.status}: ${xhr.statusText}` } as ApiError);
			}
		};
		xhr.onerror = () => {
			rej({ error: getLabel('ui_error') } as ApiError);
		};
		xhr.open('post', `${host}/${script}`, true);
		xhr.withCredentials = true;
		xhr.setRequestHeader('Content-Type', 'application/x-www-form-urlencoded; charset=UTF-8');
		xhr.responseType = 'json';
		xhr.send(data.join('&'));
	});
};

const ServerRequest = (script: string, requestData: RequestData, cache: CacheOptions = {}): Promise<ApiResponse> => {
	const segments = [];
	for (let key in requestData) {
		segments.push(`${key}=${requestData[key]}`);
	}

	if (requestData.action !== 'hits') {
		trackHit(`${script}?${requestData.action}`);
	}

	return sendRequest(segments, script, cache);
};

const trackHit = (page?: string | null) => {
	ServerRequest('request', { action: 'hits', uri: page ? page : route.pathName() })
		.then(() => { })
		.catch(() => { });
};

const submit = (data: {
	requestData: string[];
	formData: boolean;
	contentType: string;
	script: string;
	form: HTMLFormElement;
}): Promise<ApiResponse> => {
	trackHit(data.script);

	return new Promise((res, rej) => {
		const xhr = new XMLHttpRequest();

		xhr.onload = () => {
			if (xhr.status === 200 || (xhr.response && typeof xhr.response === 'object' && 'error' in xhr.response)) {
				res({ data: xhr.response as ApiData });
			} else {
				rej({ error: getLabel('backend_error') } as ApiError);
			}
		};
		xhr.onerror = () => {
			rej({ error: getLabel('ui_error') } as ApiError);
		};

		xhr.open('post', `${host}/${data.script}`, true);
		xhr.withCredentials = true;
		xhr.responseType = 'json';

		if (data.formData) {
			xhr.send(new FormData(data.form));
		} else {
			xhr.setRequestHeader('Content-Type', data.contentType);
			xhr.send(data.requestData.join('&'));
		}
	});
};

const submitQueuedPost = (data: FormData): Promise<ApiResponse> => {
	trackHit('submit queued post');

	return new Promise((res, rej) => {
		const xhr = new XMLHttpRequest();

		xhr.onload = () => {
			if (xhr.status === 200 || (xhr.response && typeof xhr.response === 'object' && 'error' in xhr.response)) {
				res({ data: xhr.response as ApiData });
			} else {
				rej({ error: getLabel('backend_error') } as ApiError);
			}
		};
		xhr.onerror = () => {
			rej({ error: getLabel('ui_error') } as ApiError);
		};

		xhr.open('post', `${host}/post-ad`, true);
		xhr.withCredentials = true;
		xhr.responseType = 'json';

		xhr.send(data);
	});
};


const Http = {
	ServerRequest,

	// Post: (f: HTMLFormElement): void => {
	// 	let [formData, contentType] =
	// 		f.enctype && f.enctype === 'multipart/form-data'
	// 			? [true, f.enctype]
	// 			: [false, 'application/x-www-form-urlencoded; charset=UTF-8'];
	// 	const data = {
	// 		requestData: [] as string[],
	// 		formData: formData,
	// 		contentType: contentType,
	// 		script: endPoint(f.action),
	// 		form: f,
	// 	};
	// 	for (const elem of Array.from(f.elements).filter(
	// 		(element): element is HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement =>
	// 			(element instanceof HTMLInputElement ||
	// 				element instanceof HTMLSelectElement ||
	// 				element instanceof HTMLTextAreaElement) &&
	// 			formControlTypes.has(element.type.toLowerCase())
	// 	)) {
	// 		if (!formData) {
	// 			data.requestData.push(`${encodeURIComponent(elem.name)}=${encodeURIComponent(elem.value)}`);
	// 		}
	// 	}

	// 	submit(data)
	// 		.then((promise) => {
	// 			Engine.dispatch(finishLoading());
	// 			if (promise.data.sessionExpire) {
	// 				Helper.location('user-account');
	// 			} else if (promise.data.error) {
	// 				Helper.addMessage(promise.data.error, true);
	// 			} else {
	// 				let messages = promise.data.message || [];
	// 				if (promise.data.load) {
	// 					Cache.clear();
	// 					setTimeout(() => {
	// 						Helper.clearMessage();
	// 						Helper.location(`ad-detail/${promise.data.load}`);
	// 					}, 5000);
	// 				}

	// 				if (messages.length) {
	// 					Helper.addMessage(messages);
	// 				}
	// 			}
	// 		})
	// 		.catch((reason: ApiError) => {
	// 			Engine.dispatch(finishLoading());
	// 			return reason.error;
	// 		});
	// },

	PostForm: (f: HTMLFormElement): Promise<ApiResponse> => {
		const [formData, contentType] =
			f.enctype && f.enctype === 'multipart/form-data'
				? [true, f.enctype]
				: [false, 'application/x-www-form-urlencoded; charset=UTF-8'];
		const data = {
			requestData: [] as string[],
			formData,
			contentType,
			script: endPoint(f.action),
			form: f,
		};
		for (const { name, value } of Array.from(f.elements).filter(
			(element): element is HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement =>
				(element instanceof HTMLInputElement ||
					element instanceof HTMLSelectElement ||
					element instanceof HTMLTextAreaElement) &&
				formControlTypes.has(element.type.toLowerCase())
		)) {
			if (!formData) {
				data.requestData.push(`${encodeURIComponent(name)}=${encodeURIComponent(value)}`);
			}
		}

		return submit(data);
	},

	Request: (f: HTMLFormElement): Promise<ApiResponse> => {
		const segments = [],
			script = (routes[f.name] && routes[f.name]['script']) || 'server_request',
			action = (routes[f.name] && routes[f.name]['action']);
		for (const elem of Array.from(f.elements).filter(
			(element): element is HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement =>
				(element instanceof HTMLInputElement ||
					element instanceof HTMLSelectElement ||
					element instanceof HTMLTextAreaElement) &&
				formControlTypes.has(element.type.toLowerCase())
		)) {
			segments.push(`${elem.name}=${elem.value}`);
		}
		segments.push(`action=${action}`);
		trackHit(`${script}?${Engine.store().boxDialog.box}`);

		return sendRequest(segments, script);
	},

	Fetch: (script: string, requestData: RequestData): Promise<ApiResponse> =>
		ServerRequest(script, requestData, {
			requireCache: cacheableScripts.has(script),
			requestData: requestData,
		}),

	/**
	 * @description when the promise is fullfilled, do something interactively
	 */
	AfterRequest: (frm: HTMLFormElement, promise: ApiResponse): void => {
		if (promise.data.sessionExpire) {
			Helper.location('user-account');
		} else if (promise.data.error) {
			Helper.addMessage(promise.data.error, true);
		} else {
			Engine.dispatch(closeBoxDialog());
			if (routes[frm.name] && routes[frm.name]['page']) {
				if (promise.data.user) {
					Engine.dispatch(fetchUserData([{ dataKey: 'profile' }]));
				}
				Helper.location(routes[frm.name]['page']);
			} else if (promise.data.message) {
				Helper.addMessage(promise.data.message);
				Engine.dispatch(closeBoxDialog());
			}
		}
	},

	submitQueuedPost
};

export { Http, trackHit };
