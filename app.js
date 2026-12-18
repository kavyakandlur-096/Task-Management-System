const express = require("express");
const cors = require("cors");
const { MongoClient, ObjectId } = require("mongodb");

const app = express();

const username = "kavyakandlur_db_user";
const password = "hWk5NkzOf13lwHQM";

const url = "mongodb://kavyakandlur_db_user:hWk5NkzOf13lwHQM@ac-q0ibwg2-shard-00-00.awwkfcr.mongodb.net:27017,ac-q0ibwg2-shard-00-01.awwkfcr.mongodb.net:27017,ac-q0ibwg2-shard-00-02.awwkfcr.mongodb.net:27017/?ssl=true&replicaSet=atlas-8l5f6e-shard-0&authSource=admin";

const client = new MongoClient(url);

app.use(cors());
app.use(express.json());

client.connect()
    .then(() => {
        const db = client.db("TaskManager");
        const tasks = db.collection("tasks");

        app.get("/api/tasks", async(request, response) => {
            const result = await tasks.find().toArray();
            response.json(result);
        });

        app.post("/api/tasks", async(request, response) => {
            const { title, description } = request.body;

            const result = await tasks.insertOne({
                title,
                description,
                status: "Pending"
            });

            response.json({
                message: "Task Added Successfully",
                id: result.insertedId
            });
        });

        app.put("/api/tasks/:id", async(request, response) => {
            const id = request.params.id;
            const { title, description, status } = request.body;

            await tasks.updateOne({ _id: new ObjectId(id) }, {
                $set: {
                    title,
                    description,
                    status
                }
            });

            response.json({
                message: "Task updated successfully"
            });
        });

        app.delete("/api/tasks/:id", async(request, response) => {
            const id = request.params.id;

            await tasks.deleteOne({ _id: new ObjectId(id) });

            response.json({ message: "Task deleted successfully" });
        });

        app.listen(5000, () => console.log("Running in port 5000"));
    }).catch(err => console.log(err));