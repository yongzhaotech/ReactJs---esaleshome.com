import { fork, put, takeLatest, takeEvery, call, all, select, take, takeLeading, delay } from 'redux-saga/effects';
import { EventChannel, SagaIterator, eventChannel } from 'redux-saga';
import { AnyAction } from 'redux';
import { AdInfo } from '../common/ad-info';
import { getLabel } from '../common/label';
import * as Action from '../action';
import { UserFunction } from '../user/user-function';
import { smallImageSrc } from '../common/config';
import { submitFormData, buildFormDataFromQueue } from '../common/form-process';
import { ApiResponse, routes, Http } from '../common/http-client';
import { route, Cache } from '../utils';
import { clearErrors } from '../reducer/form-slices';
import { serverIsHealthy } from '../reducer/server-health-slice';
import { performSearch } from '../reducer/status-slices';
import RootReducer from '../reducer';
import localforage from 'localforage';
import { REHYDRATE } from 'redux-persist';
import { dequeuePostAction } from '../reducer/sync-post-slice';
import { openMessageDialog, closeMessageDialog } from '../reducer/message-dialog-slice';
import { closeBoxDialog } from '../reducer/box-dialog-slice';
import { finishLoading, loadingData } from '../reducer/loading-dialog-slice';
import { checkHealth } from '../utils/auth';

type RootState = ReturnType<typeof RootReducer>;

type TypedSaga = Generator<unknown, void, any>;
interface UserDataFetchArg {
	dataKey: 'profile' | 'ads' | 'siteUsers' | 'siteAds' | 'visitorHits' | 'files' | 'categories' | 'subCategories';
	page: { i: string | number } | undefined;
}

function createOnlineChannel(): EventChannel<boolean> {
	return eventChannel((emit) => {
		const handleOnline = () => emit(true);
		window.addEventListener('online', handleOnline);
		return () => window.removeEventListener('online', handleOnline);
	});
}

function* watchOnlineSync(): SagaIterator {
	// Wait for redux-persist to load saved syncQueue from IndexedDB
	yield take(REHYDRATE);

	const serverIsHealthy: boolean = yield select((state: RootState) => state.serverHealth.healthy);

	// user becomes online from offline and server is healthy, ready to dequeue any pending posts
	if (navigator.onLine && serverIsHealthy) {
		yield put(Action.readyToDequeue());
	}

	const onlineChannel: EventChannel<boolean> = yield call(createOnlineChannel);

	while (true) {
		yield take(onlineChannel); // Pauses here until browser goes back online
		if (serverIsHealthy) {
			yield put(Action.readyToDequeue());
		}
	}
}

function* watchServerSync(): SagaIterator {
	// Wait for redux-persist to load saved syncQueue from IndexedDB
	yield take(REHYDRATE);
	// serverHealth is persisted
	let serverIsDown: boolean = yield select((state: RootState) => !state.serverHealth.healthy);

	while (serverIsDown) {
		// keep checking server health status until it becomes healthy
		const isHealthy: boolean = yield call(checkHealth);
		if (isHealthy) {
			yield put(serverIsHealthy());
			// server is now healthy, terminate the loop
			serverIsDown = false;
			if(navigator.onLine) {
				yield put(Action.readyToDequeue());
			}
		}
		yield delay(5000);
	}
}

function* fetchAdvertises(action: AnyAction): TypedSaga {
	try {
		yield put(loadingData(true));
		const resultSets = yield call(AdInfo.fetchAdvertises, action.start);
		yield put(Action.fetchAdvertisesSuccess(resultSets));
		yield put(Action.searchTerms(Action.CLEAR_SEARCHTERMS));
		yield fork(nonBlockingLoadImages, resultSets.ads);
		yield put(finishLoading());
	} catch (error) {
		yield put(openMessageDialog({ message: error as string, error: true }));
	}
}

function* fetchAdvertise(action: AnyAction): TypedSaga {
	try {
		yield put(loadingData(true));
		const dataSet = yield call(AdInfo.fetchAdvertise, action.advertiseId);
		if (!!dataSet) {
			yield put(Action.searchTerms(Action.ADD_SEARCHTERMS, dataSet.searchTerms));
			yield put(Action.updateStateModelData(dataSet.searchData));
			yield put(Action.fetchAdvertiseSuccess(dataSet.advertiseDetail));
		} else {
			yield put(openMessageDialog({ message: getLabel('unknown_error'), error: true }));
		}
		yield put(finishLoading());
	} catch (error) {
		yield put(openMessageDialog({ message: error as string, error: true }));
	}
}

function* searchAdvertise(action: AnyAction): TypedSaga {
	try {
		yield put(loadingData(true));
		const requestData = yield select((state: { MODELS: Record<string, any> }) => state.MODELS);
		const dataSet = yield call(AdInfo.searchAdvertise, { ...requestData, start: action.start });
		if (dataSet.error) {
			yield put(openMessageDialog({ message: dataSet.error, error: true }));
		} else {
			yield put(Action.fetchAdvertisesSuccess(dataSet.resultSets));
			yield put(Action.searchTerms(Action.ADD_SEARCHTERMS, dataSet.searchTerms));
			yield put(performSearch());
			yield fork(nonBlockingLoadImages, dataSet.resultSets.ads);
			yield put(closeBoxDialog()) 
		}
		yield put(finishLoading());
	} catch (error) {
		yield put(openMessageDialog({ message: error as string, error: true }));
	}
}

function* keyWordSearch(action: AnyAction): TypedSaga {
	if (action.keyWord.match(/^ *$/)) {
		return;
	}
	action.keyWord = action.keyWord.replace(/ {2,}/g, ' ');
	try {
		yield put(loadingData(true));
		const dataSet = yield call(AdInfo.searchAdvertise, {
			searchByKeyword: 1,
			adKeyword: action.keyWord,
		});
		if (dataSet.error) {
			yield put(openMessageDialog({ message: dataSet.error, error: true }));
		} else {
			yield put(Action.fetchAdvertisesSuccess(dataSet.resultSets));
			yield put(closeMessageDialog());
			yield put(performSearch());
			yield fork(nonBlockingLoadImages, dataSet.resultSets.ads);
		}
		yield put(finishLoading());
	} catch (error) {
		yield put(openMessageDialog({ message: error as string, error: true }));
	}
}

function* selectSearchTerm(action: AnyAction): TypedSaga {
	try {
		yield put(loadingData(true));
		const newSearchTermsData = yield call(AdInfo.searchTerm, action.term);
		yield put(Action.searchTerms(Action.ADD_SEARCHTERMS, newSearchTermsData.searchTerms));
		yield put(Action.updateStateModelData(newSearchTermsData.searchData));
		const requestData = yield select((state: { MODELS: Record<string, any> }) => state.MODELS);
		const newRequestData = { ...requestData, start: 0 };
		const dataSet = yield call(AdInfo.searchAdvertise, newRequestData);
		if (dataSet.error) {
			yield put(openMessageDialog({ message: dataSet.error, error: true }));
		} else {
			yield put(Action.fetchAdvertisesSuccess(dataSet.resultSets));
			yield put(closeMessageDialog());
			yield put(performSearch());
			yield fork(nonBlockingLoadImages, dataSet.resultSets.ads);
		}
		yield put(finishLoading());
	} catch (error) {
		yield put(openMessageDialog({ message: error as string, error: true }));
	}
}

function* fetchUserAdvertise(action: AnyAction): TypedSaga {
	try {
		yield put(loadingData(true));
		const dataSet = yield call(AdInfo.fetchUserAdvertise, action.advertiseId);
		if (dataSet.error) {
			yield put(openMessageDialog({ message: dataSet.error, error: true }));
		} else {
			yield put(Action.updateStateModelData(dataSet.resultSets));
		}
		yield put(finishLoading());
	} catch (error) {
		yield put(openMessageDialog({ message: error as string, error: true }));
	}
}

function* fetchUserData(action: AnyAction): TypedSaga {
	try {
		yield put(loadingData(true));
		const [...dataSets] = yield all(
			action.args.map((arg: Omit<UserDataFetchArg, 'page'> & { page?: UserDataFetchArg['page'] }) =>
				call(UserFunction.fetchUserDataFromServer, { ...arg, page: arg.page })
			)
		);
		if (dataSets.length) {
			yield put(Action.fetchUserDataSuccess(dataSets));
		} else {
			yield put(openMessageDialog({ message: getLabel('unknown_error'), error: true }));
		}
		yield put(finishLoading());
	} catch (error) {
		yield put(openMessageDialog({ message: error as string, error: true }));
	}
}

function* nonBlockingLoadImages(ads: { picture_id: string | number }[]): TypedSaga {
	const images = yield call(asyncLoadImages, ads);
	yield put(Action.asyncImageLoaded(images));
}

function asyncLoadImages(ads: { picture_id: string | number }[]): Promise<string[]> {
	return Promise.all(
		ads.map((ad) => {
			return new Promise<string>((res) => {
				let img = new Image();
				img.src = `${smallImageSrc}${ad.picture_id}.jpg`;
				img.onload = () => {
					res('' + ad.picture_id);
				};
			});
		})
	);
}

function* resumeSendingPosts(): TypedSaga {
	const queue: RootState['syncPostQueue']['pendingActions'] = yield select((state: RootState) => state.syncPostQueue.pendingActions);
	if (!queue.length) return;

	try {
		// resume sending posts that were queued while offline
		yield put(loadingData()); // turn on spinner

		let syncedCount = 0;

		for (const queuedAction of queue) {
			const formData: FormData = yield call(buildFormDataFromQueue, queuedAction);
			// 1. Submit one item at a time
			yield call(Http.submitQueuedPost, formData);

			// 2. Clean up its files right away
			if (queuedAction.files) {
				for (const storageKey of Object.values(queuedAction.files)) {
					yield call([localforage, localforage.removeItem], storageKey);
				}
			}

			// 3. Dequeue immediately so it won't duplicate if the next item fails
			yield put(dequeuePostAction(queuedAction.id));
			syncedCount++;
		}

		yield put(openMessageDialog({ message: `${syncedCount} post(s) resumed and added successfully` }));
	} catch (error) {
		yield put(openMessageDialog({ message: error as string, error: true }));
	} finally {
		yield put(finishLoading()); // turn off spinner
	}
}

function* sendFormData(action: AnyAction): TypedSaga {
	try {
		const { formName, post } = action;
		if (post) {
			yield put(loadingData()); // turn on spinner for post form submission
		}

		const { data }: ApiResponse = yield call(submitFormData, formName, post);

		if (data.sessionExpire) {
			route.location('user-account');
		} else if (data.error) {
			if (post) {
				yield put(finishLoading()); // turn off spinner for post form submission
			}
			yield put(openMessageDialog({ message: data.error, error: true }));
		} else {
			if (post) {
				yield put(finishLoading()); // turn off spinner for post form submission
				if (data.refresh === 'categories') {
					yield put(Action.fetchUserData([{ dataKey: 'profile' }, { dataKey: 'categories' }]));
				} else if (data.refresh === 'subCategories') {
					yield put(Action.fetchUserData([{ dataKey: 'profile' }, { dataKey: 'subCategories' }]));
				}

				if (data.load) {
					Cache.clear();
					yield put(closeMessageDialog());
					route.location(`ad-detail/${data.load}`);
				} else if (data.page === 'save-category' || data.page === 'save-subcategory') {
					route.location(data.page);
				}
			} else {
				yield put(closeBoxDialog());
				yield put(clearErrors());
				if (routes[formName] && routes[formName]['page']) {
					if (data.user) {
						yield put(Action.fetchUserData([{ dataKey: 'profile' }]));
					}
					route.location(routes[formName]['page']);
				}
			}

			if (data.message) {
				yield put(openMessageDialog({ message: data.message }));
			}
		}
	} catch (error: any) {
		yield put(openMessageDialog({ message: error.error, error: true }));
		yield put(finishLoading());
	}
}

/*
 * @description list of saga events, add whatever is needed
 */
export default function* RootSaga(): TypedSaga {
	yield all([
		takeLatest(Action.FETCH_ADVERTISES, fetchAdvertises),
		takeLatest(Action.FETCH_ADVERTISE, fetchAdvertise),
		takeLatest(Action.SEARCH_ADVERTISE, searchAdvertise),
		takeLatest(Action.SELECT_SEARCH_TERM, selectSearchTerm),
		takeLatest(Action.FETCH_USER_ADVERTISE, fetchUserAdvertise),
		takeLatest(Action.KEY_WORD_SEARCH, keyWordSearch),
		takeEvery(Action.FETCH_USER_DATA, fetchUserData),
		takeEvery(Action.SEND_FORM_DATA, sendFormData),
		takeLeading(Action.BACK_ONLINE_AND_SERVER_HEALTHY, resumeSendingPosts),
		fork(watchOnlineSync),
		fork(watchServerSync)
	]);
}
