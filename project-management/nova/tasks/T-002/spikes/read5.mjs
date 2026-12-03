export default async ({ call }) => {
  await call("navigate_to_page", { pageId: "553:14957" });
  return await call("search_nodes", { type: "TEXT", root: "553:14957" });
}
