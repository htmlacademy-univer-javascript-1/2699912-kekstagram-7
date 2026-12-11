const COMMENTS_STEP = 5;

const bigPicture = document.querySelector('.big-picture');
const bigPictureImg = bigPicture.querySelector('.big-picture__img img');
const likesCount = bigPicture.querySelector('.likes-count');
const commentsCount = bigPicture.querySelector('.comments-count');
const socialComments = bigPicture.querySelector('.social__comments');
const socialCaption = bigPicture.querySelector('.social__caption');
const socialCommentCount = bigPicture.querySelector('.social__comment-count');
const commentsLoader = bigPicture.querySelector('.comments-loader');
const bigPictureCancel = bigPicture.querySelector('.big-picture__cancel');
const commentTemplate = socialComments.querySelector('.social__comment');

let currentComments=[];
let shownCommentsCount=0;

const createCommentElement=(comment)=>{
  const commentElement=commentTemplate.cloneNode(true);
  const avatar = commentElement.querySelector('.social__picture');

  avatar.src = comment.avatar;
  avatar.alt = comment.name;
  commentElement.querySelector('.social__text').textContent=comment.message;

  return commentElement;
};

const renderNextComments=()=>{
  const nextComments = currentComments.slice(shownCommentsCount, shownCommentsCount+COMMENTS_STEP);
  const fragment = document.createDocumentFragment();
  nextComments.forEach((comment)=>{
    fragment.appendChild(createCommentElement(comment));
  });
  socialComments.appendChild(fragment);
  shownCommentsCount+=nextComments.length;
  socialCommentCount.firstChild.textContent=`${shownCommentsCount} из `;
  if(shownCommentsCount>=currentComments.length){
    commentsLoader.classList.add('hidden');
  } else{
    commentsLoader.classList.remove('hidden');
  }
};

const bigPictureHandlers = {
  close() {
    bigPicture.classList.add('hidden');
    document.body.classList.remove('modal-open');

    document.removeEventListener('keydown', bigPictureHandlers.onDocumentKeydown);
    bigPictureCancel.removeEventListener('click', bigPictureHandlers.onCloseButtonClick);
    commentsLoader.removeEventListener('click', bigPictureHandlers.onCommentsLoaderClick);
  },

  onDocumentKeydown(evt) {
    if (evt.key === 'Escape') {
      evt.preventDefault();
      bigPictureHandlers.close();
    }
  },

  onCloseButtonClick() {
    bigPictureHandlers.close();
  },

  onCommentsLoaderClick() {
    renderNextComments();
  },
};

const renderBigPicture=(photo)=>{
  bigPictureImg.src=photo.url;
  likesCount.textContent=photo.likes;
  commentsCount.textContent=photo.comments.length;
  socialCaption.textContent=photo.description;
  currentComments=photo.comments;
  shownCommentsCount=0;
  socialComments.textContent='';
  renderNextComments();
};

const addBigPictureListeners = () => {
  document.addEventListener('keydown', bigPictureHandlers.onDocumentKeydown);
  bigPictureCancel.addEventListener('click', bigPictureHandlers.onCloseButtonClick);
  commentsLoader.addEventListener('click', bigPictureHandlers.onCommentsLoaderClick);
};

const openBigPicture=(photo)=>{
  renderBigPicture(photo);
  bigPicture.classList.remove('hidden');
  document.body.classList.add('modal-open');
  addBigPictureListeners();
};
export { openBigPicture };

