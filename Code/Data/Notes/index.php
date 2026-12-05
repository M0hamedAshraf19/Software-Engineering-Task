<!DOCTYPE html>
<html>
	<head>
		<title>Notes</title>
		<meta charset=UTF-8>
		<meta name='viewport' content='width=device-width, initial-scale=1.0'>
		<link rel='stylesheet' href='../../Styles/Mobile.css' media='(max-width: 767px)'>
		<link rel='stylesheet' href='../../Styles/Tablet.css' media='(min-width: 768px) and (max-width: 1023px)'>
		<link rel='stylesheet' href='../../Styles/Desktop.css' media='(min-width: 1024px)'>
		<link type='image/x-icon' rel='icon' href='../../Icon/Favicon.ico'>
	</head>
	<?php
		$file = 'Notes.json';
		if (!file_exists($file)) {$data = new stdClass;file_put_contents($file,json_encode($data));}
	?>
	<body>
		<h1>Notes</h1>
		<a href='Browse.php'>
			<button>Browse Notes</button>
		</a><br><br>
		<a href='Add.php'>
			<button>Add a Note</button>
		</a><br><br>
		<a href='..\index.html'>
			<button>Data</button>
		</a>
	</body>
</html>