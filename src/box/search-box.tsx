import React from 'react';
import CategoryList from '../ad/category-list';
import ItemList from '../ad/item-list';
import ProvinceList from '../ad/province-list';
import CityList from '../ad/city-list';
import { changeAdKeyword, searchAdvertise } from '../action';
import type { SearchMode } from '../types/ad';
import { useSelector, useDispatch } from 'react-redux';
import RootReducer from '../reducer';
import { useLocalizationContext } from '../context/localization-context';
import { useReferenceContext } from '../context/reference-context';
import { CancelButton } from './form-fields';

type RootState = ReturnType<typeof RootReducer>;

const SearchBox = ({ close }: { close: () => void }) => {
	const MODELS = useSelector((state: RootState) => state.MODELS);

	const { getLocalizedLabel } = useLocalizationContext();
	const { createActionReference } = useReferenceContext();
	const dispatch = useDispatch();

	const SEARCH: SearchMode = 'Search';

	return (
		<div id='search_box' className='ad_action_box box-in' ref={createActionReference}>
			<form name='search_advertise'>
				<div className='account_box_title'>{getLocalizedLabel('c_search_title')}</div>
				<div className='account_box_field'>
					<CategoryList SEARCH={SEARCH} />
				</div>
				<div className='account_box_field'>
					<ItemList SEARCH={SEARCH} />
				</div>
				<div className='account_box_field'>
					<ProvinceList SEARCH={SEARCH} />
				</div>
				<div className='account_box_field'>
					<CityList SEARCH={SEARCH} />
				</div>
				<div className='account_box_field'>
					<input
						type='text'
						name='ad_keyword'
						defaultValue={MODELS['adKeyword'] as string}
						onChange={(e) => dispatch(changeAdKeyword(e.target.value))}
						placeholder={getLocalizedLabel('c_keyword_placeholder')}
					/>
				</div>
				<div className='account_box_label'>
					<div className='btn-toolbar' role='toolbar'>
						<button
							type='button'
							className='btn btn-success btn-sm'
							onClick={() => dispatch(searchAdvertise())}
						>
							{getLocalizedLabel('c_search_btn')}
						</button>
						<CancelButton close={close} />
					</div>
				</div>
			</form>
		</div>
	);
};

export default SearchBox;
