import supertest from "supertest";
import app from "../app.js";

const request = supertest(app);

describe("POST /weather", () => {
  it("case1: (Valid city name) >>> should return weather data", async () => {
    const response = await request
      .post("/weather")
      .send({ cityName: "London" });

    expect(response.status).toBe(200);
  });

  it("Case2: (Inavalid city name ) >>>  should return 500 error", async () => {
    const response = await request
      .post("/weather")
      .send({ cityName: "Incorrect_CityName" });

    expect(response.status).toBe(500);
    expect(response.body).toHaveProperty("error", "City is not found");
  });

  it("Case3: (Empty City Name) should return 500 error", async () => {
    const response = await request.post("/weather").send({});
    expect(response.status).toBe(500);
    expect(response.body).toHaveProperty("error", "City is not found");
  });
});
