const RERENDER_DELAY = 500;
const getRandomInteger = (a,b) =>{
  const lower = Math.ceil(Math.min(a,b));
  const upper = Math.floor(Math.max(a,b));
  const result = Math.random()*(upper-lower+1)+lower;
  return Math.floor(result);
};

const getRandomArrayElement = (array) => array[getRandomInteger(0,array.length-1)];

const debounce = (callback, timeoutDelay = RERENDER_DELAY) => {
  let timeoutId;

  return(...args) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => callback(...args), timeoutDelay);
  };
};

export{ getRandomInteger, getRandomArrayElement,debounce };
