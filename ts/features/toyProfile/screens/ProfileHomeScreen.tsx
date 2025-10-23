import { ContentWrapper, ListItemSwitch } from "@pagopa/io-app-design-system";
import I18n from "i18next";
import { useDispatch } from "react-redux";
import * as pot from "@pagopa/ts-commons/lib/pot";
import { useEffect } from "react";
import { emptyContextualHelp } from "../../../utils/emptyContextualHelp.tsx";
import { IOScrollViewWithLargeHeader } from "../../../components/ui/IOScrollViewWithLargeHeader.tsx";
import { useIOSelector } from "../../../store/hooks.ts";
import { loadUserDataProcessing } from "../../settings/common/store/actions/userDataProcessing.ts";
import { UserDataProcessingChoiceEnum } from "../../../../definitions/backend/UserDataProcessingChoice.ts";
import { userDataProcessingSelector } from "../../settings/common/store/selectors/userDataProcessing.ts";
import { UserDataProcessingStatusEnum } from "../../../../definitions/backend/UserDataProcessingStatus.ts";
import { useIONavigation } from "../../../navigation/params/AppParamsList.ts";
import { ProfileFields } from "../components/ProfileFields.tsx";
import { getToyProfileDetailsAction } from "../store/actions";
import { TOY_PROFILE_ROUTES } from "../navigation/routes.ts";

const DELETE_ACTIVE_STATUSES = [
  UserDataProcessingStatusEnum.PENDING,
  UserDataProcessingStatusEnum.WIP,
  UserDataProcessingStatusEnum.CLOSED
];

const ProfileHomeScreen = () => {
  const navigation = useIONavigation();
  const dispatch = useDispatch();

  const deleteUserDataPot = useIOSelector(
    s => userDataProcessingSelector(s)[UserDataProcessingChoiceEnum.DELETE]
  );

  useEffect(() => {
    dispatch(getToyProfileDetailsAction.request());
    dispatch(
      loadUserDataProcessing.request(UserDataProcessingChoiceEnum.DELETE)
    );
  }, [dispatch]);

  const deleteRequestStatus = pot.isSome(deleteUserDataPot)
    ? deleteUserDataPot.value?.status
    : undefined;

  const isDeleteSwitchDisabled =
    pot.isLoading(deleteUserDataPot) ||
    pot.isNone(deleteUserDataPot) ||
    !!deleteRequestStatus;

  const isDeleteInProgress =
    !!deleteRequestStatus &&
    DELETE_ACTIVE_STATUSES.includes(deleteRequestStatus);

  const handleDeleteSwitchToggle = (checked: boolean) => {
    if (checked) {
      navigation.navigate(TOY_PROFILE_ROUTES.PROFILE_WARN);
    }
  };

  return (
    <IOScrollViewWithLargeHeader
      title={{
        label: I18n.t("features.profile.title")
      }}
      contextualHelp={emptyContextualHelp}
      faqCategories={["profile"]}
      headerActionsProp={{ showHelp: true }}
    >
      <ContentWrapper>
        <ProfileFields />
        <ListItemSwitch
          disabled={isDeleteSwitchDisabled}
          icon="message"
          onSwitchValueChange={handleDeleteSwitchToggle}
          isLoading={pot.isLoading(deleteUserDataPot)}
          label={I18n.t("profile.toy.main.deleteState")}
          value={isDeleteInProgress}
        />
      </ContentWrapper>
    </IOScrollViewWithLargeHeader>
  );
};

export { ProfileHomeScreen };
