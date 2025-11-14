import supertest from "supertest";
import app from "../app.js";

const request = supertest(app);

describe("POST /weather", () => {
  it("case1: (Valid city name) >>> should return weather data", async () => {
    const response = await request
      .post("/weather")
      .send({ cityName: "London" });

    expect(response.status).toBe(200);
    expect(response.body).toContain("London");
    // since the tempruture is not fixed, how should i do check it?
  });

  it("Case2: (Inavalid city name ) >>>  should return 500 error", async () => {
    const response = await request
      .post("/weather")
      .send({ cityName: "Incorrect_CityName" });

    expect(response.status).toBe(500);
    expect(response.body).toBe("City is not found");
  });

  it("Case3: (Empty City Name) should return 400 error", async () => {
    const response = await request.post("/weather").send({});
    expect(response.status).toBe(400);
    expect(response.body).toContain("Please provide a city name");
  });
});
