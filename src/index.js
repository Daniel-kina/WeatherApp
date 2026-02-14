import './general.css';
import './header.css';
import './main.css';
import getWeatherData from './weather';
import {
  drawSearchbarErrorMessage,
  drawTempBtn,
  drawWeather,
  drawLoadingIcon,
  removeLoadingIcon,
} from './drawDom';
import getBtnValue from './otherFunctions';

const form = document.querySelector('.searchbar');
const search = document.querySelector('#search');
const tempBtn = document.querySelector('#change-unit-btn');
let currentWeather;

function searchbarIsValid(element) {
  if (element.validity.valueMissing) {
    return false;
  }
  return true;
}

async function DisplayWeatherData(e) {
  const formElement = e.target;
  const inputElement = formElement.querySelector('input');
  let loadingIcon;
  const city = inputElement.value;

  if (searchbarIsValid(inputElement)) {
    try {
      loadingIcon = drawLoadingIcon();
      const unit = getBtnValue();
      currentWeather = await getWeatherData(city, unit);
      drawWeather(currentWeather);
    } catch (error) {
      console.log(error);
    } finally {
      loadingIcon.remove();
      removeLoadingIcon();
    }
  } else {
    drawSearchbarErrorMessage(formElement);
  }
}

form.addEventListener('submit', (e) => {
  e.preventDefault();
  DisplayWeatherData(e);
});

search.addEventListener('input', () => {
  const errorMessage = form.querySelector('.error-message');
  if (errorMessage) {
    errorMessage.remove();
  }
});

tempBtn.addEventListener('click', () => {
  drawTempBtn(tempBtn);
});
