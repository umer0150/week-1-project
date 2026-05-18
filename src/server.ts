import app from "./app";
import { connectDB } from "./db/pool";
import { createUserTable } from "./models/user.model";

const PORT: number = 3000;

connectDB()
createUserTable()

app.listen(PORT, () => {
  console.log(`Server is listening on port ${PORT}`);
});