import {Test} from '../../TestsClass.js'

const dict = {
	'0': 'صفر',
	'1': 'واحد',
	'2': 'اثنان',
	'3': 'ثلاثة',
	'4': 'أربعة',
	'5': 'خمسة',
	'6': 'ستة',
	'7': 'سبعة',
	'8': 'ثمانية',
	'9': 'تسعة',

	'10': 'عشرة',
	'20': 'عشرون',
	'30': 'ثلاثون',
	'40': 'أربعون',
	'50': 'خمسون',
	'60': 'ستون',
	'70': 'سبعون',
	'80': 'ثمانون',
	'90': 'تسعون',

	'100': 'مائة',
	'200': 'مائتان',
	'300': 'ثلاثمائة',
	'400': 'أربعمائة',
	'500': 'خمسمائة',
	'600': 'ستمائة',
	'700': 'سبعمائة',
	'800': 'ثمانمائة',
	'900': 'تسعمائة'
}
let nums = Object.keys(dict)

function getCookie(name) {
	const cookie=document.cookie.match(new RegExp('(^| )' + name + '=([^;]*)'))
	return cookie ? cookie[2]: null}
function setCookie(name, value='', path='', expires=new Date(Date.now() + 31536000000)) {
	if (path == '/') {document.cookie=`${name}=${value}; expires=${expires.toUTCString()}; path=/`}
	else{document.cookie=`${name}=${value}; expires=${expires.toUTCString()}; path=${window.location.pathname}`}}
function deleteCookies() {
	if (!document.cookie) return
	document.cookie.split('; ').forEach(function(cookie) {
		setCookie(cookie.split('=')[0], '', '', new Date(0))
	})}

export class mathWritingTest extends Test {
	constructor() {super()}

	generateQuestion() {this.question = `${nums[Math.floor(Math.random()*nums.length)]}`}

	VerifyAnswer(answer) {
		this.questions += 1
		this.answer = answer === dict[this.question]
		if (this.answer) {this.correct += 1}
	}
}
let currentTest = new mathWritingTest()

document.getElementById('pasteLog').addEventListener('click', async function() {
	let text = 'Date: '+ new Date(Date.now()).toLocaleString()
	const logs = JSON.parse(getCookie('MathWritingLog'))
	if (logs.length !== 0) {
		logs.forEach(log => { text += '\n\n' + log})
		await navigator.clipboard.writeText(text)
		alert("The Logs Have Been Successfully Copied")
	} else { alert("You Haven't Answered Any Questions Yet") }
})
document.getElementById('reset').addEventListener('click', function() {
	deleteCookies()
	document.querySelectorAll('form').forEach(function(form) {form.reset()})
	location.href='../'
})

if (getCookie('MathWritingLog') === null) {
	const d = new Date()
	d.setHours(24, 0, 0, 0)
	setCookie('MathWritingLog', '[]', '/', d)
}
if (getCookie('questions') === null) {
	setCookie('questions', currentTest.questions)
	setCookie('correct', currentTest.correct)
} else {
	currentTest.questions = parseInt(getCookie('questions'))
	currentTest.correct = parseInt(getCookie('correct'))
	currentTest.question = getCookie('question')
	if (getCookie('answer') !== null) {
		const q = currentTest.question
		const a = getCookie('answer')
		const l = JSON.parse(getCookie('MathWritingLog'))
		currentTest.VerifyAnswer(a)
		setCookie('questions', currentTest.questions)
		setCookie('correct', currentTest.correct)
		if (currentTest.answer)
		{
			l.push(q + ': ' + a + ' 🟢')
		}
		else {
			l.push(q + ': ' + a + ' 🔴')
			alert(`Wrong!
The Answer is ${dict[q]}`)
		}
		const d = new Date()
		d.setHours(24, 0, 0, 0)
		setCookie('MathWritingLog', JSON.stringify(l), '/', d)
		currentTest.question = ''
		setCookie('question', '', new Date(0))
		setCookie('answer', '', new Date(0))
	}
}

const scoreEl = document.getElementById('score')
let score = currentTest.getScore()
scoreEl.innerHTML=`Questions: ${score['q']}<br>Correct: ${score['c']}`
scoreEl.style.display='block'
document.getElementById('buttons').style.display='block'
let el=document.getElementById('questionForm')
el.style.display='block'

if (currentTest.question === '') {
	currentTest.generateQuestion()
	setCookie('question', currentTest.question)
}
document.getElementById('question').textContent=`${currentTest.question}`
el.querySelector('form').addEventListener('submit', function(e) {
	e.preventDefault()
	let answer=(el.querySelector('input[type=text]').value).trim()
	if (answer) {
		setCookie('answer', answer)
		location.reload()
	} else {
		alert('You Must Write!')
	}
})
document.addEventListener('keydown', function(e) {
	if (e.key === 'Enter') {
		e.preventDefault()
		let answer=(el.querySelector('input[type=text]').value).trim()
		if (answer) {
			setCookie('answer', answer)
			location.reload()
		} else {
			alert('You Must Write!')
		}
	}
})

document.getElementById('answer').focus()
window.addEventListener('load', function() {
	document.querySelectorAll('input[type=submit]').forEach(function(button) {
		button.disabled=false})});