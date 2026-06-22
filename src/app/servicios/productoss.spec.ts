import { TestBed } from "@angular/core/testing";

import { Productoss } from "./productoss";

describe("Productos", () => {
  let service: Productoss;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Productoss);
  });

  it("should be created", () => {
    expect(service).toBeTruthy();
  });
});
