export interface FcmTokenType {
  deviceId: string;
  fcmToken: string;
}

export enum SubscriptionStatus {
  SUBSCRIBED = 'SUBSCRIBED',
  NOT_SUBSCRIBED = 'NOT-SUBSCRIBED',
}

export enum UserDocumnetsStatus {
  NOT_UPLOADED = 'NOT_UPLOADED',
  PENDING = 'PENDING',
  APPROVED = 'APPROVED',
  REJECTED = 'REJECTED',
}

export enum AccountStatus {
  ACTIVE = 'ACTIVE',
  INACTIVE = 'INACTIVE',
  BANNED = 'BANNED',
}

export interface userDataType {
  readonly _id: string;
  readonly email: string;
  readonly cognitoId: string;
  firstName: string;
  lastName: string;
  dateOfBirth?: Date;
  fcmTokens?: FcmTokenType[];
  isNotification: boolean;
  accountStatus: AccountStatus;
  subscriptionStatus: SubscriptionStatus;
  createdAt: Date;
  updatedAt: Date;
  documentsStatus: UserDocumnetsStatus;
  seaDaysColor?: string;
  shipyardPeriodColor?: string;
  standbyTimeColor?: string;
  hasBoatInfo: boolean;
  hasCaptainInfo: boolean;
}

export type AmplifyAuthError = Error & {
  name?: string;
  code?: string;
  message?: string;
};
