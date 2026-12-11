import { debounce } from './util.js';
import { renderThumbnails} from './pictures.js';

const RANDOM_PHOTOS_COUNT=10;
const ACTIVE_FILTER_CLASS='img-filters__button--active';
const INACTIVE_FILTERS_CLASS='img-filters--inactive';
const RANDOM_FILTER_ID = 'filter-random';
const DISCUSSED_FILTER_ID='filter-discussed';

const filters = document.querySelector('.img-filters');

const getRandomPhotos = (photos)=>{
  const availablePhotos = photos.slice();
  const randomPhotos=[];

  while (randomPhotos.length<RANDOM_PHOTOS_COUNT && availablePhotos.length>0){
    const index = Math.floor(Math.random()*availablePhotos.length);
    const photo = availablePhotos[index];

    randomPhotos.push(photo);
    availablePhotos.splice(index,1);
  }
  return randomPhotos;
};

const comparePhotosByComments = (firstPhoto,secondPhoto)=>
  secondPhoto.comments.length-firstPhoto.comments.length;

let activeButton;
let renderWithDelay;
let originalPhotos;
let discussedPhotos;

const onFilterClick=(evt)=>{
  const button = evt.target.closest('.img-filters__button');

  if (!button){
    return;
  }
  evt.preventDefault();
  activeButton.classList.remove(ACTIVE_FILTER_CLASS);
  button.classList.add(ACTIVE_FILTER_CLASS);
  activeButton=button;

  renderWithDelay(button.id,originalPhotos,discussedPhotos);
};

const renderFilteredPhotos = (filterId, photos, sortedPhotos) => {
  switch (filterId) {
    case RANDOM_FILTER_ID:
      renderThumbnails(getRandomPhotos(photos));
      break;
    case DISCUSSED_FILTER_ID:
      renderThumbnails(sortedPhotos);
      break;
    default:
      renderThumbnails(photos);
  }
};

const initFilters=(photos)=>{
  originalPhotos=photos;
  discussedPhotos= photos.slice().sort(comparePhotosByComments);
  activeButton=filters.querySelector(`.${ACTIVE_FILTER_CLASS}`);
  renderWithDelay=debounce(renderFilteredPhotos);
  filters.addEventListener('click', onFilterClick);
  filters.classList.remove(INACTIVE_FILTERS_CLASS);
};

export {initFilters};
