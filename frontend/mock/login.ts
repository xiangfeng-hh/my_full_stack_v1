// 根据角色动态生成路由
import { defineFakeRoute } from "vite-plugin-fake-server/client";

export default defineFakeRoute([
  {
    url: "/api/v1/users/login/access-token",
    method: "post",
    response: ({ body }) => {
      if (body.username === "admin") {
        return {













          access_token: "eyJhbGciOiJIUzUxMiJ9.admin",
          token_type: "bearer"
        };
      } else {
        return {











          access_token: "eyJhbGciOiJIUzUxMiJ9.common",
          token_type: "bearer"
        };
      }
    }
  }
]);
