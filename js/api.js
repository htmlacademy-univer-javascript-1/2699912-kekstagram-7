const API_URL = 'https://29.javascript.htmlacademy.pro/kekstagram';
const DATA_URL = `${API_URL}/data`;

const checkResponse = (response, errorMessage) => {
  if (!response.ok) {
    throw new Error(errorMessage);
  }
};

const getPhotos = () => fetch(DATA_URL)
  .then((response)=>{
    checkResponse(response, 'Не удалось загрузить фотографии.');
    return response.json();
  });

const sendPhoto = (formData) => fetch(API_URL,{
  method: 'POST',
  body: formData,
})
  .then((response) => {
    checkResponse(response, 'Не удалось отправить фотографию.');
  });
export { getPhotos, sendPhoto };
