# __Software Engineering Task__

- ## __Problem__:
	Some kids (__especially those with special needs__) require a lot of repetition when learning new information or skills. Traditional education methods like pen and paper can make this process slow and inefficient while also lacking in interactivity and ease of improvement.

- ## __Software Development Lifecycle (SDLC)__

	1. ### __Requirements__:
		1. __Agile User Stories__:

			| __Functional__ | __Non-Functional__ |
			|:---|:---|
			| As a user, I want to generate unique tests according to predefined rules so I can administer them faster and easier. | As a user, I want to access the site using a secure (HTTPS) connection. |
			| As a user, I want to record the answers given by my students and get a score for each given test. | As a user, I want to get a written record of the performance on a test when it's finished so I can review it later. |
			| As a user, I want to save the notes I write about my students to read them later. | As a user, I want to administer a new test in under a minute to not waste time. |

		2. __Use Case Descriptions__

			1. __Test Generation__
				- __Actor__: Teacher
				- __Goal__: Generate unique tests according to predefined rules.
				- __Precondition__: The tests page is opened.
				- __Trigger__: Clicking on one of the test options in one of the tests menus.
				- __Flow__: Teacher selects a test option. → Teacher chooses the tests' parameters. → The test page is generated and the teacher is redirected to it.
				- __Postcondition__: A unique test is made and ready to be solved.

			2. __Performance Evaluation__
				- __Actor__: Student
				- __Goal__: Record the answers given by the student to get a score for the test.
				- __Precondition__: A test is opened
				- __Trigger__: Answering a question.
				- __Flow__: Student answers a question. → The answer is checked. → An error message is displayed if the answer is wrong while the score is increased by 1 if it's correct. → The new score is displayed on the page.
				- __Postcondition__: The score is updated correctly and displayed.
		
		
			3. __Note Recording__:
				- ____Actor____: Teacher
				- __Goal__: Record the answers given by the student to get a score for the test.
				- __Precondition__: The notes page is opened.
				- __Trigger__: Clicking ‘Add Note' in the notes page.
				- __Flow__: Teacher opens the notes page. → Teacher clicks on the “Add Note” button. → Teacher writes what he wants. → Teacher clicks “Save”. → The new note is saved and the notes page is updated to include  it.
				- __Postcondition__: The new note is saved and the notes page is updated to include it.


		3. __Use Case Diagrams__:
			```plantuml
				@startuml Use Cases
				left to right direction
				skinparam packageStyle rectangle
				skinparam shadowing false
				skinparam ArrowColor #666666
				skinparam ActorBorderColor #555555
				skinparam ActorFontStyle bold
				skinparam RectangleBorderColor #808080
				skinparam RectangleFontColor #555555

				actor Teacher

				rectangle "Test Generation" {
				usecase "Generate unique test" as UC_GenTest #EDEDFC;line:5B4FBF;text:3B3086
				usecase "Choose test parameters" as UC_Params #E0F5EC;line:0F6E56;text:085041
				usecase "Generate test page" as UC_TestPage #E0F5EC;line:0F6E56;text:085041
				}

				rectangle "Performance Evaluation" {
				usecase "Record student answer" as UC_Record #EDEDFC;line:5B4FBF;text:3B3086
				usecase "Check answer" as UC_Check #E0F5EC;line:0F6E56;text:085041
				usecase "Display new score" as UC_Score #E0F5EC;line:0F6E56;text:085041
				usecase "Show error message" as UC_Error #FAECE7;line:993C1D;text:712B13
				usecase "Increase score by 1" as UC_Inc #FAECE7;line:993C1D;text:712B13
				}

				rectangle "Note Recording" {
				usecase "View notes page" as UC_View #EDEDFC;line:5B4FBF;text:3B3086
				usecase "Add note" as UC_Add #EDEDFC;line:5B4FBF;text:3B3086
				usecase "Write note text" as UC_Write #E0F5EC;line:0F6E56;text:085041
				usecase "Save note" as UC_Save #E0F5EC;line:0F6E56;text:085041
				usecase "Update notes page" as UC_Update #E0F5EC;line:0F6E56;text:085041
				}

				' Actor associations
				Teacher --> UC_GenTest
				Teacher --> UC_Record
				Teacher --> UC_View
				Teacher --> UC_Add

				' Test generation
				UC_GenTest .> UC_Params : <<include>>
				UC_GenTest .> UC_TestPage : <<include>>

				' Performance evaluation
				UC_Record .> UC_Check : <<include>>
				UC_Record .> UC_Score : <<include>>
				UC_Error .> UC_Record : <<extend>>\n[if wrong]
				UC_Inc .> UC_Record : <<extend>>\n[if correct]

				' Note recording
				UC_Add .> UC_Write : <<include>>
				UC_Add .> UC_Save : <<include>>
				UC_Add .> UC_Update : <<include>>
				@enduml
			```

		4. Class Diagram
			```plantuml
				@startuml Class Diagram
				skinparam shadowing false
				skinparam ArrowColor #666666
				skinparam classAttributeIconSize 0
				skinparam ClassFontStyle bold
				skinparam ClassBorderColor #808080

				abstract class Test #EDEDFC;line:5B4FBF;text:3B3086 {
				- questions : int
				- correct : int
				- question : string | list
				- answer : boolean | null
				--
				+ questions : int [get/set]
				+ correct : int [get/set]
				+ question : string | list [get/set]
				+ answer : boolean [get/set]
				+ getScore() : {q, c}
				{abstract} + generateQuestion() : void
				{abstract} + VerifyAnswer(answer) : void
				}

				class LanguageSelectTest #E0F5EC;line:0F6E56;text:085041 {
				- m0 : string
				- f0 : string
				- m1 : string
				- f1 : string
				- imgDir : string
				- usedNames : list
				- lastUsedName : string
				--
				+ m0 : string [get]
				+ f0 : string [get]
				+ m1 : string [get]
				+ f1 : string [get]
				+ imgDir : string [get]
				+ usedNames : list [get/set]
				+ lastUsedName : string [get/set]
				+ generateQuestion() : void
				+ displayQuestion(mode) : void
				+ VerifyAnswer(mode, answer) : void
				}

				class LanguageTypeTest #E0F5EC;line:0F6E56;text:085041 {
				- m0 : string
				- f0 : string
				- m1 : string
				- f1 : string
				- imgDir : string
				- usedNames : list
				- lastUsedName : string
				--
				+ m0 : string [get]
				+ f0 : string [get]
				+ m1 : string [get]
				+ f1 : string [get]
				+ imgDir : string [get]
				+ usedNames : list [get/set]
				+ lastUsedName : string [get/set]
				+ generateQuestion() : void
				+ displayQuestion(mode) : void
				+ VerifyAnswer(mode, answer) : void
				}

				class mathEquationsTest #FAECE7;line:993C1D;text:712B13 {
				- OP : string
				- num0 : string
				- num1 : string
				- l : int
				--
				+ generateQuestion() : void
				+ VerifyAnswer(question, answer) : void
				}

				class mathWritingTest #FAECE7;line:993C1D;text:712B13 {
				+ generateQuestion() : void
				+ VerifyAnswer(answer) : void
				}

				Test <|-- LanguageSelectTest : <<inherit>>
				Test <|-- LanguageTypeTest : <<inherit>>
				Test <|-- mathEquationsTest : <<inherit>>
				Test <|-- mathWritingTest : <<inherit>>
				@enduml
			```

	2. ### __Design__:

		1. __UX__: I designed the site's look by deciding each page's widgets' color, size, and positioning (including margins and padding) and its use of images, followed by writing the CSS to apply it.

		2. __Code__: I planned the style and structure of the code, including dependencies, indentation, and the ordering of files along with code distribution across them, followed by standardizing loops, if statements, redirects, and cookie handling, among other functions.

	3. ### __Implementation__:

		1. I used Visual Studio Code as my code editor.

		2. The site was written in HTML5 and PHP with the code written in JavaScript and Python.

		3. Layout and design were applied through CSS.

		4. The code was written following the plans laid out during the design phase.

		5. The site was run on a Python server first folowed by a MAMP one.

	4. ### __Testing__:

		1. The site's cuurent server was made live.

		2. All functions of the site were tested by me first, followed by further testing by a volunteer tester with both of us taking notes about how well the site worked.

		3. The notes were used to fix bugs and improve the site, which was then followed by further testing.

		4. The last 2 steps were repeated until the site met all the needed requirements.

	5. ### __Maintenance__:

		1. The site (__in a purely static form__) was hosted at GitHub and was live at this github.io [page](https://specialsupportsuite.github.io/EducationSupportSystem/).

		2. That link was given to a few known friends and relatives to use before its full release for the purpose of beta testing and providing feedback.
		
		3. A localhost server currently hosts the full site (__including dynamic content and functions__).

		4. Access to the server was provided to a few known friends and relatives to use before its full release for the purpose of beta testing and providing feedback.