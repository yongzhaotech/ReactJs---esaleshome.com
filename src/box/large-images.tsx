import React, { useRef } from 'react';
import { largeImageSrc } from '../common/config';
import type { Identifier } from '../types/common';
import { useAdvertiseFunctions, hasPrevImage, hasNextImage } from '../hook/advertise-hook';

export type ImageItem = {
	i: Identifier;
};

type ImageProps = {
	listImages: ImageItem[];
	currentImage: Identifier;
};

const LargeImages = ({ listImages, currentImage }: ImageProps) => {
	const { nextImage, prevImage, clearLargeImage } = useAdvertiseFunctions();
	const currentImageReference = useRef<HTMLDivElement>(null);

	return (
		<>
			<div className='image-toggle'>
				<button
					type='button'
					className={`toggler${!hasPrevImage(listImages, currentImage) ? ' invisible' : ''}`}
					aria-label='show previous large image'
					onClick={() => {
						if (currentImageReference.current) {
							prevImage(listImages, currentImage, currentImageReference.current);
						}
					}}
				>
					Previous
				</button>
				<button
					type='button'
					className='toggler'
					aria-label={'close large image'}
					onClick={() => {
						clearLargeImage(currentImageReference.current!);
					}}
				>
					Close
				</button>
				<button
					type='button'
					className={`toggler${!hasNextImage(listImages, currentImage) ? ' invisible' : ''}`}
					aria-label='show next large image'
					onClick={() => {
						if (currentImageReference.current) {
							nextImage(listImages, currentImage, currentImageReference.current);
						}
					}}
				>
					Next
				</button>
			</div>
			{listImages.map((img) => {
				return +currentImage === +img.i ? (
					<div key={img.i} className='fade-in' ref={currentImageReference}>
						<img className='large-image' src={`${largeImageSrc}${img.i}.jpg`} alt='' />
					</div>
				) : null;
			})}
		</>
	);
};

export default LargeImages;
