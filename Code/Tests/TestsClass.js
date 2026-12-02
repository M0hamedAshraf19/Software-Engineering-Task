export class Test {
	#questions
	#correct
	#question
	#answer

	constructor() {
		if (new.target === Test) {throw new TypeError('Test is abstract.')}
		this.#questions = 0
		this.#correct = 0
		this.#question = ''
		this.#answer = null
	}

	get questions() {return this.#questions}
	get correct() {return this.#correct}
	get question() {return this.#question}
	get answer() {return this.#answer}

	set questions(v) {
		if (!Number.isInteger(v) || v < 0) {throw new RangeError("'questions' must be an integer bigger than -1.")}
		this.#questions = v
	}
	set correct(v) {
		if (!Number.isInteger(v) || v < 0 || v > this.#questions) {throw new RangeError("'correct' must be an integer between 0 and questions.'")}
		this.#correct=v
	}
	set question(v) {
		if (typeof v === 'string' || Array.isArray(v)) {this.#question=v}
		else {throw new TypeError("'question' must be a string or a list.")}
	}
	set answer(v) {
		if (typeof v !== 'boolean') {throw new TypeError("'answer' must be a boolean.")}
		this.#answer=v
	}

	generateQuestion() {throw new Error(`${this.constructor.name} must implement generateQuestion()`)}
	VerifyAnswer(answer) {throw new Error(`${this.constructor.name} must implement VerifyAnswer()`)}
	getScore() {return {q: this.#questions, c: this.#correct}}
}