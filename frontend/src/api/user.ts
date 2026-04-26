import { http } from "@/utils/http";
import { stringify } from "qs";

type BackendTokenResult = {
  access_token: string;
  token_type: string;
};

export type UserResult = {
  success: boolean;
  data: {
    /** 头像 */
    avatar: string;
    /** 用户名 */
    username: string;
    /** 昵称 */
    nickname: string;
    /** 当前登录用户的角色 */
    roles: Array<string>;
    /** 按钮级别权限 */
    permissions: Array<string>;
    /** `token` */
    accessToken: string;
    /** 用于调用刷新`accessToken`的接口时所需的`token` */
    refreshToken: string;
    /** `accessToken`的过期时间（格式'xxxx/xx/xx xx:xx:xx'） */
    expires: Date;
  };
};

export type RefreshTokenResult = {
  success: boolean;
  data: {
    /** `token` */
    accessToken: string;
    /** 用于调用刷新`accessToken`的接口时所需的`token` */
    refreshToken: string;
    /** `accessToken`的过期时间（格式'xxxx/xx/xx xx:xx:xx'） */
    expires: Date;
  };
};

function getTokenExpireTime(token: string) {
  try {
    const payload = token.split(".")[1];
    const normalized = payload.replace(/-/g, "+").replace(/_/g, "/");
    const decoded = JSON.parse(atob(normalized));
    if (decoded?.exp) {
      return new Date(decoded.exp * 1000);
    }
  } catch (_error) {
    // Ignore invalid JWT payloads and fall back below.
  }
  return new Date(Date.now() + 8 * 24 * 60 * 60 * 1000);
}

function normalizeTokenResult(response: BackendTokenResult): UserResult {
  const accessToken = response.access_token;
  return {
    success: Boolean(accessToken),
    data: {
      avatar: "",
      username: "",
      nickname: "",
      roles: [],
      permissions: [],
      accessToken,
      refreshToken: accessToken,
      expires: getTokenExpireTime(accessToken)
    }
  };
}

/** 登录 */
// export const getLogin = (data?: object) => {
//   return http.request<UserResult>("post", "/users/login/access-token", { data });
// };
export const getLogin = (data?: { username: string; password: string }) => {
  return http
    .request<BackendTokenResult>("post", "/users/login/access-token", {
      data: stringify({
        grant_type: "password",
        ...data
      }),
      headers: {
        "Content-Type": "application/x-www-form-urlencoded"
      }
    })
    .then(normalizeTokenResult);
};

/** 刷新`token` */
export const refreshTokenApi = (data?: object) => {
  return http
    .request<BackendTokenResult>("post", "/users/login/access-token", { data })
    .then(response => normalizeTokenResult(response));
};
