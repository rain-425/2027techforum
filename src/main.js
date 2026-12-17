import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
import 'bootstrap-icons/font/bootstrap-icons.css'
import './style.css'

const contactForm = document.getElementById('contactForm')
const formAlert = document.getElementById('formAlert')

if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault()
    formAlert.classList.remove('d-none')
    contactForm.reset()
  })
}