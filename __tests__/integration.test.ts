
import { Record } from "../src/domain/entities/record";
import { includeApiKey, getTestApp } from "./testHelper";
import { closeMySqlPool } from "../src/application/database/initMySqlDatabase";

describe("Testing process complete", () => {
  let data: Record[] = [];
  let app: any;
  let request: any;
  const rutPatient = 19040800;
  const delayRequest = 30000;

  beforeAll(async () => {
    app = await getTestApp();
    request = await includeApiKey(app);
  });

  afterAll(async () => {
    await closeMySqlPool();
  });

  it(`Get all records of the rut ${rutPatient}`, async () => {
      const res = await request
        .post("/records")
        .send({ rutPatient });
      
      expect(res.status).toBe(200);
      expect(res.body).toHaveProperty("data");
      data = res.body.data;

    },
    delayRequest
  );

  it(`Get data of a random record`, async () => {
      const index = Math.floor(Math.random() * data.length);
      const idReservation = data[index].idReservation;

      const res = await request
        .post(`/reservations/${idReservation}`);

      expect(res.status).toBe(200);
      expect(res.body).toHaveProperty("data");
    },
    delayRequest
  );
});