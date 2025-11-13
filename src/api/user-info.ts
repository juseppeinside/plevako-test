type UserInfo = {
  id: number;
  subscriptionExpirationDate: string;
  myOrdersCount: number;
  outgoingResponsesCount: number;
  incomingOrdersCount: number;
  unreadIncomingOrdersCount: number;
  companyName: string;
  fullName: string;
  warning: boolean;
};

export const fetchUserInfo = async ({ signal }: { signal?: AbortSignal }): Promise<UserInfo> => {
  const response = await fetch("http://localhost:3001/userInfo", { signal });
  if (!response.ok) {
    throw new Error("Failed to fetch user info");
  }
  return response.json();
};
