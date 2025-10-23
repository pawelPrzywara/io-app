import { takeLatest } from "typed-redux-saga/macro";
import { getType } from "typesafe-actions";
import { BackendClient } from "../../../api/backend.ts";
import { ReduxSagaEffect } from "../../../types/utils.ts";
import { getToyProfileDetailsAction } from "../store/actions";
import { handleLoadToyProfileSaga } from "./handleLoadToyProfileSaga.ts";

export function* watchToyProfileSaga(
  getProfile: ReturnType<typeof BackendClient>["getProfile"]
): Iterator<ReduxSagaEffect> {
  yield* takeLatest(
    getType(getToyProfileDetailsAction.request),
    handleLoadToyProfileSaga,
    getProfile
  );
}
