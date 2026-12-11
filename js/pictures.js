import { openBigPicture } from './big-picture.js';

const picturesTemplate = document.querySelector('#picture')
  .content
  .querySelector('.picture');

const picturesContainer=document.querySelector('.pictures');

const renderThumbnails=(photos)=>{
  const oldPictures = picturesContainer.querySelectorAll('.picture');

  oldPictures.forEach((picture)=>{
    picture.remove();
  });
  const fragment = document.createDocumentFragment();

  photos.forEach((photo)=>{
    const photoElement = picturesTemplate.cloneNode(true);
    const image = photoElement.querySelector('img');

    image.src = photo.url;
    image.alt = photo.description;
    photoElement.querySelector('.picture__likes').textContent = photo.likes;
    photoElement.querySelector('.picture__comments').textContent = photo.comments.length;

    photoElement.addEventListener('click', (evt) =>{
      evt.preventDefault();
      openBigPicture(photo);
    });

    fragment.appendChild(photoElement);
  });
  picturesContainer.appendChild(fragment);
};

export{ renderThumbnails };
