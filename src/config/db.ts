import {Pool} from "pg";

export const pool = new Pool({
    host : "localhost",
    user : "postgres",
    database : "taskdb",
    password : "root",
    port : 5432
});

pool.connect().then(() => console.log("PostgreSQL connected successfully"))
                .catch(err => console.log("PostgreSQL connection error:", err));