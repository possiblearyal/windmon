export const readableUrl = (icon: string, name: string) => {
  return icon.replace("/public", "").replace(
    "{}",
    name
      .replace(" ", "-")
      .replace(".", "-")
      .replace("'", "")
      .replace("mega-", "") // Temporary fix
      .replace("-x", "")
      .replace("-y", "")
  );
};

export const readableName = (name: string) => {
  return (name.charAt(0).toUpperCase() + name.slice(1))
    .replaceAll(".", ". ")
    .replaceAll("-", " ");
};

export const readablePathname = (pathname: string) => {
  return pathname.replace("/windmon/", "").replaceAll("/", "");
};
