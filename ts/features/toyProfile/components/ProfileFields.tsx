import {
  Divider,
  ListItemInfo,
  LoadingSpinner
} from "@pagopa/io-app-design-system";
import I18n from "i18next";
import { IOIcons } from "@pagopa/io-app-design-system/src/components/icons/Icon.tsx";
import * as pot from "@pagopa/ts-commons/lib/pot";
import { useIOSelector } from "../../../store/hooks.ts";
import { toyProfileSelector } from "../store/selectors";
import { OperationResultScreenContent } from "../../../components/screens/OperationResultScreenContent.tsx";
import { getNetworkErrorMessage } from "../../../utils/errors.ts";

const ProfileFieldItem = ({
  label,
  icon,
  value
}: {
  label: string;
  icon: IOIcons;
  value?: string;
}) =>
  value && (
    <>
      <ListItemInfo label={label} icon={icon} value={value} />
      <Divider />
    </>
  );

export const ProfileFields = () => {
  const toyProfilePot = useIOSelector(toyProfileSelector);

  return pot.fold(
    toyProfilePot,
    () => (
      <OperationResultScreenContent
        title={I18n.t("profile.toy.main.error_none")}
      />
    ),
    () => <LoadingSpinner />,
    () => <LoadingSpinner />,
    e => <OperationResultScreenContent title={getNetworkErrorMessage(e)} />,
    profileData => (
      <>
        <ProfileFieldItem
          label={I18n.t("profile.toy.main.nameSurname")}
          icon="profile"
          value={`${profileData.name} ${profileData.family_name}`}
        />
        <ProfileFieldItem
          label={I18n.t("profile.toy.main.fiscalCode")}
          icon="fiscalCodeIndividual"
          value={profileData.fiscal_code}
        />
        <ProfileFieldItem
          label={I18n.t("profile.toy.main.email")}
          icon="email"
          value={profileData.email}
        />
        {profileData.date_of_birth && (
          <ProfileFieldItem
            label={I18n.t("profile.toy.main.birthDate")}
            icon="calendar"
            value={profileData.date_of_birth.toLocaleDateString(I18n.language)}
          />
        )}
      </>
    ),
    () => <LoadingSpinner />,
    () => <LoadingSpinner />,
    (_profileData, e) => (
      <OperationResultScreenContent title={getNetworkErrorMessage(e)} />
    )
  );
};
