import { sendPhoto } from './api.js';

const MAX_HASHTAGS = 5;
const MAX_HASHTAG_LENGTH = 20;
const MAX_COMMENT_LENGTH = 140;
const HASHTAG_FORMAT_PRIORITY = 3;
const HASHTAG_COUNT_PRIORITY = 2;
const HASHTAG_UNIQUENESS_PRIORITY = 1;
const HASHTAG_PATTERN = /^#[a-zа-яё0-9]+$/i;
const SCALE_STEP = 25;
const MIN_SCALE = 25;
const MAX_SCALE = 100;
const FULL_SCALE_PERCENT = 100;
const DECIMAL_RADIX = 10;
const EFFECTS = {
  chrome: { filter: 'grayscale', min: 0, max: 1, step: 0.1, unit: '' },
  sepia: { filter: 'sepia', min: 0, max: 1, step: 0.1, unit: '' },
  marvin: { filter: 'invert', min: 0, max: 100, step: 1, unit: '%' },
  phobos: { filter: 'blur', min: 0, max: 3, step: 0.1, unit: 'px' },
  heat: { filter: 'brightness', min: 1, max: 3, step: 0.1, unit: '' },
};


const uploadForm = document.querySelector('.img-upload__form');
const submitButton = uploadForm.querySelector('[type="submit"]');
const uploadOverlay = uploadForm.querySelector('.img-upload__overlay');
const uploadInput = uploadForm.querySelector('.img-upload__input');
const uploadCancel = uploadForm.querySelector('.img-upload__cancel');
const hashtagInput = uploadForm.querySelector('.text__hashtags');
const commentInput = uploadForm.querySelector('.text__description');
const previewImage = uploadForm.querySelector('.img-upload__preview img');
const scaleValue = uploadForm.querySelector('.scale__control--value');
const scaleSmaller = uploadForm.querySelector('.scale__control--smaller');
const scaleBigger = uploadForm.querySelector('.scale__control--bigger');
const effectsList = uploadForm.querySelector('.effects__list');
const effectPreviews=effectsList.querySelectorAll('.effects__preview');
const defaultPreviewSource=previewImage.src;
let previewUrl=null;
const effectLevel = uploadForm.querySelector('.img-upload__effect-level');
const effectLevelValue = uploadForm.querySelector('.effect-level__value');
const effectSlider = uploadForm.querySelector('.effect-level__slider');

const initEffectSlider = () =>{
  if (effectSlider.noUiSlider){
    return;
  }
  window.noUiSlider.create(effectSlider,{
    range:{
      min:EFFECTS.chrome.min,
      max: EFFECTS.chrome.max,
    },
    start:EFFECTS.chrome.max,
    step:EFFECTS.chrome.step,
  });
};

let pristine;

const getHashtags = (value) => {
  const trimmedValue = value.trim();
  if (trimmedValue === ''){
    return[];
  }
  return trimmedValue.split(/\s+/);
};

const hasValidHashtags = (value)=>{
  const hashtags = getHashtags(value);
  for(let index = 0; index < hashtags.length; index++){
    const hashtag = hashtags[index];
    if (hashtag.length>MAX_HASHTAG_LENGTH || !HASHTAG_PATTERN.test(hashtag)){
      return false;
    }
  }
  return true;
};

const hasAllowedHashtagCount=(value)=>{
  const hashtags=getHashtags(value);
  return hashtags.length<=MAX_HASHTAGS;
};

const hasUniqueHashtags=(value)=>{
  const hashtags=getHashtags(value.toLowerCase());

  for(let i = 0; i<hashtags.length;i++){
    for(let nextI=i+1; nextI<hashtags.length;nextI++){
      if (hashtags[i] === hashtags[nextI]){
        return false;
      }
    }
  }
  return true;
};

const hasValidCommentLength=(value)=>value.length<=MAX_COMMENT_LENGTH;

const setImageScale = (scale) => {
  const scalePercent = `${scale}%`;

  scaleValue.value = scalePercent;
  scaleValue.setAttribute('value', scalePercent);
  previewImage.style.transform = `scale(${scale/FULL_SCALE_PERCENT})`;
};

const onScaleSmallerClick = () => {
  const scale = parseInt(scaleValue.value,DECIMAL_RADIX);
  if (scale>MIN_SCALE){
    setImageScale(scale-SCALE_STEP);
  }
};

const onScaleBiggerClick = () => {
  const scale =parseInt(scaleValue.value,DECIMAL_RADIX);
  if (scale<MAX_SCALE){
    setImageScale(scale+SCALE_STEP);
  }
};

const resetEffect = () => {
  effectLevel.classList.add('hidden');
  effectLevelValue.value='';
  previewImage.style.removeProperty('filter');
};

const onEffectSliderUpdate = (values) => {
  const selectedEffect=effectsList.querySelector('input[name="effect"]:checked');
  const effect=EFFECTS[selectedEffect.value];
  if(!effect){
    return;
  }
  const value = Number(values[0]);
  effectLevelValue.value = value;
  previewImage.style.filter = `${effect.filter}(${value}${effect.unit})`;
};

const onEffectsListChange = (evt) => {
  const effect = EFFECTS[evt.target.value];
  if (!effect) {
    resetEffect();
    return;
  }
  effectLevel.classList.remove('hidden');

  effectSlider.noUiSlider.updateOptions({
    range:{
      min:effect.min,
      max:effect.max,
    },
    step: effect.step,
    start:effect.max,
  });
};

let uploadMessage = null;

const uploadMessageHandlers = {
  close() {
    document.removeEventListener('keydown', uploadMessageHandlers.onKeydown);
    uploadMessage.removeEventListener('click', uploadMessageHandlers.onClick);
    uploadMessage.remove();
    uploadMessage = null;
  },

  onKeydown(evt) {
    if (evt.key === 'Escape') {
      evt.preventDefault();
      uploadMessageHandlers.close();
    }
  },

  onClick(evt) {
    const isBackgroundClick = evt.target === uploadMessage;
    const closeButton = evt.target.closest('.success__button, .error__button');

    if (isBackgroundClick || closeButton) {
      uploadMessageHandlers.close();
    }
  },
};

const showUploadMessage = (templateId, buttonSelector) => {
  const template = document.querySelector(templateId);
  uploadMessage = template.content.firstElementChild.cloneNode(true);

  const button = uploadMessage.querySelector(buttonSelector);

  uploadMessage.addEventListener('click', uploadMessageHandlers.onClick);
  document.addEventListener('keydown', uploadMessageHandlers.onKeydown);
  document.body.append(uploadMessage);

  button.focus();
};

const resetImagePreview = () => {
  if (previewUrl === null){
    return;
  }

  previewImage.src = defaultPreviewSource;

  effectPreviews.forEach((effectPreview) => {
    effectPreview.style.removeProperty('background-image');
  });

  URL.revokeObjectURL(previewUrl);
  previewUrl=null;
};

const showImagePreview = (file) => {
  resetImagePreview();

  previewUrl = URL.createObjectURL(file);
  previewImage.src = previewUrl;

  effectPreviews.forEach((effectPreview) => {
    effectPreview.style.backgroundImage = `url("${previewUrl}")`;
  });
};

const uploadFormHandlers = {
  onSubmit(evt) {
    evt.preventDefault();

    if (submitButton.disabled || !pristine.validate()) {
      return;
    }

    const formData = new FormData(uploadForm);
    submitButton.disabled = true;

    sendPhoto(formData)
      .then(() => {
        uploadFormHandlers.close();
        showUploadMessage('#success', '.success__button');
      })
      .catch(() => {
        showUploadMessage('#error', '.error__button');
      })
      .then(() => {
        submitButton.disabled = false;
      });
  },

  close() {
    uploadOverlay.classList.add('hidden');
    document.body.classList.remove('modal-open');

    document.removeEventListener('keydown', uploadFormHandlers.onKeydown);
    uploadCancel.removeEventListener('click', uploadFormHandlers.onCancelClick);
    uploadForm.removeEventListener('submit', uploadFormHandlers.onSubmit);

    scaleSmaller.removeEventListener('click', onScaleSmallerClick);
    scaleBigger.removeEventListener('click', onScaleBiggerClick);
    effectsList.removeEventListener('change', onEffectsListChange);
    effectSlider.noUiSlider.off('update');

    uploadForm.reset();
    resetImagePreview();
    resetEffect();
    setImageScale(MAX_SCALE);
    pristine.reset();
  },

  onKeydown(evt) {
    const isTextField = evt.target === hashtagInput || evt.target === commentInput;

    if (submitButton.disabled || uploadMessage) {
      return;
    }

    if (evt.key === 'Escape' && !isTextField) {
      evt.preventDefault();
      uploadFormHandlers.close();
    }
  },

  onCancelClick(evt) {
    evt.preventDefault();

    if (submitButton.disabled) {
      return;
    }

    uploadFormHandlers.close();
  },
};

const initPristine = () => {
  if (pristine) {
    return;
  }
  pristine = new window.Pristine(uploadForm,{
    classTo: 'img-upload__field-wrapper',
    errorTextParent: 'img-upload__field-wrapper',
    errorTextClass: 'img-upload__field-error',
  }, false);

  pristine.addValidator(
    hashtagInput,
    hasValidHashtags,
    `После # допустимы только буквы и цифры. Длина хэштега - не больше ${MAX_HASHTAG_LENGTH} символов вместе с #.`,
    HASHTAG_FORMAT_PRIORITY,
    true,
  );

  pristine.addValidator(
    hashtagInput,
    hasAllowedHashtagCount,
    `Указывать не больше ${MAX_HASHTAGS} #.`,
    HASHTAG_COUNT_PRIORITY,
    true,
  );

  pristine.addValidator(
    hashtagInput,
    hasUniqueHashtags,
    '# не должны повторяться',
    HASHTAG_UNIQUENESS_PRIORITY,
    true,
  );

  pristine.addValidator(
    commentInput,
    hasValidCommentLength,
    `Комментарий должен содержать не больше ${MAX_COMMENT_LENGTH} символов.`,
  );

};

const openUploadForm = () => {
  initPristine();
  initEffectSlider();
  resetEffect();

  uploadOverlay.classList.remove('hidden');
  document.body.classList.add('modal-open');

  document.addEventListener('keydown', uploadFormHandlers.onKeydown);
  uploadCancel.addEventListener('click', uploadFormHandlers.onCancelClick);
  uploadForm.addEventListener('submit', uploadFormHandlers.onSubmit);
  scaleSmaller.addEventListener('click', onScaleSmallerClick);
  scaleBigger.addEventListener('click', onScaleBiggerClick);
  effectsList.addEventListener('change', onEffectsListChange);
  effectSlider.noUiSlider.on('update', onEffectSliderUpdate);
};

const onUploadInputChange = () => {
  const file = uploadInput.files[0];

  if (file){
    showImagePreview(file);
    openUploadForm();
  }
};


const initUploadForm = () => {
  uploadInput.addEventListener('change', onUploadInputChange);
};
export { initUploadForm };
