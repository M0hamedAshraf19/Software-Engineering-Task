PRAGMA foreign_keys = ON;
DROP TABLE IF EXISTS mathWritingTest;
DROP TABLE IF EXISTS mathEquationsTest;
DROP TABLE IF EXISTS LanguageTypeTest;
DROP TABLE IF EXISTS LanguageSelectTest;
DROP TABLE IF EXISTS Test;

CREATE TABLE Test (
	id INTEGER PRIMARY KEY,
	questions	INTEGER NOT NULL DEFAULT 0,
	correct	INTEGER NOT NULL DEFAULT 0,
	question	TEXT NOT NULL DEFAULT '',
	answer	INTEGER,
	CHECK (questions >= 0),
	CHECK (correct BETWEEN 0 AND questions),
	CHECK (answer IN (0, 1))
);

CREATE TABLE LanguageSelectTest (
	id INTEGER PRIMARY KEY REFERENCES Test(id) ON DELETE CASCADE,
	m0	TEXT NOT NULL,
	f0	TEXT NOT NULL,
	m1	TEXT NOT NULL,
	f1	TEXT NOT NULL,
	imgDir	TEXT NOT NULL,
	usedNames	TEXT NOT NULL DEFAULT '[]',
	lastUsedName	TEXT NOT NULL DEFAULT ''
	CHECK (json_valid(usedNames) AND json_type(usedNames) = 'array')
);

CREATE TABLE LanguageTypeTest (
	id INTEGER PRIMARY KEY REFERENCES Test(id) ON DELETE CASCADE,
	m0	TEXT NOT NULL,
	f0	TEXT NOT NULL,
	m1	TEXT NOT NULL,
	f1	TEXT NOT NULL,
	imgDir	TEXT NOT NULL,
	usedNames	TEXT NOT NULL DEFAULT '[]',
	lastUsedName	TEXT NOT NULL DEFAULT ''
	CHECK (json_valid(usedNames) AND json_type(usedNames) = 'array')
);

CREATE TABLE mathEquationsTest (
	id INTEGER PRIMARY KEY REFERENCES Test(id) ON DELETE CASCADE,
	OP	TEXT,
	num0	TEXT,
	num1	TEXT,
	l	INTEGER
);

CREATE TABLE mathWritingTest (
	id INTEGER PRIMARY KEY REFERENCES Test(id) ON DELETE CASCADE
);