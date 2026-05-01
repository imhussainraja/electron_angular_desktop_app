import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { GlobalHttpService } from '../shared/services/global-http.service';
import {
  TestRateResponseItemApiModel,
  TestRatesResponseApiModel,
  CreateCasePayloadApiModel,
  CreateCasePayload,
} from './models/create-case.model';

@Injectable({
  providedIn: 'root',
})
export class CreateCaseService {
  public createCasePayloadModel: CreateCasePayloadApiModel = new CreateCasePayload();
  constructor(private readonly globalHttpService: GlobalHttpService) {
  }

  getTestRates(
    referenceId: number,
    rateTypeId: number,
    gender: number,
    centerId: number,
  ): Observable<TestRatesResponseApiModel | TestRateResponseItemApiModel[]> {
    return this.globalHttpService.get<
      TestRatesResponseApiModel | TestRateResponseItemApiModel[]
    >(
      '/api/tests/rates',
      {
        params: {
          referenceId,
          rateTypeId,
          gender,
          centerId,
        },
      },
    );
  }
}
