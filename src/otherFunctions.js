export default function getBtnValue() {
  const unitBtn = document.querySelector('#change-unit-btn');
  const unitSpans = unitBtn.querySelectorAll('span:not(.divider)');
  let metric;

  if (unitSpans[0].classList.contains('active')) {
    metric = 'metric';
  } else {
    metric = 'us';
  }
  return metric;
}
