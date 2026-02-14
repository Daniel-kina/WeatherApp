export function drawSearchbarErrorMessage(element) {
  const errorSpan = document.createElement('span');
  errorSpan.classList.add('error-message');
  errorSpan.textContent = 'Cannot be empty';

  element.appendChild(errorSpan);
  return element;
}

export function drawTempBtn(button) {
  const unitSpans = button.querySelectorAll('span:not(.divider)');
  unitSpans.forEach((span) => {
    span.classList.toggle('active');
  });
}

export function drawWeather(currentWeather) {
  const weatherContainer = document.querySelector('.weather-container');
  const cityDOM = weatherContainer.querySelector('.city-name');
  const tempDOM = weatherContainer.querySelector('.temp');
  // const tempIcon = weatherContainer.querySelector('.sun-drawing');

  const cityName = currentWeather.address;
  const currentTemp = currentWeather.currentConditions.temp;
  // const currentCondition = currentWeather.currentConditions.conditions;

  cityDOM.textContent = cityName;
  tempDOM.textContent = `${currentTemp}°`;
  /*
  switch (currentCondition) {
    case 'Rain, Partially cloudy':
      
      break;
  }
      */
}

export function drawLoadingIcon() {
  const container = document.querySelector('.current-weather');

  const containerChildren = Array.from(container.children);

  containerChildren.forEach((element) => {
    element.classList.add('invis');
  });

  const div = document.createElement('div');

  div.classList.add('loader');

  container.appendChild(div);

  return div;
}

export function removeLoadingIcon() {
  const container = document.querySelector('.current-weather');

  const containerChildren = Array.from(container.children);

  containerChildren.forEach((element) => {
    element.classList.remove('invis');
  });
}
