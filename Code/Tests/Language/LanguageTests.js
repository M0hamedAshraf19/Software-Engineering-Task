import {Test} from '../TestsClass.js'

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

export class LanguageSelectTest extends Test {
	#m0
	#f0
	#m1
	#f1
	#imgDir
	#usedNames
	#lastUsedName
	constructor(m0, f0, m1, f1, imgDir) {
		super()
		this.#m0 = m0
		this.#f0 = f0
		this.#m1 = m1
		this.#f1 = f1
		this.#imgDir = imgDir
		this.#usedNames = []
		this.#lastUsedName = ''
	}

	get m0() {return this.#m0}
	get f0() {return this.#f0}
	get m1() {return this.#m1}
	get f1() {return this.#f1}
	get imgDir() {return this.#imgDir}
	get usedNames() {return this.#usedNames}
	get lastUsedName() {return this.#lastUsedName}

	set usedNames(v) {
		if (!Array.isArray(v)) {throw new TypeError("'usedNames' must be a list.")}
		this.#usedNames = v
	}
	set lastUsedName(v) {
		if (typeof v !== 'string') {throw new TypeError("'lastUsedName' must be a string.")}
		this.#lastUsedName = v
	}

	generateQuestion() {
		if (this.usedNames.length === fileNames.length) {
			this.lastUsedName = this.usedNames[fileNames.length-1]
			this.usedNames = []
		}

		this.question = fileNames[Math.floor(Math.random() * fileNames.length)]
		while (this.usedNames.includes(this.question) || this.lastUsedName === this.question) {
			this.question = fileNames[Math.floor(Math.random() * fileNames.length)]
		}
		this.usedNames = this.usedNames.concat(this.question)
	}

	displayQuestion(mode) {
		if (mode === 0) {
			if (Math.floor(Math.random() * 2) === 0) {
				el.innerHTML=`
				<form>
					<input type='submit' disabled value='${this.m0}'/>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
					<input type='submit' disabled value='${this.f0}'/><br>
				</form><br>
				<img src='../Images/${this.imgDir}/${this.question}' style='width: 50%; max-height: 450px; object-fit: contain;'>
				`
			} else {
				el.innerHTML=`
				<form>
					<input type='submit' disabled value='${this.f0}'/>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
					<input type='submit' disabled value='${this.m0}'/><br>
				</form><br>
				<img src='../Images/${this.imgDir}/${this.question}' style='width: 50%; max-height: 450px; object-fit: contain;'>
				`
			}
		}
		else {
			if (Math.floor(Math.random() * 2) === 0) {
				el.innerHTML=`
				<form>
					<input type='submit' disabled value='${this.m1}'/>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
					<input type='submit' disabled value='${this.f1}'/><br>
				</form><br>
				<img src='../Images/${this.imgDir}/${this.question}' style='width: 50%; max-height: 450px; object-fit: contain;'>
				`
			} else {
				el.innerHTML=`
				<form>
					<input type='submit' disabled value='${this.f1}'/>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
					<input type='submit' disabled value='${this.m1}'/><br>
				</form><br>
				<img src='../Images/${this.imgDir}/${this.question}' style='width: 50%; max-height: 450px; object-fit: contain;'>
				`
			}
		}
	}

	VerifyAnswer(mode, answer) {
		if (mode === 1) {
			this.answer = (this.question[0] === 'M' && answer[0] === this.m0) || (this.question[0] === 'F' && answer[0] === this.f0)
			if (!this.answer) {this.questions += 1}
		}
		else {
			this.answer = (this.question[0] === 'M' && answer[1] === this.m1) || (this.question[0] === 'F' && answer[1] === this.f1)
			this.questions += 1
			if (this.answer) {this.correct += 1}
		}
	}
}

export class LanguageTypeTest extends Test {
	#m0
	#f0
	#m1
	#f1
	#imgDir
	#usedNames
	#lastUsedName
	constructor(m0, f0, m1, f1, imgDir) {
		super()
		this.#m0 = m0
		this.#f0 = f0
		this.#m1 = m1
		this.#f1 = f1
		this.#imgDir = imgDir
		this.#usedNames = []
		this.#lastUsedName = ''
	}

	get m0() {return this.#m0}
	get f0() {return this.#f0}
	get m1() {return this.#m1}
	get f1() {return this.#f1}
	get imgDir() {return this.#imgDir}
	get usedNames() {return this.#usedNames}
	get lastUsedName() {return this.#lastUsedName}

	set usedNames(v) {
		if (!Array.isArray(v)) {throw new TypeError("'usedNames' must be a list.")}
		this.#usedNames = v
	}
	set lastUsedName(v) {
		if (typeof v !== 'string') {throw new TypeError("'lastUsedName' must be a string.")}
		this.#lastUsedName = v
	}

	generateQuestion() {
		if (this.usedNames.length === fileNames.length) {
			this.lastUsedName = this.usedNames[fileNames.length-1]
			this.usedNames = []
		}

		this.question = fileNames[Math.floor(Math.random() * fileNames.length)]
		while (this.usedNames.includes(this.question) || this.lastUsedName === this.question) {
			this.question = fileNames[Math.floor(Math.random() * fileNames.length)]
		}
		this.usedNames = this.usedNames.concat(this.question)
	}

	displayQuestion(mode) {
		if (mode === 0) {
			if (Math.floor(Math.random() * 2) === 0) {
				document.getElementById('typeOptions').innerHTML=`
				<button>${this.m0}</button>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Or&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
				<button>${this.f0}</button><br><br>
				<img src='../Images/${this.imgDir}/${this.question}' style='width: 50%; max-height: 450px; object-fit: contain;'>
				`
			} else {
				document.getElementById('typeOptions').innerHTML=`
				<button>${this.f0}</button>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Or&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
				<button>${this.m0}</button><br><br>
				<img src='../Images/${this.imgDir}/${this.question}' style='width: 50%; max-height: 450px; object-fit: contain;'>
				`
			}
		}
		else {
			if (Math.floor(Math.random() * 2) === 0) {
				document.getElementById('typeOptions').innerHTML=`
				<button>${this.m1}</button>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Or&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
				<button>${this.f1}</button><br><br>
				<img src='../Images/${this.imgDir}/${this.question}' style='width: 50%; max-height: 450px; object-fit: contain;'>
				`
			} else {
				document.getElementById('typeOptions').innerHTML=`
				<button>${this.f1}</button>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Or&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
				<button>${this.m1}</button><br><br>
				<img src='../Images/${this.imgDir}/${this.question}' style='width: 50%; max-height: 450px; object-fit: contain;'>
				`
			}
		}
	}

	VerifyAnswer(mode, answer) {
		if (mode === 1) {
			this.answer = (this.question[0] === 'M' && answer[0] === this.m0) || (this.question[0] === 'F' && answer[0] === this.f0)
			if (!this.answer) {this.questions += 1}
		}
		else {
			this.answer = (this.question[0] === 'M' && answer[1] === this.m1) || (this.question[0] === 'F' && answer[1] === this.f1)
			this.questions += 1
			if (this.answer) {this.correct += 1}
		}
	}
}

let currentTest = null
let logName = ''
if (getCookie('langTest') === 'Select') {
	if (getCookie('langMode') === 'heShe') {currentTest = new LanguageSelectTest('مذكر', 'مونث', 'هذا', 'هذه', 'HeShe')}
	else {currentTest = new LanguageSelectTest('مثنى مذكر', 'مثنى مونث', 'هذان', 'هاتان', 'Double')}
	logName = 'LanguageSelectLog'
} else {
	if (getCookie('langMode') === 'heShe') {currentTest = new LanguageTypeTest('مذكر', 'مونث', 'هذا', 'هذه', 'HeShe')}
	else {currentTest = new LanguageTypeTest('مثنى مذكر', 'مثنى مونث', 'هذان', 'هاتان', 'Double')}
	logName = 'LanguageTypeLog'
}

document.getElementById('pasteLog').addEventListener('click', async function() {
	let text = 'Date: '+ new Date(Date.now()).toLocaleString()
	const logs = JSON.parse(getCookie(logName))
	if (logs.length !== 0) {
		logs.forEach(log => { text += '\n\n' + log})
		await navigator.clipboard.writeText(text)
		alert("The Logs Have Been Successfully Copied")
	} else {alert("You Haven't Answered Any Questions Yet")}
})
document.getElementById('reset').addEventListener('click', function() {
	deleteCookies()
	document.cookie = `langMode=;expires=${new Date(0).toUTCString()};path=location.pathname.replace(/[^/]*$/, '')`
	document.cookie = `langTest=;expires=${new Date(0).toUTCString()};path=location.pathname.replace(/[^/]*$/, '')`
	document.querySelectorAll('form').forEach(function(form) {form.reset()})
	location.href='../'
})

if (getCookie(logName) === null) {
	const d = new Date()
	d.setHours(24, 0, 0, 0)
	setCookie(logName, '[]', '/', d)
}
if (getCookie('questions') === null) {
	deleteCookies()
	setCookie('questions', currentTest.questions)
	setCookie('correct', currentTest.correct)
	setCookie('usedNames', JSON.stringify(currentTest.usedNames))
	setCookie('lastUsedName', currentTest.lastUsedName)
} else {
	currentTest.questions = parseInt(getCookie('questions'))
	currentTest.correct = parseInt(getCookie('correct'))
	currentTest.question = getCookie('question')
	currentTest.usedNames = JSON.parse(getCookie('usedNames'))
	currentTest.lastUsedName= getCookie('lastUsedName')
	if (getCookie('answer') !== null) {
		const q = currentTest.question
		const a = JSON.parse(getCookie('answer'))
		const l = JSON.parse(getCookie(logName))
		if (JSON.parse(getCookie('answer')).length === 1) {
			currentTest.VerifyAnswer(1,a)
			setCookie('questions', currentTest.questions)
			setCookie('correct', currentTest.correct)
			if (!currentTest.answer) {
				l.push(q.slice(2, q.indexOf('.')) + ': ' + a[0] + ' 🔴')
				const d = new Date()
				d.setHours(24, 0, 0, 0)
				setCookie(logName, JSON.stringify(l), '/', d)
				currentTest.question = ''
				setCookie('question', '', '', new Date(0))
				setCookie('answer', '', '', new Date(0))
				if (q[0] === 'M') {
					alert(`Wrong!
The Answer is ${currentTest.m0}`)
				} else {
					alert(`Wrong!
The Answer is ${currentTest.f0}`)
				}
			}
		} else {
			currentTest.VerifyAnswer(2,a)
			setCookie('questions', currentTest.questions)
			setCookie('correct', currentTest.correct)
			if (currentTest.answer) {
				l.push(q.slice(2, q.indexOf('.')) + ': \u2067' + a[0] + '\u2069, \u2067' + a[1] + '\u2069 🟢')
			} else {
				l.push(q.slice(2, q.indexOf('.')) + ': \u2067' + a[0] + '\u2069, \u2067' + a[1] + '\u2069 🔴')
				if (q[0] === 'M') {
					alert(`Wrong!
The Answer is ${currentTest.m1}`)
				} else {
					alert(`Wrong!
The Answer is ${currentTest.f1}`)
				}
			}
			const d = new Date()
			d.setHours(24, 0, 0, 0)
			setCookie(logName, JSON.stringify(l), '/', d)
			currentTest.question = ''
			setCookie('question', '', '', new Date(0))
			setCookie('answer', '', '', new Date(0))
		}
	}
}

let fileNames = []
async function loadFileNames() {
	const response = await fetch('../Images.json')
	const data = await response.json()
	if (currentTest.imgDir == 'HeShe') {fileNames=data.heShe}
	else {fileNames=data.double}
}
const scoreEl = document.getElementById('score')
let score = currentTest.getScore()
scoreEl.innerHTML=`Questions: ${score['q']}<br>Correct: ${score['c']}`
let el = document.getElementById('questionForm')

loadFileNames().then(() => {
	if (getCookie('answer') === null) {
		if (currentTest.question === '') {
			currentTest.generateQuestion()
			setCookie('question', currentTest.question)
			setCookie('usedNames', JSON.stringify(currentTest.usedNames))
			setCookie('lastUsedName', currentTest.lastUsedName)
		}
		currentTest.displayQuestion(0)

		if (getCookie('langTest') === 'Select') {
			el.querySelector('form').addEventListener('submit', function(e) {
				e.preventDefault()
				let answer=el.querySelector('input[type=submit]:focus').value
				setCookie('answer', JSON.stringify([answer]))
				location.reload()
			})
		}
		else {
			el.querySelector('form').addEventListener('submit', function(e) {
			e.preventDefault()
			let answer=(el.querySelector('input[type=text]').value).trim()
			if (answer) {
				setCookie('answer', JSON.stringify([answer]))
				location.reload()
			} else {alert('You Must Write!')}
			})
			document.addEventListener('keydown', function(e) { if (e.key === 'Enter') {
				e.preventDefault()
				let answer=(el.querySelector('input[type=text]').value).trim()
				if (answer) {
					setCookie('answer', JSON.stringify([answer]))
					location.reload()
				} else {alert('You Must Write!')}
			}})
		}
	} else {
		currentTest.displayQuestion(1)

		if (getCookie('langTest') === 'Select') {
			el.querySelector('form').addEventListener('submit', function(e) {
				e.preventDefault()
				let answer=JSON.parse(getCookie('answer'))
				answer.push(el.querySelector('input[type=submit]:focus').value)
				setCookie('answer', JSON.stringify(answer))
				location.reload()
			})
		}
		else {
			el.querySelector('form').addEventListener('submit', function(e) {
				e.preventDefault()
				let answer0=(el.querySelector('input[type=text]').value).trim()
				if (answer0) {
					let answer1=JSON.parse(getCookie('answer'))
					answer1.push(answer0)
					setCookie('answer', JSON.stringify(answer1))
					location.reload()
				} else {alert('You Must Write!')}
			})
			document.addEventListener('keydown', function(e) { if (e.key === 'Enter') {
				e.preventDefault()
				let answer0=(el.querySelector('input[type=text]').value).trim()
				if (answer0) {
					let answer1=JSON.parse(getCookie('answer'))
					answer1.push(answer0)
					setCookie('answer', JSON.stringify(answer1))
					location.reload()
				} else {alert('You Must Write!')}
			}})
		}
	}

	el.style.display='block'
	scoreEl.style.display='block'
	document.getElementById('buttons').style.display='block'
	
	if (getCookie('langTest') === 'Type') {document.getElementById('answer').focus()}
	const img = el.querySelector('img')
	if (img.complete) {
		document.querySelectorAll('input[type=submit]').forEach(function(button) { button.disabled = false })
	} else {
		img.addEventListener('load', function() {
			document.querySelectorAll('input[type=submit]').forEach(function(button) { button.disabled = false })
		})
	}
})