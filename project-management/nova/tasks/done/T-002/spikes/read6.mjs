export default async ({ call }) => {
  await call("navigate_to_page", { pageId: "553:14957" });
  const out = [];
  for (const type of ["FRAME", "SECTION", "COMPONENT", "INSTANCE"]) {
    const r = await call("search_nodes", { type, root: "553:14957" });
    for (const n of (r.nodes ?? r)) if (n.parentId === "553:14957") out.push({ id: n.id, name: n.name, type, x: n.x, y: n.y, w: n.width, h: n.height });
  }
  return out;
}
