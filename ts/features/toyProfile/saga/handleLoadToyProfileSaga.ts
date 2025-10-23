import * as E from "fp-ts/lib/Either";
import * as O from "fp-ts/lib/Option";
import { call, put } from "typed-redux-saga/macro";
import { BackendClient } from "../../../api/backend.ts";
import { ReduxSagaEffect, SagaCallReturnType } from "../../../types/utils.ts";
import { withRefreshApiCall } from "../../authentication/fastLogin/saga/utils";
import { getToyProfileDetailsAction } from "../store/actions";
import { getNetworkError } from "../../../utils/errors.ts";
import { ToyProfileResponse } from "../types";

export function* handleLoadToyProfileSaga(
  getProfile: ReturnType<typeof BackendClient>["getProfile"]
): Generator<
  ReduxSagaEffect,
  O.Option<ToyProfileResponse>,
  SagaCallReturnType<typeof getProfile>
> {
  try {
    const resp = (yield* call(
      withRefreshApiCall,
      getProfile({})
    )) as unknown as SagaCallReturnType<typeof getProfile>;

    if (E.isRight(resp)) {
      const { status, value } = resp.right;

      if (status === 200) {
        const payload = value as ToyProfileResponse;
        yield* put(getToyProfileDetailsAction.success(payload));
        return O.some(payload);
      }

      throw new Error(`response status ${status}`);
    }

    const messages = resp.left.map(e => e.message).join(", ");

    throw new Error(`error: ${messages}`);
  } catch (err) {
    // FAILED ACTION
    yield* put(getToyProfileDetailsAction.failure(getNetworkError(err)));
  }
  return O.none;
}
