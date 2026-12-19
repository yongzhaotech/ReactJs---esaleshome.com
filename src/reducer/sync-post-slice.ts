//syncPostQueue
import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit'

export type OfflinePayload = {
    id: string;
    fields: Record<string, string>;
    files?: Record<string, string>; // maps input name -> localforage key
}
type SyncPostQueueState = {
    pendingActions: OfflinePayload[];
};
const initialState: SyncPostQueueState = {
    pendingActions: [],
};

const syncPostQueueSlice = createSlice({
    name: 'syncPostQueue',
    initialState,
    reducers: {
        enqueuePostAction: (state, action: PayloadAction<OfflinePayload>) => {
            // action.payload: { id, endpoint, method, body, tempId }
            state.pendingActions.push(action.payload);
        },
        dequeuePostAction: (state, action: PayloadAction<string>) => {
            state.pendingActions = state.pendingActions.filter(
                (item) => item.id !== action.payload
            );
        },
    },
});

export const { enqueuePostAction, dequeuePostAction } = syncPostQueueSlice.actions;
export const syncPostQueue = syncPostQueueSlice.reducer;
