const NAME_SPLIT_REGEX = /\s+/;

export const formatFullName = (fullName: string) => {
  const parts = fullName.trim().split(NAME_SPLIT_REGEX);
  if (parts.length === 0) {
    return "";
  }
  if (parts.length === 1) {
    return parts[0];
  }

  const surname = parts[0];
  const initials = parts
    .slice(1)
    .map((part) => `${part[0]}.`)
    .join("");
  return `${surname} ${initials}`;
};
