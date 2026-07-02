var mysql = require('mysql2');

var con = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'your password',
    database: 'eastpoint'
});

con.connect(function (err) {
if (err) throw err;
console.log("connected!");
con.query("CREATE DATABASE IF NOT EXISTS SPDb", function (err, result) {
if (err) throw err;
console.log("database created");
con.query("USE SPDb", function (err, result) {
if (err) throw err;
var sql = "CREATE TABLE IF NOT EXISTS SPDtable(id INT AUTO_INCREMENT PRIMARY KEY, name VARCHAR(20), address VARCHAR(20));";
con.query(sql, function (err, result) {
if (err) throw err;
console.log("table created");
var sql = "INSERT INTO SPDtable(id,name,address) VALUES (1,'ashwini','new delhi'),(2,'nandini','mysore'),(3,'teju','bangalore'),(4,'sana','mangalore')";
con.query(sql, function (err, result) {
if (err) throw err;
console.log("record inserted");
var sql = "SELECT * FROM SPDtable";
con.query(sql, function (err, result) {
if (err) throw err;
console.log(result);
var sql = "SELECT * FROM SPDtable WHERE id=1;";
con.query(sql, function (err, result) {
if (err) throw err;
console.log(result);
var sql = "DELETE FROM SPDtable WHERE id=2;";
con.query(sql, function (err, result) {
if (err) throw err;
console.log("record deleted");
var sql = "ALTER TABLE SPDtable ADD COLUMN phone_number INT;";
con.query(sql, function (err, result) {
if (err) throw err;
console.log("new column added");
var sql = "ALTER TABLE SPDtable DROP COLUMN phone_number;";
con.query(sql, function (err, result) {
if (err) throw err;
console.log("column dropped");
var sql = "UPDATE SPDtable SET name='mamtha' WHERE id=3;";
con.query(sql, function (err, result) {
if (err) throw err;
console.log("record updated");
// Remove AUTO_INCREMENT first
var sql = "ALTER TABLE SPDtable MODIFY id INT;";
con.query(sql, function (err, result) {
if (err) throw err;
var sql = "ALTER TABLE SPDtable DROP PRIMARY KEY;";
con.query(sql, function (err, result) {
if (err) throw err;
console.log("primary key dropped");
var sql = "DROP TABLE SPDtable;";
con.query(sql, function (err, result) {
if (err) throw err;
console.log("table dropped");
});
});
});
});
});
});
});
});
});
});
});
});
});
});
