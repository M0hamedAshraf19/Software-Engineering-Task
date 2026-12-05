<html>
	<head>
		<title>Clear Logs</title>
		<meta charset=UTF-8>
		<meta name='viewport' content='width=device-width, initial-scale=1.0'>
		<link rel='stylesheet' href='../../Styles/Mobile.css' media='(max-width: 767px)'>
		<link rel='stylesheet' href='../../Styles/Tablet.css' media='(min-width: 768px) and (max-width: 1023px)'>
		<link rel='stylesheet' href='../../Styles/Desktop.css' media='(min-width: 1024px)'>
		<link type='image/x-icon' rel='icon' href='../../Icon/Favicon.ico'>
	</head>
	<script>
		<?php
		if (isset($_POST['Log']))
		{
			echo 'document.cookie=`'.$_POST['Log'].'=;expires=${new Date(0).toUTCString()};path=/`';
			unset($_COOKIE[$_POST['Log']]);
		}
		?>
	</script>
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
			} else {echo "No Logs Have Been Made Yet!&nbsp;&nbsp;&nbsp;<a href='../../Tests'><button>Go to the Tests?</button></a><br><br>";}
		?>
		<a href='index.html'>
			<button>Logs</button>
		</a>
	</body>
</html>