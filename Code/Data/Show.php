<html>
<head>
<meta charset="UTF-8">
<title>Show</title>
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
	$day=$day->format('Y-m-d');
	$stmt = $pdo->prepare("SELECT question, answer, correct, date FROM log WHERE date = :date");
	$stmt->bindParam(':date', $day);
	$stmt->execute();
	$rows = $stmt->fetchAll(PDO::FETCH_ASSOC);
	echo '<table>
<thead>
<tr>
<th>Question</th>
<th>Answer</th>
<th>Correct?</th>
<th>Date</th>
</tr></thead>';
	foreach ( $rows as $row ) {
	echo "<tr><td>";
	echo($row['question']);
	echo("</td><td>");
	echo($row['answer']);
	echo("</td><td>");
	echo(str_replace(['0', '1'], ['No', 'Yes'], $row['correct']));
	echo("</td><td>");
	echo($row['date']);
	echo("</td></tr>");
	}
	echo"</table><br><form method='post'><input type='submit' name = '0' value='Ok'/></form>";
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
<a href="index.php">Data<a>
</p>
</body>
</html>