<html>
	<head>
		<title>Browse Notes</title>
		<meta charset=UTF-8>
		<meta name='viewport' content='width=device-width, initial-scale=1.0'>
		<link rel='stylesheet' href='../../Styles/Mobile.css' media='(max-width: 767px)'>
		<link rel='stylesheet' href='../../Styles/Tablet.css' media='(min-width: 768px) and (max-width: 1023px)'>
		<link rel='stylesheet' href='../../Styles/Desktop.css' media='(min-width: 1024px)'>
		<link type='image/x-icon' rel='icon' href='../../Icon/Favicon.ico'>
	</head>
	<body>
		<?php
			$notes = json_decode(file_get_contents('Notes.json'), true);
			if (!empty($notes)) {
				if (isset($_GET['Note'])) {
					$noteName = $_GET['Note'];
					if (isset($_GET['Del'])) {
						unset($notes[$noteName]);
						if ($notes === []) {$notes = new stdClass;}
						$json = json_encode($notes, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
						$json = preg_replace_callback('/^( {4})+/m', fn($text) => str_repeat("\t", strlen($text[0]) / 4), $json);
						file_put_contents('Notes.json', $json);
						if ($_SERVER['REQUEST_METHOD'] === 'GET') {header('Location: ' . strtok($_SERVER['REQUEST_URI'], '?'), true, 303); exit;}
					}
					else {
						echo'<div id = ItemsList><pre>';
						echo $notes[$noteName];
						echo"</pre></div><hr>
						<a href='?'><button>Back</button></a>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;";
						echo "<a href='?Note=" .$noteName.'&Del=True'. "'><button>Delete</button></a><br><br>";
					}
				} else {
					echo"<div id = ItemsList>";
					foreach (array_keys($notes) as $noteName) {
						echo "<a href='?Note=" .$noteName. "'><button>{$noteName}</button></a><br><br>";
					}
					echo'</div>';
				}
			} else {echo "No Notes Have Been Made Yet!&nbsp;&nbsp;&nbsp;<a href='Add.php'><button>Add a Note?</button></a><br><br>";}
		?>
		<a href='index.html'>
			<button>Notes</button>
		</a>
	</body>
</html>