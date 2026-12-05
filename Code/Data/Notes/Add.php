<html>
	<head>
		<title>Add a Note</title>
		<meta charset=UTF-8>
		<meta name='viewport' content='width=device-width, initial-scale=1.0'>
		<link rel='stylesheet' href='../../Styles/Mobile.css' media='(max-width: 767px)'>
		<link rel='stylesheet' href='../../Styles/Tablet.css' media='(min-width: 768px) and (max-width: 1023px)'>
		<link rel='stylesheet' href='../../Styles/Desktop.css' media='(min-width: 1024px)'>
		<link type='image/x-icon' rel='icon' href='../../Icon/Favicon.ico'>
	</head>
	<body>
		<?php
			if (isset($_POST['Note'])) {
				$noteName   = date('m-d-y') . ' ('.$_POST['Type']. ')';
				$noteContents = $_POST['Note'];
				$newContents = [];
				$oldContents = json_decode(file_get_contents('Notes.json'), true);
				if (!empty($oldContents)) {$newContents = $oldContents;}
				if (!isset($_POST['Overwrite']) && array_key_exists($noteName, $newContents)) {
					echo "<form method='post'>
					This Note Already Exists. Do You Want to Overwrite It?<br><br>
					<input type='hidden' name='Note' value='{$noteContents}'>
					<input type='hidden' name='Type' value={$_POST['Type']}>
					<input type='submit' name='Overwrite' value='Yes'/>
					</form>
					<form method='post'>
					<input type='submit' name='0' value='No'/>
					</form>";
				}
				else {
					$newContents[$noteName] = $noteContents;
					ksort($newContents, SORT_NATURAL);
					$json = json_encode($newContents, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
					$json = preg_replace_callback('/^( {4})+/m', fn($text) => str_repeat("\t", strlen($text[0]) / 4), $json);
					file_put_contents('Notes.json', $json);
					if ($_SERVER['REQUEST_METHOD'] === 'POST') {header('Location: ' . strtok($_SERVER['REQUEST_URI'], '?'), true, 303); exit;}
				}
			} else {
				echo "<form method='post'>
				<textarea name='Note' rows='30' cols='80'></textarea><br><br>
				<b>Type</b>:&nbsp;&nbsp;<select name='Type'>
				<option value='M'>Math</option>
				<option value='L'>Language</option>
				</select>&nbsp;&nbsp;<input type='submit' name='0' value='Ok'/></form>";
			}
		?>
		<a href='index.html'>
			<button>Notes</button>
		</a>
	</body>
</html>