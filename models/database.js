import mysql2 from 'mysql2';

function initSqlConnection() {

    const con = mysql2.createConnection({
        host: "localhost",
        user: "root",
        password: "",
        database: "KISSAN20"
    }).promise();
    con.connect((err) => {
        console.log('database connected sucessfully')
        if (err) throw err;
    })
    return con
}

export default initSqlConnection

