<html>
	<head>
		<title>Browse Logs</title>
		<meta charset=UTF-8>
		<meta name='viewport' content='width=device-width, initial-scale=1.0'>
		<link rel='stylesheet' href='../../Styles/Mobile.css' media='(max-width: 767px)'>
		<link rel='stylesheet' href='../../Styles/Tablet.css' media='(min-width: 768px) and (max-width: 1023px)'>
		<link rel='stylesheet' href='../../Styles/Desktop.css' media='(min-width: 1024px)'>
		<link type='image/x-icon' rel='icon' href='../../Icon/Favicon.ico'>
	</head>
	<body>
		<?php
			if ($_COOKIE)
			{
				echo"<form method='post'><b>Log</b>:&nbsp;&nbsp;<select name=Log>";
				if (isset($_COOKIE['MathEquationsLog'])) {echo "<option value='MathEquationsLog'>Math Equations</option>";}
				if (isset($_COOKIE['MathWritingLog'])) {echo "<option value='MathWritingLog'>Math Writing</option>";}
				if (isset($_COOKIE['LanguageSelectLog'])) {echo "<option value='LanguageSelectLog'>Language Selection</option>";}
				if (isset($_COOKIE['LanguageTypeLog'])) {echo "<option value='LanguageTypeLog'>Language Typing</option>";}
				echo"</select>&nbsp;&nbsp;<input type='submit' name = '0' value='Ok'/></form>";

				if (isset($_POST['Log']))
				{
					$log = json_decode($_COOKIE[$_POST['Log']]);
					echo"<hr><div id = ItemsList>";
					foreach ($log as $i) {echo $i.'<br><br>';}
					echo'</div>';
				}
			} else {echo "No Logs Have Been Made Yet!&nbsp;&nbsp;&nbsp;<a href='../../Tests'><button>Go to the Tests?</button></a><br><br>";}
		?>
		<a href='index.html'>
			<button>Logs</button>
		</a>
	</body>
</html>