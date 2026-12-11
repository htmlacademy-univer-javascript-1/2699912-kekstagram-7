import { renderThumbnails } from './pictures.js';
import { initUploadForm } from './upload-form.js';
import { getPhotos } from './api.js';
import { initFilters } from './filters.js';

initUploadForm();

getPhotos()
  .then((photos)=>{
    renderThumbnails(photos);
    initFilters(photos);
  })
  .catch(()=>{
    const errorMessage = document.createElement('p');
    errorMessage.classList.add('data-error');
    errorMessage.textContent='Не удалось загрузить фотографии. Обновите страницу и попробуйте еще раз.';
    errorMessage.setAttribute('role','alert');
    document.body.append(errorMessage);
  });
