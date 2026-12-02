<html>
<head>
<meta charset="UTF-8">
<title>Visualize</title>
<link rel="icon" href="..\favicon.ico" type="image/x-icon">
<link type="text/css" rel="stylesheet" href="..\Style.css">
</head>
<body>
<?php

if (isset($_POST["DB"]))
{
	$pdo = new PDO('mysql:host=localhost;port=3306;dbname='.$_POST["DB"], 
	'root', 'root');
	$pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
	$day = new DateTime();
	$day_n = $day->format('N');
	while ($day_n != 6) {
		$day->modify('-1 day');
		$day_n = $day->format('N');}
	$day=$day->format('Y-m-d');
	$stmt = $pdo->prepare("SELECT question, answer, correct ,date FROM log where date >= :date");
	$stmt->bindParam(':date', $day);
	$stmt->execute();
	$rows = $stmt->fetchAll(PDO::FETCH_ASSOC);
	$Data = "Question,Answer,Correct?,Date"."\n";
	foreach ( $rows as $row ) {
	$Data=$Data.$row['question'].",".$row['answer'].",".$row['correct'].",".$row['date']."\n";
	}
	if ($_POST["DB"] == "Math")
	{
		$FileName = "Math.csv.txt";
	}
	else
	{
		$FileName = "He-She.csv.txt";
	}
	$File = fopen($FileName, "w");
	fwrite($File, $Data);
	fclose($File);

	$O = [];
	$RC = 0;
	//exec("python Visualize.py ".$FileName." 2>&1", $O, $RC);
	exec("python Visualize.py ".$FileName, $O, $RC);
	if ($RC === 0) {
	echo "Done.<br>";
	} else {
	echo "Error!<br>";
	print_r($O);
	}

	echo"</pre><form method='post'><input type='submit' name = '0' value='Ok'/></form><a href='$O[0]' target='_blank'>Take a look?<a>";
}
else
{
	echo"<form method='post'>Database
<select name=DB>
<option value='Math' selected>Math</option>
<option value='He_She'>He/She</option>
</select><input type='submit' name = '0' value='Ok'/></form>";
}
?>
<p>
<a href="Visualizations">Visualizations<a>
</p>
<p>
<a href="index.php">Data<a>
</p>
</body>
</html>