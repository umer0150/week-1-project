import app from "./app";
import { connectDB } from "./db/pool";

const PORT: number = Number(process.env.PORT) || 3000;

connectDB()

app.listen(PORT, () => {
  console.log(`✅ Server is listening on port ${PORT}`);
});