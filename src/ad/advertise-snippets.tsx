import React from 'react';
import AdvertiseSnippet from './advertise-snippet';
import type { Advertise } from '../types/ad';

interface AdvertiseSnippetsProps {
	ads: Advertise[];
	shell?: boolean;
}

const AdvertiseSnippets = ({ ads, shell = false }: AdvertiseSnippetsProps) => (
	<div className='grid-container'>
		{ads.map(ad => <AdvertiseSnippet key={ad.id} ad={ad} shell={shell} />)}
	</div>
);

export default React.memo(AdvertiseSnippets);
