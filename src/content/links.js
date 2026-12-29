export const links = {
  email: "josepanza1@gmail.com",
  linkedin: "https://www.linkedin.com/in/jose-panza/",
  github: "https://github.com/josepanz",
};

/** Konnectere vive en su propia organización; el resto, en la cuenta personal. */
export const org = "https://github.com/konnectere";
export const repo = (name) => `${name.startsWith("konnectere-") ? org : links.github}/${name}`;
