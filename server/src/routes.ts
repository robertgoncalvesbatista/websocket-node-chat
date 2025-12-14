import HTTP from "./constants/http.ts";
import Router from "./lib/Router/Router.ts";

const router = new Router();

router.get("/", (req, res) => {
  res.status(HTTP.OK).send({ message: "Bem-vindo ao Servidor!" });
});

router.get("/user", (req, res) => {
  // const database = new DatabaseORM();

  // const users = database.select("users", "*");

  res.status(HTTP.OK).send({ data: req.params });
});

router.post("/user", (req, res) => {
  // const database = new DatabaseORM();

  // const user = database.insert("users", [
  //   {
  //     id_user: 1,
  //     name: "robert",
  //     email: "l8G1u@example.com",
  //     password: "123456",
  //   },
  // ]);

  res.status(HTTP.OK).send({ data: req.body });
});

export default router;
