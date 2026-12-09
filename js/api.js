const API_URL = 'https://29.javascript.htmlacademy.pro/kekstagram';
const DATA_URL=`${API_URL}/data`;

const getPhotos =()=>fetch(DATA_URL)
  .then((response)=>{
    if (!response.ok){
      throw new Error('Не удалось загрузить фотографии.');
    }
    return response.json();
  });

const sendPhoto=(formData)=>fetch(API_URL,{
  method:'POST',
  body: formData,
})
  .then((response)=>{
    if (!response.ok){
      throw new Error('Не удалось отправить фотографию.');
    }
  });
export {getPhotos,sendPhoto};
