export const links = {
  email: "josepanza1@gmail.com",
  linkedin: "https://www.linkedin.com/in/jose-panza/",
  github: "https://github.com/josepanz",
};

/** Konnectere y TekoApp viven en sus propias organizaciones; el resto, en la cuenta personal. */
export const orgs = {
  konnectere: "https://github.com/konnectere",
  tekoapp: "https://github.com/tekoapp",
};

const ownerUrl = (name) => {
  if (name.startsWith("konnectere-")) return orgs.konnectere;
  if (name.startsWith("TekoApp-") || name.startsWith("teko-")) return orgs.tekoapp;
  return links.github;
};

export const repo = (name) => `${ownerUrl(name)}/${name}`;
