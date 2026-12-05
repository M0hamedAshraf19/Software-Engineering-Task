import {Test} from '../../TestsClass.js'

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

export class mathEquationsTest extends Test {
	#OP
	#num0
	#num1
	#l
	constructor() {super()}

	generateQuestion() {
		this.#OP=JSON.parse(getCookie('OPs'))[Math.floor(Math.random() * JSON.parse(getCookie('OPs')).length)]
		if (this.#OP === '+') {
			this.#l = Math.floor(Math.random()*3) + 1
			this.#num0 = Array.from({length:this.#l}, (_, i) => this.#l > 1 && i === 0 ? Math.floor(Math.random()*8)+1 : Math.floor(Math.random()*10))
			this.#num1 = []
			this.#num0.forEach((num, i) => this.#l > 1 && i === 0 ? this.#num1.push(Math.floor(Math.random()*(9-num))+1) : this.#num1.push(Math.floor(Math.random()*(10-num))))
			this.#num0 = this.#num0.join('')
			this.#num1 = this.#num1.join('')
		} else if (this.#OP === '-') {
			this.#l = Math.floor(Math.random() * 3) + 1
			this.#num0 = Array.from({length: this.#l}, (_, i) => this.#l > 1 && i === 0 ? Math.floor(Math.random()*8)+2 : Math.floor(Math.random()*10))
			this.#num1 = []
			this.#num0.forEach((num, i) => this.#l > 1 && i === 0 ? this.#num1.push(Math.floor(Math.random()*(num-1))+1) : this.#num1.push(Math.floor(Math.random()*(num+1))))
			this.#num0 = this.#num0.join('')
			this.#num1 = this.#num1.join('')
		} else {
			this.#num0=getCookie('multiplyNum0')
			this.#num1=getCookie('multiplyNum1')
		}
		this.question = [this.#num0, this.#OP, this.#num1]
	}

	VerifyAnswer(question, answer) {
		this.questions += 1
		this.answer = answer == eval(question)
		if (this.answer) {this.correct += 1}
	}
}
let currentTest = new mathEquationsTest()

document.getElementById('pasteLog').addEventListener('click', async function() {
	let text = 'Date: '+ new Date(Date.now()).toLocaleString()
	const logs = JSON.parse(getCookie('MathEquationsLog'))
	if (logs.length != 0) {
		logs.forEach(log => { text += '\n\n' + log})
		await navigator.clipboard.writeText(text);alert("The Logs Have Been Successfully Copied")}
		else {alert("You Haven't Answered Any Questions Yet")}
})
document.getElementById('reset').addEventListener('click', function() {
	deleteCookies()
	document.querySelectorAll('form').forEach(function(form) {form.reset()})
	location.href='../'
})


if (getCookie('MathEquationsLog') === null) {
	const d = new Date()
	d.setHours(24, 0, 0, 0)
	setCookie('MathEquationsLog', '[]', '/')
}
if (getCookie('questions') === null) {
	deleteCookies()
	setCookie('questions', currentTest.questions)
	setCookie('correct', currentTest.correct)
	
} else {
	currentTest.questions = parseInt(getCookie('questions'))
	currentTest.correct = parseInt(getCookie('correct'))
	if (getCookie('question') !== null){currentTest.question = JSON.parse(getCookie('question'))}
	if (getCookie('answer') !== null) {
		let q = currentTest.question
		if (q[1] === '×') { 
			let multiplyNum0=parseInt(getCookie('multiplyNum0'))
			let multiplyNum1=parseInt(getCookie('multiplyNum1'))
			if (multiplyNum1 < 9) {
				multiplyNum1+=1
			} else {
				multiplyNum1=0
				if (multiplyNum0 < getCookie('multiplyEnd')) {
					multiplyNum0 += 1
				} else {
					multiplyNum0=getCookie('multiplyBegin')
				}
			}
			setCookie('multiplyNum0', multiplyNum0)
			setCookie('multiplyNum1', multiplyNum1)
			q[1] = '*'
		}
		q = q[0] + ' ' + q[1] + ' ' + q [2]
		const a = getCookie('answer')
		const l = JSON.parse(getCookie('MathEquationsLog'))
		currentTest.VerifyAnswer(q, a)
		setCookie('questions', currentTest.questions)
		setCookie('correct', currentTest.correct)
		if (currentTest.answer)
		{
			l.push(q + ' = ' + a + ' 🟢')
		}
		else {
			l.push(q + ' = ' + a + ' 🔴')
			alert(`Wrong!
The Answer is \u202A${q} = ${eval(q)}\u202C`)
		}
		const d = new Date()
		d.setHours(24, 0, 0, 0)
		setCookie('MathEquationsLog', JSON.stringify(l), '/', d)
		currentTest.question = ''
		setCookie('question', '', '', new Date(0))
		setCookie('answer', '', '', new Date(0))
	}
}

const scoreEl = document.getElementById('score')
let score = currentTest.getScore()
scoreEl.innerHTML=`Questions: ${score['q']}<br>Correct: ${score['c']}`
scoreEl.style.display='block'
document.getElementById('buttons').style.display='block'
let el=''
const answerEl = document.getElementById('answer')

if (getCookie('display') === null) {
	el=document.getElementById('chooseDisplay')
	el.style.display='block'
	el.querySelector('form').addEventListener('submit', function(e) {
		e.preventDefault()
		let display=el.querySelector('select[name=display]').value
		setCookie('display', display)
		location.reload()
	})
	document.addEventListener('keydown', function(e) {
		if (e.key === 'Enter') {
			e.preventDefault()
			let display=el.querySelector('select[name=display]').value
			setCookie('display', display)
			location.reload()
		} 
	})
} else {
	if (getCookie('OPs') === null) {
		el=document.getElementById('chooseOP')
		el.style.display='block'
		el.querySelector('form').addEventListener('submit', function(e) {
			e.preventDefault()
			let checked=el.querySelectorAll('input[type=checkbox]:checked')
			let selectedOPs=[]
			checked.forEach(function(checkbox) {
				selectedOPs.push(checkbox.value)
			})
			if (selectedOPs.length === 0) {
				alert('You Must Choose!')
				return
			}
			setCookie('OPs', JSON.stringify(selectedOPs))
			location.reload()
		})
		document.addEventListener('keydown', function(e) {
			if (e.key === 'Enter') {
				e.preventDefault()
				let checked=el.querySelectorAll('input[type=checkbox]:checked')
				let selectedOPs=[]
				checked.forEach(function(checkbox) {
					selectedOPs.push(checkbox.value)
				})
				if (selectedOPs.length === 0) {
					alert('You Must Choose!')
					return
				}
				setCookie('OPs', JSON.stringify(selectedOPs))
				location.reload()
			}
		})
	} else {
		if (JSON.parse(getCookie('OPs')).includes('×') && getCookie('multiplyBegin') === null) {
			el=document.getElementById('setMultiplication')
			el.style.display='block'
			el.querySelector('form').addEventListener('submit', function(e) {
				e.preventDefault()
				let multiplyBegin=el.querySelector('select[name=multiplyBegin]').value
				setCookie('multiplyBegin', multiplyBegin)
				setCookie('multiplyEnd', el.querySelector('select[name=multiplyEnd]').value)
				setCookie('multiplyNum0', multiplyBegin)
				setCookie('multiplyNum1', '0')
				location.reload()
			})
			document.addEventListener('keydown', function(e) {
				if (e.key === 'Enter') {
					e.preventDefault()
					let multiplyBegin=el.querySelector('select[name=multiplyBegin]').value
					setCookie('multiplyBegin', multiplyBegin)
					setCookie('multiplyEnd', el.querySelector('select[name=multiplyEnd]').value)
					setCookie('multiplyNum0', multiplyBegin)
					setCookie('multiplyNum1', '0')
					location.reload()
				}
			})
		} else {
			el=document.getElementById('questionForm')
			let q = []
			if (currentTest.question === '') {
				currentTest.generateQuestion()
				setCookie('question', JSON.stringify(currentTest.question))
			}
			q = currentTest.question
			if (getCookie('display') === 'H') {
				document.getElementById('question').innerHTML=`${q[0]+q[1]+q[2]}`
			} else {
				document.getElementById('question').innerHTML=`${q[0]+'<br>'+'&nbsp;'.repeat(q[0].length*2+1)+q[1]+'<br>'+q[2]}`
			}
			el.style.display='block'
			answerEl.focus()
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
		}
	}
}

window.addEventListener('load', function() {
	document.querySelectorAll('input[type=submit]').forEach(function(button) {
		button.disabled=false})})
answerEl.addEventListener('beforeinput', (e) => {
	if (e.inputType === 'insertText') {
		e.preventDefault()
		answerEl.value = e.data + answerEl.value
		answerEl.setSelectionRange(0, 0)
	} else if (e.inputType === 'deleteContentBackward') {
		e.preventDefault()
		answerEl.value = answerEl.value.slice(1)
		answerEl.setSelectionRange(0, 0)}
})