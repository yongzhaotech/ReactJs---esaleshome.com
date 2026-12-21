import React from 'react';
import { MessageDialog } from './message-dialog';
import { BoxDialog } from './box-dialog';
import { ImageDialog } from './image-dialog';
import Loading from './loading';

export const Shareds = () => (
	<>
		<MessageDialog />
		<BoxDialog />
		<ImageDialog />
		<Loading />
	</>
);
