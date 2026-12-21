import React from 'react';
import { MessageDialog } from './message-dialog';
import { BoxDialog } from './box-dialog';
import { ImageDialog } from './image-dialog';
import { LoadingDialog } from './loading-dialog';

export const Shareds = () => (
	<>
		<MessageDialog />
		<BoxDialog />
		<ImageDialog />
		<LoadingDialog />
	</>
);
