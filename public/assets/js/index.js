const userImg = document.getElementById('imgUser');
const buttonRemove = document.getElementById('buttonRemove');
const buttonChange = document.getElementById('buttonChange');
const nameUser = document.getElementById('nameUser');
const errorName = document.getElementById('errorName');
const userEmail = document.getElementById('userEmail');
const errorEmail = document.getElementById('errorEmail');
const userGit = document.getElementById('userGit');
const errorGit = document.getElementById('errorGit');
const fileInput = document.getElementById('fileInput');
const contentChange = document.getElementById('contentChange');
const slectImg = document.getElementById('slectImg');
const errorText = document.getElementById('errorText');
const buttonGenerate = document.getElementById('buttonGenerate');
const ticketG = document.getElementById('ticketG');
const ticketC = document.getElementById('ticketC');

const spanName = document.getElementById('spanName');
const spanEmail = document.getElementById('spanEmail');
const spanDate = document.getElementById('spanDate');
const userImage = document.getElementById('userImage');
const nameTicket = document.getElementById('nameTicket');
const gitTicket = document.getElementById('gitTicket');
const numberTicket = document.getElementById('numberTicket');

ticketC.classList.add('hidden');
ticketG.classList.remove('hidden');

contentChange.classList.add('active');
slectImg.classList.remove('active');

fileInput.addEventListener('change', mostrarImagen);
buttonRemove.addEventListener('click', eliminarImg);
buttonChange.addEventListener('click', cambiarImagen);
buttonGenerate.addEventListener('click', generateTicket);

function mostrarImagen() {
  const file = fileInput.files[0];

  if (!file) {
    return;
  }
  const extensionesPermitidas = ['png', 'jpg', 'jpeg', 'webp'];

  const extension = file.name.split('.').pop().toLowerCase();

  if (!extensionesPermitidas.includes(extension)) {
    errorText.textContent = 'Solo se permiten archivos PNG o JPG';

    errorText.classList.add('active-error');

    fileInput.value = '';

    return;
  }
  // eslint-disable-next-line no-undef
  const imageUrl = URL.createObjectURL(file);
  console.log(userImg);
  userImg.style.backgroundImage = `url(${imageUrl})`;
  contentChange.classList.remove('active');
  slectImg.classList.add('active');
}

function eliminarImg() {
  fileInput.value = '';
  userImg.style.backgroundImage = '';
  contentChange.classList.add('active');
  slectImg.classList.remove('active');
}

function cambiarImagen() {
  fileInput.click();
}

function generateTicket(event) {
  event.preventDefault();
  const fecha = new Date();
  const meses = [
    'Jan',
    'Feb',
    'Mar',
    'Apr',
    'May',
    'Jun',
    'Jul',
    'Aug',
    'Sep',
    'Oct',
    'Nov',
    'Dec',
  ];
  console.log('estas realizando click');

  if (!fileInput.files[0]) {
    errorText.classList.add('active-error');
  } else {
    errorText.classList.remove('active-error');
  }

  if (!nameUser.value) {
    errorName.classList.add('active-error');
  } else {
    errorName.classList.remove('active-error');
  }

  if (!userEmail.value) {
    errorEmail.classList.add('active-error');
  } else {
    spanEmail.textContent = userEmail.value;

    errorEmail.classList.remove('active-error');
  }

  if (!userGit.value) {
    errorGit.classList.add('active-error');
  } else {
    errorGit.classList.remove('active-error');
  }

  const number = Math.floor(Math.random() * 900000) + 100000;
  numberTicket.textContent = `#${number}`;

  spanDate.textContent = `${meses[fecha.getMonth()]} ${fecha.getDate()}, ${fecha.getFullYear()}`;
  userImage.style.backgroundImage = userImg.style.backgroundImage;
  spanName.textContent = nameUser.value;
  nameTicket.textContent = nameUser.value;
  gitTicket.textContent = `@${userGit.value}`;

  console.log('Mostrando ticket');
  ticketC.classList.remove('hidden');
  ticketG.classList.add('hidden');
}
