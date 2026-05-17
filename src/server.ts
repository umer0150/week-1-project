import app from "./app";
import { connectDB } from "./db/pool";

const PORT: number = 3000;

connectDB()

app.listen(PORT, () => {
  console.log(`Server is listening on port ${PORT}`);
});